var Rr=0,Jg=1,Nr=2;var pw=1,OP=2,WD=3,yD=0,bt=1,he=2,mt=0,ss=1,qD=2,Kg=3,Xg=4,fP=5,BD=100,br=101,Yr=102,pr=103,Fr=104,zs=200,Sr=201,Hr=202,kr=203,tP=204,DP=205,Fw=206,Vr=207,Sw=208,Zr=209,Jr=210,Kr=211,Xr=212,Wr=213,qr=214,mP=0,GP=1,UP=2,ns=3,xP=4,yP=5,LP=6,RP=7,Wg=0,_r=1,$r=2,Ti=0,NP=1,bP=2,YP=3,En=4,Aa=5,pP=6,FP=7,Rg="attached",ea="detached",qg=300,Ts=301,Qs=302,SP=303,HP=304,Hw=306,Pt=1e3,HD=1001,nn=1002,ft=1003,kP=1004;var ls=1005;var Xt=1006,zn=1007;var bD=1008;var TD=1009,_g=1010,$g=1011,Tn=1012,VP=1013,Yi=1014,QD=1015,St=1016,ZP=1017,JP=1018,Qi=1020,Ao=35902,eo=1021,to=1022,_t=1023,Do=1024,io=1025,is=1026,Ii=1027,KP=1028,XP=1029,so=1030,WP=1031;var qP=1033,kw=33776,Vw=33777,Zw=33778,Jw=33779,_P=35840,$P=35841,AB=35842,eB=35843,tB=36196,DB=37492,iB=37496,sB=37808,nB=37809,wB=37810,CB=37811,PB=37812,BB=37813,gB=37814,oB=37815,IB=37816,rB=37817,aB=37818,MB=37819,cB=37820,EB=37821,Kw=36492,zB=36494,TB=36495,no=36283,QB=36284,lB=36285,jB=36286,ta=2200,Da=2201,ia=2202,ws=2300,Cs=2301,eP=2302,ts=2400,Ds=2401,nw=2402,dB=2500,sa=2501,wo=0,Xw=1,Qn=2,na=3200,wa=3201;var vB=0,Ca=1,li="",Pe="srgb",pt="srgb-linear",ww="linear",nt="srgb";var es=7680;var Ng=519,Pa=512,Ba=513,ga=514,Co=515,oa=516,Ia=517,ra=518,aa=519,iP=35044;var Po="300 es",kD=2e3,Cw=2001,VD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let i=t.slice(0);for(let s=0,n=i.length;s<n;s++)i[s].call(this,A);A.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kI=1234567,tw=Math.PI/180,Ps=180/Math.PI;function ED(){let D=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(kt[D&255]+kt[D>>8&255]+kt[D>>16&255]+kt[D>>24&255]+"-"+kt[A&255]+kt[A>>8&255]+"-"+kt[A>>16&15|64]+kt[A>>24&255]+"-"+kt[e&63|128]+kt[e>>8&255]+"-"+kt[e>>16&255]+kt[e>>24&255]+kt[t&255]+kt[t>>8&255]+kt[t>>16&255]+kt[t>>24&255]).toLowerCase()}function Fe(D,A,e){return Math.max(A,Math.min(e,D))}function Bo(D,A){return(D%A+A)%A}function RM(D,A,e,t,i){return t+(D-A)*(i-t)/(e-A)}function NM(D,A,e){return D!==A?(e-D)/(A-D):0}function Dw(D,A,e){return(1-e)*D+e*A}function bM(D,A,e,t){return Dw(D,A,1-Math.exp(-e*t))}function YM(D,A=1){return A-Math.abs(Bo(D,A*2)-A)}function pM(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*(3-2*D))}function FM(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*D*(D*(D*6-15)+10))}function SM(D,A){return D+Math.floor(Math.random()*(A-D+1))}function HM(D,A){return D+Math.random()*(A-D)}function kM(D){return D*(.5-Math.random())}function VM(D){D!==void 0&&(kI=D);let A=kI+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function ZM(D){return D*tw}function JM(D){return D*Ps}function KM(D){return(D&D-1)===0&&D!==0}function XM(D){return Math.pow(2,Math.ceil(Math.log(D)/Math.LN2))}function WM(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function qM(D,A,e,t,i){let s=Math.cos,n=Math.sin,w=s(e/2),C=n(e/2),P=s((A+t)/2),o=n((A+t)/2),g=s((A-t)/2),B=n((A-t)/2),I=s((t-A)/2),r=n((t-A)/2);switch(i){case"XYX":D.set(w*o,C*g,C*B,w*P);break;case"YZY":D.set(C*B,w*o,C*g,w*P);break;case"ZXZ":D.set(C*g,C*B,w*o,w*P);break;case"XZX":D.set(w*o,C*r,C*I,w*P);break;case"YXY":D.set(C*I,w*o,C*r,w*P);break;case"ZYZ":D.set(C*r,C*I,w*o,w*P);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xD(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return D/4294967295;case Uint16Array:return D/65535;case Uint8Array:return D/255;case Int32Array:return Math.max(D/2147483647,-1);case Int16Array:return Math.max(D/32767,-1);case Int8Array:return Math.max(D/127,-1);default:throw new Error("Invalid component type.")}}function Ct(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return Math.round(D*4294967295);case Uint16Array:return Math.round(D*65535);case Uint8Array:return Math.round(D*255);case Int32Array:return Math.round(D*2147483647);case Int16Array:return Math.round(D*32767);case Int8Array:return Math.round(D*127);default:throw new Error("Invalid component type.")}}var go={DEG2RAD:tw,RAD2DEG:Ps,generateUUID:ED,clamp:Fe,euclideanModulo:Bo,mapLinear:RM,inverseLerp:NM,lerp:Dw,damp:bM,pingpong:YM,smoothstep:pM,smootherstep:FM,randInt:SM,randFloat:HM,randFloatSpread:kM,seededRandom:VM,degToRad:ZM,radToDeg:JM,isPowerOfTwo:KM,ceilPowerOfTwo:XM,floorPowerOfTwo:WM,setQuaternionFromProperEuler:qM,normalize:Ct,denormalize:xD},fA=class D{constructor(A=0,e=0){D.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,i=A.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Fe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),i=Math.sin(e),s=this.x-A.x,n=this.y-A.y;return this.x=s*t-n*i+A.x,this.y=s*i+n*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class D{constructor(A,e,t,i,s,n,w,C,P){D.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,n,w,C,P)}set(A,e,t,i,s,n,w,C,P){let o=this.elements;return o[0]=A,o[1]=i,o[2]=w,o[3]=e,o[4]=s,o[5]=C,o[6]=t,o[7]=n,o[8]=P,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,n=t[0],w=t[3],C=t[6],P=t[1],o=t[4],g=t[7],B=t[2],I=t[5],r=t[8],z=i[0],c=i[3],a=i[6],l=i[1],T=i[4],E=i[7],O=i[2],f=i[5],v=i[8];return s[0]=n*z+w*l+C*O,s[3]=n*c+w*T+C*f,s[6]=n*a+w*E+C*v,s[1]=P*z+o*l+g*O,s[4]=P*c+o*T+g*f,s[7]=P*a+o*E+g*v,s[2]=B*z+I*l+r*O,s[5]=B*c+I*T+r*f,s[8]=B*a+I*E+r*v,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],o=A[8];return e*n*o-e*w*P-t*s*o+t*w*C+i*s*P-i*n*C}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],o=A[8],g=o*n-w*P,B=w*C-o*s,I=P*s-n*C,r=e*g+t*B+i*I;if(r===0)return this.set(0,0,0,0,0,0,0,0,0);let z=1/r;return A[0]=g*z,A[1]=(i*P-o*t)*z,A[2]=(w*t-i*n)*z,A[3]=B*z,A[4]=(o*e-i*C)*z,A[5]=(i*s-w*e)*z,A[6]=I*z,A[7]=(t*C-P*e)*z,A[8]=(n*e-t*s)*z,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,i,s,n,w){let C=Math.cos(s),P=Math.sin(s);return this.set(t*C,t*P,-t*(C*n+P*w)+n+A,-i*P,i*C,-i*(-P*n+C*w)+w+e,0,0,1),this}scale(A,e){return this.premultiply(wg.makeScale(A,e)),this}rotate(A){return this.premultiply(wg.makeRotation(-A)),this}translate(A,e){return this.premultiply(wg.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},wg=new Ue;function oo(D){for(let A=D.length-1;A>=0;--A)if(D[A]>=65535)return!0;return!1}function wn(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function Ma(){let D=wn("canvas");return D.style.display="block",D}var VI={};function js(D){D in VI||(VI[D]=!0,console.warn(D))}function ca(D,A,e){return new Promise(function(t,i){function s(){switch(D.clientWaitSync(A,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:i();break;case D.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function Ea(D){let A=D.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function za(D){let A=D.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var ZI=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),JI=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _M(){let D={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(i,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===nt&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===nt&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?ww:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,n){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return D.define({[pt]:{primaries:A,whitePoint:t,transfer:ww,toXYZ:ZI,fromXYZ:JI,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:A,whitePoint:t,transfer:nt,toXYZ:ZI,fromXYZ:JI,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),D}var ke=_M();function oi(D){return D<.04045?D*.0773993808:Math.pow(D*.9478672986+.0521327014,2.4)}function Dn(D){return D<.0031308?D*12.92:1.055*Math.pow(D,.41666)-.055}var Ys,sP=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Ys===void 0&&(Ys=wn("canvas")),Ys.width=A.width,Ys.height=A.height;let t=Ys.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=Ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=wn("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let i=t.getImageData(0,0,A.width,A.height),s=i.data;for(let n=0;n<s.length;n++)s[n]=oi(s[n]/255)*255;return t.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(oi(e[t]/255)*255):e[t]=oi(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},$M=0,Pw=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=ED(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let n=0,w=i.length;n<w;n++)i[n].isDataTexture?s.push(Cg(i[n].image)):s.push(Cg(i[n]))}else s=Cg(i);t.url=s}return e||(A.images[this.uuid]=t),t}};function Cg(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap?sP.getDataURL(D):D.data?{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ac=0,xt=class D extends VD{constructor(A=D.DEFAULT_IMAGE,e=D.DEFAULT_MAPPING,t=HD,i=HD,s=Xt,n=bD,w=_t,C=TD,P=D.DEFAULT_ANISOTROPY,o=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ac++}),this.uuid=ED(),this.name="",this.source=new Pw(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=n,this.anisotropy=P,this.format=w,this.internalFormat=null,this.type=C,this.offset=new fA(0,0),this.repeat=new fA(1,1),this.center=new fA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==qg)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Pt:A.x=A.x-Math.floor(A.x);break;case HD:A.x=A.x<0?0:1;break;case nn:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Pt:A.y=A.y-Math.floor(A.y);break;case HD:A.y=A.y<0?0:1;break;case nn:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=qg;xt.DEFAULT_ANISOTROPY=1;var it=class D{constructor(A=0,e=0,t=0,i=1){D.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,i){return this.x=A,this.y=e,this.z=t,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=this.w,n=A.elements;return this.x=n[0]*e+n[4]*t+n[8]*i+n[12]*s,this.y=n[1]*e+n[5]*t+n[9]*i+n[13]*s,this.z=n[2]*e+n[6]*t+n[10]*i+n[14]*s,this.w=n[3]*e+n[7]*t+n[11]*i+n[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,i,s,C=A.elements,P=C[0],o=C[4],g=C[8],B=C[1],I=C[5],r=C[9],z=C[2],c=C[6],a=C[10];if(Math.abs(o-B)<.01&&Math.abs(g-z)<.01&&Math.abs(r-c)<.01){if(Math.abs(o+B)<.1&&Math.abs(g+z)<.1&&Math.abs(r+c)<.1&&Math.abs(P+I+a-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(P+1)/2,E=(I+1)/2,O=(a+1)/2,f=(o+B)/4,v=(g+z)/4,h=(r+c)/4;return T>E&&T>O?T<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(T),i=f/t,s=v/t):E>O?E<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),t=f/i,s=h/i):O<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(O),t=v/s,i=h/s),this.set(t,i,s,e),this}let l=Math.sqrt((c-r)*(c-r)+(g-z)*(g-z)+(B-o)*(B-o));return Math.abs(l)<.001&&(l=1),this.x=(c-r)/l,this.y=(g-z)/l,this.z=(B-o)/l,this.w=Math.acos((P+I+a-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this.z=Fe(this.z,A.z,e.z),this.w=Fe(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this.z=Fe(this.z,A,e),this.w=Fe(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nP=class extends VD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new it(0,0,A,e),this.scissorTest=!1,this.viewport=new it(0,0,A,e);let i={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new xt(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let n=t.count;for(let w=0;w<n;w++)this.textures[w]=s.clone(),this.textures[w].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,i=A.textures.length;t<i;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new Pw(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dt=class extends nP{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},Bw=class extends xt{constructor(A=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=HD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var wP=class extends xt{constructor(A=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=HD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(A=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=i}static slerpFlat(A,e,t,i,s,n,w){let C=t[i+0],P=t[i+1],o=t[i+2],g=t[i+3],B=s[n+0],I=s[n+1],r=s[n+2],z=s[n+3];if(w===0){A[e+0]=C,A[e+1]=P,A[e+2]=o,A[e+3]=g;return}if(w===1){A[e+0]=B,A[e+1]=I,A[e+2]=r,A[e+3]=z;return}if(g!==z||C!==B||P!==I||o!==r){let c=1-w,a=C*B+P*I+o*r+g*z,l=a>=0?1:-1,T=1-a*a;if(T>Number.EPSILON){let O=Math.sqrt(T),f=Math.atan2(O,a*l);c=Math.sin(c*f)/O,w=Math.sin(w*f)/O}let E=w*l;if(C=C*c+B*E,P=P*c+I*E,o=o*c+r*E,g=g*c+z*E,c===1-w){let O=1/Math.sqrt(C*C+P*P+o*o+g*g);C*=O,P*=O,o*=O,g*=O}}A[e]=C,A[e+1]=P,A[e+2]=o,A[e+3]=g}static multiplyQuaternionsFlat(A,e,t,i,s,n){let w=t[i],C=t[i+1],P=t[i+2],o=t[i+3],g=s[n],B=s[n+1],I=s[n+2],r=s[n+3];return A[e]=w*r+o*g+C*I-P*B,A[e+1]=C*r+o*B+P*g-w*I,A[e+2]=P*r+o*I+w*B-C*g,A[e+3]=o*r-w*g-C*B-P*I,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,i){return this._x=A,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,i=A._y,s=A._z,n=A._order,w=Math.cos,C=Math.sin,P=w(t/2),o=w(i/2),g=w(s/2),B=C(t/2),I=C(i/2),r=C(s/2);switch(n){case"XYZ":this._x=B*o*g+P*I*r,this._y=P*I*g-B*o*r,this._z=P*o*r+B*I*g,this._w=P*o*g-B*I*r;break;case"YXZ":this._x=B*o*g+P*I*r,this._y=P*I*g-B*o*r,this._z=P*o*r-B*I*g,this._w=P*o*g+B*I*r;break;case"ZXY":this._x=B*o*g-P*I*r,this._y=P*I*g+B*o*r,this._z=P*o*r+B*I*g,this._w=P*o*g-B*I*r;break;case"ZYX":this._x=B*o*g-P*I*r,this._y=P*I*g+B*o*r,this._z=P*o*r-B*I*g,this._w=P*o*g+B*I*r;break;case"YZX":this._x=B*o*g+P*I*r,this._y=P*I*g+B*o*r,this._z=P*o*r-B*I*g,this._w=P*o*g-B*I*r;break;case"XZY":this._x=B*o*g-P*I*r,this._y=P*I*g-B*o*r,this._z=P*o*r+B*I*g,this._w=P*o*g+B*I*r;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,i=Math.sin(t);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],i=e[4],s=e[8],n=e[1],w=e[5],C=e[9],P=e[2],o=e[6],g=e[10],B=t+w+g;if(B>0){let I=.5/Math.sqrt(B+1);this._w=.25/I,this._x=(o-C)*I,this._y=(s-P)*I,this._z=(n-i)*I}else if(t>w&&t>g){let I=2*Math.sqrt(1+t-w-g);this._w=(o-C)/I,this._x=.25*I,this._y=(i+n)/I,this._z=(s+P)/I}else if(w>g){let I=2*Math.sqrt(1+w-t-g);this._w=(s-P)/I,this._x=(i+n)/I,this._y=.25*I,this._z=(C+o)/I}else{let I=2*Math.sqrt(1+g-t-w);this._w=(n-i)/I,this._x=(s+P)/I,this._y=(C+o)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(Fe(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,i=A._y,s=A._z,n=A._w,w=e._x,C=e._y,P=e._z,o=e._w;return this._x=t*o+n*w+i*P-s*C,this._y=i*o+n*C+s*w-t*P,this._z=s*o+n*P+t*C-i*w,this._w=n*o-t*w-i*C-s*P,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,i=this._y,s=this._z,n=this._w,w=n*A._w+t*A._x+i*A._y+s*A._z;if(w<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,w=-w):this.copy(A),w>=1)return this._w=n,this._x=t,this._y=i,this._z=s,this;let C=1-w*w;if(C<=Number.EPSILON){let I=1-e;return this._w=I*n+e*this._w,this._x=I*t+e*this._x,this._y=I*i+e*this._y,this._z=I*s+e*this._z,this.normalize(),this}let P=Math.sqrt(C),o=Math.atan2(P,w),g=Math.sin((1-e)*o)/P,B=Math.sin(e*o)/P;return this._w=n*g+this._w*B,this._x=t*g+this._x*B,this._y=i*g+this._y*B,this._z=s*g+this._z*B,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class D{constructor(A=0,e=0,t=0){D.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(KI.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(KI.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*i,this.y=s[1]*e+s[4]*t+s[7]*i,this.z=s[2]*e+s[5]*t+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=A.elements,n=1/(s[3]*e+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*i+s[12])*n,this.y=(s[1]*e+s[5]*t+s[9]*i+s[13])*n,this.z=(s[2]*e+s[6]*t+s[10]*i+s[14])*n,this}applyQuaternion(A){let e=this.x,t=this.y,i=this.z,s=A.x,n=A.y,w=A.z,C=A.w,P=2*(n*i-w*t),o=2*(w*e-s*i),g=2*(s*t-n*e);return this.x=e+C*P+n*g-w*o,this.y=t+C*o+w*P-s*g,this.z=i+C*g+s*o-n*P,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*i,this.y=s[1]*e+s[5]*t+s[9]*i,this.z=s[2]*e+s[6]*t+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this.z=Fe(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this.z=Fe(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,i=A.y,s=A.z,n=e.x,w=e.y,C=e.z;return this.x=i*C-s*w,this.y=s*n-t*C,this.z=t*w-i*n,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return Pg.copy(this).projectOnVector(A),this.sub(Pg)}reflect(A){return this.sub(Pg.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Fe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,i=this.z-A.z;return e*e+t*t+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let i=Math.sin(e)*A;return this.x=i*Math.sin(t),this.y=Math.cos(e)*A,this.z=i*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pg=new K,KI=new Ot,Ft=class{constructor(A=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(mD.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(mD.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=mD.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let n=0,w=s.count;n<w;n++)A.isMesh===!0?A.getVertexPosition(n,mD):mD.fromBufferAttribute(s,n),mD.applyMatrix4(A.matrixWorld),this.expandByPoint(mD);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),vC.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),vC.copy(t.boundingBox)),vC.applyMatrix4(A.matrixWorld),this.union(vC)}let i=A.children;for(let s=0,n=i.length;s<n;s++)this.expandByObject(i[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,mD),mD.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(Vn),uC.subVectors(this.max,Vn),ps.subVectors(A.a,Vn),Fs.subVectors(A.b,Vn),Ss.subVectors(A.c,Vn),hi.subVectors(Fs,ps),Oi.subVectors(Ss,Fs),qi.subVectors(ps,Ss);let e=[0,-hi.z,hi.y,0,-Oi.z,Oi.y,0,-qi.z,qi.y,hi.z,0,-hi.x,Oi.z,0,-Oi.x,qi.z,0,-qi.x,-hi.y,hi.x,0,-Oi.y,Oi.x,0,-qi.y,qi.x,0];return!Bg(e,ps,Fs,Ss,uC)||(e=[1,0,0,0,1,0,0,0,1],!Bg(e,ps,Fs,Ss,uC))?!1:(hC.crossVectors(hi,Oi),e=[hC.x,hC.y,hC.z],Bg(e,ps,Fs,Ss,uC))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,mD).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(mD).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(ii),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},ii=[new K,new K,new K,new K,new K,new K,new K,new K],mD=new K,vC=new Ft,ps=new K,Fs=new K,Ss=new K,hi=new K,Oi=new K,qi=new K,Vn=new K,uC=new K,hC=new K,_i=new K;function Bg(D,A,e,t,i){for(let s=0,n=D.length-3;s<=n;s+=3){_i.fromArray(D,s);let w=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),C=A.dot(_i),P=e.dot(_i),o=t.dot(_i);if(Math.max(-Math.max(C,P,o),Math.min(C,P,o))>w)return!1}return!0}var ec=new Ft,Zn=new K,gg=new K,iD=class{constructor(A=new K,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):ec.setFromPoints(A).getCenter(t);let i=0;for(let s=0,n=A.length;s<n;s++)i=Math.max(i,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Zn.subVectors(A,this.center);let e=Zn.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(Zn,i/t),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(gg.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Zn.copy(A.center).add(gg)),this.expandByPoint(Zn.copy(A.center).sub(gg))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new K,og=new K,OC=new K,fi=new K,Ig=new K,fC=new K,rg=new K,xi=class{constructor(A=new K,e=new K(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,si)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=si.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(A))}distanceSqToSegment(A,e,t,i){og.copy(A).add(e).multiplyScalar(.5),OC.copy(e).sub(A).normalize(),fi.copy(this.origin).sub(og);let s=A.distanceTo(e)*.5,n=-this.direction.dot(OC),w=fi.dot(this.direction),C=-fi.dot(OC),P=fi.lengthSq(),o=Math.abs(1-n*n),g,B,I,r;if(o>0)if(g=n*C-w,B=n*w-C,r=s*o,g>=0)if(B>=-r)if(B<=r){let z=1/o;g*=z,B*=z,I=g*(g+n*B+2*w)+B*(n*g+B+2*C)+P}else B=s,g=Math.max(0,-(n*B+w)),I=-g*g+B*(B+2*C)+P;else B=-s,g=Math.max(0,-(n*B+w)),I=-g*g+B*(B+2*C)+P;else B<=-r?(g=Math.max(0,-(-n*s+w)),B=g>0?-s:Math.min(Math.max(-s,-C),s),I=-g*g+B*(B+2*C)+P):B<=r?(g=0,B=Math.min(Math.max(-s,-C),s),I=B*(B+2*C)+P):(g=Math.max(0,-(n*s+w)),B=g>0?s:Math.min(Math.max(-s,-C),s),I=-g*g+B*(B+2*C)+P);else B=n>0?-s:s,g=Math.max(0,-(n*B+w)),I=-g*g+B*(B+2*C)+P;return t&&t.copy(this.origin).addScaledVector(this.direction,g),i&&i.copy(og).addScaledVector(OC,B),I}intersectSphere(A,e){si.subVectors(A.center,this.origin);let t=si.dot(this.direction),i=si.dot(si)-t*t,s=A.radius*A.radius;if(i>s)return null;let n=Math.sqrt(s-i),w=t-n,C=t+n;return C<0?null:w<0?this.at(C,e):this.at(w,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,i,s,n,w,C,P=1/this.direction.x,o=1/this.direction.y,g=1/this.direction.z,B=this.origin;return P>=0?(t=(A.min.x-B.x)*P,i=(A.max.x-B.x)*P):(t=(A.max.x-B.x)*P,i=(A.min.x-B.x)*P),o>=0?(s=(A.min.y-B.y)*o,n=(A.max.y-B.y)*o):(s=(A.max.y-B.y)*o,n=(A.min.y-B.y)*o),t>n||s>i||((s>t||isNaN(t))&&(t=s),(n<i||isNaN(i))&&(i=n),g>=0?(w=(A.min.z-B.z)*g,C=(A.max.z-B.z)*g):(w=(A.max.z-B.z)*g,C=(A.min.z-B.z)*g),t>C||w>i)||((w>t||t!==t)&&(t=w),(C<i||i!==i)&&(i=C),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(A){return this.intersectBox(A,si)!==null}intersectTriangle(A,e,t,i,s){Ig.subVectors(e,A),fC.subVectors(t,A),rg.crossVectors(Ig,fC);let n=this.direction.dot(rg),w;if(n>0){if(i)return null;w=1}else if(n<0)w=-1,n=-n;else return null;fi.subVectors(this.origin,A);let C=w*this.direction.dot(fC.crossVectors(fi,fC));if(C<0)return null;let P=w*this.direction.dot(Ig.cross(fi));if(P<0||C+P>n)return null;let o=-w*fi.dot(rg);return o<0?null:this.at(o/n,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class D{constructor(A,e,t,i,s,n,w,C,P,o,g,B,I,r,z,c){D.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,n,w,C,P,o,g,B,I,r,z,c)}set(A,e,t,i,s,n,w,C,P,o,g,B,I,r,z,c){let a=this.elements;return a[0]=A,a[4]=e,a[8]=t,a[12]=i,a[1]=s,a[5]=n,a[9]=w,a[13]=C,a[2]=P,a[6]=o,a[10]=g,a[14]=B,a[3]=I,a[7]=r,a[11]=z,a[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new D().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,i=1/Hs.setFromMatrixColumn(A,0).length(),s=1/Hs.setFromMatrixColumn(A,1).length(),n=1/Hs.setFromMatrixColumn(A,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,i=A.y,s=A.z,n=Math.cos(t),w=Math.sin(t),C=Math.cos(i),P=Math.sin(i),o=Math.cos(s),g=Math.sin(s);if(A.order==="XYZ"){let B=n*o,I=n*g,r=w*o,z=w*g;e[0]=C*o,e[4]=-C*g,e[8]=P,e[1]=I+r*P,e[5]=B-z*P,e[9]=-w*C,e[2]=z-B*P,e[6]=r+I*P,e[10]=n*C}else if(A.order==="YXZ"){let B=C*o,I=C*g,r=P*o,z=P*g;e[0]=B+z*w,e[4]=r*w-I,e[8]=n*P,e[1]=n*g,e[5]=n*o,e[9]=-w,e[2]=I*w-r,e[6]=z+B*w,e[10]=n*C}else if(A.order==="ZXY"){let B=C*o,I=C*g,r=P*o,z=P*g;e[0]=B-z*w,e[4]=-n*g,e[8]=r+I*w,e[1]=I+r*w,e[5]=n*o,e[9]=z-B*w,e[2]=-n*P,e[6]=w,e[10]=n*C}else if(A.order==="ZYX"){let B=n*o,I=n*g,r=w*o,z=w*g;e[0]=C*o,e[4]=r*P-I,e[8]=B*P+z,e[1]=C*g,e[5]=z*P+B,e[9]=I*P-r,e[2]=-P,e[6]=w*C,e[10]=n*C}else if(A.order==="YZX"){let B=n*C,I=n*P,r=w*C,z=w*P;e[0]=C*o,e[4]=z-B*g,e[8]=r*g+I,e[1]=g,e[5]=n*o,e[9]=-w*o,e[2]=-P*o,e[6]=I*g+r,e[10]=B-z*g}else if(A.order==="XZY"){let B=n*C,I=n*P,r=w*C,z=w*P;e[0]=C*o,e[4]=-g,e[8]=P*o,e[1]=B*g+z,e[5]=n*o,e[9]=I*g-r,e[2]=r*g-I,e[6]=w*o,e[10]=z*g+B}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(tc,A,Dc)}lookAt(A,e,t){let i=this.elements;return CD.subVectors(A,e),CD.lengthSq()===0&&(CD.z=1),CD.normalize(),mi.crossVectors(t,CD),mi.lengthSq()===0&&(Math.abs(t.z)===1?CD.x+=1e-4:CD.z+=1e-4,CD.normalize(),mi.crossVectors(t,CD)),mi.normalize(),mC.crossVectors(CD,mi),i[0]=mi.x,i[4]=mC.x,i[8]=CD.x,i[1]=mi.y,i[5]=mC.y,i[9]=CD.y,i[2]=mi.z,i[6]=mC.z,i[10]=CD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,n=t[0],w=t[4],C=t[8],P=t[12],o=t[1],g=t[5],B=t[9],I=t[13],r=t[2],z=t[6],c=t[10],a=t[14],l=t[3],T=t[7],E=t[11],O=t[15],f=i[0],v=i[4],h=i[8],j=i[12],d=i[1],m=i[5],F=i[9],X=i[13],iA=i[2],oA=i[6],gA=i[10],sA=i[14],AA=i[3],CA=i[7],jA=i[11],VA=i[15];return s[0]=n*f+w*d+C*iA+P*AA,s[4]=n*v+w*m+C*oA+P*CA,s[8]=n*h+w*F+C*gA+P*jA,s[12]=n*j+w*X+C*sA+P*VA,s[1]=o*f+g*d+B*iA+I*AA,s[5]=o*v+g*m+B*oA+I*CA,s[9]=o*h+g*F+B*gA+I*jA,s[13]=o*j+g*X+B*sA+I*VA,s[2]=r*f+z*d+c*iA+a*AA,s[6]=r*v+z*m+c*oA+a*CA,s[10]=r*h+z*F+c*gA+a*jA,s[14]=r*j+z*X+c*sA+a*VA,s[3]=l*f+T*d+E*iA+O*AA,s[7]=l*v+T*m+E*oA+O*CA,s[11]=l*h+T*F+E*gA+O*jA,s[15]=l*j+T*X+E*sA+O*VA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],i=A[8],s=A[12],n=A[1],w=A[5],C=A[9],P=A[13],o=A[2],g=A[6],B=A[10],I=A[14],r=A[3],z=A[7],c=A[11],a=A[15];return r*(+s*C*g-i*P*g-s*w*B+t*P*B+i*w*I-t*C*I)+z*(+e*C*I-e*P*B+s*n*B-i*n*I+i*P*o-s*C*o)+c*(+e*P*g-e*w*I-s*n*g+t*n*I+s*w*o-t*P*o)+a*(-i*w*o-e*C*g+e*w*B+i*n*g-t*n*B+t*C*o)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],o=A[8],g=A[9],B=A[10],I=A[11],r=A[12],z=A[13],c=A[14],a=A[15],l=g*c*P-z*B*P+z*C*I-w*c*I-g*C*a+w*B*a,T=r*B*P-o*c*P-r*C*I+n*c*I+o*C*a-n*B*a,E=o*z*P-r*g*P+r*w*I-n*z*I-o*w*a+n*g*a,O=r*g*C-o*z*C-r*w*B+n*z*B+o*w*c-n*g*c,f=e*l+t*T+i*E+s*O;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/f;return A[0]=l*v,A[1]=(z*B*s-g*c*s-z*i*I+t*c*I+g*i*a-t*B*a)*v,A[2]=(w*c*s-z*C*s+z*i*P-t*c*P-w*i*a+t*C*a)*v,A[3]=(g*C*s-w*B*s-g*i*P+t*B*P+w*i*I-t*C*I)*v,A[4]=T*v,A[5]=(o*c*s-r*B*s+r*i*I-e*c*I-o*i*a+e*B*a)*v,A[6]=(r*C*s-n*c*s-r*i*P+e*c*P+n*i*a-e*C*a)*v,A[7]=(n*B*s-o*C*s+o*i*P-e*B*P-n*i*I+e*C*I)*v,A[8]=E*v,A[9]=(r*g*s-o*z*s-r*t*I+e*z*I+o*t*a-e*g*a)*v,A[10]=(n*z*s-r*w*s+r*t*P-e*z*P-n*t*a+e*w*a)*v,A[11]=(o*w*s-n*g*s-o*t*P+e*g*P+n*t*I-e*w*I)*v,A[12]=O*v,A[13]=(o*z*i-r*g*i+r*t*B-e*z*B-o*t*c+e*g*c)*v,A[14]=(r*w*i-n*z*i-r*t*C+e*z*C+n*t*c-e*w*c)*v,A[15]=(n*g*i-o*w*i+o*t*C-e*g*C-n*t*B+e*w*B)*v,this}scale(A){let e=this.elements,t=A.x,i=A.y,s=A.z;return e[0]*=t,e[4]*=i,e[8]*=s,e[1]*=t,e[5]*=i,e[9]*=s,e[2]*=t,e[6]*=i,e[10]*=s,e[3]*=t,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),i=Math.sin(e),s=1-t,n=A.x,w=A.y,C=A.z,P=s*n,o=s*w;return this.set(P*n+t,P*w-i*C,P*C+i*w,0,P*w+i*C,o*w+t,o*C-i*n,0,P*C-i*w,o*C+i*n,s*C*C+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,i,s,n){return this.set(1,t,s,0,A,1,n,0,e,i,1,0,0,0,0,1),this}compose(A,e,t){let i=this.elements,s=e._x,n=e._y,w=e._z,C=e._w,P=s+s,o=n+n,g=w+w,B=s*P,I=s*o,r=s*g,z=n*o,c=n*g,a=w*g,l=C*P,T=C*o,E=C*g,O=t.x,f=t.y,v=t.z;return i[0]=(1-(z+a))*O,i[1]=(I+E)*O,i[2]=(r-T)*O,i[3]=0,i[4]=(I-E)*f,i[5]=(1-(B+a))*f,i[6]=(c+l)*f,i[7]=0,i[8]=(r+T)*v,i[9]=(c-l)*v,i[10]=(1-(B+z))*v,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,t){let i=this.elements,s=Hs.set(i[0],i[1],i[2]).length(),n=Hs.set(i[4],i[5],i[6]).length(),w=Hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],GD.copy(this);let P=1/s,o=1/n,g=1/w;return GD.elements[0]*=P,GD.elements[1]*=P,GD.elements[2]*=P,GD.elements[4]*=o,GD.elements[5]*=o,GD.elements[6]*=o,GD.elements[8]*=g,GD.elements[9]*=g,GD.elements[10]*=g,e.setFromRotationMatrix(GD),t.x=s,t.y=n,t.z=w,this}makePerspective(A,e,t,i,s,n,w=kD){let C=this.elements,P=2*s/(e-A),o=2*s/(t-i),g=(e+A)/(e-A),B=(t+i)/(t-i),I,r;if(w===kD)I=-(n+s)/(n-s),r=-2*n*s/(n-s);else if(w===Cw)I=-n/(n-s),r=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+w);return C[0]=P,C[4]=0,C[8]=g,C[12]=0,C[1]=0,C[5]=o,C[9]=B,C[13]=0,C[2]=0,C[6]=0,C[10]=I,C[14]=r,C[3]=0,C[7]=0,C[11]=-1,C[15]=0,this}makeOrthographic(A,e,t,i,s,n,w=kD){let C=this.elements,P=1/(e-A),o=1/(t-i),g=1/(n-s),B=(e+A)*P,I=(t+i)*o,r,z;if(w===kD)r=(n+s)*g,z=-2*g;else if(w===Cw)r=s*g,z=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+w);return C[0]=2*P,C[4]=0,C[8]=0,C[12]=-B,C[1]=0,C[5]=2*o,C[9]=0,C[13]=-I,C[2]=0,C[6]=0,C[10]=z,C[14]=-r,C[3]=0,C[7]=0,C[11]=0,C[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},Hs=new K,GD=new le,tc=new K(0,0,0),Dc=new K(1,1,1),mi=new K,mC=new K,CD=new K,XI=new le,WI=new Ot,LD=class D{constructor(A=0,e=0,t=0,i=D.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,i=this._order){return this._x=A,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let i=A.elements,s=i[0],n=i[4],w=i[8],C=i[1],P=i[5],o=i[9],g=i[2],B=i[6],I=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(-o,I),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(B,P),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(w,I),this._z=Math.atan2(C,P)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(B,-1,1)),Math.abs(B)<.9999999?(this._y=Math.atan2(-g,I),this._z=Math.atan2(-n,P)):(this._y=0,this._z=Math.atan2(C,s));break;case"ZYX":this._y=Math.asin(-Fe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(B,I),this._z=Math.atan2(C,s)):(this._x=0,this._z=Math.atan2(-n,P));break;case"YZX":this._z=Math.asin(Fe(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(-o,P),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(w,I));break;case"XZY":this._z=Math.asin(-Fe(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(B,P),this._y=Math.atan2(w,s)):(this._x=Math.atan2(-o,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return XI.makeRotationFromQuaternion(A),this.setFromRotationMatrix(XI,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return WI.setFromEuler(this),this.setFromQuaternion(WI,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};LD.DEFAULT_ORDER="XYZ";var Cn=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},ic=0,qI=new K,ks=new Ot,ni=new le,GC=new K,Jn=new K,sc=new K,nc=new Ot,_I=new K(1,0,0),$I=new K(0,1,0),Ar=new K(0,0,1),er={type:"added"},wc={type:"removed"},Vs={type:"childadded",child:null},ag={type:"childremoved",child:null},wt=class D extends VD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=ED(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=D.DEFAULT_UP.clone();let A=new K,e=new LD,t=new Ot,i=new K(1,1,1);function s(){t.setFromEuler(e,!1)}function n(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new Ue}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=D.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return ks.setFromAxisAngle(A,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(A,e){return ks.setFromAxisAngle(A,e),this.quaternion.premultiply(ks),this}rotateX(A){return this.rotateOnAxis(_I,A)}rotateY(A){return this.rotateOnAxis($I,A)}rotateZ(A){return this.rotateOnAxis(Ar,A)}translateOnAxis(A,e){return qI.copy(A).applyQuaternion(this.quaternion),this.position.add(qI.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(_I,A)}translateY(A){return this.translateOnAxis($I,A)}translateZ(A){return this.translateOnAxis(Ar,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?GC.copy(A):GC.set(A,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Jn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Jn,GC,this.up):ni.lookAt(GC,Jn,this.up),this.quaternion.setFromRotationMatrix(ni),i&&(ni.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(ni),this.quaternion.premultiply(ks.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(er),Vs.child=A,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(wc),ag.child=A,this.dispatchEvent(ag),ag.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),ni.multiply(A.parent.matrixWorld)),A.applyMatrix4(ni),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(er),Vs.child=A,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let n=this.children[t].getObjectByProperty(A,e);if(n!==void 0)return n}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,A,sc),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jn,nc,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(w=>({boxInitialized:w.boxInitialized,boxMin:w.box.min.toArray(),boxMax:w.box.max.toArray(),sphereInitialized:w.sphereInitialized,sphereRadius:w.sphere.radius,sphereCenter:w.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(w,C){return w[C.uuid]===void 0&&(w[C.uuid]=C.toJSON(A)),C.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let w=this.geometry.parameters;if(w!==void 0&&w.shapes!==void 0){let C=w.shapes;if(Array.isArray(C))for(let P=0,o=C.length;P<o;P++){let g=C[P];s(A.shapes,g)}else s(A.shapes,C)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let w=[];for(let C=0,P=this.material.length;C<P;C++)w.push(s(A.materials,this.material[C]));i.material=w}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let w=0;w<this.children.length;w++)i.children.push(this.children[w].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let w=0;w<this.animations.length;w++){let C=this.animations[w];i.animations.push(s(A.animations,C))}}if(e){let w=n(A.geometries),C=n(A.materials),P=n(A.textures),o=n(A.images),g=n(A.shapes),B=n(A.skeletons),I=n(A.animations),r=n(A.nodes);w.length>0&&(t.geometries=w),C.length>0&&(t.materials=C),P.length>0&&(t.textures=P),o.length>0&&(t.images=o),g.length>0&&(t.shapes=g),B.length>0&&(t.skeletons=B),I.length>0&&(t.animations=I),r.length>0&&(t.nodes=r)}return t.object=i,t;function n(w){let C=[];for(let P in w){let o=w[P];delete o.metadata,C.push(o)}return C}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let i=A.children[t];this.add(i.clone())}return this}};wt.DEFAULT_UP=new K(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var UD=new K,wi=new K,Mg=new K,Ci=new K,Zs=new K,Js=new K,tr=new K,cg=new K,Eg=new K,zg=new K,Tg=new it,Qg=new it,lg=new it,Bi=class D{constructor(A=new K,e=new K,t=new K){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,i){i.subVectors(t,e),UD.subVectors(A,e),i.cross(UD);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,e,t,i,s){UD.subVectors(i,e),wi.subVectors(t,e),Mg.subVectors(A,e);let n=UD.dot(UD),w=UD.dot(wi),C=UD.dot(Mg),P=wi.dot(wi),o=wi.dot(Mg),g=n*P-w*w;if(g===0)return s.set(0,0,0),null;let B=1/g,I=(P*C-w*o)*B,r=(n*o-w*C)*B;return s.set(1-I-r,r,I)}static containsPoint(A,e,t,i){return this.getBarycoord(A,e,t,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(A,e,t,i,s,n,w,C){return this.getBarycoord(A,e,t,i,Ci)===null?(C.x=0,C.y=0,"z"in C&&(C.z=0),"w"in C&&(C.w=0),null):(C.setScalar(0),C.addScaledVector(s,Ci.x),C.addScaledVector(n,Ci.y),C.addScaledVector(w,Ci.z),C)}static getInterpolatedAttribute(A,e,t,i,s,n){return Tg.setScalar(0),Qg.setScalar(0),lg.setScalar(0),Tg.fromBufferAttribute(A,e),Qg.fromBufferAttribute(A,t),lg.fromBufferAttribute(A,i),n.setScalar(0),n.addScaledVector(Tg,s.x),n.addScaledVector(Qg,s.y),n.addScaledVector(lg,s.z),n}static isFrontFacing(A,e,t,i){return UD.subVectors(t,e),wi.subVectors(A,e),UD.cross(wi).dot(i)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,i){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,t,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return UD.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),UD.cross(wi).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return D.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return D.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,i,s){return D.getInterpolation(A,this.a,this.b,this.c,e,t,i,s)}containsPoint(A){return D.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return D.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,i=this.b,s=this.c,n,w;Zs.subVectors(i,t),Js.subVectors(s,t),cg.subVectors(A,t);let C=Zs.dot(cg),P=Js.dot(cg);if(C<=0&&P<=0)return e.copy(t);Eg.subVectors(A,i);let o=Zs.dot(Eg),g=Js.dot(Eg);if(o>=0&&g<=o)return e.copy(i);let B=C*g-o*P;if(B<=0&&C>=0&&o<=0)return n=C/(C-o),e.copy(t).addScaledVector(Zs,n);zg.subVectors(A,s);let I=Zs.dot(zg),r=Js.dot(zg);if(r>=0&&I<=r)return e.copy(s);let z=I*P-C*r;if(z<=0&&P>=0&&r<=0)return w=P/(P-r),e.copy(t).addScaledVector(Js,w);let c=o*r-I*g;if(c<=0&&g-o>=0&&I-r>=0)return tr.subVectors(s,i),w=(g-o)/(g-o+(I-r)),e.copy(i).addScaledVector(tr,w);let a=1/(c+z+B);return n=z*a,w=B*a,e.copy(t).addScaledVector(Zs,n).addScaledVector(Js,w)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ta={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},UC={h:0,s:0,l:0};function jg(D,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?D+(A-D)*6*e:e<1/2?A:e<2/3?D+(A-D)*6*(2/3-e):D}var Ae=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=Pe){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(A,e,t,i=ke.workingColorSpace){return this.r=A,this.g=e,this.b=t,ke.toWorkingColorSpace(this,i),this}setHSL(A,e,t,i=ke.workingColorSpace){if(A=Bo(A,1),e=Fe(e,0,1),t=Fe(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,n=2*t-s;this.r=jg(n,s,A+1/3),this.g=jg(n,s,A),this.b=jg(n,s,A-1/3)}return ke.toWorkingColorSpace(this,i),this}setStyle(A,e=Pe){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,n=i[1],w=i[2];switch(n){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],n=s.length;if(n===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=Pe){let t=Ta[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=oi(A.r),this.g=oi(A.g),this.b=oi(A.b),this}copyLinearToSRGB(A){return this.r=Dn(A.r),this.g=Dn(A.g),this.b=Dn(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Pe){return ke.fromWorkingColorSpace(Vt.copy(this),A),Math.round(Fe(Vt.r*255,0,255))*65536+Math.round(Fe(Vt.g*255,0,255))*256+Math.round(Fe(Vt.b*255,0,255))}getHexString(A=Pe){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=ke.workingColorSpace){ke.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b,n=Math.max(t,i,s),w=Math.min(t,i,s),C,P,o=(w+n)/2;if(w===n)C=0,P=0;else{let g=n-w;switch(P=o<=.5?g/(n+w):g/(2-n-w),n){case t:C=(i-s)/g+(i<s?6:0);break;case i:C=(s-t)/g+2;break;case s:C=(t-i)/g+4;break}C/=6}return A.h=C,A.s=P,A.l=o,A}getRGB(A,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(Vt.copy(this),e),A.r=Vt.r,A.g=Vt.g,A.b=Vt.b,A}getStyle(A=Pe){ke.fromWorkingColorSpace(Vt.copy(this),A);let e=Vt.r,t=Vt.g,i=Vt.b;return A!==Pe?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(A,e,t){return this.getHSL(Gi),this.setHSL(Gi.h+A,Gi.s+e,Gi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(Gi),A.getHSL(UC);let t=Dw(Gi.h,UC.h,e),i=Dw(Gi.s,UC.s,e),s=Dw(Gi.l,UC.l,e);return this.setHSL(t,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,i=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*i,this.g=s[1]*e+s[4]*t+s[7]*i,this.b=s[2]*e+s[5]*t+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ae;Ae.NAMES=Ta;var Cc=0,Zt=class extends VD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cc++}),this.uuid=ED(),this.name="",this.type="Material",this.blending=ss,this.side=yD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tP,this.blendDst=DP,this.blendEquation=BD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ng,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(t.blending=this.blending),this.side!==yD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==tP&&(t.blendSrc=this.blendSrc),this.blendDst!==DP&&(t.blendDst=this.blendDst),this.blendEquation!==BD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ng&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(t.stencilFail=this.stencilFail),this.stencilZFail!==es&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let n=[];for(let w in s){let C=s[w];delete C.metadata,n.push(C)}return n}if(e){let s=i(A.textures),n=i(A.images);s.length>0&&(t.textures=s),n.length>0&&(t.images=n)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Zt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new LD,this.combine=Wg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var ut=new K,xC=new fA,$e=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=iP,this.updateRanges=[],this.gpuType=QD,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=e.array[t+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)xC.fromBufferAttribute(this,e),xC.applyMatrix3(A),this.setXY(e,xC.x,xC.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyMatrix3(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyMatrix4(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyNormalMatrix(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.transformDirection(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=xD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=xD(e,this.array)),e}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=xD(e,this.array)),e}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=xD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=xD(e,this.array)),e}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,i){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==iP&&(A.usage=this.usage),A}};var gw=class extends $e{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var ow=class extends $e{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var Re=class extends $e{constructor(A,e,t){super(new Float32Array(A),e,t)}},Pc=0,cD=new le,dg=new wt,Ks=new K,PD=new Ft,Kn=new Ft,Nt=new K,Ke=class D extends VD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pc++}),this.uuid=ED(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(oo(A)?ow:gw)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ue().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return cD.makeRotationFromQuaternion(A),this.applyMatrix4(cD),this}rotateX(A){return cD.makeRotationX(A),this.applyMatrix4(cD),this}rotateY(A){return cD.makeRotationY(A),this.applyMatrix4(cD),this}rotateZ(A){return cD.makeRotationZ(A),this.applyMatrix4(cD),this}translate(A,e,t){return cD.makeTranslation(A,e,t),this.applyMatrix4(cD),this}scale(A,e,t){return cD.makeScale(A,e,t),this.applyMatrix4(cD),this}lookAt(A){return dg.lookAt(A),dg.updateMatrix(),this.applyMatrix4(dg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,s=A.length;i<s;i++){let n=A[i];t.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Re(t,3))}else{let t=Math.min(A.length,e.count);for(let i=0;i<t;i++){let s=A[i];e.setXYZ(i,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,i=e.length;t<i;t++){let s=e[t];PD.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,PD.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,PD.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(PD.min),this.boundingBox.expandByPoint(PD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new iD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(A){let t=this.boundingSphere.center;if(PD.setFromBufferAttribute(A),e)for(let s=0,n=e.length;s<n;s++){let w=e[s];Kn.setFromBufferAttribute(w),this.morphTargetsRelative?(Nt.addVectors(PD.min,Kn.min),PD.expandByPoint(Nt),Nt.addVectors(PD.max,Kn.max),PD.expandByPoint(Nt)):(PD.expandByPoint(Kn.min),PD.expandByPoint(Kn.max))}PD.getCenter(t);let i=0;for(let s=0,n=A.count;s<n;s++)Nt.fromBufferAttribute(A,s),i=Math.max(i,t.distanceToSquared(Nt));if(e)for(let s=0,n=e.length;s<n;s++){let w=e[s],C=this.morphTargetsRelative;for(let P=0,o=w.count;P<o;P++)Nt.fromBufferAttribute(w,P),C&&(Ks.fromBufferAttribute(A,P),Nt.add(Ks)),i=Math.max(i,t.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*t.count),4));let n=this.getAttribute("tangent"),w=[],C=[];for(let h=0;h<t.count;h++)w[h]=new K,C[h]=new K;let P=new K,o=new K,g=new K,B=new fA,I=new fA,r=new fA,z=new K,c=new K;function a(h,j,d){P.fromBufferAttribute(t,h),o.fromBufferAttribute(t,j),g.fromBufferAttribute(t,d),B.fromBufferAttribute(s,h),I.fromBufferAttribute(s,j),r.fromBufferAttribute(s,d),o.sub(P),g.sub(P),I.sub(B),r.sub(B);let m=1/(I.x*r.y-r.x*I.y);isFinite(m)&&(z.copy(o).multiplyScalar(r.y).addScaledVector(g,-I.y).multiplyScalar(m),c.copy(g).multiplyScalar(I.x).addScaledVector(o,-r.x).multiplyScalar(m),w[h].add(z),w[j].add(z),w[d].add(z),C[h].add(c),C[j].add(c),C[d].add(c))}let l=this.groups;l.length===0&&(l=[{start:0,count:A.count}]);for(let h=0,j=l.length;h<j;++h){let d=l[h],m=d.start,F=d.count;for(let X=m,iA=m+F;X<iA;X+=3)a(A.getX(X+0),A.getX(X+1),A.getX(X+2))}let T=new K,E=new K,O=new K,f=new K;function v(h){O.fromBufferAttribute(i,h),f.copy(O);let j=w[h];T.copy(j),T.sub(O.multiplyScalar(O.dot(j))).normalize(),E.crossVectors(f,j);let m=E.dot(C[h])<0?-1:1;n.setXYZW(h,T.x,T.y,T.z,m)}for(let h=0,j=l.length;h<j;++h){let d=l[h],m=d.start,F=d.count;for(let X=m,iA=m+F;X<iA;X+=3)v(A.getX(X+0)),v(A.getX(X+1)),v(A.getX(X+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let B=0,I=t.count;B<I;B++)t.setXYZ(B,0,0,0);let i=new K,s=new K,n=new K,w=new K,C=new K,P=new K,o=new K,g=new K;if(A)for(let B=0,I=A.count;B<I;B+=3){let r=A.getX(B+0),z=A.getX(B+1),c=A.getX(B+2);i.fromBufferAttribute(e,r),s.fromBufferAttribute(e,z),n.fromBufferAttribute(e,c),o.subVectors(n,s),g.subVectors(i,s),o.cross(g),w.fromBufferAttribute(t,r),C.fromBufferAttribute(t,z),P.fromBufferAttribute(t,c),w.add(o),C.add(o),P.add(o),t.setXYZ(r,w.x,w.y,w.z),t.setXYZ(z,C.x,C.y,C.z),t.setXYZ(c,P.x,P.y,P.z)}else for(let B=0,I=e.count;B<I;B+=3)i.fromBufferAttribute(e,B+0),s.fromBufferAttribute(e,B+1),n.fromBufferAttribute(e,B+2),o.subVectors(n,s),g.subVectors(i,s),o.cross(g),t.setXYZ(B+0,o.x,o.y,o.z),t.setXYZ(B+1,o.x,o.y,o.z),t.setXYZ(B+2,o.x,o.y,o.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Nt.fromBufferAttribute(A,e),Nt.normalize(),A.setXYZ(e,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function A(w,C){let P=w.array,o=w.itemSize,g=w.normalized,B=new P.constructor(C.length*o),I=0,r=0;for(let z=0,c=C.length;z<c;z++){w.isInterleavedBufferAttribute?I=C[z]*w.data.stride+w.offset:I=C[z]*o;for(let a=0;a<o;a++)B[r++]=P[I++]}return new $e(B,o,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new D,t=this.index.array,i=this.attributes;for(let w in i){let C=i[w],P=A(C,t);e.setAttribute(w,P)}let s=this.morphAttributes;for(let w in s){let C=[],P=s[w];for(let o=0,g=P.length;o<g;o++){let B=P[o],I=A(B,t);C.push(I)}e.morphAttributes[w]=C}e.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let w=0,C=n.length;w<C;w++){let P=n[w];e.addGroup(P.start,P.count,P.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let C=this.parameters;for(let P in C)C[P]!==void 0&&(A[P]=C[P]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let C in t){let P=t[C];A.data.attributes[C]=P.toJSON(A.data)}let i={},s=!1;for(let C in this.morphAttributes){let P=this.morphAttributes[C],o=[];for(let g=0,B=P.length;g<B;g++){let I=P[g];o.push(I.toJSON(A.data))}o.length>0&&(i[C]=o,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(A.data.groups=JSON.parse(JSON.stringify(n)));let w=this.boundingSphere;return w!==null&&(A.data.boundingSphere={center:w.center.toArray(),radius:w.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let i=A.attributes;for(let P in i){let o=i[P];this.setAttribute(P,o.clone(e))}let s=A.morphAttributes;for(let P in s){let o=[],g=s[P];for(let B=0,I=g.length;B<I;B++)o.push(g[B].clone(e));this.morphAttributes[P]=o}this.morphTargetsRelative=A.morphTargetsRelative;let n=A.groups;for(let P=0,o=n.length;P<o;P++){let g=n[P];this.addGroup(g.start,g.count,g.materialIndex)}let w=A.boundingBox;w!==null&&(this.boundingBox=w.clone());let C=A.boundingSphere;return C!==null&&(this.boundingSphere=C.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=new le,$i=new xi,yC=new iD,ir=new K,LC=new K,RC=new K,NC=new K,vg=new K,bC=new K,sr=new K,YC=new K,M=class extends wt{constructor(A=new Ke,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}getVertexPosition(A,e){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,n=t.morphTargetsRelative;e.fromBufferAttribute(i,A);let w=this.morphTargetInfluences;if(s&&w){bC.set(0,0,0);for(let C=0,P=s.length;C<P;C++){let o=w[C],g=s[C];o!==0&&(vg.fromBufferAttribute(g,A),n?bC.addScaledVector(vg,o):bC.addScaledVector(vg.sub(e),o))}e.add(bC)}return e}raycast(A,e){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),yC.copy(t.boundingSphere),yC.applyMatrix4(s),$i.copy(A.ray).recast(A.near),!(yC.containsPoint($i.origin)===!1&&($i.intersectSphere(yC,ir)===null||$i.origin.distanceToSquared(ir)>(A.far-A.near)**2))&&(Dr.copy(s).invert(),$i.copy(A.ray).applyMatrix4(Dr),!(t.boundingBox!==null&&$i.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,$i)))}_computeIntersections(A,e,t){let i,s=this.geometry,n=this.material,w=s.index,C=s.attributes.position,P=s.attributes.uv,o=s.attributes.uv1,g=s.attributes.normal,B=s.groups,I=s.drawRange;if(w!==null)if(Array.isArray(n))for(let r=0,z=B.length;r<z;r++){let c=B[r],a=n[c.materialIndex],l=Math.max(c.start,I.start),T=Math.min(w.count,Math.min(c.start+c.count,I.start+I.count));for(let E=l,O=T;E<O;E+=3){let f=w.getX(E),v=w.getX(E+1),h=w.getX(E+2);i=pC(this,a,A,t,P,o,g,f,v,h),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=c.materialIndex,e.push(i))}}else{let r=Math.max(0,I.start),z=Math.min(w.count,I.start+I.count);for(let c=r,a=z;c<a;c+=3){let l=w.getX(c),T=w.getX(c+1),E=w.getX(c+2);i=pC(this,n,A,t,P,o,g,l,T,E),i&&(i.faceIndex=Math.floor(c/3),e.push(i))}}else if(C!==void 0)if(Array.isArray(n))for(let r=0,z=B.length;r<z;r++){let c=B[r],a=n[c.materialIndex],l=Math.max(c.start,I.start),T=Math.min(C.count,Math.min(c.start+c.count,I.start+I.count));for(let E=l,O=T;E<O;E+=3){let f=E,v=E+1,h=E+2;i=pC(this,a,A,t,P,o,g,f,v,h),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=c.materialIndex,e.push(i))}}else{let r=Math.max(0,I.start),z=Math.min(C.count,I.start+I.count);for(let c=r,a=z;c<a;c+=3){let l=c,T=c+1,E=c+2;i=pC(this,n,A,t,P,o,g,l,T,E),i&&(i.faceIndex=Math.floor(c/3),e.push(i))}}}};function Bc(D,A,e,t,i,s,n,w){let C;if(A.side===bt?C=t.intersectTriangle(n,s,i,!0,w):C=t.intersectTriangle(i,s,n,A.side===yD,w),C===null)return null;YC.copy(w),YC.applyMatrix4(D.matrixWorld);let P=e.ray.origin.distanceTo(YC);return P<e.near||P>e.far?null:{distance:P,point:YC.clone(),object:D}}function pC(D,A,e,t,i,s,n,w,C,P){D.getVertexPosition(w,LC),D.getVertexPosition(C,RC),D.getVertexPosition(P,NC);let o=Bc(D,A,e,t,LC,RC,NC,sr);if(o){let g=new K;Bi.getBarycoord(sr,LC,RC,NC,g),i&&(o.uv=Bi.getInterpolatedAttribute(i,w,C,P,g,new fA)),s&&(o.uv1=Bi.getInterpolatedAttribute(s,w,C,P,g,new fA)),n&&(o.normal=Bi.getInterpolatedAttribute(n,w,C,P,g,new K),o.normal.dot(t.direction)>0&&o.normal.multiplyScalar(-1));let B={a:w,b:C,c:P,normal:new K,materialIndex:0};Bi.getNormal(LC,RC,NC,B.normal),o.face=B,o.barycoord=g}return o}var DA=class D extends Ke{constructor(A=1,e=1,t=1,i=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:i,heightSegments:s,depthSegments:n};let w=this;i=Math.floor(i),s=Math.floor(s),n=Math.floor(n);let C=[],P=[],o=[],g=[],B=0,I=0;r("z","y","x",-1,-1,t,e,A,n,s,0),r("z","y","x",1,-1,t,e,-A,n,s,1),r("x","z","y",1,1,A,t,e,i,n,2),r("x","z","y",1,-1,A,t,-e,i,n,3),r("x","y","z",1,-1,A,e,t,i,s,4),r("x","y","z",-1,-1,A,e,-t,i,s,5),this.setIndex(C),this.setAttribute("position",new Re(P,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(g,2));function r(z,c,a,l,T,E,O,f,v,h,j){let d=E/v,m=O/h,F=E/2,X=O/2,iA=f/2,oA=v+1,gA=h+1,sA=0,AA=0,CA=new K;for(let jA=0;jA<gA;jA++){let VA=jA*m-X;for(let qA=0;qA<oA;qA++){let Be=qA*d-F;CA[z]=Be*l,CA[c]=VA*T,CA[a]=iA,P.push(CA.x,CA.y,CA.z),CA[z]=0,CA[c]=0,CA[a]=f>0?1:-1,o.push(CA.x,CA.y,CA.z),g.push(qA/v),g.push(1-jA/h),sA+=1}}for(let jA=0;jA<h;jA++)for(let VA=0;VA<v;VA++){let qA=B+VA+oA*jA,Be=B+VA+oA*(jA+1),hA=B+(VA+1)+oA*(jA+1),zA=B+(VA+1)+oA*jA;C.push(qA,Be,zA),C.push(Be,hA,zA),AA+=6}w.addGroup(I,AA,j),I+=AA,B+=sA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function ds(D){let A={};for(let e in D){A[e]={};for(let t in D[e]){let i=D[e][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=i.clone():Array.isArray(i)?A[e][t]=i.slice():A[e][t]=i}}return A}function Jt(D){let A={};for(let e=0;e<D.length;e++){let t=ds(D[e]);for(let i in t)A[i]=t[i]}return A}function gc(D){let A=[];for(let e=0;e<D.length;e++)A.push(D[e].clone());return A}function Io(D){let A=D.getRenderTarget();return A===null?D.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ke.workingColorSpace}var $t={clone:ds,merge:Jt},oc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ic=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Zt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oc,this.fragmentShader=Ic,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=ds(A.uniforms),this.uniformsGroups=gc(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?e.uniforms[i]={type:"t",value:n.toJSON(A).uuid}:n&&n.isColor?e.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?e.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?e.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?e.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?e.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?e.uniforms[i]={type:"m4",value:n.toArray()}:e.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},Iw=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=kD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new K,nr=new fA,wr=new fA,ht=class extends Iw{constructor(A=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(tw*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(tw*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-A/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-A/Ui.z)}getViewSize(A,e){return this.getViewBounds(A,nr,wr),e.subVectors(wr,nr)}setViewOffset(A,e,t,i,s,n){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(tw*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,s=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let C=n.fullWidth,P=n.fullHeight;s+=n.offsetX*i/C,e-=n.offsetY*t/P,i*=n.width/C,t*=n.height/P}let w=this.filmOffset;w!==0&&(s+=A*w/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,Ws=1,CP=class extends wt{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ht(Xs,Ws,A,e);i.layers=this.layers,this.add(i);let s=new ht(Xs,Ws,A,e);s.layers=this.layers,this.add(s);let n=new ht(Xs,Ws,A,e);n.layers=this.layers,this.add(n);let w=new ht(Xs,Ws,A,e);w.layers=this.layers,this.add(w);let C=new ht(Xs,Ws,A,e);C.layers=this.layers,this.add(C);let P=new ht(Xs,Ws,A,e);P.layers=this.layers,this.add(P)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,i,s,n,w,C]=e;for(let P of e)this.remove(P);if(A===kD)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),w.up.set(0,1,0),w.lookAt(0,0,1),C.up.set(0,1,0),C.lookAt(0,0,-1);else if(A===Cw)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),w.up.set(0,-1,0),w.lookAt(0,0,1),C.up.set(0,-1,0),C.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let P of e)this.add(P),P.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,n,w,C,P,o]=this.children,g=A.getRenderTarget(),B=A.getActiveCubeFace(),I=A.getActiveMipmapLevel(),r=A.xr.enabled;A.xr.enabled=!1;let z=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,i),A.render(e,s),A.setRenderTarget(t,1,i),A.render(e,n),A.setRenderTarget(t,2,i),A.render(e,w),A.setRenderTarget(t,3,i),A.render(e,C),A.setRenderTarget(t,4,i),A.render(e,P),t.texture.generateMipmaps=z,A.setRenderTarget(t,5,i),A.render(e,o),A.setRenderTarget(g,B,I),A.xr.enabled=r,t.texture.needsPMREMUpdate=!0}},rw=class extends xt{constructor(A,e,t,i,s,n,w,C,P,o){A=A!==void 0?A:[],e=e!==void 0?e:Ts,super(A,e,t,i,s,n,w,C,P,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},PP=class extends dt{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},i=[t,t,t,t,t,t];this.texture=new rw(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xt}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new DA(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:ds(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:bt,blending:mt});s.uniforms.tEquirect.value=e;let n=new M(i,s),w=e.minFilter;return e.minFilter===bD&&(e.minFilter=Xt),new CP(1,10,this).update(A,n),e.minFilter=w,n.geometry.dispose(),n.material.dispose(),this}clear(A,e,t,i){let s=A.getRenderTarget();for(let n=0;n<6;n++)A.setRenderTarget(this,n),A.clear(e,t,i);A.setRenderTarget(s)}};var aw=class D{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new Ae(A),this.near=e,this.far=t}clone(){return new D(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pn=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new LD,this.environmentIntensity=1,this.environmentRotation=new LD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bs=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=iP,this.updateRanges=[],this.version=0,this.uuid=ED()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=e.array[t+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ED()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ED()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new K,yi=class D{constructor(A,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(A),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(A),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(A),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=xD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=xD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=xD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=xD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=xD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,i){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new D(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},gs=class extends Zt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},qs,Xn=new K,_s=new K,$s=new K,An=new fA,Wn=new fA,Qa=new le,FC=new K,qn=new K,SC=new K,Cr=new fA,ug=new fA,Pr=new fA,Mw=class extends wt{constructor(A=new gs){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new Bs(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new yi(t,3,0,!1)),qs.setAttribute("uv",new yi(t,2,3,!1))}this.geometry=qs,this.material=A,this.center=new fA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Qa.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-$s.z);let t=this.material.rotation,i,s;t!==0&&(s=Math.cos(t),i=Math.sin(t));let n=this.center;HC(FC.set(-.5,-.5,0),$s,n,_s,i,s),HC(qn.set(.5,-.5,0),$s,n,_s,i,s),HC(SC.set(.5,.5,0),$s,n,_s,i,s),Cr.set(0,0),ug.set(1,0),Pr.set(1,1);let w=A.ray.intersectTriangle(FC,qn,SC,!1,Xn);if(w===null&&(HC(qn.set(-.5,.5,0),$s,n,_s,i,s),ug.set(0,1),w=A.ray.intersectTriangle(FC,SC,qn,!1,Xn),w===null))return;let C=A.ray.origin.distanceTo(Xn);C<A.near||C>A.far||e.push({distance:C,point:Xn.clone(),uv:Bi.getInterpolation(Xn,FC,qn,SC,Cr,ug,Pr,new fA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function HC(D,A,e,t,i,s){An.subVectors(D,e).addScalar(.5).multiply(t),i!==void 0?(Wn.x=s*An.x-i*An.y,Wn.y=i*An.x+s*An.y):Wn.copy(An),D.copy(A),D.x+=Wn.x,D.y+=Wn.y,D.applyMatrix4(Qa)}var Br=new K,gr=new it,or=new it,rc=new K,Ir=new le,kC=new K,hg=new iD,rr=new le,Og=new xi,Li=class extends M{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rg,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,kC),this.boundingBox.expandByPoint(kC)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new iD),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,kC),this.boundingSphere.expandByPoint(kC)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hg.copy(this.boundingSphere),hg.applyMatrix4(i),A.ray.intersectsSphere(hg)!==!1&&(rr.copy(i).invert(),Og.copy(A.ray).applyMatrix4(rr),!(this.boundingBox!==null&&Og.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,Og)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new it,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Rg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ea?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,i=this.geometry;gr.fromBufferAttribute(i.attributes.skinIndex,A),or.fromBufferAttribute(i.attributes.skinWeight,A),Br.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let n=or.getComponent(s);if(n!==0){let w=gr.getComponent(s);Ir.multiplyMatrices(t.bones[w].matrixWorld,t.boneInverses[w]),e.addScaledVector(rc.copy(Br).applyMatrix4(Ir),n)}}return e.applyMatrix4(this.bindMatrixInverse)}},Bn=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ri=class extends xt{constructor(A=null,e=1,t=1,i,s,n,w,C,P=ft,o=ft,g,B){super(null,n,w,C,P,o,i,s,g,B),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ar=new le,ac=new le,cw=class D{constructor(A=[],e=[]){this.uuid=ED(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new le;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,n=A.length;s<n;s++){let w=A[s]?A[s].matrixWorld:ac;ar.multiplyMatrices(w,e[s]),ar.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new D(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new ri(e,A,A,_t,QD);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===A)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,i=A.bones.length;t<i;t++){let s=A.bones[t],n=e[s];n===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),n=new Bn),this.bones.push(n),this.boneInverses.push(new le().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let n=e[i];A.bones.push(n.uuid);let w=t[i];A.boneInverses.push(w.toArray())}return A}},Ri=class extends $e{constructor(A,e,t,i=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},en=new le,Mr=new le,VC=[],cr=new Ft,Mc=new le,_n=new M,$n=new iD,Wt=class extends M{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,Mc)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,en),cr.copy(A.boundingBox).applyMatrix4(en),this.boundingBox.union(cr)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new iD),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,en),$n.copy(A.boundingSphere).applyMatrix4(en),this.boundingSphere.union($n)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,n=A*s+1;for(let w=0;w<t.length;w++)t[w]=i[n+w]}raycast(A,e){let t=this.matrixWorld,i=this.count;if(_n.geometry=this.geometry,_n.material=this.material,_n.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$n.copy(this.boundingSphere),$n.applyMatrix4(t),A.ray.intersectsSphere($n)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,en),Mr.multiplyMatrices(t,en),_n.matrixWorld=Mr,_n.raycast(A,VC);for(let n=0,w=VC.length;n<w;n++){let C=VC[n];C.instanceId=s,C.object=this,e.push(C)}VC.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(i*this.count),i,this.count,KP,QD));let s=this.morphTexture.source.data.data,n=0;for(let P=0;P<t.length;P++)n+=t[P];let w=this.geometry.morphTargetsRelative?1:1-n,C=i*A;s[C]=w,s.set(t,C+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},fg=new K,cc=new K,Ec=new Ue,SD=class{constructor(A=new K(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,i){return this.normal.set(A,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let i=fg.subVectors(t,e).cross(cc.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(fg),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Ec.getNormalMatrix(A),i=this.coplanarPoint(fg).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new iD,ZC=new K,gn=class{constructor(A=new SD,e=new SD,t=new SD,i=new SD,s=new SD,n=new SD){this.planes=[A,e,t,i,s,n]}set(A,e,t,i,s,n){let w=this.planes;return w[0].copy(A),w[1].copy(e),w[2].copy(t),w[3].copy(i),w[4].copy(s),w[5].copy(n),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=kD){let t=this.planes,i=A.elements,s=i[0],n=i[1],w=i[2],C=i[3],P=i[4],o=i[5],g=i[6],B=i[7],I=i[8],r=i[9],z=i[10],c=i[11],a=i[12],l=i[13],T=i[14],E=i[15];if(t[0].setComponents(C-s,B-P,c-I,E-a).normalize(),t[1].setComponents(C+s,B+P,c+I,E+a).normalize(),t[2].setComponents(C+n,B+o,c+r,E+l).normalize(),t[3].setComponents(C-n,B-o,c-r,E-l).normalize(),t[4].setComponents(C-w,B-g,c-z,E-T).normalize(),e===kD)t[5].setComponents(C+w,B+g,c+z,E+T).normalize();else if(e===Cw)t[5].setComponents(w,g,z,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),As.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(A){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(A.matrixWorld),this.intersectsSphere(As)}intersectsSphere(A){let e=this.planes,t=A.center,i=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(ZC.x=i.normal.x>0?A.max.x:A.min.x,ZC.y=i.normal.y>0?A.max.y:A.min.y,ZC.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(ZC)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var on=class extends Zt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},BP=new K,gP=new K,Er=new le,Aw=new xi,JC=new iD,mg=new K,zr=new K,os=class extends wt{constructor(A=new Ke,e=new on){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let i=1,s=e.count;i<s;i++)BP.fromBufferAttribute(e,i-1),gP.fromBufferAttribute(e,i),t[i]=t[i-1],t[i]+=BP.distanceTo(gP);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,n=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),JC.copy(t.boundingSphere),JC.applyMatrix4(i),JC.radius+=s,A.ray.intersectsSphere(JC)===!1)return;Er.copy(i).invert(),Aw.copy(A.ray).applyMatrix4(Er);let w=s/((this.scale.x+this.scale.y+this.scale.z)/3),C=w*w,P=this.isLineSegments?2:1,o=t.index,B=t.attributes.position;if(o!==null){let I=Math.max(0,n.start),r=Math.min(o.count,n.start+n.count);for(let z=I,c=r-1;z<c;z+=P){let a=o.getX(z),l=o.getX(z+1),T=KC(this,A,Aw,C,a,l);T&&e.push(T)}if(this.isLineLoop){let z=o.getX(r-1),c=o.getX(I),a=KC(this,A,Aw,C,z,c);a&&e.push(a)}}else{let I=Math.max(0,n.start),r=Math.min(B.count,n.start+n.count);for(let z=I,c=r-1;z<c;z+=P){let a=KC(this,A,Aw,C,z,z+1);a&&e.push(a)}if(this.isLineLoop){let z=KC(this,A,Aw,C,r-1,I);z&&e.push(z)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}};function KC(D,A,e,t,i,s){let n=D.geometry.attributes.position;if(BP.fromBufferAttribute(n,i),gP.fromBufferAttribute(n,s),e.distanceSqToSegment(BP,gP,mg,zr)>t)return;mg.applyMatrix4(D.matrixWorld);let C=A.ray.origin.distanceTo(mg);if(!(C<A.near||C>A.far))return{distance:C,point:zr.clone().applyMatrix4(D.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:D}}var Tr=new K,Qr=new K,Ew=class extends os{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let i=0,s=e.count;i<s;i+=2)Tr.fromBufferAttribute(e,i),Qr.fromBufferAttribute(e,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+Tr.distanceTo(Qr);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zw=class extends os{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},zD=class extends Zt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},lr=new le,bg=new xi,XC=new iD,WC=new K,RD=class extends wt{constructor(A=new Ke,e=new zD){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,n=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),XC.copy(t.boundingSphere),XC.applyMatrix4(i),XC.radius+=s,A.ray.intersectsSphere(XC)===!1)return;lr.copy(i).invert(),bg.copy(A.ray).applyMatrix4(lr);let w=s/((this.scale.x+this.scale.y+this.scale.z)/3),C=w*w,P=t.index,g=t.attributes.position;if(P!==null){let B=Math.max(0,n.start),I=Math.min(P.count,n.start+n.count);for(let r=B,z=I;r<z;r++){let c=P.getX(r);WC.fromBufferAttribute(g,c),jr(WC,c,C,i,A,e,this)}}else{let B=Math.max(0,n.start),I=Math.min(g.count,n.start+n.count);for(let r=B,z=I;r<z;r++)WC.fromBufferAttribute(g,r),jr(WC,r,C,i,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}};function jr(D,A,e,t,i,s,n){let w=bg.distanceSqToPoint(D);if(w<e){let C=new K;bg.closestPointToPoint(D,C),C.applyMatrix4(t);let P=i.ray.origin.distanceTo(C);if(P<i.near||P>i.far)return;s.push({distance:P,distanceToRay:Math.sqrt(w),point:C,index:A,face:null,faceIndex:null,barycoord:null,object:n})}}var UA=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ee=class extends xt{constructor(A,e,t,i,s,n,w,C,P){super(A,e,t,i,s,n,w,C,P),this.isCanvasTexture=!0,this.needsUpdate=!0}},Is=class extends xt{constructor(A,e,t,i,s,n,w,C,P,o=is){if(o!==is&&o!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&o===is&&(t=Yi),t===void 0&&o===Ii&&(t=Qi),super(null,i,s,n,w,C,o,t,P),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=w!==void 0?w:ft,this.minFilter=C!==void 0?C:ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,i=this.getPoint(0),s=0;e.push(0);for(let n=1;n<=A;n++)t=this.getPoint(n/A),s+=t.distanceTo(i),e.push(s),i=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),i=0,s=t.length,n;e?n=e:n=A*t[s-1];let w=0,C=s-1,P;for(;w<=C;)if(i=Math.floor(w+(C-w)/2),P=t[i]-n,P<0)w=i+1;else if(P>0)C=i-1;else{C=i;break}if(i=C,t[i]===n)return i/(s-1);let o=t[i],B=t[i+1]-o,I=(n-o)/B;return(i+I)/(s-1)}getTangent(A,e){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),w=this.getPoint(s),C=e||(n.isVector2?new fA:new K);return C.copy(w).sub(n).normalize(),C}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new K,i=[],s=[],n=[],w=new K,C=new le;for(let I=0;I<=A;I++){let r=I/A;i[I]=this.getTangentAt(r,new K)}s[0]=new K,n[0]=new K;let P=Number.MAX_VALUE,o=Math.abs(i[0].x),g=Math.abs(i[0].y),B=Math.abs(i[0].z);o<=P&&(P=o,t.set(1,0,0)),g<=P&&(P=g,t.set(0,1,0)),B<=P&&t.set(0,0,1),w.crossVectors(i[0],t).normalize(),s[0].crossVectors(i[0],w),n[0].crossVectors(i[0],s[0]);for(let I=1;I<=A;I++){if(s[I]=s[I-1].clone(),n[I]=n[I-1].clone(),w.crossVectors(i[I-1],i[I]),w.length()>Number.EPSILON){w.normalize();let r=Math.acos(Fe(i[I-1].dot(i[I]),-1,1));s[I].applyMatrix4(C.makeRotationAxis(w,r))}n[I].crossVectors(i[I],s[I])}if(e===!0){let I=Math.acos(Fe(s[0].dot(s[A]),-1,1));I/=A,i[0].dot(w.crossVectors(s[0],s[A]))>0&&(I=-I);for(let r=1;r<=A;r++)s[r].applyMatrix4(C.makeRotationAxis(i[r],I*r)),n[r].crossVectors(i[r],s[r])}return{tangents:i,normals:s,binormals:n}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},In=class extends gD{constructor(A=0,e=0,t=1,i=1,s=0,n=Math.PI*2,w=!1,C=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=n,this.aClockwise=w,this.aRotation=C}getPoint(A,e=new fA){let t=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,n=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(n?s=0:s=i),this.aClockwise===!0&&!n&&(s===i?s=-i:s=s-i);let w=this.aStartAngle+A*s,C=this.aX+this.xRadius*Math.cos(w),P=this.aY+this.yRadius*Math.sin(w);if(this.aRotation!==0){let o=Math.cos(this.aRotation),g=Math.sin(this.aRotation),B=C-this.aX,I=P-this.aY;C=B*o-I*g+this.aX,P=B*g+I*o+this.aY}return t.set(C,P)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},oP=class extends In{constructor(A,e,t,i,s,n){super(A,e,t,t,i,s,n),this.isArcCurve=!0,this.type="ArcCurve"}};function ro(){let D=0,A=0,e=0,t=0;function i(s,n,w,C){D=s,A=w,e=-3*s+3*n-2*w-C,t=2*s-2*n+w+C}return{initCatmullRom:function(s,n,w,C,P){i(n,w,P*(w-s),P*(C-n))},initNonuniformCatmullRom:function(s,n,w,C,P,o,g){let B=(n-s)/P-(w-s)/(P+o)+(w-n)/o,I=(w-n)/o-(C-n)/(o+g)+(C-w)/g;B*=o,I*=o,i(n,w,B,I)},calc:function(s){let n=s*s,w=n*s;return D+A*s+e*n+t*w}}}var qC=new K,Gg=new ro,Ug=new ro,xg=new ro,IP=class extends gD{constructor(A=[],e=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=i}getPoint(A,e=new K){let t=e,i=this.points,s=i.length,n=(s-(this.closed?0:1))*A,w=Math.floor(n),C=n-w;this.closed?w+=w>0?0:(Math.floor(Math.abs(w)/s)+1)*s:C===0&&w===s-1&&(w=s-2,C=1);let P,o;this.closed||w>0?P=i[(w-1)%s]:(qC.subVectors(i[0],i[1]).add(i[0]),P=qC);let g=i[w%s],B=i[(w+1)%s];if(this.closed||w+2<s?o=i[(w+2)%s]:(qC.subVectors(i[s-1],i[s-2]).add(i[s-1]),o=qC),this.curveType==="centripetal"||this.curveType==="chordal"){let I=this.curveType==="chordal"?.5:.25,r=Math.pow(P.distanceToSquared(g),I),z=Math.pow(g.distanceToSquared(B),I),c=Math.pow(B.distanceToSquared(o),I);z<1e-4&&(z=1),r<1e-4&&(r=z),c<1e-4&&(c=z),Gg.initNonuniformCatmullRom(P.x,g.x,B.x,o.x,r,z,c),Ug.initNonuniformCatmullRom(P.y,g.y,B.y,o.y,r,z,c),xg.initNonuniformCatmullRom(P.z,g.z,B.z,o.z,r,z,c)}else this.curveType==="catmullrom"&&(Gg.initCatmullRom(P.x,g.x,B.x,o.x,this.tension),Ug.initCatmullRom(P.y,g.y,B.y,o.y,this.tension),xg.initCatmullRom(P.z,g.z,B.z,o.z,this.tension));return t.set(Gg.calc(C),Ug.calc(C),xg.calc(C)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new K().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function dr(D,A,e,t,i){let s=(t-A)*.5,n=(i-e)*.5,w=D*D,C=D*w;return(2*e-2*t+s+n)*C+(-3*e+3*t-2*s-n)*w+s*D+e}function zc(D,A){let e=1-D;return e*e*A}function Tc(D,A){return 2*(1-D)*D*A}function Qc(D,A){return D*D*A}function iw(D,A,e,t){return zc(D,A)+Tc(D,e)+Qc(D,t)}function lc(D,A){let e=1-D;return e*e*e*A}function jc(D,A){let e=1-D;return 3*e*e*D*A}function dc(D,A){return 3*(1-D)*D*D*A}function vc(D,A){return D*D*D*A}function sw(D,A,e,t,i){return lc(D,A)+jc(D,e)+dc(D,t)+vc(D,i)}var Tw=class extends gD{constructor(A=new fA,e=new fA,t=new fA,i=new fA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new fA){let t=e,i=this.v0,s=this.v1,n=this.v2,w=this.v3;return t.set(sw(A,i.x,s.x,n.x,w.x),sw(A,i.y,s.y,n.y,w.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},rP=class extends gD{constructor(A=new K,e=new K,t=new K,i=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new K){let t=e,i=this.v0,s=this.v1,n=this.v2,w=this.v3;return t.set(sw(A,i.x,s.x,n.x,w.x),sw(A,i.y,s.y,n.y,w.y),sw(A,i.z,s.z,n.z,w.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Qw=class extends gD{constructor(A=new fA,e=new fA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new fA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new fA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},aP=class extends gD{constructor(A=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new K){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},lw=class extends gD{constructor(A=new fA,e=new fA,t=new fA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new fA){let t=e,i=this.v0,s=this.v1,n=this.v2;return t.set(iw(A,i.x,s.x,n.x),iw(A,i.y,s.y,n.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},MP=class extends gD{constructor(A=new K,e=new K,t=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new K){let t=e,i=this.v0,s=this.v1,n=this.v2;return t.set(iw(A,i.x,s.x,n.x),iw(A,i.y,s.y,n.y),iw(A,i.z,s.z,n.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},jw=class extends gD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new fA){let t=e,i=this.points,s=(i.length-1)*A,n=Math.floor(s),w=s-n,C=i[n===0?n:n-1],P=i[n],o=i[n>i.length-2?i.length-1:n+1],g=i[n>i.length-3?i.length-1:n+2];return t.set(dr(w,C.x,P.x,o.x,g.x),dr(w,C.y,P.y,o.y,g.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new fA().fromArray(i))}return this}},vr=Object.freeze({__proto__:null,ArcCurve:oP,CatmullRomCurve3:IP,CubicBezierCurve:Tw,CubicBezierCurve3:rP,EllipseCurve:In,LineCurve:Qw,LineCurve3:aP,QuadraticBezierCurve:lw,QuadraticBezierCurve3:MP,SplineCurve:jw}),cP=class extends gD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vr[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=t){let n=i[s]-t,w=this.curves[s],C=w.getLength(),P=C===0?0:1-n/C;return w.getPointAt(P,e)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,i=this.curves.length;t<i;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let i=0,s=this.curves;i<s.length;i++){let n=s[i],w=n.isEllipseCurve?A*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?A*n.points.length:A,C=n.getPoints(w);for(let P=0;P<C.length;P++){let o=C[P];t&&t.equals(o)||(e.push(o),t=o)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let i=this.curves[e];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(new vr[i.type]().fromJSON(i))}return this}},rn=class extends cP{constructor(A){super(),this.type="Path",this.currentPoint=new fA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new Qw(this.currentPoint.clone(),new fA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,i){let s=new lw(this.currentPoint.clone(),new fA(A,e),new fA(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}bezierCurveTo(A,e,t,i,s,n){let w=new Tw(this.currentPoint.clone(),new fA(A,e),new fA(t,i),new fA(s,n));return this.curves.push(w),this.currentPoint.set(s,n),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new jw(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,i,s,n){let w=this.currentPoint.x,C=this.currentPoint.y;return this.absarc(A+w,e+C,t,i,s,n),this}absarc(A,e,t,i,s,n){return this.absellipse(A,e,t,t,i,s,n),this}ellipse(A,e,t,i,s,n,w,C){let P=this.currentPoint.x,o=this.currentPoint.y;return this.absellipse(A+P,e+o,t,i,s,n,w,C),this}absellipse(A,e,t,i,s,n,w,C){let P=new In(A,e,t,i,s,n,w,C);if(this.curves.length>0){let g=P.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(P);let o=P.getPoint(1);return this.currentPoint.copy(o),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},Ni=class D extends Ke{constructor(A=[new fA(0,-.5),new fA(.5,0),new fA(0,.5)],e=12,t=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:i},e=Math.floor(e),i=Fe(i,0,Math.PI*2);let s=[],n=[],w=[],C=[],P=[],o=1/e,g=new K,B=new fA,I=new K,r=new K,z=new K,c=0,a=0;for(let l=0;l<=A.length-1;l++)switch(l){case 0:c=A[l+1].x-A[l].x,a=A[l+1].y-A[l].y,I.x=a*1,I.y=-c,I.z=a*0,z.copy(I),I.normalize(),C.push(I.x,I.y,I.z);break;case A.length-1:C.push(z.x,z.y,z.z);break;default:c=A[l+1].x-A[l].x,a=A[l+1].y-A[l].y,I.x=a*1,I.y=-c,I.z=a*0,r.copy(I),I.x+=z.x,I.y+=z.y,I.z+=z.z,I.normalize(),C.push(I.x,I.y,I.z),z.copy(r)}for(let l=0;l<=e;l++){let T=t+l*o*i,E=Math.sin(T),O=Math.cos(T);for(let f=0;f<=A.length-1;f++){g.x=A[f].x*E,g.y=A[f].y,g.z=A[f].x*O,n.push(g.x,g.y,g.z),B.x=l/e,B.y=f/(A.length-1),w.push(B.x,B.y);let v=C[3*f+0]*E,h=C[3*f+1],j=C[3*f+0]*O;P.push(v,h,j)}}for(let l=0;l<e;l++)for(let T=0;T<A.length-1;T++){let E=T+l*A.length,O=E,f=E+A.length,v=E+A.length+1,h=E+1;s.push(O,f,h),s.push(v,h,f)}this.setIndex(s),this.setAttribute("position",new Re(n,3)),this.setAttribute("uv",new Re(w,2)),this.setAttribute("normal",new Re(P,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.points,A.segments,A.phiStart,A.phiLength)}},dw=class D extends Ni{constructor(A=1,e=1,t=4,i=8){let s=new rn;s.absarc(0,-e/2,A,Math.PI*1.5,0),s.absarc(0,e/2,A,0,Math.PI*.5),super(s.getPoints(t),i),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:i}}static fromJSON(A){return new D(A.radius,A.length,A.capSegments,A.radialSegments)}},Se=class D extends Ke{constructor(A=1,e=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:i},e=Math.max(3,e);let s=[],n=[],w=[],C=[],P=new K,o=new fA;n.push(0,0,0),w.push(0,0,1),C.push(.5,.5);for(let g=0,B=3;g<=e;g++,B+=3){let I=t+g/e*i;P.x=A*Math.cos(I),P.y=A*Math.sin(I),n.push(P.x,P.y,P.z),w.push(0,0,1),o.x=(n[B]/A+1)/2,o.y=(n[B+1]/A+1)/2,C.push(o.x,o.y)}for(let g=1;g<=e;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.segments,A.thetaStart,A.thetaLength)}},W=class D extends Ke{constructor(A=1,e=1,t=1,i=32,s=1,n=!1,w=0,C=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:w,thetaLength:C};let P=this;i=Math.floor(i),s=Math.floor(s);let o=[],g=[],B=[],I=[],r=0,z=[],c=t/2,a=0;l(),n===!1&&(A>0&&T(!0),e>0&&T(!1)),this.setIndex(o),this.setAttribute("position",new Re(g,3)),this.setAttribute("normal",new Re(B,3)),this.setAttribute("uv",new Re(I,2));function l(){let E=new K,O=new K,f=0,v=(e-A)/t;for(let h=0;h<=s;h++){let j=[],d=h/s,m=d*(e-A)+A;for(let F=0;F<=i;F++){let X=F/i,iA=X*C+w,oA=Math.sin(iA),gA=Math.cos(iA);O.x=m*oA,O.y=-d*t+c,O.z=m*gA,g.push(O.x,O.y,O.z),E.set(oA,v,gA).normalize(),B.push(E.x,E.y,E.z),I.push(X,1-d),j.push(r++)}z.push(j)}for(let h=0;h<i;h++)for(let j=0;j<s;j++){let d=z[j][h],m=z[j+1][h],F=z[j+1][h+1],X=z[j][h+1];(A>0||j!==0)&&(o.push(d,m,X),f+=3),(e>0||j!==s-1)&&(o.push(m,F,X),f+=3)}P.addGroup(a,f,0),a+=f}function T(E){let O=r,f=new fA,v=new K,h=0,j=E===!0?A:e,d=E===!0?1:-1;for(let F=1;F<=i;F++)g.push(0,c*d,0),B.push(0,d,0),I.push(.5,.5),r++;let m=r;for(let F=0;F<=i;F++){let iA=F/i*C+w,oA=Math.cos(iA),gA=Math.sin(iA);v.x=j*gA,v.y=c*d,v.z=j*oA,g.push(v.x,v.y,v.z),B.push(0,d,0),f.x=oA*.5+.5,f.y=gA*.5*d+.5,I.push(f.x,f.y),r++}for(let F=0;F<i;F++){let X=O+F,iA=m+F;E===!0?o.push(iA,iA+1,X):o.push(iA+1,iA,X),h+=3}P.addGroup(a,h,E===!0?1:2),a+=h}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},fe=class D extends W{constructor(A=1,e=1,t=32,i=1,s=!1,n=0,w=Math.PI*2){super(0,A,e,t,i,s,n,w),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:i,openEnded:s,thetaStart:n,thetaLength:w}}static fromJSON(A){return new D(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},an=class D extends Ke{constructor(A=[],e=[],t=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:i};let s=[],n=[];w(i),P(t),o(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(n,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function w(l){let T=new K,E=new K,O=new K;for(let f=0;f<e.length;f+=3)I(e[f+0],T),I(e[f+1],E),I(e[f+2],O),C(T,E,O,l)}function C(l,T,E,O){let f=O+1,v=[];for(let h=0;h<=f;h++){v[h]=[];let j=l.clone().lerp(E,h/f),d=T.clone().lerp(E,h/f),m=f-h;for(let F=0;F<=m;F++)F===0&&h===f?v[h][F]=j:v[h][F]=j.clone().lerp(d,F/m)}for(let h=0;h<f;h++)for(let j=0;j<2*(f-h)-1;j++){let d=Math.floor(j/2);j%2===0?(B(v[h][d+1]),B(v[h+1][d]),B(v[h][d])):(B(v[h][d+1]),B(v[h+1][d+1]),B(v[h+1][d]))}}function P(l){let T=new K;for(let E=0;E<s.length;E+=3)T.x=s[E+0],T.y=s[E+1],T.z=s[E+2],T.normalize().multiplyScalar(l),s[E+0]=T.x,s[E+1]=T.y,s[E+2]=T.z}function o(){let l=new K;for(let T=0;T<s.length;T+=3){l.x=s[T+0],l.y=s[T+1],l.z=s[T+2];let E=c(l)/2/Math.PI+.5,O=a(l)/Math.PI+.5;n.push(E,1-O)}r(),g()}function g(){for(let l=0;l<n.length;l+=6){let T=n[l+0],E=n[l+2],O=n[l+4],f=Math.max(T,E,O),v=Math.min(T,E,O);f>.9&&v<.1&&(T<.2&&(n[l+0]+=1),E<.2&&(n[l+2]+=1),O<.2&&(n[l+4]+=1))}}function B(l){s.push(l.x,l.y,l.z)}function I(l,T){let E=l*3;T.x=A[E+0],T.y=A[E+1],T.z=A[E+2]}function r(){let l=new K,T=new K,E=new K,O=new K,f=new fA,v=new fA,h=new fA;for(let j=0,d=0;j<s.length;j+=9,d+=6){l.set(s[j+0],s[j+1],s[j+2]),T.set(s[j+3],s[j+4],s[j+5]),E.set(s[j+6],s[j+7],s[j+8]),f.set(n[d+0],n[d+1]),v.set(n[d+2],n[d+3]),h.set(n[d+4],n[d+5]),O.copy(l).add(T).add(E).divideScalar(3);let m=c(O);z(f,d+0,l,m),z(v,d+2,T,m),z(h,d+4,E,m)}}function z(l,T,E,O){O<0&&l.x===1&&(n[T]=l.x-1),E.x===0&&E.z===0&&(n[T]=O/2/Math.PI+.5)}function c(l){return Math.atan2(l.z,-l.x)}function a(l){return Math.atan2(-l.y,Math.sqrt(l.x*l.x+l.z*l.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.vertices,A.indices,A.radius,A.details)}},vw=class D extends an{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-t,0,-i,t,0,i,-t,0,i,t,-i,-t,0,-i,t,0,i,-t,0,i,t,0,-t,0,-i,t,0,-i,-t,0,i,t,0,i],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,n,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}};var rs=class extends rn{constructor(A){super(A),this.uuid=ED(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,i=this.holes.length;t<i;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let i=this.holes[e];A.holes.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(new rn().fromJSON(i))}return this}},uc={triangulate:function(D,A,e=2){let t=A&&A.length,i=t?A[0]*e:D.length,s=la(D,0,i,e,!0),n=[];if(!s||s.next===s.prev)return n;let w,C,P,o,g,B,I;if(t&&(s=Gc(D,A,s,e)),D.length>80*e){w=P=D[0],C=o=D[1];for(let r=e;r<i;r+=e)g=D[r],B=D[r+1],g<w&&(w=g),B<C&&(C=B),g>P&&(P=g),B>o&&(o=B);I=Math.max(P-w,o-C),I=I!==0?32767/I:0}return uw(s,n,e,w,C,I,0),n}};function la(D,A,e,t,i){let s,n;if(i===Sc(D,A,e,t)>0)for(s=A;s<e;s+=t)n=ur(s,D[s],D[s+1],n);else for(s=e-t;s>=A;s-=t)n=ur(s,D[s],D[s+1],n);return n&&uB(n,n.next)&&(Ow(n),n=n.next),n}function as(D,A){if(!D)return D;A||(A=D);let e=D,t;do if(t=!1,!e.steiner&&(uB(e,e.next)||zt(e.prev,e,e.next)===0)){if(Ow(e),e=A=e.prev,e===e.next)break;t=!0}else e=e.next;while(t||e!==A);return A}function uw(D,A,e,t,i,s,n){if(!D)return;!n&&s&&Rc(D,t,i,s);let w=D,C,P;for(;D.prev!==D.next;){if(C=D.prev,P=D.next,s?Oc(D,t,i,s):hc(D)){A.push(C.i/e|0),A.push(D.i/e|0),A.push(P.i/e|0),Ow(D),D=P.next,w=P.next;continue}if(D=P,D===w){n?n===1?(D=fc(as(D),A,e),uw(D,A,e,t,i,s,2)):n===2&&mc(D,A,e,t,i,s):uw(as(D),A,e,t,i,s,1);break}}}function hc(D){let A=D.prev,e=D,t=D.next;if(zt(A,e,t)>=0)return!1;let i=A.x,s=e.x,n=t.x,w=A.y,C=e.y,P=t.y,o=i<s?i<n?i:n:s<n?s:n,g=w<C?w<P?w:P:C<P?C:P,B=i>s?i>n?i:n:s>n?s:n,I=w>C?w>P?w:P:C>P?C:P,r=t.next;for(;r!==A;){if(r.x>=o&&r.x<=B&&r.y>=g&&r.y<=I&&tn(i,w,s,C,n,P,r.x,r.y)&&zt(r.prev,r,r.next)>=0)return!1;r=r.next}return!0}function Oc(D,A,e,t){let i=D.prev,s=D,n=D.next;if(zt(i,s,n)>=0)return!1;let w=i.x,C=s.x,P=n.x,o=i.y,g=s.y,B=n.y,I=w<C?w<P?w:P:C<P?C:P,r=o<g?o<B?o:B:g<B?g:B,z=w>C?w>P?w:P:C>P?C:P,c=o>g?o>B?o:B:g>B?g:B,a=Yg(I,r,A,e,t),l=Yg(z,c,A,e,t),T=D.prevZ,E=D.nextZ;for(;T&&T.z>=a&&E&&E.z<=l;){if(T.x>=I&&T.x<=z&&T.y>=r&&T.y<=c&&T!==i&&T!==n&&tn(w,o,C,g,P,B,T.x,T.y)&&zt(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=I&&E.x<=z&&E.y>=r&&E.y<=c&&E!==i&&E!==n&&tn(w,o,C,g,P,B,E.x,E.y)&&zt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=a;){if(T.x>=I&&T.x<=z&&T.y>=r&&T.y<=c&&T!==i&&T!==n&&tn(w,o,C,g,P,B,T.x,T.y)&&zt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=l;){if(E.x>=I&&E.x<=z&&E.y>=r&&E.y<=c&&E!==i&&E!==n&&tn(w,o,C,g,P,B,E.x,E.y)&&zt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function fc(D,A,e){let t=D;do{let i=t.prev,s=t.next.next;!uB(i,s)&&ja(i,t,t.next,s)&&hw(i,s)&&hw(s,i)&&(A.push(i.i/e|0),A.push(t.i/e|0),A.push(s.i/e|0),Ow(t),Ow(t.next),t=D=s),t=t.next}while(t!==D);return as(t)}function mc(D,A,e,t,i,s){let n=D;do{let w=n.next.next;for(;w!==n.prev;){if(n.i!==w.i&&Yc(n,w)){let C=da(n,w);n=as(n,n.next),C=as(C,C.next),uw(n,A,e,t,i,s,0),uw(C,A,e,t,i,s,0);return}w=w.next}n=n.next}while(n!==D)}function Gc(D,A,e,t){let i=[],s,n,w,C,P;for(s=0,n=A.length;s<n;s++)w=A[s]*t,C=s<n-1?A[s+1]*t:D.length,P=la(D,w,C,t,!1),P===P.next&&(P.steiner=!0),i.push(bc(P));for(i.sort(Uc),s=0;s<i.length;s++)e=xc(i[s],e);return e}function Uc(D,A){return D.x-A.x}function xc(D,A){let e=yc(D,A);if(!e)return A;let t=da(e,D);return as(t,t.next),as(e,e.next)}function yc(D,A){let e=A,t=-1/0,i,s=D.x,n=D.y;do{if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let B=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(B<=s&&B>t&&(t=B,i=e.x<e.next.x?e:e.next,B===s))return i}e=e.next}while(e!==A);if(!i)return null;let w=i,C=i.x,P=i.y,o=1/0,g;e=i;do s>=e.x&&e.x>=C&&s!==e.x&&tn(n<P?s:t,n,C,P,n<P?t:s,n,e.x,e.y)&&(g=Math.abs(n-e.y)/(s-e.x),hw(e,D)&&(g<o||g===o&&(e.x>i.x||e.x===i.x&&Lc(i,e)))&&(i=e,o=g)),e=e.next;while(e!==w);return i}function Lc(D,A){return zt(D.prev,D,A.prev)<0&&zt(A.next,D,D.next)<0}function Rc(D,A,e,t){let i=D;do i.z===0&&(i.z=Yg(i.x,i.y,A,e,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==D);i.prevZ.nextZ=null,i.prevZ=null,Nc(i)}function Nc(D){let A,e,t,i,s,n,w,C,P=1;do{for(e=D,D=null,s=null,n=0;e;){for(n++,t=e,w=0,A=0;A<P&&(w++,t=t.nextZ,!!t);A++);for(C=P;w>0||C>0&&t;)w!==0&&(C===0||!t||e.z<=t.z)?(i=e,e=e.nextZ,w--):(i=t,t=t.nextZ,C--),s?s.nextZ=i:D=i,i.prevZ=s,s=i;e=t}s.nextZ=null,P*=2}while(n>1);return D}function Yg(D,A,e,t,i){return D=(D-e)*i|0,A=(A-t)*i|0,D=(D|D<<8)&16711935,D=(D|D<<4)&252645135,D=(D|D<<2)&858993459,D=(D|D<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,D|A<<1}function bc(D){let A=D,e=D;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==D);return e}function tn(D,A,e,t,i,s,n,w){return(i-n)*(A-w)>=(D-n)*(s-w)&&(D-n)*(t-w)>=(e-n)*(A-w)&&(e-n)*(s-w)>=(i-n)*(t-w)}function Yc(D,A){return D.next.i!==A.i&&D.prev.i!==A.i&&!pc(D,A)&&(hw(D,A)&&hw(A,D)&&Fc(D,A)&&(zt(D.prev,D,A.prev)||zt(D,A.prev,A))||uB(D,A)&&zt(D.prev,D,D.next)>0&&zt(A.prev,A,A.next)>0)}function zt(D,A,e){return(A.y-D.y)*(e.x-A.x)-(A.x-D.x)*(e.y-A.y)}function uB(D,A){return D.x===A.x&&D.y===A.y}function ja(D,A,e,t){let i=$C(zt(D,A,e)),s=$C(zt(D,A,t)),n=$C(zt(e,t,D)),w=$C(zt(e,t,A));return!!(i!==s&&n!==w||i===0&&_C(D,e,A)||s===0&&_C(D,t,A)||n===0&&_C(e,D,t)||w===0&&_C(e,A,t))}function _C(D,A,e){return A.x<=Math.max(D.x,e.x)&&A.x>=Math.min(D.x,e.x)&&A.y<=Math.max(D.y,e.y)&&A.y>=Math.min(D.y,e.y)}function $C(D){return D>0?1:D<0?-1:0}function pc(D,A){let e=D;do{if(e.i!==D.i&&e.next.i!==D.i&&e.i!==A.i&&e.next.i!==A.i&&ja(e,e.next,D,A))return!0;e=e.next}while(e!==D);return!1}function hw(D,A){return zt(D.prev,D,D.next)<0?zt(D,A,D.next)>=0&&zt(D,D.prev,A)>=0:zt(D,A,D.prev)<0||zt(D,D.next,A)<0}function Fc(D,A){let e=D,t=!1,i=(D.x+A.x)/2,s=(D.y+A.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(t=!t),e=e.next;while(e!==D);return t}function da(D,A){let e=new pg(D.i,D.x,D.y),t=new pg(A.i,A.x,A.y),i=D.next,s=A.prev;return D.next=A,A.prev=D,e.next=i,i.prev=e,t.next=e,e.prev=t,s.next=t,t.prev=s,t}function ur(D,A,e,t){let i=new pg(D,A,e);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function Ow(D){D.next.prev=D.prev,D.prev.next=D.next,D.prevZ&&(D.prevZ.nextZ=D.nextZ),D.nextZ&&(D.nextZ.prevZ=D.prevZ)}function pg(D,A,e){this.i=D,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sc(D,A,e,t){let i=0;for(let s=A,n=e-t;s<e;s+=t)i+=(D[n]-D[s])*(D[s+1]+D[n+1]),n=s;return i}var sn=class D{static area(A){let e=A.length,t=0;for(let i=e-1,s=0;s<e;i=s++)t+=A[i].x*A[s].y-A[s].x*A[i].y;return t*.5}static isClockWise(A){return D.area(A)<0}static triangulateShape(A,e){let t=[],i=[],s=[];hr(A),Or(t,A);let n=A.length;e.forEach(hr);for(let C=0;C<e.length;C++)i.push(n),n+=e[C].length,Or(t,e[C]);let w=uc.triangulate(t,i);for(let C=0;C<w.length;C+=3)s.push(w.slice(C,C+3));return s}};function hr(D){let A=D.length;A>2&&D[A-1].equals(D[0])&&D.pop()}function Or(D,A){for(let e=0;e<A.length;e++)D.push(A[e].x),D.push(A[e].y)}var qt=class D extends an{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,e),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},fw=class D extends an{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,i,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},YA=class D extends Ke{constructor(A=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:i};let s=A/2,n=e/2,w=Math.floor(t),C=Math.floor(i),P=w+1,o=C+1,g=A/w,B=e/C,I=[],r=[],z=[],c=[];for(let a=0;a<o;a++){let l=a*B-n;for(let T=0;T<P;T++){let E=T*g-s;r.push(E,-l,0),z.push(0,0,1),c.push(T/w),c.push(1-a/C)}}for(let a=0;a<C;a++)for(let l=0;l<w;l++){let T=l+P*a,E=l+P*(a+1),O=l+1+P*(a+1),f=l+1+P*a;I.push(T,E,f),I.push(E,O,f)}this.setIndex(I),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(z,3)),this.setAttribute("uv",new Re(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.widthSegments,A.heightSegments)}},ZD=class D extends Ke{constructor(A=.5,e=1,t=32,i=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:i,thetaStart:s,thetaLength:n},t=Math.max(3,t),i=Math.max(1,i);let w=[],C=[],P=[],o=[],g=A,B=(e-A)/i,I=new K,r=new fA;for(let z=0;z<=i;z++){for(let c=0;c<=t;c++){let a=s+c/t*n;I.x=g*Math.cos(a),I.y=g*Math.sin(a),C.push(I.x,I.y,I.z),P.push(0,0,1),r.x=(I.x/e+1)/2,r.y=(I.y/e+1)/2,o.push(r.x,r.y)}g+=B}for(let z=0;z<i;z++){let c=z*(t+1);for(let a=0;a<t;a++){let l=a+c,T=l,E=l+t+1,O=l+t+2,f=l+1;w.push(T,E,f),w.push(E,O,f)}}this.setIndex(w),this.setAttribute("position",new Re(C,3)),this.setAttribute("normal",new Re(P,3)),this.setAttribute("uv",new Re(o,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},Mn=class D extends Ke{constructor(A=new rs([new fA(0,.5),new fA(-.5,-.5),new fA(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let t=[],i=[],s=[],n=[],w=0,C=0;if(Array.isArray(A)===!1)P(A);else for(let o=0;o<A.length;o++)P(A[o]),this.addGroup(w,C,o),w+=C,C=0;this.setIndex(t),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(n,2));function P(o){let g=i.length/3,B=o.extractPoints(e),I=B.shape,r=B.holes;sn.isClockWise(I)===!1&&(I=I.reverse());for(let c=0,a=r.length;c<a;c++){let l=r[c];sn.isClockWise(l)===!0&&(r[c]=l.reverse())}let z=sn.triangulateShape(I,r);for(let c=0,a=r.length;c<a;c++){let l=r[c];I=I.concat(l)}for(let c=0,a=I.length;c<a;c++){let l=I[c];i.push(l.x,l.y,0),s.push(0,0,1),n.push(l.x,l.y)}for(let c=0,a=z.length;c<a;c++){let l=z[c],T=l[0]+g,E=l[1]+g,O=l[2]+g;t.push(T,E,O),C+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),e=this.parameters.shapes;return Hc(e,A)}static fromJSON(A,e){let t=[];for(let i=0,s=A.shapes.length;i<s;i++){let n=e[A.shapes[i]];t.push(n)}return new D(t,A.curveSegments)}};function Hc(D,A){if(A.shapes=[],Array.isArray(D))for(let e=0,t=D.length;e<t;e++){let i=D[e];A.shapes.push(i.uuid)}else A.shapes.push(D.uuid);return A}var LA=class D extends Ke{constructor(A=1,e=32,t=16,i=0,s=Math.PI*2,n=0,w=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:i,phiLength:s,thetaStart:n,thetaLength:w},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let C=Math.min(n+w,Math.PI),P=0,o=[],g=new K,B=new K,I=[],r=[],z=[],c=[];for(let a=0;a<=t;a++){let l=[],T=a/t,E=0;a===0&&n===0?E=.5/e:a===t&&C===Math.PI&&(E=-.5/e);for(let O=0;O<=e;O++){let f=O/e;g.x=-A*Math.cos(i+f*s)*Math.sin(n+T*w),g.y=A*Math.cos(n+T*w),g.z=A*Math.sin(i+f*s)*Math.sin(n+T*w),r.push(g.x,g.y,g.z),B.copy(g).normalize(),z.push(B.x,B.y,B.z),c.push(f+E,1-T),l.push(P++)}o.push(l)}for(let a=0;a<t;a++)for(let l=0;l<e;l++){let T=o[a][l+1],E=o[a][l],O=o[a+1][l],f=o[a+1][l+1];(a!==0||n>0)&&I.push(T,E,f),(a!==t-1||C<Math.PI)&&I.push(E,O,f)}this.setIndex(I),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(z,3)),this.setAttribute("uv",new Re(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var lt=class D extends Ke{constructor(A=1,e=.4,t=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:i,arc:s},t=Math.floor(t),i=Math.floor(i);let n=[],w=[],C=[],P=[],o=new K,g=new K,B=new K;for(let I=0;I<=t;I++)for(let r=0;r<=i;r++){let z=r/i*s,c=I/t*Math.PI*2;g.x=(A+e*Math.cos(c))*Math.cos(z),g.y=(A+e*Math.cos(c))*Math.sin(z),g.z=e*Math.sin(c),w.push(g.x,g.y,g.z),o.x=A*Math.cos(z),o.y=A*Math.sin(z),B.subVectors(g,o).normalize(),C.push(B.x,B.y,B.z),P.push(r/i),P.push(I/t)}for(let I=1;I<=t;I++)for(let r=1;r<=i;r++){let z=(i+1)*I+r-1,c=(i+1)*(I-1)+r-1,a=(i+1)*(I-1)+r,l=(i+1)*I+r;n.push(z,c,l),n.push(c,a,l)}this.setIndex(n),this.setAttribute("position",new Re(w,3)),this.setAttribute("normal",new Re(C,3)),this.setAttribute("uv",new Re(P,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var mw=class extends gt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Q=class extends Zt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vB,this.normalScale=new fA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new LD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},rt=class extends Q{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var Gw=class extends Zt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vB,this.normalScale=new fA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var EP=class extends Zt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=na,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},zP=class extends Zt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function AP(D,A,e){return!D||!e&&D.constructor===A?D:typeof A.BYTES_PER_ELEMENT=="number"?new A(D):Array.prototype.slice.call(D)}function kc(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function Vc(D){function A(i,s){return D[i]-D[s]}let e=D.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(A),t}function fr(D,A,e){let t=D.length,i=new D.constructor(t);for(let s=0,n=0;n!==t;++s){let w=e[s]*A;for(let C=0;C!==A;++C)i[n++]=D[w+C]}return i}function va(D,A,e,t){let i=1,s=D[0];for(;s!==void 0&&s[t]===void 0;)s=D[i++];if(s===void 0)return;let n=s[t];if(n!==void 0)if(Array.isArray(n))do n=s[t],n!==void 0&&(A.push(s.time),e.push.apply(e,n)),s=D[i++];while(s!==void 0);else if(n.toArray!==void 0)do n=s[t],n!==void 0&&(A.push(s.time),n.toArray(e,e.length)),s=D[i++];while(s!==void 0);else do n=s[t],n!==void 0&&(A.push(s.time),e.push(n)),s=D[i++];while(s!==void 0)}var ai=class{constructor(A,e,t,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],s=e[t-1];A:{e:{let n;t:{D:if(!(A<i)){for(let w=t+2;;){if(i===void 0){if(A<s)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===w)break;if(s=i,i=e[++t],A<i)break e}n=e.length;break t}if(!(A>=s)){let w=e[1];A<w&&(t=2,s=w);for(let C=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===C)break;if(i=s,s=e[--t-1],A>=s)break e}n=t,t=0;break t}break A}for(;t<n;){let w=t+n>>>1;A<e[w]?n=w:t=w+1}if(i=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=A*i;for(let n=0;n!==i;++n)e[n]=t[s+n];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},TP=class extends ai{constructor(A,e,t,i){super(A,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ts,endingEnd:ts}}intervalChanged_(A,e,t){let i=this.parameterPositions,s=A-2,n=A+1,w=i[s],C=i[n];if(w===void 0)switch(this.getSettings_().endingStart){case Ds:s=A,w=2*e-t;break;case nw:s=i.length-2,w=e+i[s]-i[s+1];break;default:s=A,w=t}if(C===void 0)switch(this.getSettings_().endingEnd){case Ds:n=A,C=2*t-e;break;case nw:n=1,C=t+i[1]-i[0];break;default:n=A-1,C=e}let P=(t-e)*.5,o=this.valueSize;this._weightPrev=P/(e-w),this._weightNext=P/(C-t),this._offsetPrev=s*o,this._offsetNext=n*o}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=A*w,P=C-w,o=this._offsetPrev,g=this._offsetNext,B=this._weightPrev,I=this._weightNext,r=(t-e)/(i-e),z=r*r,c=z*r,a=-B*c+2*B*z-B*r,l=(1+B)*c+(-1.5-2*B)*z+(-.5+B)*r+1,T=(-1-I)*c+(1.5+I)*z+.5*r,E=I*c-I*z;for(let O=0;O!==w;++O)s[O]=a*n[o+O]+l*n[P+O]+T*n[C+O]+E*n[g+O];return s}},Uw=class extends ai{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=A*w,P=C-w,o=(t-e)/(i-e),g=1-o;for(let B=0;B!==w;++B)s[B]=n[P+B]*g+n[C+B]*o;return s}},QP=class extends ai{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A){return this.copySampleValue_(A-1)}},oD=class{constructor(A,e,t,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=AP(e,this.TimeBufferType),this.values=AP(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:AP(A.times,Array),values:AP(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(t.interpolation=i)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new QP(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new Uw(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new TP(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Cs:e=this.InterpolantFactoryMethodLinear;break;case eP:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return eP}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=A}return this}trim(A,e){let t=this.times,i=t.length,s=0,n=i-1;for(;s!==i&&t[s]<A;)++s;for(;n!==-1&&t[n]>e;)--n;if(++n,s!==0||n!==i){s>=n&&(n=Math.max(n,1),s=n-1);let w=this.getValueSize();this.times=t.slice(s,n),this.values=this.values.slice(s*w,n*w)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let n=null;for(let w=0;w!==s;w++){let C=t[w];if(typeof C=="number"&&isNaN(C)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,w,C),A=!1;break}if(n!==null&&n>C){console.error("THREE.KeyframeTrack: Out of order keys.",this,w,C,n),A=!1;break}n=C}if(i!==void 0&&kc(i))for(let w=0,C=i.length;w!==C;++w){let P=i[w];if(isNaN(P)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,w,P),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===eP,s=A.length-1,n=1;for(let w=1;w<s;++w){let C=!1,P=A[w],o=A[w+1];if(P!==o&&(w!==1||P!==A[0]))if(i)C=!0;else{let g=w*t,B=g-t,I=g+t;for(let r=0;r!==t;++r){let z=e[g+r];if(z!==e[B+r]||z!==e[I+r]){C=!0;break}}}if(C){if(w!==n){A[n]=A[w];let g=w*t,B=n*t;for(let I=0;I!==t;++I)e[B+I]=e[g+I]}++n}}if(s>0){A[n]=A[s];for(let w=s*t,C=n*t,P=0;P!==t;++P)e[C+P]=e[w+P];++n}return n!==A.length?(this.times=A.slice(0,n),this.values=e.slice(0,n*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};oD.prototype.TimeBufferType=Float32Array;oD.prototype.ValueBufferType=Float32Array;oD.prototype.DefaultInterpolation=Cs;var Mi=class extends oD{constructor(A,e,t){super(A,e,t)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ws;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var xw=class extends oD{};xw.prototype.ValueTypeName="color";var JD=class extends oD{};JD.prototype.ValueTypeName="number";var lP=class extends ai{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=(t-e)/(i-e),P=A*w;for(let o=P+w;P!==o;P+=4)Ot.slerpFlat(s,0,n,P-w,n,P,C);return s}},ID=class extends oD{InterpolantFactoryMethodLinear(A){return new lP(this.times,this.values,this.getValueSize(),A)}};ID.prototype.ValueTypeName="quaternion";ID.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends oD{constructor(A,e,t){super(A,e,t)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=ws;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ND=class extends oD{};ND.prototype.ValueTypeName="vector";var KD=class{constructor(A="",e=-1,t=[],i=dB){this.name=A,this.tracks=t,this.duration=e,this.blendMode=i,this.uuid=ED(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,i=1/(A.fps||1);for(let n=0,w=t.length;n!==w;++n)e.push(Jc(t[n]).scale(i));let s=new this(A.name,A.duration,e,A.blendMode);return s.uuid=A.uuid,s}static toJSON(A){let e=[],t=A.tracks,i={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let s=0,n=t.length;s!==n;++s)e.push(oD.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(A,e,t,i){let s=e.length,n=[];for(let w=0;w<s;w++){let C=[],P=[];C.push((w+s-1)%s,w,(w+1)%s),P.push(0,1,0);let o=Vc(C);C=fr(C,1,o),P=fr(P,1,o),!i&&C[0]===0&&(C.push(s),P.push(P[0])),n.push(new JD(".morphTargetInfluences["+e[w].name+"]",C,P).scale(1/t))}return new this(A,-1,n)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let i=A;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===e)return t[i];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let w=0,C=A.length;w<C;w++){let P=A[w],o=P.name.match(s);if(o&&o.length>1){let g=o[1],B=i[g];B||(i[g]=B=[]),B.push(P)}}let n=[];for(let w in i)n.push(this.CreateFromMorphTargetSequence(w,i[w],e,t));return n}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(g,B,I,r,z){if(I.length!==0){let c=[],a=[];va(I,c,a,r),c.length!==0&&z.push(new g(B,c,a))}},i=[],s=A.name||"default",n=A.fps||30,w=A.blendMode,C=A.length||-1,P=A.hierarchy||[];for(let g=0;g<P.length;g++){let B=P[g].keys;if(!(!B||B.length===0))if(B[0].morphTargets){let I={},r;for(r=0;r<B.length;r++)if(B[r].morphTargets)for(let z=0;z<B[r].morphTargets.length;z++)I[B[r].morphTargets[z]]=-1;for(let z in I){let c=[],a=[];for(let l=0;l!==B[r].morphTargets.length;++l){let T=B[r];c.push(T.time),a.push(T.morphTarget===z?1:0)}i.push(new JD(".morphTargetInfluence["+z+"]",c,a))}C=I.length*n}else{let I=".bones["+e[g].name+"]";t(ND,I+".position",B,"pos",i),t(ID,I+".quaternion",B,"rot",i),t(ND,I+".scale",B,"scl",i)}}return i.length===0?null:new this(s,C,i,w)}resetDuration(){let A=this.tracks,e=0;for(let t=0,i=A.length;t!==i;++t){let s=this.tracks[t];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Zc(D){switch(D.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return JD;case"vector":case"vector2":case"vector3":case"vector4":return ND;case"color":return xw;case"quaternion":return ID;case"bool":case"boolean":return Mi;case"string":return ci}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+D)}function Jc(D){if(D.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Zc(D.type);if(D.times===void 0){let e=[],t=[];va(D.keys,e,t,"value"),D.times=e,D.values=t}return A.parse!==void 0?A.parse(D):new A(D.name,D.times,D.values,D.interpolation)}var gi={enabled:!1,files:{},add:function(D,A){this.enabled!==!1&&(this.files[D]=A)},get:function(D){if(this.enabled!==!1)return this.files[D]},remove:function(D){delete this.files[D]},clear:function(){this.files={}}},jP=class{constructor(A,e,t){let i=this,s=!1,n=0,w=0,C,P=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(o){w++,s===!1&&i.onStart!==void 0&&i.onStart(o,n,w),s=!0},this.itemEnd=function(o){n++,i.onProgress!==void 0&&i.onProgress(o,n,w),n===w&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(o){i.onError!==void 0&&i.onError(o)},this.resolveURL=function(o){return C?C(o):o},this.setURLModifier=function(o){return C=o,this},this.addHandler=function(o,g){return P.push(o,g),this},this.removeHandler=function(o){let g=P.indexOf(o);return g!==-1&&P.splice(g,2),this},this.getHandler=function(o){for(let g=0,B=P.length;g<B;g+=2){let I=P[g],r=P[g+1];if(I.global&&(I.lastIndex=0),I.test(o))return r}return null}}},ua=new jP,XD=class{constructor(A){this.manager=A!==void 0?A:ua,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(i,s){t.load(A,i,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};XD.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi={},Fg=class extends Error{constructor(A,e){super(A),this.response=e}},cn=class extends XD{constructor(A){super(A)}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=gi.get(A);if(s!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(s),this.manager.itemEnd(A)},0),s;if(Pi[A]!==void 0){Pi[A].push({onLoad:e,onProgress:t,onError:i});return}Pi[A]=[],Pi[A].push({onLoad:e,onProgress:t,onError:i});let n=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),w=this.mimeType,C=this.responseType;fetch(n).then(P=>{if(P.status===200||P.status===0){if(P.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||P.body===void 0||P.body.getReader===void 0)return P;let o=Pi[A],g=P.body.getReader(),B=P.headers.get("X-File-Size")||P.headers.get("Content-Length"),I=B?parseInt(B):0,r=I!==0,z=0,c=new ReadableStream({start(a){l();function l(){g.read().then(({done:T,value:E})=>{if(T)a.close();else{z+=E.byteLength;let O=new ProgressEvent("progress",{lengthComputable:r,loaded:z,total:I});for(let f=0,v=o.length;f<v;f++){let h=o[f];h.onProgress&&h.onProgress(O)}a.enqueue(E),l()}},T=>{a.error(T)})}}});return new Response(c)}else throw new Fg(`fetch for "${P.url}" responded with ${P.status}: ${P.statusText}`,P)}).then(P=>{switch(C){case"arraybuffer":return P.arrayBuffer();case"blob":return P.blob();case"document":return P.text().then(o=>new DOMParser().parseFromString(o,w));case"json":return P.json();default:if(w===void 0)return P.text();{let g=/charset="?([^;"\s]*)"?/i.exec(w),B=g&&g[1]?g[1].toLowerCase():void 0,I=new TextDecoder(B);return P.arrayBuffer().then(r=>I.decode(r))}}}).then(P=>{gi.add(A,P);let o=Pi[A];delete Pi[A];for(let g=0,B=o.length;g<B;g++){let I=o[g];I.onLoad&&I.onLoad(P)}}).catch(P=>{let o=Pi[A];if(o===void 0)throw this.manager.itemError(A),P;delete Pi[A];for(let g=0,B=o.length;g<B;g++){let I=o[g];I.onError&&I.onError(P)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var dP=class extends XD{constructor(A){super(A)}load(A,e,t,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,n=gi.get(A);if(n!==void 0)return s.manager.itemStart(A),setTimeout(function(){e&&e(n),s.manager.itemEnd(A)},0),n;let w=wn("img");function C(){o(),gi.add(A,this),e&&e(this),s.manager.itemEnd(A)}function P(g){o(),i&&i(g),s.manager.itemError(A),s.manager.itemEnd(A)}function o(){w.removeEventListener("load",C,!1),w.removeEventListener("error",P,!1)}return w.addEventListener("load",C,!1),w.addEventListener("error",P,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(w.crossOrigin=this.crossOrigin),s.manager.itemStart(A),w.src=A,w}};var yw=class extends XD{constructor(A){super(A)}load(A,e,t,i){let s=new xt,n=new dP(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(A,function(w){s.image=w,s.needsUpdate=!0,e!==void 0&&e(s)},t,i),s}},Ms=class extends wt{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Lw=class extends Ms{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},yg=new le,mr=new K,Gr=new K,Rw=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fA(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gn,this._frameExtents=new fA(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;mr.setFromMatrixPosition(A.matrixWorld),e.position.copy(mr),Gr.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Gr),e.updateMatrixWorld(),yg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yg),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(yg)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Sg=class extends Rw{constructor(){super(new ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=Ps*2*A.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=A.distance||e.far;(t!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=t,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},Nw=class extends Ms{constructor(A,e,t=0,i=Math.PI/3,s=0,n=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=t,this.angle=i,this.penumbra=s,this.decay=n,this.map=null,this.shadow=new Sg}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},Ur=new le,ew=new K,Lg=new K,Hg=class extends Rw{constructor(){super(new ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fA(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,i=this.matrix,s=A.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),ew.setFromMatrixPosition(A.matrixWorld),t.position.copy(ew),Lg.copy(t.position),Lg.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(Lg),t.updateMatrixWorld(),i.makeTranslation(-ew.x,-ew.y,-ew.z),Ur.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ur)}},jt=class extends Ms{constructor(A,e,t=0,i=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new Hg}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},Ei=class extends Iw{constructor(A=-1,e=1,t=1,i=-1,s=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=i,this.near=s,this.far=n,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,i,s,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-A,n=t+A,w=i+e,C=i-e;if(this.view!==null&&this.view.enabled){let P=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=P*this.view.offsetX,n=s+P*this.view.width,w-=o*this.view.offsetY,C=w-o*this.view.height}this.projectionMatrix.makeOrthographic(s,n,w,C,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kg=class extends Rw{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ms{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new kg}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var zi=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,i=A.length;t<i;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var bw=class extends XD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,n=gi.get(A);if(n!==void 0){if(s.manager.itemStart(A),n.then){n.then(P=>{e&&e(P),s.manager.itemEnd(A)}).catch(P=>{i&&i(P)});return}return setTimeout(function(){e&&e(n),s.manager.itemEnd(A)},0),n}let w={};w.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",w.headers=this.requestHeader;let C=fetch(A,w).then(function(P){return P.blob()}).then(function(P){return createImageBitmap(P,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(P){return gi.add(A,P),e&&e(P),s.manager.itemEnd(A),P}).catch(function(P){i&&i(P),gi.remove(A),s.manager.itemError(A),s.manager.itemEnd(A)});gi.add(A,C),s.manager.itemStart(A)}};var vP=class extends ht{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},Es=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=xr(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=xr();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function xr(){return performance.now()}var uP=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let i,s,n;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:i=this._lerp,s=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,i=this.valueSize,s=A*i+i,n=this.cumulativeWeight;if(n===0){for(let w=0;w!==i;++w)t[s+w]=t[w];n=e}else{n+=e;let w=e/n;this._mixBufferRegion(t,s,0,w,i)}this.cumulativeWeight=n}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,i=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,i=A*e+e,s=this.cumulativeWeight,n=this.cumulativeWeightAdditive,w=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let C=e*this._origIndex;this._mixBufferRegion(t,i,C,1-s,e)}n>0&&this._mixBufferRegionAdditive(t,i,this._addIndex*e,1,e);for(let C=e,P=e+e;C!==P;++C)if(t[C]!==t[C+e]){w.setValue(t,i);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,i=t*this._origIndex;A.getValue(e,i);for(let s=t,n=i;s!==n;++s)e[s]=e[i+s%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,i,s){if(i>=.5)for(let n=0;n!==s;++n)A[e+n]=A[t+n]}_slerp(A,e,t,i){Ot.slerpFlat(A,e,A,e,A,t,i)}_slerpAdditive(A,e,t,i,s){let n=this._workIndex*s;Ot.multiplyQuaternionsFlat(A,n,A,e,A,t),Ot.slerpFlat(A,e,A,e,A,n,i)}_lerp(A,e,t,i,s){let n=1-i;for(let w=0;w!==s;++w){let C=e+w;A[C]=A[C]*n+A[t+w]*i}}_lerpAdditive(A,e,t,i,s){for(let n=0;n!==s;++n){let w=e+n;A[w]=A[w]+A[t+n]*i}}},ao="\\[\\]\\.:\\/",Kc=new RegExp("["+ao+"]","g"),Mo="[^"+ao+"]",Xc="[^"+ao.replace("\\.","")+"]",Wc=/((?:WC+[\/:])*)/.source.replace("WC",Mo),qc=/(WCOD+)?/.source.replace("WCOD",Xc),_c=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mo),$c=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mo),AE=new RegExp("^"+Wc+qc+_c+$c+"$"),eE=["material","materials","bones","map"],Vg=class{constructor(A,e,t){let i=t||Bt.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},Bt=class D{constructor(A,e,t){this.path=e,this.parsedPath=t||D.parseTrackName(e),this.node=D.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new D.Composite(A,e,t):new D(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Kc,"")}static parseTrackName(A){let e=AE.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);eE.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let n=0;n<s.length;n++){let w=s[n];if(w.name===e||w.uuid===e)return w;let C=t(w.children);if(C)return C}return null},i=t(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)A[e++]=t[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,s=e.propertyIndex;if(A||(A=D.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let P=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let o=0;o<A.length;o++)if(A[o].name===P){P=o;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(P!==void 0){if(A[P]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[P]}}let n=A[i];if(n===void 0){let P=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+P+"."+i+" but it wasn't found.",A);return}let w=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?w=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(w=this.Versioning.MatrixWorldNeedsUpdate);let C=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}C=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(C=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(C=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=i;this.getValue=this.GetterByBindingType[C],this.setValue=this.SetterByBindingTypeAndVersioning[C][w]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Vg;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hP=class{constructor(A,e,t=null,i=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=i;let s=e.tracks,n=s.length,w=new Array(n),C={endingStart:ts,endingEnd:ts};for(let P=0;P!==n;++P){let o=s[P].createInterpolant(null);w[P]=o,o.settings=C}this._interpolantSettings=C,this._interpolants=w,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Da,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let i=this._clip.duration,s=A._clip.duration,n=s/i,w=i/s;A.warp(1,n,e),this.warp(w,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let i=this._mixer,s=i.time,n=this.timeScale,w=this._timeScaleInterpolant;w===null&&(w=i._lendControlInterpolant(),this._timeScaleInterpolant=w);let C=w.parameterPositions,P=w.sampleValues;return C[0]=s,C[1]=s+t,P[0]=A/n,P[1]=e/n,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,i){if(!this.enabled){this._updateWeight(A);return}let s=this._startTime;if(s!==null){let C=(A-s)*t;C<0||t===0?e=0:(this._startTime=null,e=t*C)}e*=this._updateTimeScale(A);let n=this._updateTime(e),w=this._updateWeight(A);if(w>0){let C=this._interpolants,P=this._propertyBindings;switch(this.blendMode){case sa:for(let o=0,g=C.length;o!==g;++o)C[o].evaluate(n),P[o].accumulateAdditive(w);break;case dB:default:for(let o=0,g=C.length;o!==g;++o)C[o].evaluate(n),P[o].accumulate(i,w)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,i=this.time+A,s=this._loopCount,n=t===ia;if(A===0)return s===-1?i:n&&(s&1)===1?e-i:i;if(t===ta){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(s===-1&&(A>=0?(s=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),i>=e||i<0){let w=Math.floor(i/e);i-=e*w,s+=Math.abs(w);let C=this.repetitions-s;if(C<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=A>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(C===1){let P=A<0;this._setEndings(P,!P,n)}else this._setEndings(!1,!1,n);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:w})}}else this.time=i;if(n&&(s&1)===1)return e-i}return i}_setEndings(A,e,t){let i=this._interpolantSettings;t?(i.endingStart=Ds,i.endingEnd=Ds):(A?i.endingStart=this.zeroSlopeAtStart?Ds:ts:i.endingStart=nw,e?i.endingEnd=this.zeroSlopeAtEnd?Ds:ts:i.endingEnd=nw)}_scheduleFading(A,e,t){let i=this._mixer,s=i.time,n=this._weightInterpolant;n===null&&(n=i._lendControlInterpolant(),this._weightInterpolant=n);let w=n.parameterPositions,C=n.sampleValues;return w[0]=s,C[0]=e,w[1]=s+A,C[1]=t,this}},tE=new Float32Array(1),bi=class extends VD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,i=A._clip.tracks,s=i.length,n=A._propertyBindings,w=A._interpolants,C=t.uuid,P=this._bindingsByRootAndName,o=P[C];o===void 0&&(o={},P[C]=o);for(let g=0;g!==s;++g){let B=i[g],I=B.name,r=o[I];if(r!==void 0)++r.referenceCount,n[g]=r;else{if(r=n[g],r!==void 0){r._cacheIndex===null&&(++r.referenceCount,this._addInactiveBinding(r,C,I));continue}let z=e&&e._propertyBindings[g].binding.parsedPath;r=new uP(Bt.create(t,I,z),B.ValueTypeName,B.getValueSize()),++r.referenceCount,this._addInactiveBinding(r,C,I),n[g]=r}w[g].resultBuffer=r.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,i=A._clip.uuid,s=this._actionsByClip[i];this._bindAction(A,s&&s.knownActions[0]),this._addInactiveAction(A,i,t)}let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let i=this._actions,s=this._actionsByClip,n=s[e];if(n===void 0)n={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,s[e]=n;else{let w=n.knownActions;A._byClipCacheIndex=w.length,w.push(A)}A._cacheIndex=i.length,i.push(A),n.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],i=A._cacheIndex;t._cacheIndex=i,e[i]=t,e.pop(),A._cacheIndex=null;let s=A._clip.uuid,n=this._actionsByClip,w=n[s],C=w.knownActions,P=C[C.length-1],o=A._byClipCacheIndex;P._byClipCacheIndex=o,C[o]=P,C.pop(),A._byClipCacheIndex=null;let g=w.actionByRoot,B=(A._localRoot||this._root).uuid;delete g[B],C.length===0&&delete n[s],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,i=this._nActiveActions++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,i=--this._nActiveActions,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_addInactiveBinding(A,e,t){let i=this._bindingsByRootAndName,s=this._bindings,n=i[e];n===void 0&&(n={},i[e]=n),n[t]=A,A._cacheIndex=s.length,s.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,i=t.rootNode.uuid,s=t.path,n=this._bindingsByRootAndName,w=n[i],C=e[e.length-1],P=A._cacheIndex;C._cacheIndex=P,e[P]=C,e.pop(),delete w[s],Object.keys(w).length===0&&delete n[i]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,i=this._nActiveBindings++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,i=--this._nActiveBindings,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new Uw(new Float32Array(2),new Float32Array(2),1,tE),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];A.__cacheIndex=i,e[i]=A,s.__cacheIndex=t,e[t]=s}clipAction(A,e,t){let i=e||this._root,s=i.uuid,n=typeof A=="string"?KD.findByName(i,A):A,w=n!==null?n.uuid:A,C=this._actionsByClip[w],P=null;if(t===void 0&&(n!==null?t=n.blendMode:t=dB),C!==void 0){let g=C.actionByRoot[s];if(g!==void 0&&g.blendMode===t)return g;P=C.knownActions[0],n===null&&(n=P._clip)}if(n===null)return null;let o=new hP(this,n,e,t);return this._bindAction(o,P),this._addInactiveAction(o,w,s),o}existingAction(A,e){let t=e||this._root,i=t.uuid,s=typeof A=="string"?KD.findByName(t,A):A,n=s?s.uuid:A,w=this._actionsByClip[n];return w!==void 0&&w.actionByRoot[i]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,i=this.time+=A,s=Math.sign(A),n=this._accuIndex^=1;for(let P=0;P!==t;++P)e[P]._update(i,A,s,n);let w=this._bindings,C=this._nActiveBindings;for(let P=0;P!==C;++P)w[P].apply(n);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,i=this._actionsByClip,s=i[t];if(s!==void 0){let n=s.knownActions;for(let w=0,C=n.length;w!==C;++w){let P=n[w];this._deactivateAction(P);let o=P._cacheIndex,g=e[e.length-1];P._cacheIndex=null,P._byClipCacheIndex=null,g._cacheIndex=o,e[o]=g,e.pop(),this._removeInactiveBindingsForAction(P)}delete i[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let n in t){let w=t[n].actionByRoot,C=w[e];C!==void 0&&(this._deactivateAction(C),this._removeInactiveAction(C))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let n in s){let w=s[n];w.restoreOriginalState(),this._removeInactiveBinding(w)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var yr=new le,Yw=class{constructor(A,e,t=0,i=1/0){this.ray=new xi(A,e),this.near=t,this.far=i,this.camera=null,this.layers=new Cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return yr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yr),this}intersectObject(A,e=!0,t=[]){return Zg(A,this,t,e),t.sort(Lr),t}intersectObjects(A,e=!0,t=[]){for(let i=0,s=A.length;i<s;i++)Zg(A[i],this,t,e);return t.sort(Lr),t}};function Lr(D,A){return D.distance-A.distance}function Zg(D,A,e,t){let i=!0;if(D.layers.test(A.layers)&&D.raycast(A,e)===!1&&(i=!1),i===!0&&t===!0){let s=D.children;for(let n=0,w=s.length;n<w;n++)Zg(s[n],A,e,!0)}}function co(D,A,e,t){let i=DE(t);switch(e){case eo:return D*A;case Do:return D*A;case io:return D*A*2;case KP:return D*A/i.components*i.byteLength;case XP:return D*A/i.components*i.byteLength;case so:return D*A*2/i.components*i.byteLength;case WP:return D*A*2/i.components*i.byteLength;case to:return D*A*3/i.components*i.byteLength;case _t:return D*A*4/i.components*i.byteLength;case qP:return D*A*4/i.components*i.byteLength;case kw:case Vw:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case Zw:case Jw:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case $P:case eB:return Math.max(D,16)*Math.max(A,8)/4;case _P:case AB:return Math.max(D,8)*Math.max(A,8)/2;case tB:case DB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case iB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case sB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case nB:return Math.floor((D+4)/5)*Math.floor((A+3)/4)*16;case wB:return Math.floor((D+4)/5)*Math.floor((A+4)/5)*16;case CB:return Math.floor((D+5)/6)*Math.floor((A+4)/5)*16;case PB:return Math.floor((D+5)/6)*Math.floor((A+5)/6)*16;case BB:return Math.floor((D+7)/8)*Math.floor((A+4)/5)*16;case gB:return Math.floor((D+7)/8)*Math.floor((A+5)/6)*16;case oB:return Math.floor((D+7)/8)*Math.floor((A+7)/8)*16;case IB:return Math.floor((D+9)/10)*Math.floor((A+4)/5)*16;case rB:return Math.floor((D+9)/10)*Math.floor((A+5)/6)*16;case aB:return Math.floor((D+9)/10)*Math.floor((A+7)/8)*16;case MB:return Math.floor((D+9)/10)*Math.floor((A+9)/10)*16;case cB:return Math.floor((D+11)/12)*Math.floor((A+9)/10)*16;case EB:return Math.floor((D+11)/12)*Math.floor((A+11)/12)*16;case Kw:case zB:case TB:return Math.ceil(D/4)*Math.ceil(A/4)*16;case no:case QB:return Math.ceil(D/4)*Math.ceil(A/4)*8;case lB:case jB:return Math.ceil(D/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function DE(D){switch(D){case TD:case _g:return{byteLength:1,components:1};case Tn:case $g:case St:return{byteLength:2,components:1};case ZP:case JP:return{byteLength:2,components:4};case Yi:case VP:case QD:return{byteLength:4,components:1};case Ao:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${D}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Wa(){let D=null,A=!1,e=null,t=null;function i(s,n){e(s,n),t=D.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(t=D.requestAnimationFrame(i),A=!0)},stop:function(){D.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){D=s}}}function nE(D){let A=new WeakMap;function e(w,C){let P=w.array,o=w.usage,g=P.byteLength,B=D.createBuffer();D.bindBuffer(C,B),D.bufferData(C,P,o),w.onUploadCallback();let I;if(P instanceof Float32Array)I=D.FLOAT;else if(P instanceof Uint16Array)w.isFloat16BufferAttribute?I=D.HALF_FLOAT:I=D.UNSIGNED_SHORT;else if(P instanceof Int16Array)I=D.SHORT;else if(P instanceof Uint32Array)I=D.UNSIGNED_INT;else if(P instanceof Int32Array)I=D.INT;else if(P instanceof Int8Array)I=D.BYTE;else if(P instanceof Uint8Array)I=D.UNSIGNED_BYTE;else if(P instanceof Uint8ClampedArray)I=D.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+P);return{buffer:B,type:I,bytesPerElement:P.BYTES_PER_ELEMENT,version:w.version,size:g}}function t(w,C,P){let o=C.array,g=C.updateRanges;if(D.bindBuffer(P,w),g.length===0)D.bufferSubData(P,0,o);else{g.sort((I,r)=>I.start-r.start);let B=0;for(let I=1;I<g.length;I++){let r=g[B],z=g[I];z.start<=r.start+r.count+1?r.count=Math.max(r.count,z.start+z.count-r.start):(++B,g[B]=z)}g.length=B+1;for(let I=0,r=g.length;I<r;I++){let z=g[I];D.bufferSubData(P,z.start*o.BYTES_PER_ELEMENT,o,z.start,z.count)}C.clearUpdateRanges()}C.onUploadCallback()}function i(w){return w.isInterleavedBufferAttribute&&(w=w.data),A.get(w)}function s(w){w.isInterleavedBufferAttribute&&(w=w.data);let C=A.get(w);C&&(D.deleteBuffer(C.buffer),A.delete(w))}function n(w,C){if(w.isInterleavedBufferAttribute&&(w=w.data),w.isGLBufferAttribute){let o=A.get(w);(!o||o.version<w.version)&&A.set(w,{buffer:w.buffer,type:w.type,bytesPerElement:w.elementSize,version:w.version});return}let P=A.get(w);if(P===void 0)A.set(w,e(w,C));else if(P.version<w.version){if(P.size!==w.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(P.buffer,w,C),P.version=w.version}}return{get:i,remove:s,update:n}}var wE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CE=`#ifdef USE_ALPHAHASH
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
#endif`,PE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IE=`#ifdef USE_AOMAP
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
#endif`,rE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aE=`#ifdef USE_BATCHING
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
#endif`,ME=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,EE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,TE=`#ifdef USE_IRIDESCENCE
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
#endif`,QE=`#ifdef USE_BUMPMAP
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
#endif`,lE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mE=`#define PI 3.141592653589793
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
} // validated`,GE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,UE=`vec3 transformedNormal = objectNormal;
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
#endif`,xE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,NE="gl_FragColor = linearToOutputTexel( gl_FragColor );",bE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,FE=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HE=`#ifdef USE_ENVMAP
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
#endif`,kE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ZE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KE=`#ifdef USE_GRADIENTMAP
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
}`,XE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_E=`uniform bool receiveShadow;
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
#endif`,$E=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,m0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Az=`#ifdef USE_TRANSMISSION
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
#endif`,ez=`#ifdef USE_TRANSMISSION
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
#endif`,tz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sz=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nz=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wz=`uniform sampler2D t2D;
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
}`,Cz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pz=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gz=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oz=`#include <common>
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
}`,Iz=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rz=`#define DISTANCE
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
}`,az=`#define DISTANCE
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
}`,Mz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cz=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ez=`uniform float scale;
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
}`,zz=`uniform vec3 diffuse;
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
}`,Tz=`#include <common>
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
}`,Qz=`uniform vec3 diffuse;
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
}`,lz=`#define LAMBERT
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
}`,jz=`#define LAMBERT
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
}`,dz=`#define MATCAP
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
}`,vz=`#define MATCAP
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
}`,uz=`#define NORMAL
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
}`,hz=`#define NORMAL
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
}`,Oz=`#define PHONG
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
}`,fz=`#define PHONG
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
}`,mz=`#define STANDARD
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
}`,Gz=`#define STANDARD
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
}`,Uz=`#define TOON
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
}`,xz=`#define TOON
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
}`,yz=`uniform float size;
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
}`,Lz=`uniform vec3 diffuse;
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
}`,Rz=`#include <common>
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
}`,Nz=`uniform vec3 color;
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
}`,bz=`uniform float rotation;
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
}`,Yz=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:wE,alphahash_pars_fragment:CE,alphamap_fragment:PE,alphamap_pars_fragment:BE,alphatest_fragment:gE,alphatest_pars_fragment:oE,aomap_fragment:IE,aomap_pars_fragment:rE,batching_pars_vertex:aE,batching_vertex:ME,begin_vertex:cE,beginnormal_vertex:EE,bsdfs:zE,iridescence_fragment:TE,bumpmap_pars_fragment:QE,clipping_planes_fragment:lE,clipping_planes_pars_fragment:jE,clipping_planes_pars_vertex:dE,clipping_planes_vertex:vE,color_fragment:uE,color_pars_fragment:hE,color_pars_vertex:OE,color_vertex:fE,common:mE,cube_uv_reflection_fragment:GE,defaultnormal_vertex:UE,displacementmap_pars_vertex:xE,displacementmap_vertex:yE,emissivemap_fragment:LE,emissivemap_pars_fragment:RE,colorspace_fragment:NE,colorspace_pars_fragment:bE,envmap_fragment:YE,envmap_common_pars_fragment:pE,envmap_pars_fragment:FE,envmap_pars_vertex:SE,envmap_physical_pars_fragment:$E,envmap_vertex:HE,fog_vertex:kE,fog_pars_vertex:VE,fog_fragment:ZE,fog_pars_fragment:JE,gradientmap_pars_fragment:KE,lightmap_pars_fragment:XE,lights_lambert_fragment:WE,lights_lambert_pars_fragment:qE,lights_pars_begin:_E,lights_toon_fragment:A0,lights_toon_pars_fragment:e0,lights_phong_fragment:t0,lights_phong_pars_fragment:D0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:n0,lights_fragment_maps:w0,lights_fragment_end:C0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:o0,map_fragment:I0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:M0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:E0,morphinstance_vertex:z0,morphcolor_vertex:T0,morphnormal_vertex:Q0,morphtarget_pars_vertex:l0,morphtarget_vertex:j0,normal_fragment_begin:d0,normal_fragment_maps:v0,normal_pars_fragment:u0,normal_pars_vertex:h0,normal_vertex:O0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:m0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:x0,opaque_fragment:y0,packing:L0,premultiplied_alpha_fragment:R0,project_vertex:N0,dithering_fragment:b0,dithering_pars_fragment:Y0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:H0,shadowmap_vertex:k0,shadowmask_pars_fragment:V0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:X0,specularmap_fragment:W0,specularmap_pars_fragment:q0,tonemapping_fragment:_0,tonemapping_pars_fragment:$0,transmission_fragment:Az,transmission_pars_fragment:ez,uv_pars_fragment:tz,uv_pars_vertex:Dz,uv_vertex:iz,worldpos_vertex:sz,background_vert:nz,background_frag:wz,backgroundCube_vert:Cz,backgroundCube_frag:Pz,cube_vert:Bz,cube_frag:gz,depth_vert:oz,depth_frag:Iz,distanceRGBA_vert:rz,distanceRGBA_frag:az,equirect_vert:Mz,equirect_frag:cz,linedashed_vert:Ez,linedashed_frag:zz,meshbasic_vert:Tz,meshbasic_frag:Qz,meshlambert_vert:lz,meshlambert_frag:jz,meshmatcap_vert:dz,meshmatcap_frag:vz,meshnormal_vert:uz,meshnormal_frag:hz,meshphong_vert:Oz,meshphong_frag:fz,meshphysical_vert:mz,meshphysical_frag:Gz,meshtoon_vert:Uz,meshtoon_frag:xz,points_vert:yz,points_frag:Lz,shadow_vert:Rz,shadow_frag:Nz,sprite_vert:bz,sprite_frag:Yz},De={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new fA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new fA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},_D={basic:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Jt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Jt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Jt([De.points,De.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Jt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Jt([De.common,De.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Jt([De.sprite,De.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Jt([De.common,De.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Jt([De.lights,De.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};_D.physical={uniforms:Jt([_D.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new fA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new fA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new fA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var hB={r:0,b:0,g:0},vs=new LD,pz=new le;function Fz(D,A,e,t,i,s,n){let w=new Ae(0),C=s===!0?0:1,P,o,g=null,B=0,I=null;function r(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?e:A).get(E)),E}function z(T){let E=!1,O=r(T);O===null?a(w,C):O&&O.isColor&&(a(O,1),E=!0);let f=D.xr.getEnvironmentBlendMode();f==="additive"?t.buffers.color.setClear(0,0,0,1,n):f==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(D.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil))}function c(T,E){let O=r(E);O&&(O.isCubeTexture||O.mapping===Hw)?(o===void 0&&(o=new M(new DA(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ds(_D.backgroundCube.uniforms),vertexShader:_D.backgroundCube.vertexShader,fragmentShader:_D.backgroundCube.fragmentShader,side:bt,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(f,v,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),vs.copy(E.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),o.material.uniforms.envMap.value=O,o.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(pz.makeRotationFromEuler(vs)),o.material.toneMapped=ke.getTransfer(O.colorSpace)!==nt,(g!==O||B!==O.version||I!==D.toneMapping)&&(o.material.needsUpdate=!0,g=O,B=O.version,I=D.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null)):O&&O.isTexture&&(P===void 0&&(P=new M(new YA(2,2),new gt({name:"BackgroundMaterial",uniforms:ds(_D.background.uniforms),vertexShader:_D.background.vertexShader,fragmentShader:_D.background.fragmentShader,side:yD,depthTest:!1,depthWrite:!1,fog:!1})),P.geometry.deleteAttribute("normal"),Object.defineProperty(P.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(P)),P.material.uniforms.t2D.value=O,P.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,P.material.toneMapped=ke.getTransfer(O.colorSpace)!==nt,O.matrixAutoUpdate===!0&&O.updateMatrix(),P.material.uniforms.uvTransform.value.copy(O.matrix),(g!==O||B!==O.version||I!==D.toneMapping)&&(P.material.needsUpdate=!0,g=O,B=O.version,I=D.toneMapping),P.layers.enableAll(),T.unshift(P,P.geometry,P.material,0,0,null))}function a(T,E){T.getRGB(hB,Io(D)),t.buffers.color.setClear(hB.r,hB.g,hB.b,E,n)}function l(){o!==void 0&&(o.geometry.dispose(),o.material.dispose()),P!==void 0&&(P.geometry.dispose(),P.material.dispose())}return{getClearColor:function(){return w},setClearColor:function(T,E=1){w.set(T),C=E,a(w,C)},getClearAlpha:function(){return C},setClearAlpha:function(T){C=T,a(w,C)},render:z,addToRenderList:c,dispose:l}}function Sz(D,A){let e=D.getParameter(D.MAX_VERTEX_ATTRIBS),t={},i=B(null),s=i,n=!1;function w(d,m,F,X,iA){let oA=!1,gA=g(X,F,m);s!==gA&&(s=gA,P(s.object)),oA=I(d,X,F,iA),oA&&r(d,X,F,iA),iA!==null&&A.update(iA,D.ELEMENT_ARRAY_BUFFER),(oA||n)&&(n=!1,E(d,m,F,X),iA!==null&&D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,A.get(iA).buffer))}function C(){return D.createVertexArray()}function P(d){return D.bindVertexArray(d)}function o(d){return D.deleteVertexArray(d)}function g(d,m,F){let X=F.wireframe===!0,iA=t[d.id];iA===void 0&&(iA={},t[d.id]=iA);let oA=iA[m.id];oA===void 0&&(oA={},iA[m.id]=oA);let gA=oA[X];return gA===void 0&&(gA=B(C()),oA[X]=gA),gA}function B(d){let m=[],F=[],X=[];for(let iA=0;iA<e;iA++)m[iA]=0,F[iA]=0,X[iA]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:F,attributeDivisors:X,object:d,attributes:{},index:null}}function I(d,m,F,X){let iA=s.attributes,oA=m.attributes,gA=0,sA=F.getAttributes();for(let AA in sA)if(sA[AA].location>=0){let jA=iA[AA],VA=oA[AA];if(VA===void 0&&(AA==="instanceMatrix"&&d.instanceMatrix&&(VA=d.instanceMatrix),AA==="instanceColor"&&d.instanceColor&&(VA=d.instanceColor)),jA===void 0||jA.attribute!==VA||VA&&jA.data!==VA.data)return!0;gA++}return s.attributesNum!==gA||s.index!==X}function r(d,m,F,X){let iA={},oA=m.attributes,gA=0,sA=F.getAttributes();for(let AA in sA)if(sA[AA].location>=0){let jA=oA[AA];jA===void 0&&(AA==="instanceMatrix"&&d.instanceMatrix&&(jA=d.instanceMatrix),AA==="instanceColor"&&d.instanceColor&&(jA=d.instanceColor));let VA={};VA.attribute=jA,jA&&jA.data&&(VA.data=jA.data),iA[AA]=VA,gA++}s.attributes=iA,s.attributesNum=gA,s.index=X}function z(){let d=s.newAttributes;for(let m=0,F=d.length;m<F;m++)d[m]=0}function c(d){a(d,0)}function a(d,m){let F=s.newAttributes,X=s.enabledAttributes,iA=s.attributeDivisors;F[d]=1,X[d]===0&&(D.enableVertexAttribArray(d),X[d]=1),iA[d]!==m&&(D.vertexAttribDivisor(d,m),iA[d]=m)}function l(){let d=s.newAttributes,m=s.enabledAttributes;for(let F=0,X=m.length;F<X;F++)m[F]!==d[F]&&(D.disableVertexAttribArray(F),m[F]=0)}function T(d,m,F,X,iA,oA,gA){gA===!0?D.vertexAttribIPointer(d,m,F,iA,oA):D.vertexAttribPointer(d,m,F,X,iA,oA)}function E(d,m,F,X){z();let iA=X.attributes,oA=F.getAttributes(),gA=m.defaultAttributeValues;for(let sA in oA){let AA=oA[sA];if(AA.location>=0){let CA=iA[sA];if(CA===void 0&&(sA==="instanceMatrix"&&d.instanceMatrix&&(CA=d.instanceMatrix),sA==="instanceColor"&&d.instanceColor&&(CA=d.instanceColor)),CA!==void 0){let jA=CA.normalized,VA=CA.itemSize,qA=A.get(CA);if(qA===void 0)continue;let Be=qA.buffer,hA=qA.type,zA=qA.bytesPerElement,FA=hA===D.INT||hA===D.UNSIGNED_INT||CA.gpuType===VP;if(CA.isInterleavedBufferAttribute){let yA=CA.data,XA=yA.stride,ae=CA.offset;if(yA.isInstancedInterleavedBuffer){for(let ee=0;ee<AA.locationSize;ee++)a(AA.location+ee,yA.meshPerAttribute);d.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=yA.meshPerAttribute*yA.count)}else for(let ee=0;ee<AA.locationSize;ee++)c(AA.location+ee);D.bindBuffer(D.ARRAY_BUFFER,Be);for(let ee=0;ee<AA.locationSize;ee++)T(AA.location+ee,VA/AA.locationSize,hA,jA,XA*zA,(ae+VA/AA.locationSize*ee)*zA,FA)}else{if(CA.isInstancedBufferAttribute){for(let yA=0;yA<AA.locationSize;yA++)a(AA.location+yA,CA.meshPerAttribute);d.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=CA.meshPerAttribute*CA.count)}else for(let yA=0;yA<AA.locationSize;yA++)c(AA.location+yA);D.bindBuffer(D.ARRAY_BUFFER,Be);for(let yA=0;yA<AA.locationSize;yA++)T(AA.location+yA,VA/AA.locationSize,hA,jA,VA*zA,VA/AA.locationSize*yA*zA,FA)}}else if(gA!==void 0){let jA=gA[sA];if(jA!==void 0)switch(jA.length){case 2:D.vertexAttrib2fv(AA.location,jA);break;case 3:D.vertexAttrib3fv(AA.location,jA);break;case 4:D.vertexAttrib4fv(AA.location,jA);break;default:D.vertexAttrib1fv(AA.location,jA)}}}}l()}function O(){h();for(let d in t){let m=t[d];for(let F in m){let X=m[F];for(let iA in X)o(X[iA].object),delete X[iA];delete m[F]}delete t[d]}}function f(d){if(t[d.id]===void 0)return;let m=t[d.id];for(let F in m){let X=m[F];for(let iA in X)o(X[iA].object),delete X[iA];delete m[F]}delete t[d.id]}function v(d){for(let m in t){let F=t[m];if(F[d.id]===void 0)continue;let X=F[d.id];for(let iA in X)o(X[iA].object),delete X[iA];delete F[d.id]}}function h(){j(),n=!0,s!==i&&(s=i,P(s.object))}function j(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:w,reset:h,resetDefaultState:j,dispose:O,releaseStatesOfGeometry:f,releaseStatesOfProgram:v,initAttributes:z,enableAttribute:c,disableUnusedAttributes:l}}function Hz(D,A,e){let t;function i(P){t=P}function s(P,o){D.drawArrays(t,P,o),e.update(o,t,1)}function n(P,o,g){g!==0&&(D.drawArraysInstanced(t,P,o,g),e.update(o,t,g))}function w(P,o,g){if(g===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,P,0,o,0,g);let I=0;for(let r=0;r<g;r++)I+=o[r];e.update(I,t,1)}function C(P,o,g,B){if(g===0)return;let I=A.get("WEBGL_multi_draw");if(I===null)for(let r=0;r<P.length;r++)n(P[r],o[r],B[r]);else{I.multiDrawArraysInstancedWEBGL(t,P,0,o,0,B,0,g);let r=0;for(let z=0;z<g;z++)r+=o[z]*B[z];e.update(r,t,1)}}this.setMode=i,this.render=s,this.renderInstances=n,this.renderMultiDraw=w,this.renderMultiDrawInstances=C}function kz(D,A,e,t){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let v=A.get("EXT_texture_filter_anisotropic");i=D.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(v){return!(v!==_t&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))}function w(v){let h=v===St&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(v!==TD&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==QD&&!h)}function C(v){if(v==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let P=e.precision!==void 0?e.precision:"highp",o=C(P);o!==P&&(console.warn("THREE.WebGLRenderer:",P,"not supported, using",o,"instead."),P=o);let g=e.logarithmicDepthBuffer===!0,B=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),I=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),r=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=D.getParameter(D.MAX_TEXTURE_SIZE),c=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),a=D.getParameter(D.MAX_VERTEX_ATTRIBS),l=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),T=D.getParameter(D.MAX_VARYING_VECTORS),E=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),O=r>0,f=D.getParameter(D.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:C,textureFormatReadable:n,textureTypeReadable:w,precision:P,logarithmicDepthBuffer:g,reverseDepthBuffer:B,maxTextures:I,maxVertexTextures:r,maxTextureSize:z,maxCubemapSize:c,maxAttributes:a,maxVertexUniforms:l,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:O,maxSamples:f}}function Vz(D){let A=this,e=null,t=0,i=!1,s=!1,n=new SD,w=new Ue,C={value:null,needsUpdate:!1};this.uniform=C,this.numPlanes=0,this.numIntersection=0,this.init=function(g,B){let I=g.length!==0||B||t!==0||i;return i=B,t=g.length,I},this.beginShadows=function(){s=!0,o(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,B){e=o(g,B,0)},this.setState=function(g,B,I){let r=g.clippingPlanes,z=g.clipIntersection,c=g.clipShadows,a=D.get(g);if(!i||r===null||r.length===0||s&&!c)s?o(null):P();else{let l=s?0:t,T=l*4,E=a.clippingState||null;C.value=E,E=o(r,B,T,I);for(let O=0;O!==T;++O)E[O]=e[O];a.clippingState=E,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=l}};function P(){C.value!==e&&(C.value=e,C.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function o(g,B,I,r){let z=g!==null?g.length:0,c=null;if(z!==0){if(c=C.value,r!==!0||c===null){let a=I+z*4,l=B.matrixWorldInverse;w.getNormalMatrix(l),(c===null||c.length<a)&&(c=new Float32Array(a));for(let T=0,E=I;T!==z;++T,E+=4)n.copy(g[T]).applyMatrix4(l,w),n.normal.toArray(c,E),c[E+3]=n.constant}C.value=c,C.needsUpdate=!0}return A.numPlanes=z,A.numIntersection=0,c}}function Zz(D){let A=new WeakMap;function e(n,w){return w===SP?n.mapping=Ts:w===HP&&(n.mapping=Qs),n}function t(n){if(n&&n.isTexture){let w=n.mapping;if(w===SP||w===HP)if(A.has(n)){let C=A.get(n).texture;return e(C,n.mapping)}else{let C=n.image;if(C&&C.height>0){let P=new PP(C.height);return P.fromEquirectangularTexture(D,n),A.set(n,P),n.addEventListener("dispose",i),e(P.texture,n.mapping)}else return null}}return n}function i(n){let w=n.target;w.removeEventListener("dispose",i);let C=A.get(w);C!==void 0&&(A.delete(w),C.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var jn=4,ha=[.125,.215,.35,.446,.526,.582],Os=20,Eo=new Ei,Oa=new Ae,zo=null,To=0,Qo=0,lo=!1,hs=(1+Math.sqrt(5))/2,ln=1/hs,fa=[new K(-hs,ln,0),new K(hs,ln,0),new K(-ln,0,hs),new K(ln,0,hs),new K(0,hs,-ln),new K(0,hs,ln),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],vn=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,i=100){zo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ua(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(zo,To,Qo),this._renderer.xr.enabled=lo,A.scissorTest=!1,OB(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Ts||A.mapping===Qs?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),zo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:St,format:_t,colorSpace:pt,depthBuffer:!1},i=ma(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ma(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jz(s)),this._blurMaterial=Kz(s,A,e)}return i}_compileMaterial(A){let e=new M(this._lodPlanes[0],A);this._renderer.compile(e,Eo)}_sceneToCubeUV(A,e,t,i){let w=new ht(90,1,e,t),C=[1,-1,1,1,1,1],P=[1,1,1,-1,-1,-1],o=this._renderer,g=o.autoClear,B=o.toneMapping;o.getClearColor(Oa),o.toneMapping=Ti,o.autoClear=!1;let I=new ve({name:"PMREM.Background",side:bt,depthWrite:!1,depthTest:!1}),r=new M(new DA,I),z=!1,c=A.background;c?c.isColor&&(I.color.copy(c),A.background=null,z=!0):(I.color.copy(Oa),z=!0);for(let a=0;a<6;a++){let l=a%3;l===0?(w.up.set(0,C[a],0),w.lookAt(P[a],0,0)):l===1?(w.up.set(0,0,C[a]),w.lookAt(0,P[a],0)):(w.up.set(0,C[a],0),w.lookAt(0,0,P[a]));let T=this._cubeSize;OB(i,l*T,a>2?T:0,T,T),o.setRenderTarget(i),z&&o.render(r,w),o.render(A,w)}r.geometry.dispose(),r.material.dispose(),o.toneMapping=B,o.autoClear=g,A.background=c}_textureToCubeUV(A,e){let t=this._renderer,i=A.mapping===Ts||A.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ua()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ga());let s=i?this._cubemapMaterial:this._equirectMaterial,n=new M(this._lodPlanes[0],s),w=s.uniforms;w.envMap.value=A;let C=this._cubeSize;OB(e,0,0,3*C,2*C),t.setRenderTarget(e),t.render(n,Eo)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let n=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),w=fa[(i-s-1)%fa.length];this._blur(A,s-1,s,n,w)}e.autoClear=t}_blur(A,e,t,i,s){let n=this._pingPongRenderTarget;this._halfBlur(A,n,e,t,i,"latitudinal",s),this._halfBlur(n,A,t,t,i,"longitudinal",s)}_halfBlur(A,e,t,i,s,n,w){let C=this._renderer,P=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,g=new M(this._lodPlanes[i],P),B=P.uniforms,I=this._sizeLods[t]-1,r=isFinite(s)?Math.PI/(2*I):2*Math.PI/(2*Os-1),z=s/r,c=isFinite(s)?1+Math.floor(o*z):Os;c>Os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${Os}`);let a=[],l=0;for(let v=0;v<Os;++v){let h=v/z,j=Math.exp(-h*h/2);a.push(j),v===0?l+=j:v<c&&(l+=2*j)}for(let v=0;v<a.length;v++)a[v]=a[v]/l;B.envMap.value=A.texture,B.samples.value=c,B.weights.value=a,B.latitudinal.value=n==="latitudinal",w&&(B.poleAxis.value=w);let{_lodMax:T}=this;B.dTheta.value=r,B.mipInt.value=T-t;let E=this._sizeLods[i],O=3*E*(i>T-jn?i-T+jn:0),f=4*(this._cubeSize-E);OB(e,O,f,3*E,2*E),C.setRenderTarget(e),C.render(g,Eo)}};function Jz(D){let A=[],e=[],t=[],i=D,s=D-jn+1+ha.length;for(let n=0;n<s;n++){let w=Math.pow(2,i);e.push(w);let C=1/w;n>D-jn?C=ha[n-D+jn-1]:n===0&&(C=0),t.push(C);let P=1/(w-2),o=-P,g=1+P,B=[o,o,g,o,g,g,o,o,g,g,o,g],I=6,r=6,z=3,c=2,a=1,l=new Float32Array(z*r*I),T=new Float32Array(c*r*I),E=new Float32Array(a*r*I);for(let f=0;f<I;f++){let v=f%3*2/3-1,h=f>2?0:-1,j=[v,h,0,v+2/3,h,0,v+2/3,h+1,0,v,h,0,v+2/3,h+1,0,v,h+1,0];l.set(j,z*r*f),T.set(B,c*r*f);let d=[f,f,f,f,f,f];E.set(d,a*r*f)}let O=new Ke;O.setAttribute("position",new $e(l,z)),O.setAttribute("uv",new $e(T,c)),O.setAttribute("faceIndex",new $e(E,a)),A.push(O),i>jn&&i--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function ma(D,A,e){let t=new dt(D,A,e);return t.texture.mapping=Hw,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function OB(D,A,e,t,i){D.viewport.set(A,e,t,i),D.scissor.set(A,e,t,i)}function Kz(D,A,e){let t=new Float32Array(Os),i=new K(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${D}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:xo(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function Ga(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xo(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function Ua(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mt,depthTest:!1,depthWrite:!1})}function xo(){return`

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
	`}function Xz(D){let A=new WeakMap,e=null;function t(w){if(w&&w.isTexture){let C=w.mapping,P=C===SP||C===HP,o=C===Ts||C===Qs;if(P||o){let g=A.get(w),B=g!==void 0?g.texture.pmremVersion:0;if(w.isRenderTargetTexture&&w.pmremVersion!==B)return e===null&&(e=new vn(D)),g=P?e.fromEquirectangular(w,g):e.fromCubemap(w,g),g.texture.pmremVersion=w.pmremVersion,A.set(w,g),g.texture;if(g!==void 0)return g.texture;{let I=w.image;return P&&I&&I.height>0||o&&I&&i(I)?(e===null&&(e=new vn(D)),g=P?e.fromEquirectangular(w):e.fromCubemap(w),g.texture.pmremVersion=w.pmremVersion,A.set(w,g),w.addEventListener("dispose",s),g.texture):null}}}return w}function i(w){let C=0,P=6;for(let o=0;o<P;o++)w[o]!==void 0&&C++;return C===P}function s(w){let C=w.target;C.removeEventListener("dispose",s);let P=A.get(C);P!==void 0&&(A.delete(C),P.dispose())}function n(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:n}}function Wz(D){let A={};function e(t){if(A[t]!==void 0)return A[t];let i;switch(t){case"WEBGL_depth_texture":i=D.getExtension("WEBGL_depth_texture")||D.getExtension("MOZ_WEBGL_depth_texture")||D.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=D.getExtension("EXT_texture_filter_anisotropic")||D.getExtension("MOZ_EXT_texture_filter_anisotropic")||D.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=D.getExtension("WEBGL_compressed_texture_s3tc")||D.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=D.getExtension("WEBGL_compressed_texture_pvrtc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=D.getExtension(t)}return A[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&js("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function qz(D,A,e,t){let i={},s=new WeakMap;function n(g){let B=g.target;B.index!==null&&A.remove(B.index);for(let r in B.attributes)A.remove(B.attributes[r]);B.removeEventListener("dispose",n),delete i[B.id];let I=s.get(B);I&&(A.remove(I),s.delete(B)),t.releaseStatesOfGeometry(B),B.isInstancedBufferGeometry===!0&&delete B._maxInstanceCount,e.memory.geometries--}function w(g,B){return i[B.id]===!0||(B.addEventListener("dispose",n),i[B.id]=!0,e.memory.geometries++),B}function C(g){let B=g.attributes;for(let I in B)A.update(B[I],D.ARRAY_BUFFER)}function P(g){let B=[],I=g.index,r=g.attributes.position,z=0;if(I!==null){let l=I.array;z=I.version;for(let T=0,E=l.length;T<E;T+=3){let O=l[T+0],f=l[T+1],v=l[T+2];B.push(O,f,f,v,v,O)}}else if(r!==void 0){let l=r.array;z=r.version;for(let T=0,E=l.length/3-1;T<E;T+=3){let O=T+0,f=T+1,v=T+2;B.push(O,f,f,v,v,O)}}else return;let c=new(oo(B)?ow:gw)(B,1);c.version=z;let a=s.get(g);a&&A.remove(a),s.set(g,c)}function o(g){let B=s.get(g);if(B){let I=g.index;I!==null&&B.version<I.version&&P(g)}else P(g);return s.get(g)}return{get:w,update:C,getWireframeAttribute:o}}function _z(D,A,e){let t;function i(B){t=B}let s,n;function w(B){s=B.type,n=B.bytesPerElement}function C(B,I){D.drawElements(t,I,s,B*n),e.update(I,t,1)}function P(B,I,r){r!==0&&(D.drawElementsInstanced(t,I,s,B*n,r),e.update(I,t,r))}function o(B,I,r){if(r===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,I,0,s,B,0,r);let c=0;for(let a=0;a<r;a++)c+=I[a];e.update(c,t,1)}function g(B,I,r,z){if(r===0)return;let c=A.get("WEBGL_multi_draw");if(c===null)for(let a=0;a<B.length;a++)P(B[a]/n,I[a],z[a]);else{c.multiDrawElementsInstancedWEBGL(t,I,0,s,B,0,z,0,r);let a=0;for(let l=0;l<r;l++)a+=I[l]*z[l];e.update(a,t,1)}}this.setMode=i,this.setIndex=w,this.render=C,this.renderInstances=P,this.renderMultiDraw=o,this.renderMultiDrawInstances=g}function $z(D){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,n,w){switch(e.calls++,n){case D.TRIANGLES:e.triangles+=w*(s/3);break;case D.LINES:e.lines+=w*(s/2);break;case D.LINE_STRIP:e.lines+=w*(s-1);break;case D.LINE_LOOP:e.lines+=w*s;break;case D.POINTS:e.points+=w*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:t}}function AT(D,A,e){let t=new WeakMap,i=new it;function s(n,w,C){let P=n.morphTargetInfluences,o=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,g=o!==void 0?o.length:0,B=t.get(w);if(B===void 0||B.count!==g){let j=function(){v.dispose(),t.delete(w),w.removeEventListener("dispose",j)};B!==void 0&&B.texture.dispose();let I=w.morphAttributes.position!==void 0,r=w.morphAttributes.normal!==void 0,z=w.morphAttributes.color!==void 0,c=w.morphAttributes.position||[],a=w.morphAttributes.normal||[],l=w.morphAttributes.color||[],T=0;I===!0&&(T=1),r===!0&&(T=2),z===!0&&(T=3);let E=w.attributes.position.count*T,O=1;E>A.maxTextureSize&&(O=Math.ceil(E/A.maxTextureSize),E=A.maxTextureSize);let f=new Float32Array(E*O*4*g),v=new Bw(f,E,O,g);v.type=QD,v.needsUpdate=!0;let h=T*4;for(let d=0;d<g;d++){let m=c[d],F=a[d],X=l[d],iA=E*O*4*d;for(let oA=0;oA<m.count;oA++){let gA=oA*h;I===!0&&(i.fromBufferAttribute(m,oA),f[iA+gA+0]=i.x,f[iA+gA+1]=i.y,f[iA+gA+2]=i.z,f[iA+gA+3]=0),r===!0&&(i.fromBufferAttribute(F,oA),f[iA+gA+4]=i.x,f[iA+gA+5]=i.y,f[iA+gA+6]=i.z,f[iA+gA+7]=0),z===!0&&(i.fromBufferAttribute(X,oA),f[iA+gA+8]=i.x,f[iA+gA+9]=i.y,f[iA+gA+10]=i.z,f[iA+gA+11]=X.itemSize===4?i.w:1)}}B={count:g,texture:v,size:new fA(E,O)},t.set(w,B),w.addEventListener("dispose",j)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)C.getUniforms().setValue(D,"morphTexture",n.morphTexture,e);else{let I=0;for(let z=0;z<P.length;z++)I+=P[z];let r=w.morphTargetsRelative?1:1-I;C.getUniforms().setValue(D,"morphTargetBaseInfluence",r),C.getUniforms().setValue(D,"morphTargetInfluences",P)}C.getUniforms().setValue(D,"morphTargetsTexture",B.texture,e),C.getUniforms().setValue(D,"morphTargetsTextureSize",B.size)}return{update:s}}function eT(D,A,e,t){let i=new WeakMap;function s(C){let P=t.render.frame,o=C.geometry,g=A.get(C,o);if(i.get(g)!==P&&(A.update(g),i.set(g,P)),C.isInstancedMesh&&(C.hasEventListener("dispose",w)===!1&&C.addEventListener("dispose",w),i.get(C)!==P&&(e.update(C.instanceMatrix,D.ARRAY_BUFFER),C.instanceColor!==null&&e.update(C.instanceColor,D.ARRAY_BUFFER),i.set(C,P))),C.isSkinnedMesh){let B=C.skeleton;i.get(B)!==P&&(B.update(),i.set(B,P))}return g}function n(){i=new WeakMap}function w(C){let P=C.target;P.removeEventListener("dispose",w),e.remove(P.instanceMatrix),P.instanceColor!==null&&e.remove(P.instanceColor)}return{update:s,dispose:n}}var qa=new xt,xa=new Is(1,1),_a=new Bw,$a=new wP,AM=new rw,ya=[],La=[],Ra=new Float32Array(16),Na=new Float32Array(9),ba=new Float32Array(4);function un(D,A,e){let t=D[0];if(t<=0||t>0)return D;let i=A*e,s=ya[i];if(s===void 0&&(s=new Float32Array(i),ya[i]=s),A!==0){t.toArray(s,0);for(let n=1,w=0;n!==A;++n)w+=e,D[n].toArray(s,w)}return s}function yt(D,A){if(D.length!==A.length)return!1;for(let e=0,t=D.length;e<t;e++)if(D[e]!==A[e])return!1;return!0}function Lt(D,A){for(let e=0,t=A.length;e<t;e++)D[e]=A[e]}function GB(D,A){let e=La[A];e===void 0&&(e=new Int32Array(A),La[A]=e);for(let t=0;t!==A;++t)e[t]=D.allocateTextureUnit();return e}function tT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1f(this.addr,A),e[0]=A)}function DT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2fv(this.addr,A),Lt(e,A)}}function iT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(D.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(yt(e,A))return;D.uniform3fv(this.addr,A),Lt(e,A)}}function sT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4fv(this.addr,A),Lt(e,A)}}function nT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix2fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;ba.set(t),D.uniformMatrix2fv(this.addr,!1,ba),Lt(e,t)}}function wT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix3fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;Na.set(t),D.uniformMatrix3fv(this.addr,!1,Na),Lt(e,t)}}function CT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix4fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;Ra.set(t),D.uniformMatrix4fv(this.addr,!1,Ra),Lt(e,t)}}function PT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1i(this.addr,A),e[0]=A)}function BT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2iv(this.addr,A),Lt(e,A)}}function gT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(yt(e,A))return;D.uniform3iv(this.addr,A),Lt(e,A)}}function oT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4iv(this.addr,A),Lt(e,A)}}function IT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1ui(this.addr,A),e[0]=A)}function rT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2uiv(this.addr,A),Lt(e,A)}}function aT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(yt(e,A))return;D.uniform3uiv(this.addr,A),Lt(e,A)}}function MT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4uiv(this.addr,A),Lt(e,A)}}function cT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i);let s;this.type===D.SAMPLER_2D_SHADOW?(xa.compareFunction=Co,s=xa):s=qa,e.setTexture2D(A||s,i)}function ET(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(A||$a,i)}function zT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(A||AM,i)}function TT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(A||_a,i)}function QT(D){switch(D){case 5126:return tT;case 35664:return DT;case 35665:return iT;case 35666:return sT;case 35674:return nT;case 35675:return wT;case 35676:return CT;case 5124:case 35670:return PT;case 35667:case 35671:return BT;case 35668:case 35672:return gT;case 35669:case 35673:return oT;case 5125:return IT;case 36294:return rT;case 36295:return aT;case 36296:return MT;case 35678:case 36198:case 36298:case 36306:case 35682:return cT;case 35679:case 36299:case 36307:return ET;case 35680:case 36300:case 36308:case 36293:return zT;case 36289:case 36303:case 36311:case 36292:return TT}}function lT(D,A){D.uniform1fv(this.addr,A)}function jT(D,A){let e=un(A,this.size,2);D.uniform2fv(this.addr,e)}function dT(D,A){let e=un(A,this.size,3);D.uniform3fv(this.addr,e)}function vT(D,A){let e=un(A,this.size,4);D.uniform4fv(this.addr,e)}function uT(D,A){let e=un(A,this.size,4);D.uniformMatrix2fv(this.addr,!1,e)}function hT(D,A){let e=un(A,this.size,9);D.uniformMatrix3fv(this.addr,!1,e)}function OT(D,A){let e=un(A,this.size,16);D.uniformMatrix4fv(this.addr,!1,e)}function fT(D,A){D.uniform1iv(this.addr,A)}function mT(D,A){D.uniform2iv(this.addr,A)}function GT(D,A){D.uniform3iv(this.addr,A)}function UT(D,A){D.uniform4iv(this.addr,A)}function xT(D,A){D.uniform1uiv(this.addr,A)}function yT(D,A){D.uniform2uiv(this.addr,A)}function LT(D,A){D.uniform3uiv(this.addr,A)}function RT(D,A){D.uniform4uiv(this.addr,A)}function NT(D,A,e){let t=this.cache,i=A.length,s=GB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture2D(A[n]||qa,s[n])}function bT(D,A,e){let t=this.cache,i=A.length,s=GB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture3D(A[n]||$a,s[n])}function YT(D,A,e){let t=this.cache,i=A.length,s=GB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTextureCube(A[n]||AM,s[n])}function pT(D,A,e){let t=this.cache,i=A.length,s=GB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture2DArray(A[n]||_a,s[n])}function FT(D){switch(D){case 5126:return lT;case 35664:return jT;case 35665:return dT;case 35666:return vT;case 35674:return uT;case 35675:return hT;case 35676:return OT;case 5124:case 35670:return fT;case 35667:case 35671:return mT;case 35668:case 35672:return GT;case 35669:case 35673:return UT;case 5125:return xT;case 36294:return yT;case 36295:return LT;case 36296:return RT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return YT;case 36289:case 36303:case 36311:case 36292:return pT}}var vo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=QT(e.type)}},uo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FT(e.type)}},ho=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let i=this.seq;for(let s=0,n=i.length;s!==n;++s){let w=i[s];w.setValue(A,e[w.id],t)}}},jo=/(\w+)(\])?(\[|\.)?/g;function Ya(D,A){D.seq.push(A),D.map[A.id]=A}function ST(D,A,e){let t=D.name,i=t.length;for(jo.lastIndex=0;;){let s=jo.exec(t),n=jo.lastIndex,w=s[1],C=s[2]==="]",P=s[3];if(C&&(w=w|0),P===void 0||P==="["&&n+2===i){Ya(e,P===void 0?new vo(w,D,A):new uo(w,D,A));break}else{let g=e.map[w];g===void 0&&(g=new ho(w),Ya(e,g)),e=g}}}var dn=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=A.getActiveUniform(e,i),n=A.getUniformLocation(e,s.name);ST(s,n,this)}}setValue(A,e,t,i){let s=this.map[e];s!==void 0&&s.setValue(A,t,i)}setOptional(A,e,t){let i=e[t];i!==void 0&&this.setValue(A,t,i)}static upload(A,e,t,i){for(let s=0,n=e.length;s!==n;++s){let w=e[s],C=t[w.id];C.needsUpdate!==!1&&w.setValue(A,C.value,i)}}static seqWithValue(A,e){let t=[];for(let i=0,s=A.length;i!==s;++i){let n=A[i];n.id in e&&t.push(n)}return t}};function pa(D,A,e){let t=D.createShader(A);return D.shaderSource(t,e),D.compileShader(t),t}var HT=37297,kT=0;function VT(D,A){let e=D.split(`
`),t=[],i=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let n=i;n<s;n++){let w=n+1;t.push(`${w===A?">":" "} ${w}: ${e[n]}`)}return t.join(`
`)}var Fa=new Ue;function ZT(D){ke._getMatrix(Fa,ke.workingColorSpace,D);let A=`mat3( ${Fa.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(D)){case ww:return[A,"LinearTransferOETF"];case nt:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",D),[A,"LinearTransferOETF"]}}function Sa(D,A,e){let t=D.getShaderParameter(A,D.COMPILE_STATUS),i=D.getShaderInfoLog(A).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let n=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+VT(D.getShaderSource(A),n)}else return i}function JT(D,A){let e=ZT(A);return[`vec4 ${D}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function KT(D,A){let e;switch(A){case NP:e="Linear";break;case bP:e="Reinhard";break;case YP:e="Cineon";break;case En:e="ACESFilmic";break;case pP:e="AgX";break;case FP:e="Neutral";break;case Aa:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+D+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fB=new K;function XT(){ke.getLuminanceCoefficients(fB);let D=fB.x.toFixed(4),A=fB.y.toFixed(4),e=fB.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WT(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ww).join(`
`)}function qT(D){let A=[];for(let e in D){let t=D[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function _T(D,A){let e={},t=D.getProgramParameter(A,D.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=D.getActiveAttrib(A,i),n=s.name,w=1;s.type===D.FLOAT_MAT2&&(w=2),s.type===D.FLOAT_MAT3&&(w=3),s.type===D.FLOAT_MAT4&&(w=4),e[n]={type:s.type,location:D.getAttribLocation(A,n),locationSize:w}}return e}function Ww(D){return D!==""}function Ha(D,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return D.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function ka(D,A){return D.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var $T=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oo(D){return D.replace($T,eQ)}var AQ=new Map;function eQ(D,A){let e=He[A];if(e===void 0){let t=AQ.get(A);if(t!==void 0)e=He[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return Oo(e)}var tQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Va(D){return D.replace(tQ,DQ)}function DQ(D,A,e,t){let i="";for(let s=parseInt(A);s<parseInt(e);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Za(D){let A=`precision ${D.precision} float;
	precision ${D.precision} int;
	precision ${D.precision} sampler2D;
	precision ${D.precision} samplerCube;
	precision ${D.precision} sampler3D;
	precision ${D.precision} sampler2DArray;
	precision ${D.precision} sampler2DShadow;
	precision ${D.precision} samplerCubeShadow;
	precision ${D.precision} sampler2DArrayShadow;
	precision ${D.precision} isampler2D;
	precision ${D.precision} isampler3D;
	precision ${D.precision} isamplerCube;
	precision ${D.precision} isampler2DArray;
	precision ${D.precision} usampler2D;
	precision ${D.precision} usampler3D;
	precision ${D.precision} usamplerCube;
	precision ${D.precision} usampler2DArray;
	`;return D.precision==="highp"?A+=`
#define HIGH_PRECISION`:D.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:D.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function iQ(D){let A="SHADOWMAP_TYPE_BASIC";return D.shadowMapType===pw?A="SHADOWMAP_TYPE_PCF":D.shadowMapType===OP?A="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===WD&&(A="SHADOWMAP_TYPE_VSM"),A}function sQ(D){let A="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case Ts:case Qs:A="ENVMAP_TYPE_CUBE";break;case Hw:A="ENVMAP_TYPE_CUBE_UV";break}return A}function nQ(D){let A="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===Qs&&(A="ENVMAP_MODE_REFRACTION"),A}function wQ(D){let A="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case Wg:A="ENVMAP_BLENDING_MULTIPLY";break;case _r:A="ENVMAP_BLENDING_MIX";break;case $r:A="ENVMAP_BLENDING_ADD";break}return A}function CQ(D){let A=D.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function PQ(D,A,e,t){let i=D.getContext(),s=e.defines,n=e.vertexShader,w=e.fragmentShader,C=iQ(e),P=sQ(e),o=nQ(e),g=wQ(e),B=CQ(e),I=WT(e),r=qT(s),z=i.createProgram(),c,a,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,r].filter(Ww).join(`
`),c.length>0&&(c+=`
`),a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,r].filter(Ww).join(`
`),a.length>0&&(a+=`
`)):(c=[Za(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,r,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?
