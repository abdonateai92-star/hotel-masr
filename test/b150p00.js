var Gr=0,Hg=1,Ur=2;var kg=1,vP=2,XD=3,UD=0,Nt=1,he=2,mt=0,is=1,WD=2,Vg=3,Zg=4,uP=5,CD=100,xr=101,yr=102,Lr=103,Rr=104,Es=200,Nr=201,br=202,Yr=203,$C=204,AP=205,Yw=206,pr=207,pw=208,Fr=209,Sr=210,Hr=211,kr=212,Vr=213,Zr=214,hP=0,OP=1,fP=2,ss=3,mP=4,GP=5,UP=6,xP=7,Jg=0,Jr=1,Kr=2,zi=0,yP=1,LP=2,RP=3,cn=4,Xr=5,NP=6,bP=7,Ug="attached",Wr="detached",Kg=300,zs=301,Ts=302,YP=303,pP=304,Fw=306,Pt=1e3,FD=1001,sn=1002,ft=1003,FP=1004;var Qs=1005;var Kt=1006,En=1007;var RD=1008;var cD=1009,Xg=1010,Wg=1011,zn=1012,SP=1013,bi=1014,ED=1015,Ft=1016,HP=1017,kP=1018,Ti=1020,qg=35902,_g=1021,$g=1022,qt=1023,Ao=1024,eo=1025,Ds=1026,oi=1027,VP=1028,ZP=1029,to=1030,JP=1031;var KP=1033,Sw=33776,Hw=33777,kw=33778,Vw=33779,XP=35840,WP=35841,qP=35842,_P=35843,$P=36196,AB=37492,eB=37496,tB=37808,DB=37809,iB=37810,sB=37811,nB=37812,wB=37813,CB=37814,PB=37815,BB=37816,gB=37817,oB=37818,IB=37819,rB=37820,aB=37821,Zw=36492,MB=36494,cB=36495,Do=36283,EB=36284,zB=36285,TB=36286,qr=2200,_r=2201,$r=2202,ns=2300,ws=2301,_C=2302,es=2400,ts=2401,sw=2402,QB=2500,Aa=2501,io=0,Jw=1,Tn=2,ea=3200,ta=3201;var lB=0,Da=1,Qi="",Pe="srgb",Yt="srgb-linear",nw="linear",nt="srgb";var As=7680;var xg=519,ia=512,sa=513,na=514,so=515,wa=516,Ca=517,Pa=518,Ba=519,eP=35044;var no="300 es",SD=2e3,ww=2001,HD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let i=t.slice(0);for(let s=0,n=i.length;s<n;s++)i[s].call(this,A);A.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],YI=1234567,ew=Math.PI/180,Cs=180/Math.PI;function MD(){let D=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Ht[D&255]+Ht[D>>8&255]+Ht[D>>16&255]+Ht[D>>24&255]+"-"+Ht[A&255]+Ht[A>>8&255]+"-"+Ht[A>>16&15|64]+Ht[A>>24&255]+"-"+Ht[e&63|128]+Ht[e>>8&255]+"-"+Ht[e>>16&255]+Ht[e>>24&255]+Ht[t&255]+Ht[t>>8&255]+Ht[t>>16&255]+Ht[t>>24&255]).toLowerCase()}function Fe(D,A,e){return Math.max(A,Math.min(e,D))}function wo(D,A){return(D%A+A)%A}function GM(D,A,e,t,i){return t+(D-A)*(i-t)/(e-A)}function UM(D,A,e){return D!==A?(e-D)/(A-D):0}function tw(D,A,e){return(1-e)*D+e*A}function xM(D,A,e,t){return tw(D,A,1-Math.exp(-e*t))}function yM(D,A=1){return A-Math.abs(wo(D,A*2)-A)}function LM(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*(3-2*D))}function RM(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*D*(D*(D*6-15)+10))}function NM(D,A){return D+Math.floor(Math.random()*(A-D+1))}function bM(D,A){return D+Math.random()*(A-D)}function YM(D){return D*(.5-Math.random())}function pM(D){D!==void 0&&(YI=D);let A=YI+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function FM(D){return D*ew}function SM(D){return D*Cs}function HM(D){return(D&D-1)===0&&D!==0}function kM(D){return Math.pow(2,Math.ceil(Math.log(D)/Math.LN2))}function VM(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function ZM(D,A,e,t,i){let s=Math.cos,n=Math.sin,w=s(e/2),C=n(e/2),P=s((A+t)/2),g=n((A+t)/2),B=s((A-t)/2),o=n((A-t)/2),I=s((t-A)/2),a=n((t-A)/2);switch(i){case"XYX":D.set(w*g,C*B,C*o,w*P);break;case"YZY":D.set(C*o,w*g,C*B,w*P);break;case"ZXZ":D.set(C*B,C*o,w*g,w*P);break;case"XZX":D.set(w*g,C*a,C*I,w*P);break;case"YXY":D.set(C*I,w*g,C*a,w*P);break;case"ZYZ":D.set(C*a,C*I,w*g,w*P);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function GD(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return D/4294967295;case Uint16Array:return D/65535;case Uint8Array:return D/255;case Int32Array:return Math.max(D/2147483647,-1);case Int16Array:return Math.max(D/32767,-1);case Int8Array:return Math.max(D/127,-1);default:throw new Error("Invalid component type.")}}function Ct(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return Math.round(D*4294967295);case Uint16Array:return Math.round(D*65535);case Uint8Array:return Math.round(D*255);case Int32Array:return Math.round(D*2147483647);case Int16Array:return Math.round(D*32767);case Int8Array:return Math.round(D*127);default:throw new Error("Invalid component type.")}}var Co={DEG2RAD:ew,RAD2DEG:Cs,generateUUID:MD,clamp:Fe,euclideanModulo:wo,mapLinear:GM,inverseLerp:UM,lerp:tw,damp:xM,pingpong:yM,smoothstep:LM,smootherstep:RM,randInt:NM,randFloat:bM,randFloatSpread:YM,seededRandom:pM,degToRad:FM,radToDeg:SM,isPowerOfTwo:HM,ceilPowerOfTwo:kM,floorPowerOfTwo:VM,setQuaternionFromProperEuler:ZM,normalize:Ct,denormalize:GD},fA=class D{constructor(A=0,e=0){D.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,i=A.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Fe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),i=Math.sin(e),s=this.x-A.x,n=this.y-A.y;return this.x=s*t-n*i+A.x,this.y=s*i+n*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class D{constructor(A,e,t,i,s,n,w,C,P){D.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,n,w,C,P)}set(A,e,t,i,s,n,w,C,P){let g=this.elements;return g[0]=A,g[1]=i,g[2]=w,g[3]=e,g[4]=s,g[5]=C,g[6]=t,g[7]=n,g[8]=P,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,n=t[0],w=t[3],C=t[6],P=t[1],g=t[4],B=t[7],o=t[2],I=t[5],a=t[8],z=i[0],c=i[3],r=i[6],l=i[1],T=i[4],E=i[7],O=i[2],f=i[5],v=i[8];return s[0]=n*z+w*l+C*O,s[3]=n*c+w*T+C*f,s[6]=n*r+w*E+C*v,s[1]=P*z+g*l+B*O,s[4]=P*c+g*T+B*f,s[7]=P*r+g*E+B*v,s[2]=o*z+I*l+a*O,s[5]=o*c+I*T+a*f,s[8]=o*r+I*E+a*v,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],g=A[8];return e*n*g-e*w*P-t*s*g+t*w*C+i*s*P-i*n*C}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],g=A[8],B=g*n-w*P,o=w*C-g*s,I=P*s-n*C,a=e*B+t*o+i*I;if(a===0)return this.set(0,0,0,0,0,0,0,0,0);let z=1/a;return A[0]=B*z,A[1]=(i*P-g*t)*z,A[2]=(w*t-i*n)*z,A[3]=o*z,A[4]=(g*e-i*C)*z,A[5]=(i*s-w*e)*z,A[6]=I*z,A[7]=(t*C-P*e)*z,A[8]=(n*e-t*s)*z,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,i,s,n,w){let C=Math.cos(s),P=Math.sin(s);return this.set(t*C,t*P,-t*(C*n+P*w)+n+A,-i*P,i*C,-i*(-P*n+C*w)+w+e,0,0,1),this}scale(A,e){return this.premultiply(Dg.makeScale(A,e)),this}rotate(A){return this.premultiply(Dg.makeRotation(-A)),this}translate(A,e){return this.premultiply(Dg.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Dg=new Ue;function Po(D){for(let A=D.length-1;A>=0;--A)if(D[A]>=65535)return!0;return!1}function nn(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function ga(){let D=nn("canvas");return D.style.display="block",D}var pI={};function ls(D){D in pI||(pI[D]=!0,console.warn(D))}function oa(D,A,e){return new Promise(function(t,i){function s(){switch(D.clientWaitSync(A,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:i();break;case D.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function Ia(D){let A=D.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function ra(D){let A=D.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var FI=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),SI=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JM(){let D={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer===nt&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===nt&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?nw:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,n){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return D.define({[Yt]:{primaries:A,whitePoint:t,transfer:nw,toXYZ:FI,fromXYZ:SI,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:A,whitePoint:t,transfer:nt,toXYZ:FI,fromXYZ:SI,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),D}var ke=JM();function gi(D){return D<.04045?D*.0773993808:Math.pow(D*.9478672986+.0521327014,2.4)}function tn(D){return D<.0031308?D*12.92:1.055*Math.pow(D,.41666)-.055}var bs,tP=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{bs===void 0&&(bs=nn("canvas")),bs.width=A.width,bs.height=A.height;let t=bs.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=nn("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let i=t.getImageData(0,0,A.width,A.height),s=i.data;for(let n=0;n<s.length;n++)s[n]=gi(s[n]/255)*255;return t.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(gi(e[t]/255)*255):e[t]=gi(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},KM=0,Cw=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KM++}),this.uuid=MD(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let n=0,w=i.length;n<w;n++)i[n].isDataTexture?s.push(ig(i[n].image)):s.push(ig(i[n]))}else s=ig(i);t.url=s}return e||(A.images[this.uuid]=t),t}};function ig(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap?tP.getDataURL(D):D.data?{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var XM=0,xt=class D extends HD{constructor(A=D.DEFAULT_IMAGE,e=D.DEFAULT_MAPPING,t=FD,i=FD,s=Kt,n=RD,w=qt,C=cD,P=D.DEFAULT_ANISOTROPY,g=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XM++}),this.uuid=MD(),this.name="",this.source=new Cw(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=n,this.anisotropy=P,this.format=w,this.internalFormat=null,this.type=C,this.offset=new fA(0,0),this.repeat=new fA(1,1),this.center=new fA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Kg)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Pt:A.x=A.x-Math.floor(A.x);break;case FD:A.x=A.x<0?0:1;break;case sn:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Pt:A.y=A.y-Math.floor(A.y);break;case FD:A.y=A.y<0?0:1;break;case sn:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};xt.DEFAULT_IMAGE=null;xt.DEFAULT_MAPPING=Kg;xt.DEFAULT_ANISOTROPY=1;var it=class D{constructor(A=0,e=0,t=0,i=1){D.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,i){return this.x=A,this.y=e,this.z=t,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=this.w,n=A.elements;return this.x=n[0]*e+n[4]*t+n[8]*i+n[12]*s,this.y=n[1]*e+n[5]*t+n[9]*i+n[13]*s,this.z=n[2]*e+n[6]*t+n[10]*i+n[14]*s,this.w=n[3]*e+n[7]*t+n[11]*i+n[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,i,s,C=A.elements,P=C[0],g=C[4],B=C[8],o=C[1],I=C[5],a=C[9],z=C[2],c=C[6],r=C[10];if(Math.abs(g-o)<.01&&Math.abs(B-z)<.01&&Math.abs(a-c)<.01){if(Math.abs(g+o)<.1&&Math.abs(B+z)<.1&&Math.abs(a+c)<.1&&Math.abs(P+I+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(P+1)/2,E=(I+1)/2,O=(r+1)/2,f=(g+o)/4,v=(B+z)/4,h=(a+c)/4;return T>E&&T>O?T<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(T),i=f/t,s=v/t):E>O?E<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),t=f/i,s=h/i):O<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(O),t=v/s,i=h/s),this.set(t,i,s,e),this}let l=Math.sqrt((c-a)*(c-a)+(B-z)*(B-z)+(o-g)*(o-g));return Math.abs(l)<.001&&(l=1),this.x=(c-a)/l,this.y=(B-z)/l,this.z=(o-g)/l,this.w=Math.acos((P+I+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this.z=Fe(this.z,A.z,e.z),this.w=Fe(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this.z=Fe(this.z,A,e),this.w=Fe(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},DP=class extends HD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new it(0,0,A,e),this.scissorTest=!1,this.viewport=new it(0,0,A,e);let i={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new xt(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let n=t.count;for(let w=0;w<n;w++)this.textures[w]=s.clone(),this.textures[w].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,i=A.textures.length;t<i;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new Cw(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},dt=class extends DP{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},Pw=class extends xt{constructor(A=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=FD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var iP=class extends xt{constructor(A=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ft,this.minFilter=ft,this.wrapR=FD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(A=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=i}static slerpFlat(A,e,t,i,s,n,w){let C=t[i+0],P=t[i+1],g=t[i+2],B=t[i+3],o=s[n+0],I=s[n+1],a=s[n+2],z=s[n+3];if(w===0){A[e+0]=C,A[e+1]=P,A[e+2]=g,A[e+3]=B;return}if(w===1){A[e+0]=o,A[e+1]=I,A[e+2]=a,A[e+3]=z;return}if(B!==z||C!==o||P!==I||g!==a){let c=1-w,r=C*o+P*I+g*a+B*z,l=r>=0?1:-1,T=1-r*r;if(T>Number.EPSILON){let O=Math.sqrt(T),f=Math.atan2(O,r*l);c=Math.sin(c*f)/O,w=Math.sin(w*f)/O}let E=w*l;if(C=C*c+o*E,P=P*c+I*E,g=g*c+a*E,B=B*c+z*E,c===1-w){let O=1/Math.sqrt(C*C+P*P+g*g+B*B);C*=O,P*=O,g*=O,B*=O}}A[e]=C,A[e+1]=P,A[e+2]=g,A[e+3]=B}static multiplyQuaternionsFlat(A,e,t,i,s,n){let w=t[i],C=t[i+1],P=t[i+2],g=t[i+3],B=s[n],o=s[n+1],I=s[n+2],a=s[n+3];return A[e]=w*a+g*B+C*I-P*o,A[e+1]=C*a+g*o+P*B-w*I,A[e+2]=P*a+g*I+w*o-C*B,A[e+3]=g*a-w*B-C*o-P*I,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,i){return this._x=A,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,i=A._y,s=A._z,n=A._order,w=Math.cos,C=Math.sin,P=w(t/2),g=w(i/2),B=w(s/2),o=C(t/2),I=C(i/2),a=C(s/2);switch(n){case"XYZ":this._x=o*g*B+P*I*a,this._y=P*I*B-o*g*a,this._z=P*g*a+o*I*B,this._w=P*g*B-o*I*a;break;case"YXZ":this._x=o*g*B+P*I*a,this._y=P*I*B-o*g*a,this._z=P*g*a-o*I*B,this._w=P*g*B+o*I*a;break;case"ZXY":this._x=o*g*B-P*I*a,this._y=P*I*B+o*g*a,this._z=P*g*a+o*I*B,this._w=P*g*B-o*I*a;break;case"ZYX":this._x=o*g*B-P*I*a,this._y=P*I*B+o*g*a,this._z=P*g*a-o*I*B,this._w=P*g*B+o*I*a;break;case"YZX":this._x=o*g*B+P*I*a,this._y=P*I*B+o*g*a,this._z=P*g*a-o*I*B,this._w=P*g*B-o*I*a;break;case"XZY":this._x=o*g*B-P*I*a,this._y=P*I*B-o*g*a,this._z=P*g*a+o*I*B,this._w=P*g*B+o*I*a;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,i=Math.sin(t);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],i=e[4],s=e[8],n=e[1],w=e[5],C=e[9],P=e[2],g=e[6],B=e[10],o=t+w+B;if(o>0){let I=.5/Math.sqrt(o+1);this._w=.25/I,this._x=(g-C)*I,this._y=(s-P)*I,this._z=(n-i)*I}else if(t>w&&t>B){let I=2*Math.sqrt(1+t-w-B);this._w=(g-C)/I,this._x=.25*I,this._y=(i+n)/I,this._z=(s+P)/I}else if(w>B){let I=2*Math.sqrt(1+w-t-B);this._w=(s-P)/I,this._x=(i+n)/I,this._y=.25*I,this._z=(C+g)/I}else{let I=2*Math.sqrt(1+B-t-w);this._w=(n-i)/I,this._x=(s+P)/I,this._y=(C+g)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(Fe(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,i=A._y,s=A._z,n=A._w,w=e._x,C=e._y,P=e._z,g=e._w;return this._x=t*g+n*w+i*P-s*C,this._y=i*g+n*C+s*w-t*P,this._z=s*g+n*P+t*C-i*w,this._w=n*g-t*w-i*C-s*P,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,i=this._y,s=this._z,n=this._w,w=n*A._w+t*A._x+i*A._y+s*A._z;if(w<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,w=-w):this.copy(A),w>=1)return this._w=n,this._x=t,this._y=i,this._z=s,this;let C=1-w*w;if(C<=Number.EPSILON){let I=1-e;return this._w=I*n+e*this._w,this._x=I*t+e*this._x,this._y=I*i+e*this._y,this._z=I*s+e*this._z,this.normalize(),this}let P=Math.sqrt(C),g=Math.atan2(P,w),B=Math.sin((1-e)*g)/P,o=Math.sin(e*g)/P;return this._w=n*B+this._w*o,this._x=t*B+this._x*o,this._y=i*B+this._y*o,this._z=s*B+this._z*o,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class D{constructor(A=0,e=0,t=0){D.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(HI.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(HI.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*i,this.y=s[1]*e+s[4]*t+s[7]*i,this.z=s[2]*e+s[5]*t+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=A.elements,n=1/(s[3]*e+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*i+s[12])*n,this.y=(s[1]*e+s[5]*t+s[9]*i+s[13])*n,this.z=(s[2]*e+s[6]*t+s[10]*i+s[14])*n,this}applyQuaternion(A){let e=this.x,t=this.y,i=this.z,s=A.x,n=A.y,w=A.z,C=A.w,P=2*(n*i-w*t),g=2*(w*e-s*i),B=2*(s*t-n*e);return this.x=e+C*P+n*B-w*g,this.y=t+C*g+w*P-s*B,this.z=i+C*B+s*g-n*P,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*i,this.y=s[1]*e+s[5]*t+s[9]*i,this.z=s[2]*e+s[6]*t+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=Fe(this.x,A.x,e.x),this.y=Fe(this.y,A.y,e.y),this.z=Fe(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=Fe(this.x,A,e),this.y=Fe(this.y,A,e),this.z=Fe(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Fe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,i=A.y,s=A.z,n=e.x,w=e.y,C=e.z;return this.x=i*C-s*w,this.y=s*n-t*C,this.z=t*w-i*n,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return sg.copy(this).projectOnVector(A),this.sub(sg)}reflect(A){return this.sub(sg.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Fe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,i=this.z-A.z;return e*e+t*t+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let i=Math.sin(e)*A;return this.x=i*Math.sin(t),this.y=Math.cos(e)*A,this.z=i*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sg=new K,HI=new Ot,pt=class{constructor(A=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(OD.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(OD.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=OD.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let n=0,w=s.count;n<w;n++)A.isMesh===!0?A.getVertexPosition(n,OD):OD.fromBufferAttribute(s,n),OD.applyMatrix4(A.matrixWorld),this.expandByPoint(OD);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),lC.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),lC.copy(t.boundingBox)),lC.applyMatrix4(A.matrixWorld),this.union(lC)}let i=A.children;for(let s=0,n=i.length;s<n;s++)this.expandByObject(i[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,OD),OD.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(kn),jC.subVectors(this.max,kn),Ys.subVectors(A.a,kn),ps.subVectors(A.b,kn),Fs.subVectors(A.c,kn),ui.subVectors(ps,Ys),hi.subVectors(Fs,ps),Wi.subVectors(Ys,Fs);let e=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-Wi.z,Wi.y,ui.z,0,-ui.x,hi.z,0,-hi.x,Wi.z,0,-Wi.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-Wi.y,Wi.x,0];return!ng(e,Ys,ps,Fs,jC)||(e=[1,0,0,0,1,0,0,0,1],!ng(e,Ys,ps,Fs,jC))?!1:(dC.crossVectors(ui,hi),e=[dC.x,dC.y,dC.z],ng(e,Ys,ps,Fs,jC))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,OD).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(OD).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Di),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},Di=[new K,new K,new K,new K,new K,new K,new K,new K],OD=new K,lC=new pt,Ys=new K,ps=new K,Fs=new K,ui=new K,hi=new K,Wi=new K,kn=new K,jC=new K,dC=new K,qi=new K;function ng(D,A,e,t,i){for(let s=0,n=D.length-3;s<=n;s+=3){qi.fromArray(D,s);let w=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),C=A.dot(qi),P=e.dot(qi),g=t.dot(qi);if(Math.max(-Math.max(C,P,g),Math.min(C,P,g))>w)return!1}return!0}var WM=new pt,Vn=new K,wg=new K,DD=class{constructor(A=new K,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):WM.setFromPoints(A).getCenter(t);let i=0;for(let s=0,n=A.length;s<n;s++)i=Math.max(i,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Vn.subVectors(A,this.center);let e=Vn.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(Vn,i/t),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(wg.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Vn.copy(A.center).add(wg)),this.expandByPoint(Vn.copy(A.center).sub(wg))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new K,Cg=new K,vC=new K,Oi=new K,Pg=new K,uC=new K,Bg=new K,Ui=class{constructor(A=new K,e=new K(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,ii)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=ii.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(A))}distanceSqToSegment(A,e,t,i){Cg.copy(A).add(e).multiplyScalar(.5),vC.copy(e).sub(A).normalize(),Oi.copy(this.origin).sub(Cg);let s=A.distanceTo(e)*.5,n=-this.direction.dot(vC),w=Oi.dot(this.direction),C=-Oi.dot(vC),P=Oi.lengthSq(),g=Math.abs(1-n*n),B,o,I,a;if(g>0)if(B=n*C-w,o=n*w-C,a=s*g,B>=0)if(o>=-a)if(o<=a){let z=1/g;B*=z,o*=z,I=B*(B+n*o+2*w)+o*(n*B+o+2*C)+P}else o=s,B=Math.max(0,-(n*o+w)),I=-B*B+o*(o+2*C)+P;else o=-s,B=Math.max(0,-(n*o+w)),I=-B*B+o*(o+2*C)+P;else o<=-a?(B=Math.max(0,-(-n*s+w)),o=B>0?-s:Math.min(Math.max(-s,-C),s),I=-B*B+o*(o+2*C)+P):o<=a?(B=0,o=Math.min(Math.max(-s,-C),s),I=o*(o+2*C)+P):(B=Math.max(0,-(n*s+w)),o=B>0?s:Math.min(Math.max(-s,-C),s),I=-B*B+o*(o+2*C)+P);else o=n>0?-s:s,B=Math.max(0,-(n*o+w)),I=-B*B+o*(o+2*C)+P;return t&&t.copy(this.origin).addScaledVector(this.direction,B),i&&i.copy(Cg).addScaledVector(vC,o),I}intersectSphere(A,e){ii.subVectors(A.center,this.origin);let t=ii.dot(this.direction),i=ii.dot(ii)-t*t,s=A.radius*A.radius;if(i>s)return null;let n=Math.sqrt(s-i),w=t-n,C=t+n;return C<0?null:w<0?this.at(C,e):this.at(w,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,i,s,n,w,C,P=1/this.direction.x,g=1/this.direction.y,B=1/this.direction.z,o=this.origin;return P>=0?(t=(A.min.x-o.x)*P,i=(A.max.x-o.x)*P):(t=(A.max.x-o.x)*P,i=(A.min.x-o.x)*P),g>=0?(s=(A.min.y-o.y)*g,n=(A.max.y-o.y)*g):(s=(A.max.y-o.y)*g,n=(A.min.y-o.y)*g),t>n||s>i||((s>t||isNaN(t))&&(t=s),(n<i||isNaN(i))&&(i=n),B>=0?(w=(A.min.z-o.z)*B,C=(A.max.z-o.z)*B):(w=(A.max.z-o.z)*B,C=(A.min.z-o.z)*B),t>C||w>i)||((w>t||t!==t)&&(t=w),(C<i||i!==i)&&(i=C),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(A){return this.intersectBox(A,ii)!==null}intersectTriangle(A,e,t,i,s){Pg.subVectors(e,A),uC.subVectors(t,A),Bg.crossVectors(Pg,uC);let n=this.direction.dot(Bg),w;if(n>0){if(i)return null;w=1}else if(n<0)w=-1,n=-n;else return null;Oi.subVectors(this.origin,A);let C=w*this.direction.dot(uC.crossVectors(Oi,uC));if(C<0)return null;let P=w*this.direction.dot(Pg.cross(Oi));if(P<0||C+P>n)return null;let g=-w*Oi.dot(Bg);return g<0?null:this.at(g/n,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class D{constructor(A,e,t,i,s,n,w,C,P,g,B,o,I,a,z,c){D.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,n,w,C,P,g,B,o,I,a,z,c)}set(A,e,t,i,s,n,w,C,P,g,B,o,I,a,z,c){let r=this.elements;return r[0]=A,r[4]=e,r[8]=t,r[12]=i,r[1]=s,r[5]=n,r[9]=w,r[13]=C,r[2]=P,r[6]=g,r[10]=B,r[14]=o,r[3]=I,r[7]=a,r[11]=z,r[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new D().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,i=1/Ss.setFromMatrixColumn(A,0).length(),s=1/Ss.setFromMatrixColumn(A,1).length(),n=1/Ss.setFromMatrixColumn(A,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*n,e[9]=t[9]*n,e[10]=t[10]*n,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,i=A.y,s=A.z,n=Math.cos(t),w=Math.sin(t),C=Math.cos(i),P=Math.sin(i),g=Math.cos(s),B=Math.sin(s);if(A.order==="XYZ"){let o=n*g,I=n*B,a=w*g,z=w*B;e[0]=C*g,e[4]=-C*B,e[8]=P,e[1]=I+a*P,e[5]=o-z*P,e[9]=-w*C,e[2]=z-o*P,e[6]=a+I*P,e[10]=n*C}else if(A.order==="YXZ"){let o=C*g,I=C*B,a=P*g,z=P*B;e[0]=o+z*w,e[4]=a*w-I,e[8]=n*P,e[1]=n*B,e[5]=n*g,e[9]=-w,e[2]=I*w-a,e[6]=z+o*w,e[10]=n*C}else if(A.order==="ZXY"){let o=C*g,I=C*B,a=P*g,z=P*B;e[0]=o-z*w,e[4]=-n*B,e[8]=a+I*w,e[1]=I+a*w,e[5]=n*g,e[9]=z-o*w,e[2]=-n*P,e[6]=w,e[10]=n*C}else if(A.order==="ZYX"){let o=n*g,I=n*B,a=w*g,z=w*B;e[0]=C*g,e[4]=a*P-I,e[8]=o*P+z,e[1]=C*B,e[5]=z*P+o,e[9]=I*P-a,e[2]=-P,e[6]=w*C,e[10]=n*C}else if(A.order==="YZX"){let o=n*C,I=n*P,a=w*C,z=w*P;e[0]=C*g,e[4]=z-o*B,e[8]=a*B+I,e[1]=B,e[5]=n*g,e[9]=-w*g,e[2]=-P*g,e[6]=I*B+a,e[10]=o-z*B}else if(A.order==="XZY"){let o=n*C,I=n*P,a=w*C,z=w*P;e[0]=C*g,e[4]=-B,e[8]=P*g,e[1]=o*B+z,e[5]=n*g,e[9]=I*B-a,e[2]=a*B-I,e[6]=w*g,e[10]=z*B+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(qM,A,_M)}lookAt(A,e,t){let i=this.elements;return nD.subVectors(A,e),nD.lengthSq()===0&&(nD.z=1),nD.normalize(),fi.crossVectors(t,nD),fi.lengthSq()===0&&(Math.abs(t.z)===1?nD.x+=1e-4:nD.z+=1e-4,nD.normalize(),fi.crossVectors(t,nD)),fi.normalize(),hC.crossVectors(nD,fi),i[0]=fi.x,i[4]=hC.x,i[8]=nD.x,i[1]=fi.y,i[5]=hC.y,i[9]=nD.y,i[2]=fi.z,i[6]=hC.z,i[10]=nD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,n=t[0],w=t[4],C=t[8],P=t[12],g=t[1],B=t[5],o=t[9],I=t[13],a=t[2],z=t[6],c=t[10],r=t[14],l=t[3],T=t[7],E=t[11],O=t[15],f=i[0],v=i[4],h=i[8],j=i[12],d=i[1],m=i[5],F=i[9],X=i[13],DA=i[2],oA=i[6],gA=i[10],sA=i[14],AA=i[3],CA=i[7],jA=i[11],VA=i[15];return s[0]=n*f+w*d+C*DA+P*AA,s[4]=n*v+w*m+C*oA+P*CA,s[8]=n*h+w*F+C*gA+P*jA,s[12]=n*j+w*X+C*sA+P*VA,s[1]=g*f+B*d+o*DA+I*AA,s[5]=g*v+B*m+o*oA+I*CA,s[9]=g*h+B*F+o*gA+I*jA,s[13]=g*j+B*X+o*sA+I*VA,s[2]=a*f+z*d+c*DA+r*AA,s[6]=a*v+z*m+c*oA+r*CA,s[10]=a*h+z*F+c*gA+r*jA,s[14]=a*j+z*X+c*sA+r*VA,s[3]=l*f+T*d+E*DA+O*AA,s[7]=l*v+T*m+E*oA+O*CA,s[11]=l*h+T*F+E*gA+O*jA,s[15]=l*j+T*X+E*sA+O*VA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],i=A[8],s=A[12],n=A[1],w=A[5],C=A[9],P=A[13],g=A[2],B=A[6],o=A[10],I=A[14],a=A[3],z=A[7],c=A[11],r=A[15];return a*(+s*C*B-i*P*B-s*w*o+t*P*o+i*w*I-t*C*I)+z*(+e*C*I-e*P*o+s*n*o-i*n*I+i*P*g-s*C*g)+c*(+e*P*B-e*w*I-s*n*B+t*n*I+s*w*g-t*P*g)+r*(-i*w*g-e*C*B+e*w*o+i*n*B-t*n*o+t*C*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],n=A[4],w=A[5],C=A[6],P=A[7],g=A[8],B=A[9],o=A[10],I=A[11],a=A[12],z=A[13],c=A[14],r=A[15],l=B*c*P-z*o*P+z*C*I-w*c*I-B*C*r+w*o*r,T=a*o*P-g*c*P-a*C*I+n*c*I+g*C*r-n*o*r,E=g*z*P-a*B*P+a*w*I-n*z*I-g*w*r+n*B*r,O=a*B*C-g*z*C-a*w*o+n*z*o+g*w*c-n*B*c,f=e*l+t*T+i*E+s*O;if(f===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/f;return A[0]=l*v,A[1]=(z*o*s-B*c*s-z*i*I+t*c*I+B*i*r-t*o*r)*v,A[2]=(w*c*s-z*C*s+z*i*P-t*c*P-w*i*r+t*C*r)*v,A[3]=(B*C*s-w*o*s-B*i*P+t*o*P+w*i*I-t*C*I)*v,A[4]=T*v,A[5]=(g*c*s-a*o*s+a*i*I-e*c*I-g*i*r+e*o*r)*v,A[6]=(a*C*s-n*c*s-a*i*P+e*c*P+n*i*r-e*C*r)*v,A[7]=(n*o*s-g*C*s+g*i*P-e*o*P-n*i*I+e*C*I)*v,A[8]=E*v,A[9]=(a*B*s-g*z*s-a*t*I+e*z*I+g*t*r-e*B*r)*v,A[10]=(n*z*s-a*w*s+a*t*P-e*z*P-n*t*r+e*w*r)*v,A[11]=(g*w*s-n*B*s-g*t*P+e*B*P+n*t*I-e*w*I)*v,A[12]=O*v,A[13]=(g*z*i-a*B*i+a*t*o-e*z*o-g*t*c+e*B*c)*v,A[14]=(a*w*i-n*z*i-a*t*C+e*z*C+n*t*c-e*w*c)*v,A[15]=(n*B*i-g*w*i+g*t*C-e*B*C-n*t*o+e*w*o)*v,this}scale(A){let e=this.elements,t=A.x,i=A.y,s=A.z;return e[0]*=t,e[4]*=i,e[8]*=s,e[1]*=t,e[5]*=i,e[9]*=s,e[2]*=t,e[6]*=i,e[10]*=s,e[3]*=t,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),i=Math.sin(e),s=1-t,n=A.x,w=A.y,C=A.z,P=s*n,g=s*w;return this.set(P*n+t,P*w-i*C,P*C+i*w,0,P*w+i*C,g*w+t,g*C-i*n,0,P*C-i*w,g*C+i*n,s*C*C+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,i,s,n){return this.set(1,t,s,0,A,1,n,0,e,i,1,0,0,0,0,1),this}compose(A,e,t){let i=this.elements,s=e._x,n=e._y,w=e._z,C=e._w,P=s+s,g=n+n,B=w+w,o=s*P,I=s*g,a=s*B,z=n*g,c=n*B,r=w*B,l=C*P,T=C*g,E=C*B,O=t.x,f=t.y,v=t.z;return i[0]=(1-(z+r))*O,i[1]=(I+E)*O,i[2]=(a-T)*O,i[3]=0,i[4]=(I-E)*f,i[5]=(1-(o+r))*f,i[6]=(c+l)*f,i[7]=0,i[8]=(a+T)*v,i[9]=(c-l)*v,i[10]=(1-(o+z))*v,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,t){let i=this.elements,s=Ss.set(i[0],i[1],i[2]).length(),n=Ss.set(i[4],i[5],i[6]).length(),w=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],fD.copy(this);let P=1/s,g=1/n,B=1/w;return fD.elements[0]*=P,fD.elements[1]*=P,fD.elements[2]*=P,fD.elements[4]*=g,fD.elements[5]*=g,fD.elements[6]*=g,fD.elements[8]*=B,fD.elements[9]*=B,fD.elements[10]*=B,e.setFromRotationMatrix(fD),t.x=s,t.y=n,t.z=w,this}makePerspective(A,e,t,i,s,n,w=SD){let C=this.elements,P=2*s/(e-A),g=2*s/(t-i),B=(e+A)/(e-A),o=(t+i)/(t-i),I,a;if(w===SD)I=-(n+s)/(n-s),a=-2*n*s/(n-s);else if(w===ww)I=-n/(n-s),a=-n*s/(n-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+w);return C[0]=P,C[4]=0,C[8]=B,C[12]=0,C[1]=0,C[5]=g,C[9]=o,C[13]=0,C[2]=0,C[6]=0,C[10]=I,C[14]=a,C[3]=0,C[7]=0,C[11]=-1,C[15]=0,this}makeOrthographic(A,e,t,i,s,n,w=SD){let C=this.elements,P=1/(e-A),g=1/(t-i),B=1/(n-s),o=(e+A)*P,I=(t+i)*g,a,z;if(w===SD)a=(n+s)*B,z=-2*B;else if(w===ww)a=s*B,z=-1*B;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+w);return C[0]=2*P,C[4]=0,C[8]=0,C[12]=-o,C[1]=0,C[5]=2*g,C[9]=0,C[13]=-I,C[2]=0,C[6]=0,C[10]=z,C[14]=-a,C[3]=0,C[7]=0,C[11]=0,C[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},Ss=new K,fD=new le,qM=new K(0,0,0),_M=new K(1,1,1),fi=new K,hC=new K,nD=new K,kI=new le,VI=new Ot,xD=class D{constructor(A=0,e=0,t=0,i=D.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,i=this._order){return this._x=A,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let i=A.elements,s=i[0],n=i[4],w=i[8],C=i[1],P=i[5],g=i[9],B=i[2],o=i[6],I=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(-g,I),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(o,P),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(w,I),this._z=Math.atan2(C,P)):(this._y=Math.atan2(-B,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-B,I),this._z=Math.atan2(-n,P)):(this._y=0,this._z=Math.atan2(C,s));break;case"ZYX":this._y=Math.asin(-Fe(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(o,I),this._z=Math.atan2(C,s)):(this._x=0,this._z=Math.atan2(-n,P));break;case"YZX":this._z=Math.asin(Fe(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(-g,P),this._y=Math.atan2(-B,s)):(this._x=0,this._y=Math.atan2(w,I));break;case"XZY":this._z=Math.asin(-Fe(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(o,P),this._y=Math.atan2(w,s)):(this._x=Math.atan2(-g,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return kI.makeRotationFromQuaternion(A),this.setFromRotationMatrix(kI,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return VI.setFromEuler(this),this.setFromQuaternion(VI,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xD.DEFAULT_ORDER="XYZ";var wn=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},$M=0,ZI=new K,Hs=new Ot,si=new le,OC=new K,Zn=new K,Ac=new K,ec=new Ot,JI=new K(1,0,0),KI=new K(0,1,0),XI=new K(0,0,1),WI={type:"added"},tc={type:"removed"},ks={type:"childadded",child:null},gg={type:"childremoved",child:null},wt=class D extends HD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$M++}),this.uuid=MD(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=D.DEFAULT_UP.clone();let A=new K,e=new xD,t=new Ot,i=new K(1,1,1);function s(){t.setFromEuler(e,!1)}function n(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(n),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new Ue}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=D.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return Hs.setFromAxisAngle(A,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(A,e){return Hs.setFromAxisAngle(A,e),this.quaternion.premultiply(Hs),this}rotateX(A){return this.rotateOnAxis(JI,A)}rotateY(A){return this.rotateOnAxis(KI,A)}rotateZ(A){return this.rotateOnAxis(XI,A)}translateOnAxis(A,e){return ZI.copy(A).applyQuaternion(this.quaternion),this.position.add(ZI.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(JI,A)}translateY(A){return this.translateOnAxis(KI,A)}translateZ(A){return this.translateOnAxis(XI,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?OC.copy(A):OC.set(A,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Zn,OC,this.up):si.lookAt(OC,Zn,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(si),this.quaternion.premultiply(Hs.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(WI),ks.child=A,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(tc),gg.child=A,this.dispatchEvent(gg),gg.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),si.multiply(A.parent.matrixWorld)),A.applyMatrix4(si),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(WI),ks.child=A,this.dispatchEvent(ks),ks.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let n=this.children[t].getObjectByProperty(A,e);if(n!==void 0)return n}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,A,Ac),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,ec,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,n=i.length;s<n;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(w=>({boxInitialized:w.boxInitialized,boxMin:w.box.min.toArray(),boxMax:w.box.max.toArray(),sphereInitialized:w.sphereInitialized,sphereRadius:w.sphere.radius,sphereCenter:w.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(w,C){return w[C.uuid]===void 0&&(w[C.uuid]=C.toJSON(A)),C.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let w=this.geometry.parameters;if(w!==void 0&&w.shapes!==void 0){let C=w.shapes;if(Array.isArray(C))for(let P=0,g=C.length;P<g;P++){let B=C[P];s(A.shapes,B)}else s(A.shapes,C)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let w=[];for(let C=0,P=this.material.length;C<P;C++)w.push(s(A.materials,this.material[C]));i.material=w}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let w=0;w<this.children.length;w++)i.children.push(this.children[w].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let w=0;w<this.animations.length;w++){let C=this.animations[w];i.animations.push(s(A.animations,C))}}if(e){let w=n(A.geometries),C=n(A.materials),P=n(A.textures),g=n(A.images),B=n(A.shapes),o=n(A.skeletons),I=n(A.animations),a=n(A.nodes);w.length>0&&(t.geometries=w),C.length>0&&(t.materials=C),P.length>0&&(t.textures=P),g.length>0&&(t.images=g),B.length>0&&(t.shapes=B),o.length>0&&(t.skeletons=o),I.length>0&&(t.animations=I),a.length>0&&(t.nodes=a)}return t.object=i,t;function n(w){let C=[];for(let P in w){let g=w[P];delete g.metadata,C.push(g)}return C}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let i=A.children[t];this.add(i.clone())}return this}};wt.DEFAULT_UP=new K(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mD=new K,ni=new K,og=new K,wi=new K,Vs=new K,Zs=new K,qI=new K,Ig=new K,rg=new K,ag=new K,Mg=new it,cg=new it,Eg=new it,Pi=class D{constructor(A=new K,e=new K,t=new K){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,i){i.subVectors(t,e),mD.subVectors(A,e),i.cross(mD);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,e,t,i,s){mD.subVectors(i,e),ni.subVectors(t,e),og.subVectors(A,e);let n=mD.dot(mD),w=mD.dot(ni),C=mD.dot(og),P=ni.dot(ni),g=ni.dot(og),B=n*P-w*w;if(B===0)return s.set(0,0,0),null;let o=1/B,I=(P*C-w*g)*o,a=(n*g-w*C)*o;return s.set(1-I-a,a,I)}static containsPoint(A,e,t,i){return this.getBarycoord(A,e,t,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(A,e,t,i,s,n,w,C){return this.getBarycoord(A,e,t,i,wi)===null?(C.x=0,C.y=0,"z"in C&&(C.z=0),"w"in C&&(C.w=0),null):(C.setScalar(0),C.addScaledVector(s,wi.x),C.addScaledVector(n,wi.y),C.addScaledVector(w,wi.z),C)}static getInterpolatedAttribute(A,e,t,i,s,n){return Mg.setScalar(0),cg.setScalar(0),Eg.setScalar(0),Mg.fromBufferAttribute(A,e),cg.fromBufferAttribute(A,t),Eg.fromBufferAttribute(A,i),n.setScalar(0),n.addScaledVector(Mg,s.x),n.addScaledVector(cg,s.y),n.addScaledVector(Eg,s.z),n}static isFrontFacing(A,e,t,i){return mD.subVectors(t,e),ni.subVectors(A,e),mD.cross(ni).dot(i)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,i){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,t,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return mD.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),mD.cross(ni).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return D.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return D.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,i,s){return D.getInterpolation(A,this.a,this.b,this.c,e,t,i,s)}containsPoint(A){return D.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return D.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,i=this.b,s=this.c,n,w;Vs.subVectors(i,t),Zs.subVectors(s,t),Ig.subVectors(A,t);let C=Vs.dot(Ig),P=Zs.dot(Ig);if(C<=0&&P<=0)return e.copy(t);rg.subVectors(A,i);let g=Vs.dot(rg),B=Zs.dot(rg);if(g>=0&&B<=g)return e.copy(i);let o=C*B-g*P;if(o<=0&&C>=0&&g<=0)return n=C/(C-g),e.copy(t).addScaledVector(Vs,n);ag.subVectors(A,s);let I=Vs.dot(ag),a=Zs.dot(ag);if(a>=0&&I<=a)return e.copy(s);let z=I*P-C*a;if(z<=0&&P>=0&&a<=0)return w=P/(P-a),e.copy(t).addScaledVector(Zs,w);let c=g*a-I*B;if(c<=0&&B-g>=0&&I-a>=0)return qI.subVectors(s,i),w=(B-g)/(B-g+(I-a)),e.copy(i).addScaledVector(qI,w);let r=1/(c+z+o);return n=z*r,w=o*r,e.copy(t).addScaledVector(Vs,n).addScaledVector(Zs,w)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},aa={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},fC={h:0,s:0,l:0};function zg(D,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?D+(A-D)*6*e:e<1/2?A:e<2/3?D+(A-D)*6*(2/3-e):D}var Ae=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=Pe){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(A,e,t,i=ke.workingColorSpace){return this.r=A,this.g=e,this.b=t,ke.toWorkingColorSpace(this,i),this}setHSL(A,e,t,i=ke.workingColorSpace){if(A=wo(A,1),e=Fe(e,0,1),t=Fe(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,n=2*t-s;this.r=zg(n,s,A+1/3),this.g=zg(n,s,A),this.b=zg(n,s,A-1/3)}return ke.toWorkingColorSpace(this,i),this}setStyle(A,e=Pe){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,n=i[1],w=i[2];switch(n){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(w))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],n=s.length;if(n===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=Pe){let t=aa[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=gi(A.r),this.g=gi(A.g),this.b=gi(A.b),this}copyLinearToSRGB(A){return this.r=tn(A.r),this.g=tn(A.g),this.b=tn(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Pe){return ke.fromWorkingColorSpace(kt.copy(this),A),Math.round(Fe(kt.r*255,0,255))*65536+Math.round(Fe(kt.g*255,0,255))*256+Math.round(Fe(kt.b*255,0,255))}getHexString(A=Pe){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=ke.workingColorSpace){ke.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,i=kt.g,s=kt.b,n=Math.max(t,i,s),w=Math.min(t,i,s),C,P,g=(w+n)/2;if(w===n)C=0,P=0;else{let B=n-w;switch(P=g<=.5?B/(n+w):B/(2-n-w),n){case t:C=(i-s)/B+(i<s?6:0);break;case i:C=(s-t)/B+2;break;case s:C=(t-i)/B+4;break}C/=6}return A.h=C,A.s=P,A.l=g,A}getRGB(A,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(kt.copy(this),e),A.r=kt.r,A.g=kt.g,A.b=kt.b,A}getStyle(A=Pe){ke.fromWorkingColorSpace(kt.copy(this),A);let e=kt.r,t=kt.g,i=kt.b;return A!==Pe?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(A,e,t){return this.getHSL(mi),this.setHSL(mi.h+A,mi.s+e,mi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(mi),A.getHSL(fC);let t=tw(mi.h,fC.h,e),i=tw(mi.s,fC.s,e),s=tw(mi.l,fC.l,e);return this.setHSL(t,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,i=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*i,this.g=s[1]*e+s[4]*t+s[7]*i,this.b=s[2]*e+s[5]*t+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new Ae;Ae.NAMES=aa;var Dc=0,Vt=class extends HD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=MD(),this.name="",this.type="Material",this.blending=is,this.side=UD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$C,this.blendDst=AP,this.blendEquation=CD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(t.blending=this.blending),this.side!==UD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==$C&&(t.blendSrc=this.blendSrc),this.blendDst!==AP&&(t.blendDst=this.blendDst),this.blendEquation!==CD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xg&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(t.stencilFail=this.stencilFail),this.stencilZFail!==As&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let n=[];for(let w in s){let C=s[w];delete C.metadata,n.push(C)}return n}if(e){let s=i(A.textures),n=i(A.images);s.length>0&&(t.textures=s),n.length>0&&(t.images=n)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Vt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xD,this.combine=Jg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var ut=new K,mC=new fA,et=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=eP,this.updateRanges=[],this.gpuType=ED,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=e.array[t+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)mC.fromBufferAttribute(this,e),mC.applyMatrix3(A),this.setXY(e,mC.x,mC.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyMatrix3(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyMatrix4(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.applyNormalMatrix(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)ut.fromBufferAttribute(this,e),ut.transformDirection(A),this.setXYZ(e,ut.x,ut.y,ut.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=GD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=GD(e,this.array)),e}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=GD(e,this.array)),e}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=GD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=GD(e,this.array)),e}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,i){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==eP&&(A.usage=this.usage),A}};var Bw=class extends et{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var gw=class extends et{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var Re=class extends et{constructor(A,e,t){super(new Float32Array(A),e,t)}},ic=0,aD=new le,Tg=new wt,Js=new K,wD=new pt,Jn=new pt,Rt=new K,We=class D extends HD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=MD(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(Po(A)?gw:Bw)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new Ue().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return aD.makeRotationFromQuaternion(A),this.applyMatrix4(aD),this}rotateX(A){return aD.makeRotationX(A),this.applyMatrix4(aD),this}rotateY(A){return aD.makeRotationY(A),this.applyMatrix4(aD),this}rotateZ(A){return aD.makeRotationZ(A),this.applyMatrix4(aD),this}translate(A,e,t){return aD.makeTranslation(A,e,t),this.applyMatrix4(aD),this}scale(A,e,t){return aD.makeScale(A,e,t),this.applyMatrix4(aD),this}lookAt(A){return Tg.lookAt(A),Tg.updateMatrix(),this.applyMatrix4(Tg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,s=A.length;i<s;i++){let n=A[i];t.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Re(t,3))}else{let t=Math.min(A.length,e.count);for(let i=0;i<t;i++){let s=A[i];e.setXYZ(i,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,i=e.length;t<i;t++){let s=e[t];wD.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,wD.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,wD.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(wD.min),this.boundingBox.expandByPoint(wD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new DD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(A){let t=this.boundingSphere.center;if(wD.setFromBufferAttribute(A),e)for(let s=0,n=e.length;s<n;s++){let w=e[s];Jn.setFromBufferAttribute(w),this.morphTargetsRelative?(Rt.addVectors(wD.min,Jn.min),wD.expandByPoint(Rt),Rt.addVectors(wD.max,Jn.max),wD.expandByPoint(Rt)):(wD.expandByPoint(Jn.min),wD.expandByPoint(Jn.max))}wD.getCenter(t);let i=0;for(let s=0,n=A.count;s<n;s++)Rt.fromBufferAttribute(A,s),i=Math.max(i,t.distanceToSquared(Rt));if(e)for(let s=0,n=e.length;s<n;s++){let w=e[s],C=this.morphTargetsRelative;for(let P=0,g=w.count;P<g;P++)Rt.fromBufferAttribute(w,P),C&&(Js.fromBufferAttribute(A,P),Rt.add(Js)),i=Math.max(i,t.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*t.count),4));let n=this.getAttribute("tangent"),w=[],C=[];for(let h=0;h<t.count;h++)w[h]=new K,C[h]=new K;let P=new K,g=new K,B=new K,o=new fA,I=new fA,a=new fA,z=new K,c=new K;function r(h,j,d){P.fromBufferAttribute(t,h),g.fromBufferAttribute(t,j),B.fromBufferAttribute(t,d),o.fromBufferAttribute(s,h),I.fromBufferAttribute(s,j),a.fromBufferAttribute(s,d),g.sub(P),B.sub(P),I.sub(o),a.sub(o);let m=1/(I.x*a.y-a.x*I.y);isFinite(m)&&(z.copy(g).multiplyScalar(a.y).addScaledVector(B,-I.y).multiplyScalar(m),c.copy(B).multiplyScalar(I.x).addScaledVector(g,-a.x).multiplyScalar(m),w[h].add(z),w[j].add(z),w[d].add(z),C[h].add(c),C[j].add(c),C[d].add(c))}let l=this.groups;l.length===0&&(l=[{start:0,count:A.count}]);for(let h=0,j=l.length;h<j;++h){let d=l[h],m=d.start,F=d.count;for(let X=m,DA=m+F;X<DA;X+=3)r(A.getX(X+0),A.getX(X+1),A.getX(X+2))}let T=new K,E=new K,O=new K,f=new K;function v(h){O.fromBufferAttribute(i,h),f.copy(O);let j=w[h];T.copy(j),T.sub(O.multiplyScalar(O.dot(j))).normalize(),E.crossVectors(f,j);let m=E.dot(C[h])<0?-1:1;n.setXYZW(h,T.x,T.y,T.z,m)}for(let h=0,j=l.length;h<j;++h){let d=l[h],m=d.start,F=d.count;for(let X=m,DA=m+F;X<DA;X+=3)v(A.getX(X+0)),v(A.getX(X+1)),v(A.getX(X+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new et(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let o=0,I=t.count;o<I;o++)t.setXYZ(o,0,0,0);let i=new K,s=new K,n=new K,w=new K,C=new K,P=new K,g=new K,B=new K;if(A)for(let o=0,I=A.count;o<I;o+=3){let a=A.getX(o+0),z=A.getX(o+1),c=A.getX(o+2);i.fromBufferAttribute(e,a),s.fromBufferAttribute(e,z),n.fromBufferAttribute(e,c),g.subVectors(n,s),B.subVectors(i,s),g.cross(B),w.fromBufferAttribute(t,a),C.fromBufferAttribute(t,z),P.fromBufferAttribute(t,c),w.add(g),C.add(g),P.add(g),t.setXYZ(a,w.x,w.y,w.z),t.setXYZ(z,C.x,C.y,C.z),t.setXYZ(c,P.x,P.y,P.z)}else for(let o=0,I=e.count;o<I;o+=3)i.fromBufferAttribute(e,o+0),s.fromBufferAttribute(e,o+1),n.fromBufferAttribute(e,o+2),g.subVectors(n,s),B.subVectors(i,s),g.cross(B),t.setXYZ(o+0,g.x,g.y,g.z),t.setXYZ(o+1,g.x,g.y,g.z),t.setXYZ(o+2,g.x,g.y,g.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Rt.fromBufferAttribute(A,e),Rt.normalize(),A.setXYZ(e,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function A(w,C){let P=w.array,g=w.itemSize,B=w.normalized,o=new P.constructor(C.length*g),I=0,a=0;for(let z=0,c=C.length;z<c;z++){w.isInterleavedBufferAttribute?I=C[z]*w.data.stride+w.offset:I=C[z]*g;for(let r=0;r<g;r++)o[a++]=P[I++]}return new et(o,g,B)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new D,t=this.index.array,i=this.attributes;for(let w in i){let C=i[w],P=A(C,t);e.setAttribute(w,P)}let s=this.morphAttributes;for(let w in s){let C=[],P=s[w];for(let g=0,B=P.length;g<B;g++){let o=P[g],I=A(o,t);C.push(I)}e.morphAttributes[w]=C}e.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let w=0,C=n.length;w<C;w++){let P=n[w];e.addGroup(P.start,P.count,P.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let C=this.parameters;for(let P in C)C[P]!==void 0&&(A[P]=C[P]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let C in t){let P=t[C];A.data.attributes[C]=P.toJSON(A.data)}let i={},s=!1;for(let C in this.morphAttributes){let P=this.morphAttributes[C],g=[];for(let B=0,o=P.length;B<o;B++){let I=P[B];g.push(I.toJSON(A.data))}g.length>0&&(i[C]=g,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(A.data.groups=JSON.parse(JSON.stringify(n)));let w=this.boundingSphere;return w!==null&&(A.data.boundingSphere={center:w.center.toArray(),radius:w.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let i=A.attributes;for(let P in i){let g=i[P];this.setAttribute(P,g.clone(e))}let s=A.morphAttributes;for(let P in s){let g=[],B=s[P];for(let o=0,I=B.length;o<I;o++)g.push(B[o].clone(e));this.morphAttributes[P]=g}this.morphTargetsRelative=A.morphTargetsRelative;let n=A.groups;for(let P=0,g=n.length;P<g;P++){let B=n[P];this.addGroup(B.start,B.count,B.materialIndex)}let w=A.boundingBox;w!==null&&(this.boundingBox=w.clone());let C=A.boundingSphere;return C!==null&&(this.boundingSphere=C.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_I=new le,_i=new Ui,GC=new DD,$I=new K,UC=new K,xC=new K,yC=new K,Qg=new K,LC=new K,Ar=new K,RC=new K,M=class extends wt{constructor(A=new We,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}getVertexPosition(A,e){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,n=t.morphTargetsRelative;e.fromBufferAttribute(i,A);let w=this.morphTargetInfluences;if(s&&w){LC.set(0,0,0);for(let C=0,P=s.length;C<P;C++){let g=w[C],B=s[C];g!==0&&(Qg.fromBufferAttribute(B,A),n?LC.addScaledVector(Qg,g):LC.addScaledVector(Qg.sub(e),g))}e.add(LC)}return e}raycast(A,e){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),GC.copy(t.boundingSphere),GC.applyMatrix4(s),_i.copy(A.ray).recast(A.near),!(GC.containsPoint(_i.origin)===!1&&(_i.intersectSphere(GC,$I)===null||_i.origin.distanceToSquared($I)>(A.far-A.near)**2))&&(_I.copy(s).invert(),_i.copy(A.ray).applyMatrix4(_I),!(t.boundingBox!==null&&_i.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,_i)))}_computeIntersections(A,e,t){let i,s=this.geometry,n=this.material,w=s.index,C=s.attributes.position,P=s.attributes.uv,g=s.attributes.uv1,B=s.attributes.normal,o=s.groups,I=s.drawRange;if(w!==null)if(Array.isArray(n))for(let a=0,z=o.length;a<z;a++){let c=o[a],r=n[c.materialIndex],l=Math.max(c.start,I.start),T=Math.min(w.count,Math.min(c.start+c.count,I.start+I.count));for(let E=l,O=T;E<O;E+=3){let f=w.getX(E),v=w.getX(E+1),h=w.getX(E+2);i=NC(this,r,A,t,P,g,B,f,v,h),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=c.materialIndex,e.push(i))}}else{let a=Math.max(0,I.start),z=Math.min(w.count,I.start+I.count);for(let c=a,r=z;c<r;c+=3){let l=w.getX(c),T=w.getX(c+1),E=w.getX(c+2);i=NC(this,n,A,t,P,g,B,l,T,E),i&&(i.faceIndex=Math.floor(c/3),e.push(i))}}else if(C!==void 0)if(Array.isArray(n))for(let a=0,z=o.length;a<z;a++){let c=o[a],r=n[c.materialIndex],l=Math.max(c.start,I.start),T=Math.min(C.count,Math.min(c.start+c.count,I.start+I.count));for(let E=l,O=T;E<O;E+=3){let f=E,v=E+1,h=E+2;i=NC(this,r,A,t,P,g,B,f,v,h),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=c.materialIndex,e.push(i))}}else{let a=Math.max(0,I.start),z=Math.min(C.count,I.start+I.count);for(let c=a,r=z;c<r;c+=3){let l=c,T=c+1,E=c+2;i=NC(this,n,A,t,P,g,B,l,T,E),i&&(i.faceIndex=Math.floor(c/3),e.push(i))}}}};function sc(D,A,e,t,i,s,n,w){let C;if(A.side===Nt?C=t.intersectTriangle(n,s,i,!0,w):C=t.intersectTriangle(i,s,n,A.side===UD,w),C===null)return null;RC.copy(w),RC.applyMatrix4(D.matrixWorld);let P=e.ray.origin.distanceTo(RC);return P<e.near||P>e.far?null:{distance:P,point:RC.clone(),object:D}}function NC(D,A,e,t,i,s,n,w,C,P){D.getVertexPosition(w,UC),D.getVertexPosition(C,xC),D.getVertexPosition(P,yC);let g=sc(D,A,e,t,UC,xC,yC,Ar);if(g){let B=new K;Pi.getBarycoord(Ar,UC,xC,yC,B),i&&(g.uv=Pi.getInterpolatedAttribute(i,w,C,P,B,new fA)),s&&(g.uv1=Pi.getInterpolatedAttribute(s,w,C,P,B,new fA)),n&&(g.normal=Pi.getInterpolatedAttribute(n,w,C,P,B,new K),g.normal.dot(t.direction)>0&&g.normal.multiplyScalar(-1));let o={a:w,b:C,c:P,normal:new K,materialIndex:0};Pi.getNormal(UC,xC,yC,o.normal),g.face=o,g.barycoord=B}return g}var iA=class D extends We{constructor(A=1,e=1,t=1,i=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:i,heightSegments:s,depthSegments:n};let w=this;i=Math.floor(i),s=Math.floor(s),n=Math.floor(n);let C=[],P=[],g=[],B=[],o=0,I=0;a("z","y","x",-1,-1,t,e,A,n,s,0),a("z","y","x",1,-1,t,e,-A,n,s,1),a("x","z","y",1,1,A,t,e,i,n,2),a("x","z","y",1,-1,A,t,-e,i,n,3),a("x","y","z",1,-1,A,e,t,i,s,4),a("x","y","z",-1,-1,A,e,-t,i,s,5),this.setIndex(C),this.setAttribute("position",new Re(P,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(B,2));function a(z,c,r,l,T,E,O,f,v,h,j){let d=E/v,m=O/h,F=E/2,X=O/2,DA=f/2,oA=v+1,gA=h+1,sA=0,AA=0,CA=new K;for(let jA=0;jA<gA;jA++){let VA=jA*m-X;for(let qA=0;qA<oA;qA++){let Be=qA*d-F;CA[z]=Be*l,CA[c]=VA*T,CA[r]=DA,P.push(CA.x,CA.y,CA.z),CA[z]=0,CA[c]=0,CA[r]=f>0?1:-1,g.push(CA.x,CA.y,CA.z),B.push(qA/v),B.push(1-jA/h),sA+=1}}for(let jA=0;jA<h;jA++)for(let VA=0;VA<v;VA++){let qA=o+VA+oA*jA,Be=o+VA+oA*(jA+1),hA=o+(VA+1)+oA*(jA+1),zA=o+(VA+1)+oA*jA;C.push(qA,Be,zA),C.push(Be,hA,zA),AA+=6}w.addGroup(I,AA,j),I+=AA,o+=sA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function js(D){let A={};for(let e in D){A[e]={};for(let t in D[e]){let i=D[e][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=i.clone():Array.isArray(i)?A[e][t]=i.slice():A[e][t]=i}}return A}function Zt(D){let A={};for(let e=0;e<D.length;e++){let t=js(D[e]);for(let i in t)A[i]=t[i]}return A}function nc(D){let A=[];for(let e=0;e<D.length;e++)A.push(D[e].clone());return A}function Bo(D){let A=D.getRenderTarget();return A===null?D.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ke.workingColorSpace}var _t={clone:js,merge:Zt},wc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Vt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=js(A.uniforms),this.uniformsGroups=nc(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?e.uniforms[i]={type:"t",value:n.toJSON(A).uuid}:n&&n.isColor?e.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?e.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?e.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?e.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?e.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?e.uniforms[i]={type:"m4",value:n.toArray()}:e.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},ow=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=SD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new K,er=new fA,tr=new fA,ht=class extends ow{constructor(A=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(ew*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(ew*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-A/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-A/Gi.z)}getViewSize(A,e){return this.getViewBounds(A,er,tr),e.subVectors(tr,er)}setViewOffset(A,e,t,i,s,n){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(ew*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,s=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let C=n.fullWidth,P=n.fullHeight;s+=n.offsetX*i/C,e-=n.offsetY*t/P,i*=n.width/C,t*=n.height/P}let w=this.filmOffset;w!==0&&(s+=A*w/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=-90,Xs=1,sP=class extends wt{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ht(Ks,Xs,A,e);i.layers=this.layers,this.add(i);let s=new ht(Ks,Xs,A,e);s.layers=this.layers,this.add(s);let n=new ht(Ks,Xs,A,e);n.layers=this.layers,this.add(n);let w=new ht(Ks,Xs,A,e);w.layers=this.layers,this.add(w);let C=new ht(Ks,Xs,A,e);C.layers=this.layers,this.add(C);let P=new ht(Ks,Xs,A,e);P.layers=this.layers,this.add(P)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,i,s,n,w,C]=e;for(let P of e)this.remove(P);if(A===SD)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),w.up.set(0,1,0),w.lookAt(0,0,1),C.up.set(0,1,0),C.lookAt(0,0,-1);else if(A===ww)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),w.up.set(0,-1,0),w.lookAt(0,0,1),C.up.set(0,-1,0),C.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let P of e)this.add(P),P.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,n,w,C,P,g]=this.children,B=A.getRenderTarget(),o=A.getActiveCubeFace(),I=A.getActiveMipmapLevel(),a=A.xr.enabled;A.xr.enabled=!1;let z=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,i),A.render(e,s),A.setRenderTarget(t,1,i),A.render(e,n),A.setRenderTarget(t,2,i),A.render(e,w),A.setRenderTarget(t,3,i),A.render(e,C),A.setRenderTarget(t,4,i),A.render(e,P),t.texture.generateMipmaps=z,A.setRenderTarget(t,5,i),A.render(e,g),A.setRenderTarget(B,o,I),A.xr.enabled=a,t.texture.needsPMREMUpdate=!0}},Iw=class extends xt{constructor(A,e,t,i,s,n,w,C,P,g){A=A!==void 0?A:[],e=e!==void 0?e:zs,super(A,e,t,i,s,n,w,C,P,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},nP=class extends dt{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},i=[t,t,t,t,t,t];this.texture=new Iw(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Kt}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new iA(5,5,5),s=new gt({name:"CubemapFromEquirect",uniforms:js(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Nt,blending:mt});s.uniforms.tEquirect.value=e;let n=new M(i,s),w=e.minFilter;return e.minFilter===RD&&(e.minFilter=Kt),new sP(1,10,this).update(A,n),e.minFilter=w,n.geometry.dispose(),n.material.dispose(),this}clear(A,e,t,i){let s=A.getRenderTarget();for(let n=0;n<6;n++)A.setRenderTarget(this,n),A.clear(e,t,i);A.setRenderTarget(s)}};var rw=class D{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new Ae(A),this.near=e,this.far=t}clone(){return new D(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cn=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xD,this.environmentIntensity=1,this.environmentRotation=new xD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ps=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=eP,this.updateRanges=[],this.version=0,this.uuid=MD()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=e.array[t+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=MD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=MD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Jt=new K,xi=class D{constructor(A,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Jt.fromBufferAttribute(this,e),Jt.applyMatrix4(A),this.setXYZ(e,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Jt.fromBufferAttribute(this,e),Jt.applyNormalMatrix(A),this.setXYZ(e,Jt.x,Jt.y,Jt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Jt.fromBufferAttribute(this,e),Jt.transformDirection(A),this.setXYZ(e,Jt.x,Jt.y,Jt.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=GD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=GD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=GD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=GD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=GD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,i){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new et(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new D(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Bs=class extends Vt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Ws,Kn=new K,qs=new K,_s=new K,$s=new fA,Xn=new fA,Ma=new le,bC=new K,Wn=new K,YC=new K,Dr=new fA,lg=new fA,ir=new fA,aw=class extends wt{constructor(A=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new Ps(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new xi(t,3,0,!1)),Ws.setAttribute("uv",new xi(t,2,3,!1))}this.geometry=Ws,this.material=A,this.center=new fA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Ma.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-_s.z);let t=this.material.rotation,i,s;t!==0&&(s=Math.cos(t),i=Math.sin(t));let n=this.center;pC(bC.set(-.5,-.5,0),_s,n,qs,i,s),pC(Wn.set(.5,-.5,0),_s,n,qs,i,s),pC(YC.set(.5,.5,0),_s,n,qs,i,s),Dr.set(0,0),lg.set(1,0),ir.set(1,1);let w=A.ray.intersectTriangle(bC,Wn,YC,!1,Kn);if(w===null&&(pC(Wn.set(-.5,.5,0),_s,n,qs,i,s),lg.set(0,1),w=A.ray.intersectTriangle(bC,YC,Wn,!1,Kn),w===null))return;let C=A.ray.origin.distanceTo(Kn);C<A.near||C>A.far||e.push({distance:C,point:Kn.clone(),uv:Pi.getInterpolation(Kn,bC,Wn,YC,Dr,lg,ir,new fA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function pC(D,A,e,t,i,s){$s.subVectors(D,e).addScalar(.5).multiply(t),i!==void 0?(Xn.x=s*$s.x-i*$s.y,Xn.y=i*$s.x+s*$s.y):Xn.copy($s),D.copy(A),D.x+=Xn.x,D.y+=Xn.y,D.applyMatrix4(Ma)}var sr=new K,nr=new it,wr=new it,Pc=new K,Cr=new le,FC=new K,jg=new DD,Pr=new le,dg=new Ui,yi=class extends M{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ug,this.bindMatrix=new le,this.bindMatrixInverse=new le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new pt),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,FC),this.boundingBox.expandByPoint(FC)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new DD),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,FC),this.boundingSphere.expandByPoint(FC)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jg.copy(this.boundingSphere),jg.applyMatrix4(i),A.ray.intersectsSphere(jg)!==!1&&(Pr.copy(i).invert(),dg.copy(A.ray).applyMatrix4(Pr),!(this.boundingBox!==null&&dg.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,dg)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new it,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Ug?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,i=this.geometry;nr.fromBufferAttribute(i.attributes.skinIndex,A),wr.fromBufferAttribute(i.attributes.skinWeight,A),sr.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let n=wr.getComponent(s);if(n!==0){let w=nr.getComponent(s);Cr.multiplyMatrices(t.bones[w].matrixWorld,t.boneInverses[w]),e.addScaledVector(Pc.copy(sr).applyMatrix4(Cr),n)}}return e.applyMatrix4(this.bindMatrixInverse)}},Pn=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends xt{constructor(A=null,e=1,t=1,i,s,n,w,C,P=ft,g=ft,B,o){super(null,n,w,C,P,g,i,s,B,o),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Br=new le,Bc=new le,Mw=class D{constructor(A=[],e=[]){this.uuid=MD(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new le)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new le;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,n=A.length;s<n;s++){let w=A[s]?A[s].matrixWorld:Bc;Br.multiplyMatrices(w,e[s]),Br.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new D(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new Ii(e,A,A,qt,ED);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===A)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,i=A.bones.length;t<i;t++){let s=A.bones[t],n=e[s];n===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),n=new Pn),this.bones.push(n),this.boneInverses.push(new le().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let n=e[i];A.bones.push(n.uuid);let w=t[i];A.boneInverses.push(w.toArray())}return A}},Li=class extends et{constructor(A,e,t,i=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},An=new le,gr=new le,SC=[],or=new pt,gc=new le,qn=new M,_n=new DD,Xt=class extends M{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,gc)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pt),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,An),or.copy(A.boundingBox).applyMatrix4(An),this.boundingBox.union(or)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new DD),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,An),_n.copy(A.boundingSphere).applyMatrix4(An),this.boundingSphere.union(_n)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,n=A*s+1;for(let w=0;w<t.length;w++)t[w]=i[n+w]}raycast(A,e){let t=this.matrixWorld,i=this.count;if(qn.geometry=this.geometry,qn.material=this.material,qn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_n.copy(this.boundingSphere),_n.applyMatrix4(t),A.ray.intersectsSphere(_n)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,An),gr.multiplyMatrices(t,An),qn.matrixWorld=gr,qn.raycast(A,SC);for(let n=0,w=SC.length;n<w;n++){let C=SC[n];C.instanceId=s,C.object=this,e.push(C)}SC.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(i*this.count),i,this.count,VP,ED));let s=this.morphTexture.source.data.data,n=0;for(let P=0;P<t.length;P++)n+=t[P];let w=this.geometry.morphTargetsRelative?1:1-n,C=i*A;s[C]=w,s.set(t,C+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},vg=new K,oc=new K,Ic=new Ue,pD=class{constructor(A=new K(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,i){return this.normal.set(A,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let i=vg.subVectors(t,e).cross(oc.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(vg),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Ic.getNormalMatrix(A),i=this.coplanarPoint(vg).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new DD,HC=new K,Bn=class{constructor(A=new pD,e=new pD,t=new pD,i=new pD,s=new pD,n=new pD){this.planes=[A,e,t,i,s,n]}set(A,e,t,i,s,n){let w=this.planes;return w[0].copy(A),w[1].copy(e),w[2].copy(t),w[3].copy(i),w[4].copy(s),w[5].copy(n),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=SD){let t=this.planes,i=A.elements,s=i[0],n=i[1],w=i[2],C=i[3],P=i[4],g=i[5],B=i[6],o=i[7],I=i[8],a=i[9],z=i[10],c=i[11],r=i[12],l=i[13],T=i[14],E=i[15];if(t[0].setComponents(C-s,o-P,c-I,E-r).normalize(),t[1].setComponents(C+s,o+P,c+I,E+r).normalize(),t[2].setComponents(C+n,o+g,c+a,E+l).normalize(),t[3].setComponents(C-n,o-g,c-a,E-l).normalize(),t[4].setComponents(C-w,o-B,c-z,E-T).normalize(),e===SD)t[5].setComponents(C+w,o+B,c+z,E+T).normalize();else if(e===ww)t[5].setComponents(w,B,z,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),$i.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(A){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(A.matrixWorld),this.intersectsSphere($i)}intersectsSphere(A){let e=this.planes,t=A.center,i=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(HC.x=i.normal.x>0?A.max.x:A.min.x,HC.y=i.normal.y>0?A.max.y:A.min.y,HC.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(HC)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gn=class extends Vt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},wP=new K,CP=new K,Ir=new le,$n=new Ui,kC=new DD,ug=new K,rr=new K,gs=class extends wt{constructor(A=new We,e=new gn){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let i=1,s=e.count;i<s;i++)wP.fromBufferAttribute(e,i-1),CP.fromBufferAttribute(e,i),t[i]=t[i-1],t[i]+=wP.distanceTo(CP);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,n=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),kC.copy(t.boundingSphere),kC.applyMatrix4(i),kC.radius+=s,A.ray.intersectsSphere(kC)===!1)return;Ir.copy(i).invert(),$n.copy(A.ray).applyMatrix4(Ir);let w=s/((this.scale.x+this.scale.y+this.scale.z)/3),C=w*w,P=this.isLineSegments?2:1,g=t.index,o=t.attributes.position;if(g!==null){let I=Math.max(0,n.start),a=Math.min(g.count,n.start+n.count);for(let z=I,c=a-1;z<c;z+=P){let r=g.getX(z),l=g.getX(z+1),T=VC(this,A,$n,C,r,l);T&&e.push(T)}if(this.isLineLoop){let z=g.getX(a-1),c=g.getX(I),r=VC(this,A,$n,C,z,c);r&&e.push(r)}}else{let I=Math.max(0,n.start),a=Math.min(o.count,n.start+n.count);for(let z=I,c=a-1;z<c;z+=P){let r=VC(this,A,$n,C,z,z+1);r&&e.push(r)}if(this.isLineLoop){let z=VC(this,A,$n,C,a-1,I);z&&e.push(z)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}};function VC(D,A,e,t,i,s){let n=D.geometry.attributes.position;if(wP.fromBufferAttribute(n,i),CP.fromBufferAttribute(n,s),e.distanceSqToSegment(wP,CP,ug,rr)>t)return;ug.applyMatrix4(D.matrixWorld);let C=A.ray.origin.distanceTo(ug);if(!(C<A.near||C>A.far))return{distance:C,point:rr.clone().applyMatrix4(D.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:D}}var ar=new K,Mr=new K,cw=class extends gs{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let i=0,s=e.count;i<s;i+=2)ar.fromBufferAttribute(e,i),Mr.fromBufferAttribute(e,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+ar.distanceTo(Mr);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ew=class extends gs{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},yD=class extends Vt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},cr=new le,yg=new Ui,ZC=new DD,JC=new K,kD=class extends wt{constructor(A=new We,e=new yD){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,n=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),ZC.copy(t.boundingSphere),ZC.applyMatrix4(i),ZC.radius+=s,A.ray.intersectsSphere(ZC)===!1)return;cr.copy(i).invert(),yg.copy(A.ray).applyMatrix4(cr);let w=s/((this.scale.x+this.scale.y+this.scale.z)/3),C=w*w,P=t.index,B=t.attributes.position;if(P!==null){let o=Math.max(0,n.start),I=Math.min(P.count,n.start+n.count);for(let a=o,z=I;a<z;a++){let c=P.getX(a);JC.fromBufferAttribute(B,c),Er(JC,c,C,i,A,e,this)}}else{let o=Math.max(0,n.start),I=Math.min(B.count,n.start+n.count);for(let a=o,z=I;a<z;a++)JC.fromBufferAttribute(B,a),Er(JC,a,C,i,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let w=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[w]=s}}}}};function Er(D,A,e,t,i,s,n){let w=yg.distanceSqToPoint(D);if(w<e){let C=new K;yg.closestPointToPoint(D,C),C.applyMatrix4(t);let P=i.ray.origin.distanceTo(C);if(P<i.near||P>i.far)return;s.push({distance:P,distanceToRay:Math.sqrt(w),point:C,index:A,face:null,faceIndex:null,barycoord:null,object:n})}}var xA=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ze=class extends xt{constructor(A,e,t,i,s,n,w,C,P){super(A,e,t,i,s,n,w,C,P),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends xt{constructor(A,e,t,i,s,n,w,C,P,g=Ds){if(g!==Ds&&g!==oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&g===Ds&&(t=bi),t===void 0&&g===oi&&(t=Ti),super(null,i,s,n,w,C,g,t,P),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=w!==void 0?w:ft,this.minFilter=C!==void 0?C:ft,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},PD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,i=this.getPoint(0),s=0;e.push(0);for(let n=1;n<=A;n++)t=this.getPoint(n/A),s+=t.distanceTo(i),e.push(s),i=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),i=0,s=t.length,n;e?n=e:n=A*t[s-1];let w=0,C=s-1,P;for(;w<=C;)if(i=Math.floor(w+(C-w)/2),P=t[i]-n,P<0)w=i+1;else if(P>0)C=i-1;else{C=i;break}if(i=C,t[i]===n)return i/(s-1);let g=t[i],o=t[i+1]-g,I=(n-g)/o;return(i+I)/(s-1)}getTangent(A,e){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),w=this.getPoint(s),C=e||(n.isVector2?new fA:new K);return C.copy(w).sub(n).normalize(),C}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new K,i=[],s=[],n=[],w=new K,C=new le;for(let I=0;I<=A;I++){let a=I/A;i[I]=this.getTangentAt(a,new K)}s[0]=new K,n[0]=new K;let P=Number.MAX_VALUE,g=Math.abs(i[0].x),B=Math.abs(i[0].y),o=Math.abs(i[0].z);g<=P&&(P=g,t.set(1,0,0)),B<=P&&(P=B,t.set(0,1,0)),o<=P&&t.set(0,0,1),w.crossVectors(i[0],t).normalize(),s[0].crossVectors(i[0],w),n[0].crossVectors(i[0],s[0]);for(let I=1;I<=A;I++){if(s[I]=s[I-1].clone(),n[I]=n[I-1].clone(),w.crossVectors(i[I-1],i[I]),w.length()>Number.EPSILON){w.normalize();let a=Math.acos(Fe(i[I-1].dot(i[I]),-1,1));s[I].applyMatrix4(C.makeRotationAxis(w,a))}n[I].crossVectors(i[I],s[I])}if(e===!0){let I=Math.acos(Fe(s[0].dot(s[A]),-1,1));I/=A,i[0].dot(w.crossVectors(s[0],s[A]))>0&&(I=-I);for(let a=1;a<=A;a++)s[a].applyMatrix4(C.makeRotationAxis(i[a],I*a)),n[a].crossVectors(i[a],s[a])}return{tangents:i,normals:s,binormals:n}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},on=class extends PD{constructor(A=0,e=0,t=1,i=1,s=0,n=Math.PI*2,w=!1,C=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=n,this.aClockwise=w,this.aRotation=C}getPoint(A,e=new fA){let t=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,n=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(n?s=0:s=i),this.aClockwise===!0&&!n&&(s===i?s=-i:s=s-i);let w=this.aStartAngle+A*s,C=this.aX+this.xRadius*Math.cos(w),P=this.aY+this.yRadius*Math.sin(w);if(this.aRotation!==0){let g=Math.cos(this.aRotation),B=Math.sin(this.aRotation),o=C-this.aX,I=P-this.aY;C=o*g-I*B+this.aX,P=o*B+I*g+this.aY}return t.set(C,P)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},PP=class extends on{constructor(A,e,t,i,s,n){super(A,e,t,t,i,s,n),this.isArcCurve=!0,this.type="ArcCurve"}};function go(){let D=0,A=0,e=0,t=0;function i(s,n,w,C){D=s,A=w,e=-3*s+3*n-2*w-C,t=2*s-2*n+w+C}return{initCatmullRom:function(s,n,w,C,P){i(n,w,P*(w-s),P*(C-n))},initNonuniformCatmullRom:function(s,n,w,C,P,g,B){let o=(n-s)/P-(w-s)/(P+g)+(w-n)/g,I=(w-n)/g-(C-n)/(g+B)+(C-w)/B;o*=g,I*=g,i(n,w,o,I)},calc:function(s){let n=s*s,w=n*s;return D+A*s+e*n+t*w}}}var KC=new K,hg=new go,Og=new go,fg=new go,BP=class extends PD{constructor(A=[],e=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=i}getPoint(A,e=new K){let t=e,i=this.points,s=i.length,n=(s-(this.closed?0:1))*A,w=Math.floor(n),C=n-w;this.closed?w+=w>0?0:(Math.floor(Math.abs(w)/s)+1)*s:C===0&&w===s-1&&(w=s-2,C=1);let P,g;this.closed||w>0?P=i[(w-1)%s]:(KC.subVectors(i[0],i[1]).add(i[0]),P=KC);let B=i[w%s],o=i[(w+1)%s];if(this.closed||w+2<s?g=i[(w+2)%s]:(KC.subVectors(i[s-1],i[s-2]).add(i[s-1]),g=KC),this.curveType==="centripetal"||this.curveType==="chordal"){let I=this.curveType==="chordal"?.5:.25,a=Math.pow(P.distanceToSquared(B),I),z=Math.pow(B.distanceToSquared(o),I),c=Math.pow(o.distanceToSquared(g),I);z<1e-4&&(z=1),a<1e-4&&(a=z),c<1e-4&&(c=z),hg.initNonuniformCatmullRom(P.x,B.x,o.x,g.x,a,z,c),Og.initNonuniformCatmullRom(P.y,B.y,o.y,g.y,a,z,c),fg.initNonuniformCatmullRom(P.z,B.z,o.z,g.z,a,z,c)}else this.curveType==="catmullrom"&&(hg.initCatmullRom(P.x,B.x,o.x,g.x,this.tension),Og.initCatmullRom(P.y,B.y,o.y,g.y,this.tension),fg.initCatmullRom(P.z,B.z,o.z,g.z,this.tension));return t.set(hg.calc(C),Og.calc(C),fg.calc(C)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new K().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function zr(D,A,e,t,i){let s=(t-A)*.5,n=(i-e)*.5,w=D*D,C=D*w;return(2*e-2*t+s+n)*C+(-3*e+3*t-2*s-n)*w+s*D+e}function rc(D,A){let e=1-D;return e*e*A}function ac(D,A){return 2*(1-D)*D*A}function Mc(D,A){return D*D*A}function Dw(D,A,e,t){return rc(D,A)+ac(D,e)+Mc(D,t)}function cc(D,A){let e=1-D;return e*e*e*A}function Ec(D,A){let e=1-D;return 3*e*e*D*A}function zc(D,A){return 3*(1-D)*D*D*A}function Tc(D,A){return D*D*D*A}function iw(D,A,e,t,i){return cc(D,A)+Ec(D,e)+zc(D,t)+Tc(D,i)}var zw=class extends PD{constructor(A=new fA,e=new fA,t=new fA,i=new fA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new fA){let t=e,i=this.v0,s=this.v1,n=this.v2,w=this.v3;return t.set(iw(A,i.x,s.x,n.x,w.x),iw(A,i.y,s.y,n.y,w.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},gP=class extends PD{constructor(A=new K,e=new K,t=new K,i=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new K){let t=e,i=this.v0,s=this.v1,n=this.v2,w=this.v3;return t.set(iw(A,i.x,s.x,n.x,w.x),iw(A,i.y,s.y,n.y,w.y),iw(A,i.z,s.z,n.z,w.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Tw=class extends PD{constructor(A=new fA,e=new fA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new fA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new fA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},oP=class extends PD{constructor(A=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new K){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Qw=class extends PD{constructor(A=new fA,e=new fA,t=new fA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new fA){let t=e,i=this.v0,s=this.v1,n=this.v2;return t.set(Dw(A,i.x,s.x,n.x),Dw(A,i.y,s.y,n.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},IP=class extends PD{constructor(A=new K,e=new K,t=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new K){let t=e,i=this.v0,s=this.v1,n=this.v2;return t.set(Dw(A,i.x,s.x,n.x),Dw(A,i.y,s.y,n.y),Dw(A,i.z,s.z,n.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},lw=class extends PD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new fA){let t=e,i=this.points,s=(i.length-1)*A,n=Math.floor(s),w=s-n,C=i[n===0?n:n-1],P=i[n],g=i[n>i.length-2?i.length-1:n+1],B=i[n>i.length-3?i.length-1:n+2];return t.set(zr(w,C.x,P.x,g.x,B.x),zr(w,C.y,P.y,g.y,B.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new fA().fromArray(i))}return this}},Tr=Object.freeze({__proto__:null,ArcCurve:PP,CatmullRomCurve3:BP,CubicBezierCurve:zw,CubicBezierCurve3:gP,EllipseCurve:on,LineCurve:Tw,LineCurve3:oP,QuadraticBezierCurve:Qw,QuadraticBezierCurve3:IP,SplineCurve:lw}),rP=class extends PD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tr[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=t){let n=i[s]-t,w=this.curves[s],C=w.getLength(),P=C===0?0:1-n/C;return w.getPointAt(P,e)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,i=this.curves.length;t<i;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let i=0,s=this.curves;i<s.length;i++){let n=s[i],w=n.isEllipseCurve?A*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?A*n.points.length:A,C=n.getPoints(w);for(let P=0;P<C.length;P++){let g=C[P];t&&t.equals(g)||(e.push(g),t=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let i=this.curves[e];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(new Tr[i.type]().fromJSON(i))}return this}},In=class extends rP{constructor(A){super(),this.type="Path",this.currentPoint=new fA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new Tw(this.currentPoint.clone(),new fA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,i){let s=new Qw(this.currentPoint.clone(),new fA(A,e),new fA(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}bezierCurveTo(A,e,t,i,s,n){let w=new zw(this.currentPoint.clone(),new fA(A,e),new fA(t,i),new fA(s,n));return this.curves.push(w),this.currentPoint.set(s,n),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new lw(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,i,s,n){let w=this.currentPoint.x,C=this.currentPoint.y;return this.absarc(A+w,e+C,t,i,s,n),this}absarc(A,e,t,i,s,n){return this.absellipse(A,e,t,t,i,s,n),this}ellipse(A,e,t,i,s,n,w,C){let P=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+P,e+g,t,i,s,n,w,C),this}absellipse(A,e,t,i,s,n,w,C){let P=new on(A,e,t,i,s,n,w,C);if(this.curves.length>0){let B=P.getPoint(0);B.equals(this.currentPoint)||this.lineTo(B.x,B.y)}this.curves.push(P);let g=P.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},Ri=class D extends We{constructor(A=[new fA(0,-.5),new fA(.5,0),new fA(0,.5)],e=12,t=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:i},e=Math.floor(e),i=Fe(i,0,Math.PI*2);let s=[],n=[],w=[],C=[],P=[],g=1/e,B=new K,o=new fA,I=new K,a=new K,z=new K,c=0,r=0;for(let l=0;l<=A.length-1;l++)switch(l){case 0:c=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,I.x=r*1,I.y=-c,I.z=r*0,z.copy(I),I.normalize(),C.push(I.x,I.y,I.z);break;case A.length-1:C.push(z.x,z.y,z.z);break;default:c=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,I.x=r*1,I.y=-c,I.z=r*0,a.copy(I),I.x+=z.x,I.y+=z.y,I.z+=z.z,I.normalize(),C.push(I.x,I.y,I.z),z.copy(a)}for(let l=0;l<=e;l++){let T=t+l*g*i,E=Math.sin(T),O=Math.cos(T);for(let f=0;f<=A.length-1;f++){B.x=A[f].x*E,B.y=A[f].y,B.z=A[f].x*O,n.push(B.x,B.y,B.z),o.x=l/e,o.y=f/(A.length-1),w.push(o.x,o.y);let v=C[3*f+0]*E,h=C[3*f+1],j=C[3*f+0]*O;P.push(v,h,j)}}for(let l=0;l<e;l++)for(let T=0;T<A.length-1;T++){let E=T+l*A.length,O=E,f=E+A.length,v=E+A.length+1,h=E+1;s.push(O,f,h),s.push(v,h,f)}this.setIndex(s),this.setAttribute("position",new Re(n,3)),this.setAttribute("uv",new Re(w,2)),this.setAttribute("normal",new Re(P,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.points,A.segments,A.phiStart,A.phiLength)}},jw=class D extends Ri{constructor(A=1,e=1,t=4,i=8){let s=new In;s.absarc(0,-e/2,A,Math.PI*1.5,0),s.absarc(0,e/2,A,0,Math.PI*.5),super(s.getPoints(t),i),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:i}}static fromJSON(A){return new D(A.radius,A.length,A.capSegments,A.radialSegments)}},Se=class D extends We{constructor(A=1,e=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:i},e=Math.max(3,e);let s=[],n=[],w=[],C=[],P=new K,g=new fA;n.push(0,0,0),w.push(0,0,1),C.push(.5,.5);for(let B=0,o=3;B<=e;B++,o+=3){let I=t+B/e*i;P.x=A*Math.cos(I),P.y=A*Math.sin(I),n.push(P.x,P.y,P.z),w.push(0,0,1),g.x=(n[o]/A+1)/2,g.y=(n[o+1]/A+1)/2,C.push(g.x,g.y)}for(let B=1;B<=e;B++)s.push(B,B+1,0);this.setIndex(s),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(C,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.segments,A.thetaStart,A.thetaLength)}},W=class D extends We{constructor(A=1,e=1,t=1,i=32,s=1,n=!1,w=0,C=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:w,thetaLength:C};let P=this;i=Math.floor(i),s=Math.floor(s);let g=[],B=[],o=[],I=[],a=0,z=[],c=t/2,r=0;l(),n===!1&&(A>0&&T(!0),e>0&&T(!1)),this.setIndex(g),this.setAttribute("position",new Re(B,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(I,2));function l(){let E=new K,O=new K,f=0,v=(e-A)/t;for(let h=0;h<=s;h++){let j=[],d=h/s,m=d*(e-A)+A;for(let F=0;F<=i;F++){let X=F/i,DA=X*C+w,oA=Math.sin(DA),gA=Math.cos(DA);O.x=m*oA,O.y=-d*t+c,O.z=m*gA,B.push(O.x,O.y,O.z),E.set(oA,v,gA).normalize(),o.push(E.x,E.y,E.z),I.push(X,1-d),j.push(a++)}z.push(j)}for(let h=0;h<i;h++)for(let j=0;j<s;j++){let d=z[j][h],m=z[j+1][h],F=z[j+1][h+1],X=z[j][h+1];(A>0||j!==0)&&(g.push(d,m,X),f+=3),(e>0||j!==s-1)&&(g.push(m,F,X),f+=3)}P.addGroup(r,f,0),r+=f}function T(E){let O=a,f=new fA,v=new K,h=0,j=E===!0?A:e,d=E===!0?1:-1;for(let F=1;F<=i;F++)B.push(0,c*d,0),o.push(0,d,0),I.push(.5,.5),a++;let m=a;for(let F=0;F<=i;F++){let DA=F/i*C+w,oA=Math.cos(DA),gA=Math.sin(DA);v.x=j*gA,v.y=c*d,v.z=j*oA,B.push(v.x,v.y,v.z),o.push(0,d,0),f.x=oA*.5+.5,f.y=gA*.5*d+.5,I.push(f.x,f.y),a++}for(let F=0;F<i;F++){let X=O+F,DA=m+F;E===!0?g.push(DA,DA+1,X):g.push(DA+1,DA,X),h+=3}P.addGroup(r,h,E===!0?1:2),r+=h}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},fe=class D extends W{constructor(A=1,e=1,t=32,i=1,s=!1,n=0,w=Math.PI*2){super(0,A,e,t,i,s,n,w),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:i,openEnded:s,thetaStart:n,thetaLength:w}}static fromJSON(A){return new D(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},rn=class D extends We{constructor(A=[],e=[],t=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:i};let s=[],n=[];w(i),P(t),g(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(n,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function w(l){let T=new K,E=new K,O=new K;for(let f=0;f<e.length;f+=3)I(e[f+0],T),I(e[f+1],E),I(e[f+2],O),C(T,E,O,l)}function C(l,T,E,O){let f=O+1,v=[];for(let h=0;h<=f;h++){v[h]=[];let j=l.clone().lerp(E,h/f),d=T.clone().lerp(E,h/f),m=f-h;for(let F=0;F<=m;F++)F===0&&h===f?v[h][F]=j:v[h][F]=j.clone().lerp(d,F/m)}for(let h=0;h<f;h++)for(let j=0;j<2*(f-h)-1;j++){let d=Math.floor(j/2);j%2===0?(o(v[h][d+1]),o(v[h+1][d]),o(v[h][d])):(o(v[h][d+1]),o(v[h+1][d+1]),o(v[h+1][d]))}}function P(l){let T=new K;for(let E=0;E<s.length;E+=3)T.x=s[E+0],T.y=s[E+1],T.z=s[E+2],T.normalize().multiplyScalar(l),s[E+0]=T.x,s[E+1]=T.y,s[E+2]=T.z}function g(){let l=new K;for(let T=0;T<s.length;T+=3){l.x=s[T+0],l.y=s[T+1],l.z=s[T+2];let E=c(l)/2/Math.PI+.5,O=r(l)/Math.PI+.5;n.push(E,1-O)}a(),B()}function B(){for(let l=0;l<n.length;l+=6){let T=n[l+0],E=n[l+2],O=n[l+4],f=Math.max(T,E,O),v=Math.min(T,E,O);f>.9&&v<.1&&(T<.2&&(n[l+0]+=1),E<.2&&(n[l+2]+=1),O<.2&&(n[l+4]+=1))}}function o(l){s.push(l.x,l.y,l.z)}function I(l,T){let E=l*3;T.x=A[E+0],T.y=A[E+1],T.z=A[E+2]}function a(){let l=new K,T=new K,E=new K,O=new K,f=new fA,v=new fA,h=new fA;for(let j=0,d=0;j<s.length;j+=9,d+=6){l.set(s[j+0],s[j+1],s[j+2]),T.set(s[j+3],s[j+4],s[j+5]),E.set(s[j+6],s[j+7],s[j+8]),f.set(n[d+0],n[d+1]),v.set(n[d+2],n[d+3]),h.set(n[d+4],n[d+5]),O.copy(l).add(T).add(E).divideScalar(3);let m=c(O);z(f,d+0,l,m),z(v,d+2,T,m),z(h,d+4,E,m)}}function z(l,T,E,O){O<0&&l.x===1&&(n[T]=l.x-1),E.x===0&&E.z===0&&(n[T]=O/2/Math.PI+.5)}function c(l){return Math.atan2(l.z,-l.x)}function r(l){return Math.atan2(-l.y,Math.sqrt(l.x*l.x+l.z*l.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.vertices,A.indices,A.radius,A.details)}},dw=class D extends rn{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-t,0,-i,t,0,i,-t,0,i,t,-i,-t,0,-i,t,0,i,-t,0,i,t,0,-t,0,-i,t,0,-i,-t,0,i,t,0,i],n=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,n,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}};var Is=class extends In{constructor(A){super(A),this.uuid=MD(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,i=this.holes.length;t<i;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let i=this.holes[e];A.holes.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(new In().fromJSON(i))}return this}},Qc={triangulate:function(D,A,e=2){let t=A&&A.length,i=t?A[0]*e:D.length,s=ca(D,0,i,e,!0),n=[];if(!s||s.next===s.prev)return n;let w,C,P,g,B,o,I;if(t&&(s=uc(D,A,s,e)),D.length>80*e){w=P=D[0],C=g=D[1];for(let a=e;a<i;a+=e)B=D[a],o=D[a+1],B<w&&(w=B),o<C&&(C=o),B>P&&(P=B),o>g&&(g=o);I=Math.max(P-w,g-C),I=I!==0?32767/I:0}return vw(s,n,e,w,C,I,0),n}};function ca(D,A,e,t,i){let s,n;if(i===Nc(D,A,e,t)>0)for(s=A;s<e;s+=t)n=Qr(s,D[s],D[s+1],n);else for(s=e-t;s>=A;s-=t)n=Qr(s,D[s],D[s+1],n);return n&&jB(n,n.next)&&(hw(n),n=n.next),n}function rs(D,A){if(!D)return D;A||(A=D);let e=D,t;do if(t=!1,!e.steiner&&(jB(e,e.next)||Et(e.prev,e,e.next)===0)){if(hw(e),e=A=e.prev,e===e.next)break;t=!0}else e=e.next;while(t||e!==A);return A}function vw(D,A,e,t,i,s,n){if(!D)return;!n&&s&&Gc(D,t,i,s);let w=D,C,P;for(;D.prev!==D.next;){if(C=D.prev,P=D.next,s?jc(D,t,i,s):lc(D)){A.push(C.i/e|0),A.push(D.i/e|0),A.push(P.i/e|0),hw(D),D=P.next,w=P.next;continue}if(D=P,D===w){n?n===1?(D=dc(rs(D),A,e),vw(D,A,e,t,i,s,2)):n===2&&vc(D,A,e,t,i,s):vw(rs(D),A,e,t,i,s,1);break}}}function lc(D){let A=D.prev,e=D,t=D.next;if(Et(A,e,t)>=0)return!1;let i=A.x,s=e.x,n=t.x,w=A.y,C=e.y,P=t.y,g=i<s?i<n?i:n:s<n?s:n,B=w<C?w<P?w:P:C<P?C:P,o=i>s?i>n?i:n:s>n?s:n,I=w>C?w>P?w:P:C>P?C:P,a=t.next;for(;a!==A;){if(a.x>=g&&a.x<=o&&a.y>=B&&a.y<=I&&en(i,w,s,C,n,P,a.x,a.y)&&Et(a.prev,a,a.next)>=0)return!1;a=a.next}return!0}function jc(D,A,e,t){let i=D.prev,s=D,n=D.next;if(Et(i,s,n)>=0)return!1;let w=i.x,C=s.x,P=n.x,g=i.y,B=s.y,o=n.y,I=w<C?w<P?w:P:C<P?C:P,a=g<B?g<o?g:o:B<o?B:o,z=w>C?w>P?w:P:C>P?C:P,c=g>B?g>o?g:o:B>o?B:o,r=Lg(I,a,A,e,t),l=Lg(z,c,A,e,t),T=D.prevZ,E=D.nextZ;for(;T&&T.z>=r&&E&&E.z<=l;){if(T.x>=I&&T.x<=z&&T.y>=a&&T.y<=c&&T!==i&&T!==n&&en(w,g,C,B,P,o,T.x,T.y)&&Et(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=I&&E.x<=z&&E.y>=a&&E.y<=c&&E!==i&&E!==n&&en(w,g,C,B,P,o,E.x,E.y)&&Et(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=r;){if(T.x>=I&&T.x<=z&&T.y>=a&&T.y<=c&&T!==i&&T!==n&&en(w,g,C,B,P,o,T.x,T.y)&&Et(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=l;){if(E.x>=I&&E.x<=z&&E.y>=a&&E.y<=c&&E!==i&&E!==n&&en(w,g,C,B,P,o,E.x,E.y)&&Et(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function dc(D,A,e){let t=D;do{let i=t.prev,s=t.next.next;!jB(i,s)&&Ea(i,t,t.next,s)&&uw(i,s)&&uw(s,i)&&(A.push(i.i/e|0),A.push(t.i/e|0),A.push(s.i/e|0),hw(t),hw(t.next),t=D=s),t=t.next}while(t!==D);return rs(t)}function vc(D,A,e,t,i,s){let n=D;do{let w=n.next.next;for(;w!==n.prev;){if(n.i!==w.i&&yc(n,w)){let C=za(n,w);n=rs(n,n.next),C=rs(C,C.next),vw(n,A,e,t,i,s,0),vw(C,A,e,t,i,s,0);return}w=w.next}n=n.next}while(n!==D)}function uc(D,A,e,t){let i=[],s,n,w,C,P;for(s=0,n=A.length;s<n;s++)w=A[s]*t,C=s<n-1?A[s+1]*t:D.length,P=ca(D,w,C,t,!1),P===P.next&&(P.steiner=!0),i.push(xc(P));for(i.sort(hc),s=0;s<i.length;s++)e=Oc(i[s],e);return e}function hc(D,A){return D.x-A.x}function Oc(D,A){let e=fc(D,A);if(!e)return A;let t=za(e,D);return rs(t,t.next),rs(e,e.next)}function fc(D,A){let e=A,t=-1/0,i,s=D.x,n=D.y;do{if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let o=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(o<=s&&o>t&&(t=o,i=e.x<e.next.x?e:e.next,o===s))return i}e=e.next}while(e!==A);if(!i)return null;let w=i,C=i.x,P=i.y,g=1/0,B;e=i;do s>=e.x&&e.x>=C&&s!==e.x&&en(n<P?s:t,n,C,P,n<P?t:s,n,e.x,e.y)&&(B=Math.abs(n-e.y)/(s-e.x),uw(e,D)&&(B<g||B===g&&(e.x>i.x||e.x===i.x&&mc(i,e)))&&(i=e,g=B)),e=e.next;while(e!==w);return i}function mc(D,A){return Et(D.prev,D,A.prev)<0&&Et(A.next,D,D.next)<0}function Gc(D,A,e,t){let i=D;do i.z===0&&(i.z=Lg(i.x,i.y,A,e,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==D);i.prevZ.nextZ=null,i.prevZ=null,Uc(i)}function Uc(D){let A,e,t,i,s,n,w,C,P=1;do{for(e=D,D=null,s=null,n=0;e;){for(n++,t=e,w=0,A=0;A<P&&(w++,t=t.nextZ,!!t);A++);for(C=P;w>0||C>0&&t;)w!==0&&(C===0||!t||e.z<=t.z)?(i=e,e=e.nextZ,w--):(i=t,t=t.nextZ,C--),s?s.nextZ=i:D=i,i.prevZ=s,s=i;e=t}s.nextZ=null,P*=2}while(n>1);return D}function Lg(D,A,e,t,i){return D=(D-e)*i|0,A=(A-t)*i|0,D=(D|D<<8)&16711935,D=(D|D<<4)&252645135,D=(D|D<<2)&858993459,D=(D|D<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,D|A<<1}function xc(D){let A=D,e=D;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==D);return e}function en(D,A,e,t,i,s,n,w){return(i-n)*(A-w)>=(D-n)*(s-w)&&(D-n)*(t-w)>=(e-n)*(A-w)&&(e-n)*(s-w)>=(i-n)*(t-w)}function yc(D,A){return D.next.i!==A.i&&D.prev.i!==A.i&&!Lc(D,A)&&(uw(D,A)&&uw(A,D)&&Rc(D,A)&&(Et(D.prev,D,A.prev)||Et(D,A.prev,A))||jB(D,A)&&Et(D.prev,D,D.next)>0&&Et(A.prev,A,A.next)>0)}function Et(D,A,e){return(A.y-D.y)*(e.x-A.x)-(A.x-D.x)*(e.y-A.y)}function jB(D,A){return D.x===A.x&&D.y===A.y}function Ea(D,A,e,t){let i=WC(Et(D,A,e)),s=WC(Et(D,A,t)),n=WC(Et(e,t,D)),w=WC(Et(e,t,A));return!!(i!==s&&n!==w||i===0&&XC(D,e,A)||s===0&&XC(D,t,A)||n===0&&XC(e,D,t)||w===0&&XC(e,A,t))}function XC(D,A,e){return A.x<=Math.max(D.x,e.x)&&A.x>=Math.min(D.x,e.x)&&A.y<=Math.max(D.y,e.y)&&A.y>=Math.min(D.y,e.y)}function WC(D){return D>0?1:D<0?-1:0}function Lc(D,A){let e=D;do{if(e.i!==D.i&&e.next.i!==D.i&&e.i!==A.i&&e.next.i!==A.i&&Ea(e,e.next,D,A))return!0;e=e.next}while(e!==D);return!1}function uw(D,A){return Et(D.prev,D,D.next)<0?Et(D,A,D.next)>=0&&Et(D,D.prev,A)>=0:Et(D,A,D.prev)<0||Et(D,D.next,A)<0}function Rc(D,A){let e=D,t=!1,i=(D.x+A.x)/2,s=(D.y+A.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(t=!t),e=e.next;while(e!==D);return t}function za(D,A){let e=new Rg(D.i,D.x,D.y),t=new Rg(A.i,A.x,A.y),i=D.next,s=A.prev;return D.next=A,A.prev=D,e.next=i,i.prev=e,t.next=e,e.prev=t,s.next=t,t.prev=s,t}function Qr(D,A,e,t){let i=new Rg(D,A,e);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function hw(D){D.next.prev=D.prev,D.prev.next=D.next,D.prevZ&&(D.prevZ.nextZ=D.nextZ),D.nextZ&&(D.nextZ.prevZ=D.prevZ)}function Rg(D,A,e){this.i=D,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Nc(D,A,e,t){let i=0;for(let s=A,n=e-t;s<e;s+=t)i+=(D[n]-D[s])*(D[s+1]+D[n+1]),n=s;return i}var Dn=class D{static area(A){let e=A.length,t=0;for(let i=e-1,s=0;s<e;i=s++)t+=A[i].x*A[s].y-A[s].x*A[i].y;return t*.5}static isClockWise(A){return D.area(A)<0}static triangulateShape(A,e){let t=[],i=[],s=[];lr(A),jr(t,A);let n=A.length;e.forEach(lr);for(let C=0;C<e.length;C++)i.push(n),n+=e[C].length,jr(t,e[C]);let w=Qc.triangulate(t,i);for(let C=0;C<w.length;C+=3)s.push(w.slice(C,C+3));return s}};function lr(D){let A=D.length;A>2&&D[A-1].equals(D[0])&&D.pop()}function jr(D,A){for(let e=0;e<A.length;e++)D.push(A[e].x),D.push(A[e].y)}var Wt=class D extends rn{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,e),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},Ow=class D extends rn{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,i,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},bA=class D extends We{constructor(A=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:i};let s=A/2,n=e/2,w=Math.floor(t),C=Math.floor(i),P=w+1,g=C+1,B=A/w,o=e/C,I=[],a=[],z=[],c=[];for(let r=0;r<g;r++){let l=r*o-n;for(let T=0;T<P;T++){let E=T*B-s;a.push(E,-l,0),z.push(0,0,1),c.push(T/w),c.push(1-r/C)}}for(let r=0;r<C;r++)for(let l=0;l<w;l++){let T=l+P*r,E=l+P*(r+1),O=l+1+P*(r+1),f=l+1+P*r;I.push(T,E,f),I.push(E,O,f)}this.setIndex(I),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(z,3)),this.setAttribute("uv",new Re(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.widthSegments,A.heightSegments)}},VD=class D extends We{constructor(A=.5,e=1,t=32,i=1,s=0,n=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:i,thetaStart:s,thetaLength:n},t=Math.max(3,t),i=Math.max(1,i);let w=[],C=[],P=[],g=[],B=A,o=(e-A)/i,I=new K,a=new fA;for(let z=0;z<=i;z++){for(let c=0;c<=t;c++){let r=s+c/t*n;I.x=B*Math.cos(r),I.y=B*Math.sin(r),C.push(I.x,I.y,I.z),P.push(0,0,1),a.x=(I.x/e+1)/2,a.y=(I.y/e+1)/2,g.push(a.x,a.y)}B+=o}for(let z=0;z<i;z++){let c=z*(t+1);for(let r=0;r<t;r++){let l=r+c,T=l,E=l+t+1,O=l+t+2,f=l+1;w.push(T,E,f),w.push(E,O,f)}}this.setIndex(w),this.setAttribute("position",new Re(C,3)),this.setAttribute("normal",new Re(P,3)),this.setAttribute("uv",new Re(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},an=class D extends We{constructor(A=new Is([new fA(0,.5),new fA(-.5,-.5),new fA(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let t=[],i=[],s=[],n=[],w=0,C=0;if(Array.isArray(A)===!1)P(A);else for(let g=0;g<A.length;g++)P(A[g]),this.addGroup(w,C,g),w+=C,C=0;this.setIndex(t),this.setAttribute("position",new Re(i,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(n,2));function P(g){let B=i.length/3,o=g.extractPoints(e),I=o.shape,a=o.holes;Dn.isClockWise(I)===!1&&(I=I.reverse());for(let c=0,r=a.length;c<r;c++){let l=a[c];Dn.isClockWise(l)===!0&&(a[c]=l.reverse())}let z=Dn.triangulateShape(I,a);for(let c=0,r=a.length;c<r;c++){let l=a[c];I=I.concat(l)}for(let c=0,r=I.length;c<r;c++){let l=I[c];i.push(l.x,l.y,0),s.push(0,0,1),n.push(l.x,l.y)}for(let c=0,r=z.length;c<r;c++){let l=z[c],T=l[0]+B,E=l[1]+B,O=l[2]+B;t.push(T,E,O),C+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),e=this.parameters.shapes;return bc(e,A)}static fromJSON(A,e){let t=[];for(let i=0,s=A.shapes.length;i<s;i++){let n=e[A.shapes[i]];t.push(n)}return new D(t,A.curveSegments)}};function bc(D,A){if(A.shapes=[],Array.isArray(D))for(let e=0,t=D.length;e<t;e++){let i=D[e];A.shapes.push(i.uuid)}else A.shapes.push(D.uuid);return A}var RA=class D extends We{constructor(A=1,e=32,t=16,i=0,s=Math.PI*2,n=0,w=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:i,phiLength:s,thetaStart:n,thetaLength:w},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let C=Math.min(n+w,Math.PI),P=0,g=[],B=new K,o=new K,I=[],a=[],z=[],c=[];for(let r=0;r<=t;r++){let l=[],T=r/t,E=0;r===0&&n===0?E=.5/e:r===t&&C===Math.PI&&(E=-.5/e);for(let O=0;O<=e;O++){let f=O/e;B.x=-A*Math.cos(i+f*s)*Math.sin(n+T*w),B.y=A*Math.cos(n+T*w),B.z=A*Math.sin(i+f*s)*Math.sin(n+T*w),a.push(B.x,B.y,B.z),o.copy(B).normalize(),z.push(o.x,o.y,o.z),c.push(f+E,1-T),l.push(P++)}g.push(l)}for(let r=0;r<t;r++)for(let l=0;l<e;l++){let T=g[r][l+1],E=g[r][l],O=g[r+1][l],f=g[r+1][l+1];(r!==0||n>0)&&I.push(T,E,f),(r!==t-1||C<Math.PI)&&I.push(E,O,f)}this.setIndex(I),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(z,3)),this.setAttribute("uv",new Re(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var lt=class D extends We{constructor(A=1,e=.4,t=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:i,arc:s},t=Math.floor(t),i=Math.floor(i);let n=[],w=[],C=[],P=[],g=new K,B=new K,o=new K;for(let I=0;I<=t;I++)for(let a=0;a<=i;a++){let z=a/i*s,c=I/t*Math.PI*2;B.x=(A+e*Math.cos(c))*Math.cos(z),B.y=(A+e*Math.cos(c))*Math.sin(z),B.z=e*Math.sin(c),w.push(B.x,B.y,B.z),g.x=A*Math.cos(z),g.y=A*Math.sin(z),o.subVectors(B,g).normalize(),C.push(o.x,o.y,o.z),P.push(a/i),P.push(I/t)}for(let I=1;I<=t;I++)for(let a=1;a<=i;a++){let z=(i+1)*I+a-1,c=(i+1)*(I-1)+a-1,r=(i+1)*(I-1)+a,l=(i+1)*I+a;n.push(z,c,l),n.push(c,r,l)}this.setIndex(n),this.setAttribute("position",new Re(w,3)),this.setAttribute("normal",new Re(C,3)),this.setAttribute("uv",new Re(P,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var fw=class extends gt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Q=class extends Vt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lB,this.normalScale=new fA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},It=class extends Q{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var mw=class extends Vt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lB,this.normalScale=new fA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var aP=class extends Vt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ea,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},MP=class extends Vt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function qC(D,A,e){return!D||!e&&D.constructor===A?D:typeof A.BYTES_PER_ELEMENT=="number"?new A(D):Array.prototype.slice.call(D)}function Yc(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function pc(D){function A(i,s){return D[i]-D[s]}let e=D.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(A),t}function dr(D,A,e){let t=D.length,i=new D.constructor(t);for(let s=0,n=0;n!==t;++s){let w=e[s]*A;for(let C=0;C!==A;++C)i[n++]=D[w+C]}return i}function Ta(D,A,e,t){let i=1,s=D[0];for(;s!==void 0&&s[t]===void 0;)s=D[i++];if(s===void 0)return;let n=s[t];if(n!==void 0)if(Array.isArray(n))do n=s[t],n!==void 0&&(A.push(s.time),e.push.apply(e,n)),s=D[i++];while(s!==void 0);else if(n.toArray!==void 0)do n=s[t],n!==void 0&&(A.push(s.time),n.toArray(e,e.length)),s=D[i++];while(s!==void 0);else do n=s[t],n!==void 0&&(A.push(s.time),e.push(n)),s=D[i++];while(s!==void 0)}var ri=class{constructor(A,e,t,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],s=e[t-1];A:{e:{let n;t:{D:if(!(A<i)){for(let w=t+2;;){if(i===void 0){if(A<s)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===w)break;if(s=i,i=e[++t],A<i)break e}n=e.length;break t}if(!(A>=s)){let w=e[1];A<w&&(t=2,s=w);for(let C=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===C)break;if(i=s,s=e[--t-1],A>=s)break e}n=t,t=0;break t}break A}for(;t<n;){let w=t+n>>>1;A<e[w]?n=w:t=w+1}if(i=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=A*i;for(let n=0;n!==i;++n)e[n]=t[s+n];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cP=class extends ri{constructor(A,e,t,i){super(A,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:es,endingEnd:es}}intervalChanged_(A,e,t){let i=this.parameterPositions,s=A-2,n=A+1,w=i[s],C=i[n];if(w===void 0)switch(this.getSettings_().endingStart){case ts:s=A,w=2*e-t;break;case sw:s=i.length-2,w=e+i[s]-i[s+1];break;default:s=A,w=t}if(C===void 0)switch(this.getSettings_().endingEnd){case ts:n=A,C=2*t-e;break;case sw:n=1,C=t+i[1]-i[0];break;default:n=A-1,C=e}let P=(t-e)*.5,g=this.valueSize;this._weightPrev=P/(e-w),this._weightNext=P/(C-t),this._offsetPrev=s*g,this._offsetNext=n*g}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=A*w,P=C-w,g=this._offsetPrev,B=this._offsetNext,o=this._weightPrev,I=this._weightNext,a=(t-e)/(i-e),z=a*a,c=z*a,r=-o*c+2*o*z-o*a,l=(1+o)*c+(-1.5-2*o)*z+(-.5+o)*a+1,T=(-1-I)*c+(1.5+I)*z+.5*a,E=I*c-I*z;for(let O=0;O!==w;++O)s[O]=r*n[g+O]+l*n[P+O]+T*n[C+O]+E*n[B+O];return s}},Gw=class extends ri{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=A*w,P=C-w,g=(t-e)/(i-e),B=1-g;for(let o=0;o!==w;++o)s[o]=n[P+o]*B+n[C+o]*g;return s}},EP=class extends ri{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A){return this.copySampleValue_(A-1)}},BD=class{constructor(A,e,t,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=qC(e,this.TimeBufferType),this.values=qC(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:qC(A.times,Array),values:qC(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(t.interpolation=i)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new EP(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new Gw(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new cP(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case ns:e=this.InterpolantFactoryMethodDiscrete;break;case ws:e=this.InterpolantFactoryMethodLinear;break;case _C:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return ws;case this.InterpolantFactoryMethodSmooth:return _C}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=A}return this}trim(A,e){let t=this.times,i=t.length,s=0,n=i-1;for(;s!==i&&t[s]<A;)++s;for(;n!==-1&&t[n]>e;)--n;if(++n,s!==0||n!==i){s>=n&&(n=Math.max(n,1),s=n-1);let w=this.getValueSize();this.times=t.slice(s,n),this.values=this.values.slice(s*w,n*w)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let n=null;for(let w=0;w!==s;w++){let C=t[w];if(typeof C=="number"&&isNaN(C)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,w,C),A=!1;break}if(n!==null&&n>C){console.error("THREE.KeyframeTrack: Out of order keys.",this,w,C,n),A=!1;break}n=C}if(i!==void 0&&Yc(i))for(let w=0,C=i.length;w!==C;++w){let P=i[w];if(isNaN(P)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,w,P),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===_C,s=A.length-1,n=1;for(let w=1;w<s;++w){let C=!1,P=A[w],g=A[w+1];if(P!==g&&(w!==1||P!==A[0]))if(i)C=!0;else{let B=w*t,o=B-t,I=B+t;for(let a=0;a!==t;++a){let z=e[B+a];if(z!==e[o+a]||z!==e[I+a]){C=!0;break}}}if(C){if(w!==n){A[n]=A[w];let B=w*t,o=n*t;for(let I=0;I!==t;++I)e[o+I]=e[B+I]}++n}}if(s>0){A[n]=A[s];for(let w=s*t,C=n*t,P=0;P!==t;++P)e[C+P]=e[w+P];++n}return n!==A.length?(this.times=A.slice(0,n),this.values=e.slice(0,n*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};BD.prototype.TimeBufferType=Float32Array;BD.prototype.ValueBufferType=Float32Array;BD.prototype.DefaultInterpolation=ws;var ai=class extends BD{constructor(A,e,t){super(A,e,t)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=ns;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Uw=class extends BD{};Uw.prototype.ValueTypeName="color";var ZD=class extends BD{};ZD.prototype.ValueTypeName="number";var zP=class extends ri{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,n=this.sampleValues,w=this.valueSize,C=(t-e)/(i-e),P=A*w;for(let g=P+w;P!==g;P+=4)Ot.slerpFlat(s,0,n,P-w,n,P,C);return s}},gD=class extends BD{InterpolantFactoryMethodLinear(A){return new zP(this.times,this.values,this.getValueSize(),A)}};gD.prototype.ValueTypeName="quaternion";gD.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends BD{constructor(A,e,t){super(A,e,t)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ns;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var LD=class extends BD{};LD.prototype.ValueTypeName="vector";var JD=class{constructor(A="",e=-1,t=[],i=QB){this.name=A,this.tracks=t,this.duration=e,this.blendMode=i,this.uuid=MD(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,i=1/(A.fps||1);for(let n=0,w=t.length;n!==w;++n)e.push(Sc(t[n]).scale(i));let s=new this(A.name,A.duration,e,A.blendMode);return s.uuid=A.uuid,s}static toJSON(A){let e=[],t=A.tracks,i={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let s=0,n=t.length;s!==n;++s)e.push(BD.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(A,e,t,i){let s=e.length,n=[];for(let w=0;w<s;w++){let C=[],P=[];C.push((w+s-1)%s,w,(w+1)%s),P.push(0,1,0);let g=pc(C);C=dr(C,1,g),P=dr(P,1,g),!i&&C[0]===0&&(C.push(s),P.push(P[0])),n.push(new ZD(".morphTargetInfluences["+e[w].name+"]",C,P).scale(1/t))}return new this(A,-1,n)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let i=A;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===e)return t[i];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let w=0,C=A.length;w<C;w++){let P=A[w],g=P.name.match(s);if(g&&g.length>1){let B=g[1],o=i[B];o||(i[B]=o=[]),o.push(P)}}let n=[];for(let w in i)n.push(this.CreateFromMorphTargetSequence(w,i[w],e,t));return n}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(B,o,I,a,z){if(I.length!==0){let c=[],r=[];Ta(I,c,r,a),c.length!==0&&z.push(new B(o,c,r))}},i=[],s=A.name||"default",n=A.fps||30,w=A.blendMode,C=A.length||-1,P=A.hierarchy||[];for(let B=0;B<P.length;B++){let o=P[B].keys;if(!(!o||o.length===0))if(o[0].morphTargets){let I={},a;for(a=0;a<o.length;a++)if(o[a].morphTargets)for(let z=0;z<o[a].morphTargets.length;z++)I[o[a].morphTargets[z]]=-1;for(let z in I){let c=[],r=[];for(let l=0;l!==o[a].morphTargets.length;++l){let T=o[a];c.push(T.time),r.push(T.morphTarget===z?1:0)}i.push(new ZD(".morphTargetInfluence["+z+"]",c,r))}C=I.length*n}else{let I=".bones["+e[B].name+"]";t(LD,I+".position",o,"pos",i),t(gD,I+".quaternion",o,"rot",i),t(LD,I+".scale",o,"scl",i)}}return i.length===0?null:new this(s,C,i,w)}resetDuration(){let A=this.tracks,e=0;for(let t=0,i=A.length;t!==i;++t){let s=this.tracks[t];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Fc(D){switch(D.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ZD;case"vector":case"vector2":case"vector3":case"vector4":return LD;case"color":return Uw;case"quaternion":return gD;case"bool":case"boolean":return ai;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+D)}function Sc(D){if(D.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Fc(D.type);if(D.times===void 0){let e=[],t=[];Ta(D.keys,e,t,"value"),D.times=e,D.values=t}return A.parse!==void 0?A.parse(D):new A(D.name,D.times,D.values,D.interpolation)}var Bi={enabled:!1,files:{},add:function(D,A){this.enabled!==!1&&(this.files[D]=A)},get:function(D){if(this.enabled!==!1)return this.files[D]},remove:function(D){delete this.files[D]},clear:function(){this.files={}}},TP=class{constructor(A,e,t){let i=this,s=!1,n=0,w=0,C,P=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(g){w++,s===!1&&i.onStart!==void 0&&i.onStart(g,n,w),s=!0},this.itemEnd=function(g){n++,i.onProgress!==void 0&&i.onProgress(g,n,w),n===w&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(g){i.onError!==void 0&&i.onError(g)},this.resolveURL=function(g){return C?C(g):g},this.setURLModifier=function(g){return C=g,this},this.addHandler=function(g,B){return P.push(g,B),this},this.removeHandler=function(g){let B=P.indexOf(g);return B!==-1&&P.splice(B,2),this},this.getHandler=function(g){for(let B=0,o=P.length;B<o;B+=2){let I=P[B],a=P[B+1];if(I.global&&(I.lastIndex=0),I.test(g))return a}return null}}},Qa=new TP,KD=class{constructor(A){this.manager=A!==void 0?A:Qa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(i,s){t.load(A,i,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};KD.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ci={},Ng=class extends Error{constructor(A,e){super(A),this.response=e}},Mn=class extends KD{constructor(A){super(A)}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=Bi.get(A);if(s!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(s),this.manager.itemEnd(A)},0),s;if(Ci[A]!==void 0){Ci[A].push({onLoad:e,onProgress:t,onError:i});return}Ci[A]=[],Ci[A].push({onLoad:e,onProgress:t,onError:i});let n=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),w=this.mimeType,C=this.responseType;fetch(n).then(P=>{if(P.status===200||P.status===0){if(P.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||P.body===void 0||P.body.getReader===void 0)return P;let g=Ci[A],B=P.body.getReader(),o=P.headers.get("X-File-Size")||P.headers.get("Content-Length"),I=o?parseInt(o):0,a=I!==0,z=0,c=new ReadableStream({start(r){l();function l(){B.read().then(({done:T,value:E})=>{if(T)r.close();else{z+=E.byteLength;let O=new ProgressEvent("progress",{lengthComputable:a,loaded:z,total:I});for(let f=0,v=g.length;f<v;f++){let h=g[f];h.onProgress&&h.onProgress(O)}r.enqueue(E),l()}},T=>{r.error(T)})}}});return new Response(c)}else throw new Ng(`fetch for "${P.url}" responded with ${P.status}: ${P.statusText}`,P)}).then(P=>{switch(C){case"arraybuffer":return P.arrayBuffer();case"blob":return P.blob();case"document":return P.text().then(g=>new DOMParser().parseFromString(g,w));case"json":return P.json();default:if(w===void 0)return P.text();{let B=/charset="?([^;"\s]*)"?/i.exec(w),o=B&&B[1]?B[1].toLowerCase():void 0,I=new TextDecoder(o);return P.arrayBuffer().then(a=>I.decode(a))}}}).then(P=>{Bi.add(A,P);let g=Ci[A];delete Ci[A];for(let B=0,o=g.length;B<o;B++){let I=g[B];I.onLoad&&I.onLoad(P)}}).catch(P=>{let g=Ci[A];if(g===void 0)throw this.manager.itemError(A),P;delete Ci[A];for(let B=0,o=g.length;B<o;B++){let I=g[B];I.onError&&I.onError(P)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var QP=class extends KD{constructor(A){super(A)}load(A,e,t,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,n=Bi.get(A);if(n!==void 0)return s.manager.itemStart(A),setTimeout(function(){e&&e(n),s.manager.itemEnd(A)},0),n;let w=nn("img");function C(){g(),Bi.add(A,this),e&&e(this),s.manager.itemEnd(A)}function P(B){g(),i&&i(B),s.manager.itemError(A),s.manager.itemEnd(A)}function g(){w.removeEventListener("load",C,!1),w.removeEventListener("error",P,!1)}return w.addEventListener("load",C,!1),w.addEventListener("error",P,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(w.crossOrigin=this.crossOrigin),s.manager.itemStart(A),w.src=A,w}};var xw=class extends KD{constructor(A){super(A)}load(A,e,t,i){let s=new xt,n=new QP(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(A,function(w){s.image=w,s.needsUpdate=!0,e!==void 0&&e(s)},t,i),s}},as=class extends wt{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},yw=class extends as{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},mg=new le,vr=new K,ur=new K,Lw=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fA(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bn,this._frameExtents=new fA(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;vr.setFromMatrixPosition(A.matrixWorld),e.position.copy(vr),ur.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(ur),e.updateMatrixWorld(),mg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mg),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(mg)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},bg=class extends Lw{constructor(){super(new ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=Cs*2*A.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=A.distance||e.far;(t!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=t,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},Rw=class extends as{constructor(A,e,t=0,i=Math.PI/3,s=0,n=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=t,this.angle=i,this.penumbra=s,this.decay=n,this.map=null,this.shadow=new bg}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},hr=new le,Aw=new K,Gg=new K,Yg=class extends Lw{constructor(){super(new ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fA(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,i=this.matrix,s=A.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),Aw.setFromMatrixPosition(A.matrixWorld),t.position.copy(Aw),Gg.copy(t.position),Gg.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(Gg),t.updateMatrixWorld(),i.makeTranslation(-Aw.x,-Aw.y,-Aw.z),hr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr)}},jt=class extends as{constructor(A,e,t=0,i=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new Yg}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},ci=class extends ow{constructor(A=-1,e=1,t=1,i=-1,s=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=i,this.near=s,this.far=n,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,i,s,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-A,n=t+A,w=i+e,C=i-e;if(this.view!==null&&this.view.enabled){let P=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=P*this.view.offsetX,n=s+P*this.view.width,w-=g*this.view.offsetY,C=w-g*this.view.height}this.projectionMatrix.makeOrthographic(s,n,w,C,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pg=class extends Lw{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends as{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new pg}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Ei=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,i=A.length;t<i;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var Nw=class extends KD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,n=Bi.get(A);if(n!==void 0){if(s.manager.itemStart(A),n.then){n.then(P=>{e&&e(P),s.manager.itemEnd(A)}).catch(P=>{i&&i(P)});return}return setTimeout(function(){e&&e(n),s.manager.itemEnd(A)},0),n}let w={};w.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",w.headers=this.requestHeader;let C=fetch(A,w).then(function(P){return P.blob()}).then(function(P){return createImageBitmap(P,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(P){return Bi.add(A,P),e&&e(P),s.manager.itemEnd(A),P}).catch(function(P){i&&i(P),Bi.remove(A),s.manager.itemError(A),s.manager.itemEnd(A)});Bi.add(A,C),s.manager.itemStart(A)}};var lP=class extends ht{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},cs=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Or(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Or();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function Or(){return performance.now()}var jP=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let i,s,n;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:i=this._lerp,s=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,i=this.valueSize,s=A*i+i,n=this.cumulativeWeight;if(n===0){for(let w=0;w!==i;++w)t[s+w]=t[w];n=e}else{n+=e;let w=e/n;this._mixBufferRegion(t,s,0,w,i)}this.cumulativeWeight=n}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,i=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,i=A*e+e,s=this.cumulativeWeight,n=this.cumulativeWeightAdditive,w=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let C=e*this._origIndex;this._mixBufferRegion(t,i,C,1-s,e)}n>0&&this._mixBufferRegionAdditive(t,i,this._addIndex*e,1,e);for(let C=e,P=e+e;C!==P;++C)if(t[C]!==t[C+e]){w.setValue(t,i);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,i=t*this._origIndex;A.getValue(e,i);for(let s=t,n=i;s!==n;++s)e[s]=e[i+s%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,i,s){if(i>=.5)for(let n=0;n!==s;++n)A[e+n]=A[t+n]}_slerp(A,e,t,i){Ot.slerpFlat(A,e,A,e,A,t,i)}_slerpAdditive(A,e,t,i,s){let n=this._workIndex*s;Ot.multiplyQuaternionsFlat(A,n,A,e,A,t),Ot.slerpFlat(A,e,A,e,A,n,i)}_lerp(A,e,t,i,s){let n=1-i;for(let w=0;w!==s;++w){let C=e+w;A[C]=A[C]*n+A[t+w]*i}}_lerpAdditive(A,e,t,i,s){for(let n=0;n!==s;++n){let w=e+n;A[w]=A[w]+A[t+n]*i}}},oo="\\[\\]\\.:\\/",Hc=new RegExp("["+oo+"]","g"),Io="[^"+oo+"]",kc="[^"+oo.replace("\\.","")+"]",Vc=/((?:WC+[\/:])*)/.source.replace("WC",Io),Zc=/(WCOD+)?/.source.replace("WCOD",kc),Jc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Io),Kc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Io),Xc=new RegExp("^"+Vc+Zc+Jc+Kc+"$"),Wc=["material","materials","bones","map"],Fg=class{constructor(A,e,t){let i=t||Bt.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},Bt=class D{constructor(A,e,t){this.path=e,this.parsedPath=t||D.parseTrackName(e),this.node=D.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new D.Composite(A,e,t):new D(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Hc,"")}static parseTrackName(A){let e=Xc.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Wc.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let n=0;n<s.length;n++){let w=s[n];if(w.name===e||w.uuid===e)return w;let C=t(w.children);if(C)return C}return null},i=t(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)A[e++]=t[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,s=e.propertyIndex;if(A||(A=D.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let P=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===P){P=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(P!==void 0){if(A[P]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[P]}}let n=A[i];if(n===void 0){let P=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+P+"."+i+" but it wasn't found.",A);return}let w=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?w=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(w=this.Versioning.MatrixWorldNeedsUpdate);let C=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}C=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(C=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(C=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=i;this.getValue=this.GetterByBindingType[C],this.setValue=this.SetterByBindingTypeAndVersioning[C][w]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Fg;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dP=class{constructor(A,e,t=null,i=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=i;let s=e.tracks,n=s.length,w=new Array(n),C={endingStart:es,endingEnd:es};for(let P=0;P!==n;++P){let g=s[P].createInterpolant(null);w[P]=g,g.settings=C}this._interpolantSettings=C,this._interpolants=w,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=_r,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let i=this._clip.duration,s=A._clip.duration,n=s/i,w=i/s;A.warp(1,n,e),this.warp(w,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let i=this._mixer,s=i.time,n=this.timeScale,w=this._timeScaleInterpolant;w===null&&(w=i._lendControlInterpolant(),this._timeScaleInterpolant=w);let C=w.parameterPositions,P=w.sampleValues;return C[0]=s,C[1]=s+t,P[0]=A/n,P[1]=e/n,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,i){if(!this.enabled){this._updateWeight(A);return}let s=this._startTime;if(s!==null){let C=(A-s)*t;C<0||t===0?e=0:(this._startTime=null,e=t*C)}e*=this._updateTimeScale(A);let n=this._updateTime(e),w=this._updateWeight(A);if(w>0){let C=this._interpolants,P=this._propertyBindings;switch(this.blendMode){case Aa:for(let g=0,B=C.length;g!==B;++g)C[g].evaluate(n),P[g].accumulateAdditive(w);break;case QB:default:for(let g=0,B=C.length;g!==B;++g)C[g].evaluate(n),P[g].accumulate(i,w)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,i=this.time+A,s=this._loopCount,n=t===$r;if(A===0)return s===-1?i:n&&(s&1)===1?e-i:i;if(t===qr){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(s===-1&&(A>=0?(s=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),i>=e||i<0){let w=Math.floor(i/e);i-=e*w,s+=Math.abs(w);let C=this.repetitions-s;if(C<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=A>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(C===1){let P=A<0;this._setEndings(P,!P,n)}else this._setEndings(!1,!1,n);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:w})}}else this.time=i;if(n&&(s&1)===1)return e-i}return i}_setEndings(A,e,t){let i=this._interpolantSettings;t?(i.endingStart=ts,i.endingEnd=ts):(A?i.endingStart=this.zeroSlopeAtStart?ts:es:i.endingStart=sw,e?i.endingEnd=this.zeroSlopeAtEnd?ts:es:i.endingEnd=sw)}_scheduleFading(A,e,t){let i=this._mixer,s=i.time,n=this._weightInterpolant;n===null&&(n=i._lendControlInterpolant(),this._weightInterpolant=n);let w=n.parameterPositions,C=n.sampleValues;return w[0]=s,C[0]=e,w[1]=s+A,C[1]=t,this}},qc=new Float32Array(1),Ni=class extends HD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,i=A._clip.tracks,s=i.length,n=A._propertyBindings,w=A._interpolants,C=t.uuid,P=this._bindingsByRootAndName,g=P[C];g===void 0&&(g={},P[C]=g);for(let B=0;B!==s;++B){let o=i[B],I=o.name,a=g[I];if(a!==void 0)++a.referenceCount,n[B]=a;else{if(a=n[B],a!==void 0){a._cacheIndex===null&&(++a.referenceCount,this._addInactiveBinding(a,C,I));continue}let z=e&&e._propertyBindings[B].binding.parsedPath;a=new jP(Bt.create(t,I,z),o.ValueTypeName,o.getValueSize()),++a.referenceCount,this._addInactiveBinding(a,C,I),n[B]=a}w[B].resultBuffer=a.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,i=A._clip.uuid,s=this._actionsByClip[i];this._bindAction(A,s&&s.knownActions[0]),this._addInactiveAction(A,i,t)}let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let i=this._actions,s=this._actionsByClip,n=s[e];if(n===void 0)n={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,s[e]=n;else{let w=n.knownActions;A._byClipCacheIndex=w.length,w.push(A)}A._cacheIndex=i.length,i.push(A),n.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],i=A._cacheIndex;t._cacheIndex=i,e[i]=t,e.pop(),A._cacheIndex=null;let s=A._clip.uuid,n=this._actionsByClip,w=n[s],C=w.knownActions,P=C[C.length-1],g=A._byClipCacheIndex;P._byClipCacheIndex=g,C[g]=P,C.pop(),A._byClipCacheIndex=null;let B=w.actionByRoot,o=(A._localRoot||this._root).uuid;delete B[o],C.length===0&&delete n[s],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,i=this._nActiveActions++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,i=--this._nActiveActions,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_addInactiveBinding(A,e,t){let i=this._bindingsByRootAndName,s=this._bindings,n=i[e];n===void 0&&(n={},i[e]=n),n[t]=A,A._cacheIndex=s.length,s.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,i=t.rootNode.uuid,s=t.path,n=this._bindingsByRootAndName,w=n[i],C=e[e.length-1],P=A._cacheIndex;C._cacheIndex=P,e[P]=C,e.pop(),delete w[s],Object.keys(w).length===0&&delete n[i]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,i=this._nActiveBindings++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,i=--this._nActiveBindings,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new Gw(new Float32Array(2),new Float32Array(2),1,qc),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];A.__cacheIndex=i,e[i]=A,s.__cacheIndex=t,e[t]=s}clipAction(A,e,t){let i=e||this._root,s=i.uuid,n=typeof A=="string"?JD.findByName(i,A):A,w=n!==null?n.uuid:A,C=this._actionsByClip[w],P=null;if(t===void 0&&(n!==null?t=n.blendMode:t=QB),C!==void 0){let B=C.actionByRoot[s];if(B!==void 0&&B.blendMode===t)return B;P=C.knownActions[0],n===null&&(n=P._clip)}if(n===null)return null;let g=new dP(this,n,e,t);return this._bindAction(g,P),this._addInactiveAction(g,w,s),g}existingAction(A,e){let t=e||this._root,i=t.uuid,s=typeof A=="string"?JD.findByName(t,A):A,n=s?s.uuid:A,w=this._actionsByClip[n];return w!==void 0&&w.actionByRoot[i]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,i=this.time+=A,s=Math.sign(A),n=this._accuIndex^=1;for(let P=0;P!==t;++P)e[P]._update(i,A,s,n);let w=this._bindings,C=this._nActiveBindings;for(let P=0;P!==C;++P)w[P].apply(n);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,i=this._actionsByClip,s=i[t];if(s!==void 0){let n=s.knownActions;for(let w=0,C=n.length;w!==C;++w){let P=n[w];this._deactivateAction(P);let g=P._cacheIndex,B=e[e.length-1];P._cacheIndex=null,P._byClipCacheIndex=null,B._cacheIndex=g,e[g]=B,e.pop(),this._removeInactiveBindingsForAction(P)}delete i[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let n in t){let w=t[n].actionByRoot,C=w[e];C!==void 0&&(this._deactivateAction(C),this._removeInactiveAction(C))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let n in s){let w=s[n];w.restoreOriginalState(),this._removeInactiveBinding(w)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var fr=new le,bw=class{constructor(A,e,t=0,i=1/0){this.ray=new Ui(A,e),this.near=t,this.far=i,this.camera=null,this.layers=new wn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return fr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fr),this}intersectObject(A,e=!0,t=[]){return Sg(A,this,t,e),t.sort(mr),t}intersectObjects(A,e=!0,t=[]){for(let i=0,s=A.length;i<s;i++)Sg(A[i],this,t,e);return t.sort(mr),t}};function mr(D,A){return D.distance-A.distance}function Sg(D,A,e,t){let i=!0;if(D.layers.test(A.layers)&&D.raycast(A,e)===!1&&(i=!1),i===!0&&t===!0){let s=D.children;for(let n=0,w=s.length;n<w;n++)Sg(s[n],A,e,!0)}}function ro(D,A,e,t){let i=_c(t);switch(e){case _g:return D*A;case Ao:return D*A;case eo:return D*A*2;case VP:return D*A/i.components*i.byteLength;case ZP:return D*A/i.components*i.byteLength;case to:return D*A*2/i.components*i.byteLength;case JP:return D*A*2/i.components*i.byteLength;case $g:return D*A*3/i.components*i.byteLength;case qt:return D*A*4/i.components*i.byteLength;case KP:return D*A*4/i.components*i.byteLength;case Sw:case Hw:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case kw:case Vw:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case WP:case _P:return Math.max(D,16)*Math.max(A,8)/4;case XP:case qP:return Math.max(D,8)*Math.max(A,8)/2;case $P:case AB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case eB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case tB:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case DB:return Math.floor((D+4)/5)*Math.floor((A+3)/4)*16;case iB:return Math.floor((D+4)/5)*Math.floor((A+4)/5)*16;case sB:return Math.floor((D+5)/6)*Math.floor((A+4)/5)*16;case nB:return Math.floor((D+5)/6)*Math.floor((A+5)/6)*16;case wB:return Math.floor((D+7)/8)*Math.floor((A+4)/5)*16;case CB:return Math.floor((D+7)/8)*Math.floor((A+5)/6)*16;case PB:return Math.floor((D+7)/8)*Math.floor((A+7)/8)*16;case BB:return Math.floor((D+9)/10)*Math.floor((A+4)/5)*16;case gB:return Math.floor((D+9)/10)*Math.floor((A+5)/6)*16;case oB:return Math.floor((D+9)/10)*Math.floor((A+7)/8)*16;case IB:return Math.floor((D+9)/10)*Math.floor((A+9)/10)*16;case rB:return Math.floor((D+11)/12)*Math.floor((A+9)/10)*16;case aB:return Math.floor((D+11)/12)*Math.floor((A+11)/12)*16;case Zw:case MB:case cB:return Math.ceil(D/4)*Math.ceil(A/4)*16;case Do:case EB:return Math.ceil(D/4)*Math.ceil(A/4)*8;case zB:case TB:return Math.ceil(D/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _c(D){switch(D){case cD:case Xg:return{byteLength:1,components:1};case zn:case Wg:case Ft:return{byteLength:2,components:1};case HP:case kP:return{byteLength:2,components:4};case bi:case SP:case ED:return{byteLength:4,components:1};case qg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${D}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Va(){let D=null,A=!1,e=null,t=null;function i(s,n){e(s,n),t=D.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(t=D.requestAnimationFrame(i),A=!0)},stop:function(){D.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){D=s}}}function eE(D){let A=new WeakMap;function e(w,C){let P=w.array,g=w.usage,B=P.byteLength,o=D.createBuffer();D.bindBuffer(C,o),D.bufferData(C,P,g),w.onUploadCallback();let I;if(P instanceof Float32Array)I=D.FLOAT;else if(P instanceof Uint16Array)w.isFloat16BufferAttribute?I=D.HALF_FLOAT:I=D.UNSIGNED_SHORT;else if(P instanceof Int16Array)I=D.SHORT;else if(P instanceof Uint32Array)I=D.UNSIGNED_INT;else if(P instanceof Int32Array)I=D.INT;else if(P instanceof Int8Array)I=D.BYTE;else if(P instanceof Uint8Array)I=D.UNSIGNED_BYTE;else if(P instanceof Uint8ClampedArray)I=D.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+P);return{buffer:o,type:I,bytesPerElement:P.BYTES_PER_ELEMENT,version:w.version,size:B}}function t(w,C,P){let g=C.array,B=C.updateRanges;if(D.bindBuffer(P,w),B.length===0)D.bufferSubData(P,0,g);else{B.sort((I,a)=>I.start-a.start);let o=0;for(let I=1;I<B.length;I++){let a=B[o],z=B[I];z.start<=a.start+a.count+1?a.count=Math.max(a.count,z.start+z.count-a.start):(++o,B[o]=z)}B.length=o+1;for(let I=0,a=B.length;I<a;I++){let z=B[I];D.bufferSubData(P,z.start*g.BYTES_PER_ELEMENT,g,z.start,z.count)}C.clearUpdateRanges()}C.onUploadCallback()}function i(w){return w.isInterleavedBufferAttribute&&(w=w.data),A.get(w)}function s(w){w.isInterleavedBufferAttribute&&(w=w.data);let C=A.get(w);C&&(D.deleteBuffer(C.buffer),A.delete(w))}function n(w,C){if(w.isInterleavedBufferAttribute&&(w=w.data),w.isGLBufferAttribute){let g=A.get(w);(!g||g.version<w.version)&&A.set(w,{buffer:w.buffer,type:w.type,bytesPerElement:w.elementSize,version:w.version});return}let P=A.get(w);if(P===void 0)A.set(w,e(w,C));else if(P.version<w.version){if(P.size!==w.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(P.buffer,w,C),P.version=w.version}}return{get:i,remove:s,update:n}}var tE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DE=`#ifdef USE_ALPHAHASH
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
#endif`,iE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CE=`#ifdef USE_AOMAP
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
#endif`,PE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,BE=`#ifdef USE_BATCHING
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
#endif`,gE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aE=`#ifdef USE_IRIDESCENCE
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
#endif`,ME=`#ifdef USE_BUMPMAP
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
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,EE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vE=`#define PI 3.141592653589793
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
} // validated`,uE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hE=`vec3 transformedNormal = objectNormal;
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
#endif`,OE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UE="gl_FragColor = linearToOutputTexel( gl_FragColor );",xE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,NE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bE=`#ifdef USE_ENVMAP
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
#endif`,YE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HE=`#ifdef USE_GRADIENTMAP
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
}`,kE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JE=`uniform bool receiveShadow;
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
#endif`,KE=`#ifdef USE_ENVMAP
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
#endif`,XE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_E=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$E=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,v0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Az=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ez=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tz=`uniform sampler2D t2D;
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
}`,Dz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iz=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nz=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wz=`#include <common>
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
}`,Cz=`#if DEPTH_PACKING == 3200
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
}`,Pz=`#define DISTANCE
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
}`,Bz=`#define DISTANCE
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
}`,gz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oz=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iz=`uniform float scale;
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
}`,rz=`uniform vec3 diffuse;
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
}`,az=`#include <common>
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
}`,Mz=`uniform vec3 diffuse;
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
}`,cz=`#define LAMBERT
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
}`,Ez=`#define LAMBERT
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
}`,zz=`#define MATCAP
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
}`,Tz=`#define MATCAP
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
}`,Qz=`#define NORMAL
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
}`,lz=`#define NORMAL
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
}`,jz=`#define PHONG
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
}`,dz=`#define PHONG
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
}`,vz=`#define STANDARD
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
}`,uz=`#define STANDARD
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
}`,hz=`#define TOON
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
}`,Oz=`#define TOON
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
}`,fz=`uniform float size;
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
}`,mz=`uniform vec3 diffuse;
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
}`,Gz=`#include <common>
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
}`,Uz=`uniform vec3 color;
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
}`,xz=`uniform float rotation;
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
}`,yz=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:tE,alphahash_pars_fragment:DE,alphamap_fragment:iE,alphamap_pars_fragment:sE,alphatest_fragment:nE,alphatest_pars_fragment:wE,aomap_fragment:CE,aomap_pars_fragment:PE,batching_pars_vertex:BE,batching_vertex:gE,begin_vertex:oE,beginnormal_vertex:IE,bsdfs:rE,iridescence_fragment:aE,bumpmap_pars_fragment:ME,clipping_planes_fragment:cE,clipping_planes_pars_fragment:EE,clipping_planes_pars_vertex:zE,clipping_planes_vertex:TE,color_fragment:QE,color_pars_fragment:lE,color_pars_vertex:jE,color_vertex:dE,common:vE,cube_uv_reflection_fragment:uE,defaultnormal_vertex:hE,displacementmap_pars_vertex:OE,displacementmap_vertex:fE,emissivemap_fragment:mE,emissivemap_pars_fragment:GE,colorspace_fragment:UE,colorspace_pars_fragment:xE,envmap_fragment:yE,envmap_common_pars_fragment:LE,envmap_pars_fragment:RE,envmap_pars_vertex:NE,envmap_physical_pars_fragment:KE,envmap_vertex:bE,fog_vertex:YE,fog_pars_vertex:pE,fog_fragment:FE,fog_pars_fragment:SE,gradientmap_pars_fragment:HE,lightmap_pars_fragment:kE,lights_lambert_fragment:VE,lights_lambert_pars_fragment:ZE,lights_pars_begin:JE,lights_toon_fragment:XE,lights_toon_pars_fragment:WE,lights_phong_fragment:qE,lights_phong_pars_fragment:_E,lights_physical_fragment:$E,lights_physical_pars_fragment:A0,lights_fragment_begin:e0,lights_fragment_maps:t0,lights_fragment_end:D0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:w0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:B0,map_particle_pars_fragment:g0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:I0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:M0,morphtarget_pars_vertex:c0,morphtarget_vertex:E0,normal_fragment_begin:z0,normal_fragment_maps:T0,normal_pars_fragment:Q0,normal_pars_vertex:l0,normal_vertex:j0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:v0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:O0,opaque_fragment:f0,packing:m0,premultiplied_alpha_fragment:G0,project_vertex:U0,dithering_fragment:x0,dithering_pars_fragment:y0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:b0,shadowmap_vertex:Y0,shadowmask_pars_fragment:p0,skinbase_vertex:F0,skinning_pars_vertex:S0,skinning_vertex:H0,skinnormal_vertex:k0,specularmap_fragment:V0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:X0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:_0,uv_vertex:$0,worldpos_vertex:Az,background_vert:ez,background_frag:tz,backgroundCube_vert:Dz,backgroundCube_frag:iz,cube_vert:sz,cube_frag:nz,depth_vert:wz,depth_frag:Cz,distanceRGBA_vert:Pz,distanceRGBA_frag:Bz,equirect_vert:gz,equirect_frag:oz,linedashed_vert:Iz,linedashed_frag:rz,meshbasic_vert:az,meshbasic_frag:Mz,meshlambert_vert:cz,meshlambert_frag:Ez,meshmatcap_vert:zz,meshmatcap_frag:Tz,meshnormal_vert:Qz,meshnormal_frag:lz,meshphong_vert:jz,meshphong_frag:dz,meshphysical_vert:vz,meshphysical_frag:uz,meshtoon_vert:hz,meshtoon_frag:Oz,points_vert:fz,points_frag:mz,shadow_vert:Gz,shadow_frag:Uz,sprite_vert:xz,sprite_frag:yz},De={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new fA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new fA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},qD={basic:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Zt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Zt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Zt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ae(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Zt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Zt([De.points,De.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Zt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Zt([De.common,De.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Zt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Zt([De.sprite,De.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Zt([De.common,De.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Zt([De.lights,De.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};qD.physical={uniforms:Zt([qD.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new fA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new fA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new fA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var dB={r:0,b:0,g:0},ds=new xD,Lz=new le;function Rz(D,A,e,t,i,s,n){let w=new Ae(0),C=s===!0?0:1,P,g,B=null,o=0,I=null;function a(T){let E=T.isScene===!0?T.background:null;return E&&E.isTexture&&(E=(T.backgroundBlurriness>0?e:A).get(E)),E}function z(T){let E=!1,O=a(T);O===null?r(w,C):O&&O.isColor&&(r(O,1),E=!0);let f=D.xr.getEnvironmentBlendMode();f==="additive"?t.buffers.color.setClear(0,0,0,1,n):f==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(D.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil))}function c(T,E){let O=a(E);O&&(O.isCubeTexture||O.mapping===Fw)?(g===void 0&&(g=new M(new iA(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:js(qD.backgroundCube.uniforms),vertexShader:qD.backgroundCube.vertexShader,fragmentShader:qD.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(f,v,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),ds.copy(E.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.material.uniforms.envMap.value=O,g.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Lz.makeRotationFromEuler(ds)),g.material.toneMapped=ke.getTransfer(O.colorSpace)!==nt,(B!==O||o!==O.version||I!==D.toneMapping)&&(g.material.needsUpdate=!0,B=O,o=O.version,I=D.toneMapping),g.layers.enableAll(),T.unshift(g,g.geometry,g.material,0,0,null)):O&&O.isTexture&&(P===void 0&&(P=new M(new bA(2,2),new gt({name:"BackgroundMaterial",uniforms:js(qD.background.uniforms),vertexShader:qD.background.vertexShader,fragmentShader:qD.background.fragmentShader,side:UD,depthTest:!1,depthWrite:!1,fog:!1})),P.geometry.deleteAttribute("normal"),Object.defineProperty(P.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(P)),P.material.uniforms.t2D.value=O,P.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,P.material.toneMapped=ke.getTransfer(O.colorSpace)!==nt,O.matrixAutoUpdate===!0&&O.updateMatrix(),P.material.uniforms.uvTransform.value.copy(O.matrix),(B!==O||o!==O.version||I!==D.toneMapping)&&(P.material.needsUpdate=!0,B=O,o=O.version,I=D.toneMapping),P.layers.enableAll(),T.unshift(P,P.geometry,P.material,0,0,null))}function r(T,E){T.getRGB(dB,Bo(D)),t.buffers.color.setClear(dB.r,dB.g,dB.b,E,n)}function l(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),P!==void 0&&(P.geometry.dispose(),P.material.dispose())}return{getClearColor:function(){return w},setClearColor:function(T,E=1){w.set(T),C=E,r(w,C)},getClearAlpha:function(){return C},setClearAlpha:function(T){C=T,r(w,C)},render:z,addToRenderList:c,dispose:l}}function Nz(D,A){let e=D.getParameter(D.MAX_VERTEX_ATTRIBS),t={},i=o(null),s=i,n=!1;function w(d,m,F,X,DA){let oA=!1,gA=B(X,F,m);s!==gA&&(s=gA,P(s.object)),oA=I(d,X,F,DA),oA&&a(d,X,F,DA),DA!==null&&A.update(DA,D.ELEMENT_ARRAY_BUFFER),(oA||n)&&(n=!1,E(d,m,F,X),DA!==null&&D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,A.get(DA).buffer))}function C(){return D.createVertexArray()}function P(d){return D.bindVertexArray(d)}function g(d){return D.deleteVertexArray(d)}function B(d,m,F){let X=F.wireframe===!0,DA=t[d.id];DA===void 0&&(DA={},t[d.id]=DA);let oA=DA[m.id];oA===void 0&&(oA={},DA[m.id]=oA);let gA=oA[X];return gA===void 0&&(gA=o(C()),oA[X]=gA),gA}function o(d){let m=[],F=[],X=[];for(let DA=0;DA<e;DA++)m[DA]=0,F[DA]=0,X[DA]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:F,attributeDivisors:X,object:d,attributes:{},index:null}}function I(d,m,F,X){let DA=s.attributes,oA=m.attributes,gA=0,sA=F.getAttributes();for(let AA in sA)if(sA[AA].location>=0){let jA=DA[AA],VA=oA[AA];if(VA===void 0&&(AA==="instanceMatrix"&&d.instanceMatrix&&(VA=d.instanceMatrix),AA==="instanceColor"&&d.instanceColor&&(VA=d.instanceColor)),jA===void 0||jA.attribute!==VA||VA&&jA.data!==VA.data)return!0;gA++}return s.attributesNum!==gA||s.index!==X}function a(d,m,F,X){let DA={},oA=m.attributes,gA=0,sA=F.getAttributes();for(let AA in sA)if(sA[AA].location>=0){let jA=oA[AA];jA===void 0&&(AA==="instanceMatrix"&&d.instanceMatrix&&(jA=d.instanceMatrix),AA==="instanceColor"&&d.instanceColor&&(jA=d.instanceColor));let VA={};VA.attribute=jA,jA&&jA.data&&(VA.data=jA.data),DA[AA]=VA,gA++}s.attributes=DA,s.attributesNum=gA,s.index=X}function z(){let d=s.newAttributes;for(let m=0,F=d.length;m<F;m++)d[m]=0}function c(d){r(d,0)}function r(d,m){let F=s.newAttributes,X=s.enabledAttributes,DA=s.attributeDivisors;F[d]=1,X[d]===0&&(D.enableVertexAttribArray(d),X[d]=1),DA[d]!==m&&(D.vertexAttribDivisor(d,m),DA[d]=m)}function l(){let d=s.newAttributes,m=s.enabledAttributes;for(let F=0,X=m.length;F<X;F++)m[F]!==d[F]&&(D.disableVertexAttribArray(F),m[F]=0)}function T(d,m,F,X,DA,oA,gA){gA===!0?D.vertexAttribIPointer(d,m,F,DA,oA):D.vertexAttribPointer(d,m,F,X,DA,oA)}function E(d,m,F,X){z();let DA=X.attributes,oA=F.getAttributes(),gA=m.defaultAttributeValues;for(let sA in oA){let AA=oA[sA];if(AA.location>=0){let CA=DA[sA];if(CA===void 0&&(sA==="instanceMatrix"&&d.instanceMatrix&&(CA=d.instanceMatrix),sA==="instanceColor"&&d.instanceColor&&(CA=d.instanceColor)),CA!==void 0){let jA=CA.normalized,VA=CA.itemSize,qA=A.get(CA);if(qA===void 0)continue;let Be=qA.buffer,hA=qA.type,zA=qA.bytesPerElement,FA=hA===D.INT||hA===D.UNSIGNED_INT||CA.gpuType===SP;if(CA.isInterleavedBufferAttribute){let yA=CA.data,XA=yA.stride,ae=CA.offset;if(yA.isInstancedInterleavedBuffer){for(let ee=0;ee<AA.locationSize;ee++)r(AA.location+ee,yA.meshPerAttribute);d.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=yA.meshPerAttribute*yA.count)}else for(let ee=0;ee<AA.locationSize;ee++)c(AA.location+ee);D.bindBuffer(D.ARRAY_BUFFER,Be);for(let ee=0;ee<AA.locationSize;ee++)T(AA.location+ee,VA/AA.locationSize,hA,jA,XA*zA,(ae+VA/AA.locationSize*ee)*zA,FA)}else{if(CA.isInstancedBufferAttribute){for(let yA=0;yA<AA.locationSize;yA++)r(AA.location+yA,CA.meshPerAttribute);d.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=CA.meshPerAttribute*CA.count)}else for(let yA=0;yA<AA.locationSize;yA++)c(AA.location+yA);D.bindBuffer(D.ARRAY_BUFFER,Be);for(let yA=0;yA<AA.locationSize;yA++)T(AA.location+yA,VA/AA.locationSize,hA,jA,VA*zA,VA/AA.locationSize*yA*zA,FA)}}else if(gA!==void 0){let jA=gA[sA];if(jA!==void 0)switch(jA.length){case 2:D.vertexAttrib2fv(AA.location,jA);break;case 3:D.vertexAttrib3fv(AA.location,jA);break;case 4:D.vertexAttrib4fv(AA.location,jA);break;default:D.vertexAttrib1fv(AA.location,jA)}}}}l()}function O(){h();for(let d in t){let m=t[d];for(let F in m){let X=m[F];for(let DA in X)g(X[DA].object),delete X[DA];delete m[F]}delete t[d]}}function f(d){if(t[d.id]===void 0)return;let m=t[d.id];for(let F in m){let X=m[F];for(let DA in X)g(X[DA].object),delete X[DA];delete m[F]}delete t[d.id]}function v(d){for(let m in t){let F=t[m];if(F[d.id]===void 0)continue;let X=F[d.id];for(let DA in X)g(X[DA].object),delete X[DA];delete F[d.id]}}function h(){j(),n=!0,s!==i&&(s=i,P(s.object))}function j(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:w,reset:h,resetDefaultState:j,dispose:O,releaseStatesOfGeometry:f,releaseStatesOfProgram:v,initAttributes:z,enableAttribute:c,disableUnusedAttributes:l}}function bz(D,A,e){let t;function i(P){t=P}function s(P,g){D.drawArrays(t,P,g),e.update(g,t,1)}function n(P,g,B){B!==0&&(D.drawArraysInstanced(t,P,g,B),e.update(g,t,B))}function w(P,g,B){if(B===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,P,0,g,0,B);let I=0;for(let a=0;a<B;a++)I+=g[a];e.update(I,t,1)}function C(P,g,B,o){if(B===0)return;let I=A.get("WEBGL_multi_draw");if(I===null)for(let a=0;a<P.length;a++)n(P[a],g[a],o[a]);else{I.multiDrawArraysInstancedWEBGL(t,P,0,g,0,o,0,B);let a=0;for(let z=0;z<B;z++)a+=g[z]*o[z];e.update(a,t,1)}}this.setMode=i,this.render=s,this.renderInstances=n,this.renderMultiDraw=w,this.renderMultiDrawInstances=C}function Yz(D,A,e,t){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let v=A.get("EXT_texture_filter_anisotropic");i=D.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function n(v){return!(v!==qt&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))}function w(v){let h=v===Ft&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(v!==cD&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==ED&&!h)}function C(v){if(v==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let P=e.precision!==void 0?e.precision:"highp",g=C(P);g!==P&&(console.warn("THREE.WebGLRenderer:",P,"not supported, using",g,"instead."),P=g);let B=e.logarithmicDepthBuffer===!0,o=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),I=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),a=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),z=D.getParameter(D.MAX_TEXTURE_SIZE),c=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),r=D.getParameter(D.MAX_VERTEX_ATTRIBS),l=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),T=D.getParameter(D.MAX_VARYING_VECTORS),E=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),O=a>0,f=D.getParameter(D.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:C,textureFormatReadable:n,textureTypeReadable:w,precision:P,logarithmicDepthBuffer:B,reverseDepthBuffer:o,maxTextures:I,maxVertexTextures:a,maxTextureSize:z,maxCubemapSize:c,maxAttributes:r,maxVertexUniforms:l,maxVaryings:T,maxFragmentUniforms:E,vertexTextures:O,maxSamples:f}}function pz(D){let A=this,e=null,t=0,i=!1,s=!1,n=new pD,w=new Ue,C={value:null,needsUpdate:!1};this.uniform=C,this.numPlanes=0,this.numIntersection=0,this.init=function(B,o){let I=B.length!==0||o||t!==0||i;return i=o,t=B.length,I},this.beginShadows=function(){s=!0,g(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(B,o){e=g(B,o,0)},this.setState=function(B,o,I){let a=B.clippingPlanes,z=B.clipIntersection,c=B.clipShadows,r=D.get(B);if(!i||a===null||a.length===0||s&&!c)s?g(null):P();else{let l=s?0:t,T=l*4,E=r.clippingState||null;C.value=E,E=g(a,o,T,I);for(let O=0;O!==T;++O)E[O]=e[O];r.clippingState=E,this.numIntersection=z?this.numPlanes:0,this.numPlanes+=l}};function P(){C.value!==e&&(C.value=e,C.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function g(B,o,I,a){let z=B!==null?B.length:0,c=null;if(z!==0){if(c=C.value,a!==!0||c===null){let r=I+z*4,l=o.matrixWorldInverse;w.getNormalMatrix(l),(c===null||c.length<r)&&(c=new Float32Array(r));for(let T=0,E=I;T!==z;++T,E+=4)n.copy(B[T]).applyMatrix4(l,w),n.normal.toArray(c,E),c[E+3]=n.constant}C.value=c,C.needsUpdate=!0}return A.numPlanes=z,A.numIntersection=0,c}}function Fz(D){let A=new WeakMap;function e(n,w){return w===YP?n.mapping=zs:w===pP&&(n.mapping=Ts),n}function t(n){if(n&&n.isTexture){let w=n.mapping;if(w===YP||w===pP)if(A.has(n)){let C=A.get(n).texture;return e(C,n.mapping)}else{let C=n.image;if(C&&C.height>0){let P=new nP(C.height);return P.fromEquirectangularTexture(D,n),A.set(n,P),n.addEventListener("dispose",i),e(P.texture,n.mapping)}else return null}}return n}function i(n){let w=n.target;w.removeEventListener("dispose",i);let C=A.get(w);C!==void 0&&(A.delete(w),C.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var ln=4,la=[.125,.215,.35,.446,.526,.582],hs=20,ao=new ci,ja=new Ae,Mo=null,co=0,Eo=0,zo=!1,us=(1+Math.sqrt(5))/2,Qn=1/us,da=[new K(-us,Qn,0),new K(us,Qn,0),new K(-Qn,0,us),new K(Qn,0,us),new K(0,us,-Qn),new K(0,us,Qn),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],dn=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,i=100){Mo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ha(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ua(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(Mo,co,Eo),this._renderer.xr.enabled=zo,A.scissorTest=!1,vB(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===zs||A.mapping===Ts?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),Mo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Ft,format:qt,colorSpace:Yt,depthBuffer:!1},i=va(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=va(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sz(s)),this._blurMaterial=Hz(s,A,e)}return i}_compileMaterial(A){let e=new M(this._lodPlanes[0],A);this._renderer.compile(e,ao)}_sceneToCubeUV(A,e,t,i){let w=new ht(90,1,e,t),C=[1,-1,1,1,1,1],P=[1,1,1,-1,-1,-1],g=this._renderer,B=g.autoClear,o=g.toneMapping;g.getClearColor(ja),g.toneMapping=zi,g.autoClear=!1;let I=new ve({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),a=new M(new iA,I),z=!1,c=A.background;c?c.isColor&&(I.color.copy(c),A.background=null,z=!0):(I.color.copy(ja),z=!0);for(let r=0;r<6;r++){let l=r%3;l===0?(w.up.set(0,C[r],0),w.lookAt(P[r],0,0)):l===1?(w.up.set(0,0,C[r]),w.lookAt(0,P[r],0)):(w.up.set(0,C[r],0),w.lookAt(0,0,P[r]));let T=this._cubeSize;vB(i,l*T,r>2?T:0,T,T),g.setRenderTarget(i),z&&g.render(a,w),g.render(A,w)}a.geometry.dispose(),a.material.dispose(),g.toneMapping=o,g.autoClear=B,A.background=c}_textureToCubeUV(A,e){let t=this._renderer,i=A.mapping===zs||A.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ha()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ua());let s=i?this._cubemapMaterial:this._equirectMaterial,n=new M(this._lodPlanes[0],s),w=s.uniforms;w.envMap.value=A;let C=this._cubeSize;vB(e,0,0,3*C,2*C),t.setRenderTarget(e),t.render(n,ao)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let n=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),w=da[(i-s-1)%da.length];this._blur(A,s-1,s,n,w)}e.autoClear=t}_blur(A,e,t,i,s){let n=this._pingPongRenderTarget;this._halfBlur(A,n,e,t,i,"latitudinal",s),this._halfBlur(n,A,t,t,i,"longitudinal",s)}_halfBlur(A,e,t,i,s,n,w){let C=this._renderer,P=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,B=new M(this._lodPlanes[i],P),o=P.uniforms,I=this._sizeLods[t]-1,a=isFinite(s)?Math.PI/(2*I):2*Math.PI/(2*hs-1),z=s/a,c=isFinite(s)?1+Math.floor(g*z):hs;c>hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${hs}`);let r=[],l=0;for(let v=0;v<hs;++v){let h=v/z,j=Math.exp(-h*h/2);r.push(j),v===0?l+=j:v<c&&(l+=2*j)}for(let v=0;v<r.length;v++)r[v]=r[v]/l;o.envMap.value=A.texture,o.samples.value=c,o.weights.value=r,o.latitudinal.value=n==="latitudinal",w&&(o.poleAxis.value=w);let{_lodMax:T}=this;o.dTheta.value=a,o.mipInt.value=T-t;let E=this._sizeLods[i],O=3*E*(i>T-ln?i-T+ln:0),f=4*(this._cubeSize-E);vB(e,O,f,3*E,2*E),C.setRenderTarget(e),C.render(B,ao)}};function Sz(D){let A=[],e=[],t=[],i=D,s=D-ln+1+la.length;for(let n=0;n<s;n++){let w=Math.pow(2,i);e.push(w);let C=1/w;n>D-ln?C=la[n-D+ln-1]:n===0&&(C=0),t.push(C);let P=1/(w-2),g=-P,B=1+P,o=[g,g,B,g,B,B,g,g,B,B,g,B],I=6,a=6,z=3,c=2,r=1,l=new Float32Array(z*a*I),T=new Float32Array(c*a*I),E=new Float32Array(r*a*I);for(let f=0;f<I;f++){let v=f%3*2/3-1,h=f>2?0:-1,j=[v,h,0,v+2/3,h,0,v+2/3,h+1,0,v,h,0,v+2/3,h+1,0,v,h+1,0];l.set(j,z*a*f),T.set(o,c*a*f);let d=[f,f,f,f,f,f];E.set(d,r*a*f)}let O=new We;O.setAttribute("position",new et(l,z)),O.setAttribute("uv",new et(T,c)),O.setAttribute("faceIndex",new et(E,r)),A.push(O),i>ln&&i--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function va(D,A,e){let t=new dt(D,A,e);return t.texture.mapping=Fw,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function vB(D,A,e,t,i){D.viewport.set(A,e,t,i),D.scissor.set(A,e,t,i)}function Hz(D,A,e){let t=new Float32Array(hs),i=new K(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${D}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mo(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function ua(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mo(),fragmentShader:`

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
		`,blending:mt,depthTest:!1,depthWrite:!1})}function ha(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mt,depthTest:!1,depthWrite:!1})}function mo(){return`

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
	`}function kz(D){let A=new WeakMap,e=null;function t(w){if(w&&w.isTexture){let C=w.mapping,P=C===YP||C===pP,g=C===zs||C===Ts;if(P||g){let B=A.get(w),o=B!==void 0?B.texture.pmremVersion:0;if(w.isRenderTargetTexture&&w.pmremVersion!==o)return e===null&&(e=new dn(D)),B=P?e.fromEquirectangular(w,B):e.fromCubemap(w,B),B.texture.pmremVersion=w.pmremVersion,A.set(w,B),B.texture;if(B!==void 0)return B.texture;{let I=w.image;return P&&I&&I.height>0||g&&I&&i(I)?(e===null&&(e=new dn(D)),B=P?e.fromEquirectangular(w):e.fromCubemap(w),B.texture.pmremVersion=w.pmremVersion,A.set(w,B),w.addEventListener("dispose",s),B.texture):null}}}return w}function i(w){let C=0,P=6;for(let g=0;g<P;g++)w[g]!==void 0&&C++;return C===P}function s(w){let C=w.target;C.removeEventListener("dispose",s);let P=A.get(C);P!==void 0&&(A.delete(C),P.dispose())}function n(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:n}}function Vz(D){let A={};function e(t){if(A[t]!==void 0)return A[t];let i;switch(t){case"WEBGL_depth_texture":i=D.getExtension("WEBGL_depth_texture")||D.getExtension("MOZ_WEBGL_depth_texture")||D.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=D.getExtension("EXT_texture_filter_anisotropic")||D.getExtension("MOZ_EXT_texture_filter_anisotropic")||D.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=D.getExtension("WEBGL_compressed_texture_s3tc")||D.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=D.getExtension("WEBGL_compressed_texture_pvrtc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=D.getExtension(t)}return A[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&ls("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function Zz(D,A,e,t){let i={},s=new WeakMap;function n(B){let o=B.target;o.index!==null&&A.remove(o.index);for(let a in o.attributes)A.remove(o.attributes[a]);o.removeEventListener("dispose",n),delete i[o.id];let I=s.get(o);I&&(A.remove(I),s.delete(o)),t.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,e.memory.geometries--}function w(B,o){return i[o.id]===!0||(o.addEventListener("dispose",n),i[o.id]=!0,e.memory.geometries++),o}function C(B){let o=B.attributes;for(let I in o)A.update(o[I],D.ARRAY_BUFFER)}function P(B){let o=[],I=B.index,a=B.attributes.position,z=0;if(I!==null){let l=I.array;z=I.version;for(let T=0,E=l.length;T<E;T+=3){let O=l[T+0],f=l[T+1],v=l[T+2];o.push(O,f,f,v,v,O)}}else if(a!==void 0){let l=a.array;z=a.version;for(let T=0,E=l.length/3-1;T<E;T+=3){let O=T+0,f=T+1,v=T+2;o.push(O,f,f,v,v,O)}}else return;let c=new(Po(o)?gw:Bw)(o,1);c.version=z;let r=s.get(B);r&&A.remove(r),s.set(B,c)}function g(B){let o=s.get(B);if(o){let I=B.index;I!==null&&o.version<I.version&&P(B)}else P(B);return s.get(B)}return{get:w,update:C,getWireframeAttribute:g}}function Jz(D,A,e){let t;function i(o){t=o}let s,n;function w(o){s=o.type,n=o.bytesPerElement}function C(o,I){D.drawElements(t,I,s,o*n),e.update(I,t,1)}function P(o,I,a){a!==0&&(D.drawElementsInstanced(t,I,s,o*n,a),e.update(I,t,a))}function g(o,I,a){if(a===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,I,0,s,o,0,a);let c=0;for(let r=0;r<a;r++)c+=I[r];e.update(c,t,1)}function B(o,I,a,z){if(a===0)return;let c=A.get("WEBGL_multi_draw");if(c===null)for(let r=0;r<o.length;r++)P(o[r]/n,I[r],z[r]);else{c.multiDrawElementsInstancedWEBGL(t,I,0,s,o,0,z,0,a);let r=0;for(let l=0;l<a;l++)r+=I[l]*z[l];e.update(r,t,1)}}this.setMode=i,this.setIndex=w,this.render=C,this.renderInstances=P,this.renderMultiDraw=g,this.renderMultiDrawInstances=B}function Kz(D){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,n,w){switch(e.calls++,n){case D.TRIANGLES:e.triangles+=w*(s/3);break;case D.LINES:e.lines+=w*(s/2);break;case D.LINE_STRIP:e.lines+=w*(s-1);break;case D.LINE_LOOP:e.lines+=w*s;break;case D.POINTS:e.points+=w*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:t}}function Xz(D,A,e){let t=new WeakMap,i=new it;function s(n,w,C){let P=n.morphTargetInfluences,g=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,B=g!==void 0?g.length:0,o=t.get(w);if(o===void 0||o.count!==B){let j=function(){v.dispose(),t.delete(w),w.removeEventListener("dispose",j)};o!==void 0&&o.texture.dispose();let I=w.morphAttributes.position!==void 0,a=w.morphAttributes.normal!==void 0,z=w.morphAttributes.color!==void 0,c=w.morphAttributes.position||[],r=w.morphAttributes.normal||[],l=w.morphAttributes.color||[],T=0;I===!0&&(T=1),a===!0&&(T=2),z===!0&&(T=3);let E=w.attributes.position.count*T,O=1;E>A.maxTextureSize&&(O=Math.ceil(E/A.maxTextureSize),E=A.maxTextureSize);let f=new Float32Array(E*O*4*B),v=new Pw(f,E,O,B);v.type=ED,v.needsUpdate=!0;let h=T*4;for(let d=0;d<B;d++){let m=c[d],F=r[d],X=l[d],DA=E*O*4*d;for(let oA=0;oA<m.count;oA++){let gA=oA*h;I===!0&&(i.fromBufferAttribute(m,oA),f[DA+gA+0]=i.x,f[DA+gA+1]=i.y,f[DA+gA+2]=i.z,f[DA+gA+3]=0),a===!0&&(i.fromBufferAttribute(F,oA),f[DA+gA+4]=i.x,f[DA+gA+5]=i.y,f[DA+gA+6]=i.z,f[DA+gA+7]=0),z===!0&&(i.fromBufferAttribute(X,oA),f[DA+gA+8]=i.x,f[DA+gA+9]=i.y,f[DA+gA+10]=i.z,f[DA+gA+11]=X.itemSize===4?i.w:1)}}o={count:B,texture:v,size:new fA(E,O)},t.set(w,o),w.addEventListener("dispose",j)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)C.getUniforms().setValue(D,"morphTexture",n.morphTexture,e);else{let I=0;for(let z=0;z<P.length;z++)I+=P[z];let a=w.morphTargetsRelative?1:1-I;C.getUniforms().setValue(D,"morphTargetBaseInfluence",a),C.getUniforms().setValue(D,"morphTargetInfluences",P)}C.getUniforms().setValue(D,"morphTargetsTexture",o.texture,e),C.getUniforms().setValue(D,"morphTargetsTextureSize",o.size)}return{update:s}}function Wz(D,A,e,t){let i=new WeakMap;function s(C){let P=t.render.frame,g=C.geometry,B=A.get(C,g);if(i.get(B)!==P&&(A.update(B),i.set(B,P)),C.isInstancedMesh&&(C.hasEventListener("dispose",w)===!1&&C.addEventListener("dispose",w),i.get(C)!==P&&(e.update(C.instanceMatrix,D.ARRAY_BUFFER),C.instanceColor!==null&&e.update(C.instanceColor,D.ARRAY_BUFFER),i.set(C,P))),C.isSkinnedMesh){let o=C.skeleton;i.get(o)!==P&&(o.update(),i.set(o,P))}return B}function n(){i=new WeakMap}function w(C){let P=C.target;P.removeEventListener("dispose",w),e.remove(P.instanceMatrix),P.instanceColor!==null&&e.remove(P.instanceColor)}return{update:s,dispose:n}}var Za=new xt,Oa=new os(1,1),Ja=new Pw,Ka=new iP,Xa=new Iw,fa=[],ma=[],Ga=new Float32Array(16),Ua=new Float32Array(9),xa=new Float32Array(4);function vn(D,A,e){let t=D[0];if(t<=0||t>0)return D;let i=A*e,s=fa[i];if(s===void 0&&(s=new Float32Array(i),fa[i]=s),A!==0){t.toArray(s,0);for(let n=1,w=0;n!==A;++n)w+=e,D[n].toArray(s,w)}return s}function yt(D,A){if(D.length!==A.length)return!1;for(let e=0,t=D.length;e<t;e++)if(D[e]!==A[e])return!1;return!0}function Lt(D,A){for(let e=0,t=A.length;e<t;e++)D[e]=A[e]}function OB(D,A){let e=ma[A];e===void 0&&(e=new Int32Array(A),ma[A]=e);for(let t=0;t!==A;++t)e[t]=D.allocateTextureUnit();return e}function qz(D,A){let e=this.cache;e[0]!==A&&(D.uniform1f(this.addr,A),e[0]=A)}function _z(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2fv(this.addr,A),Lt(e,A)}}function $z(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(D.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(yt(e,A))return;D.uniform3fv(this.addr,A),Lt(e,A)}}function AT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4fv(this.addr,A),Lt(e,A)}}function eT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix2fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;xa.set(t),D.uniformMatrix2fv(this.addr,!1,xa),Lt(e,t)}}function tT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix3fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;Ua.set(t),D.uniformMatrix3fv(this.addr,!1,Ua),Lt(e,t)}}function DT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(yt(e,A))return;D.uniformMatrix4fv(this.addr,!1,A),Lt(e,A)}else{if(yt(e,t))return;Ga.set(t),D.uniformMatrix4fv(this.addr,!1,Ga),Lt(e,t)}}function iT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1i(this.addr,A),e[0]=A)}function sT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2iv(this.addr,A),Lt(e,A)}}function nT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(yt(e,A))return;D.uniform3iv(this.addr,A),Lt(e,A)}}function wT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4iv(this.addr,A),Lt(e,A)}}function CT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1ui(this.addr,A),e[0]=A)}function PT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(yt(e,A))return;D.uniform2uiv(this.addr,A),Lt(e,A)}}function BT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(yt(e,A))return;D.uniform3uiv(this.addr,A),Lt(e,A)}}function gT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(yt(e,A))return;D.uniform4uiv(this.addr,A),Lt(e,A)}}function oT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i);let s;this.type===D.SAMPLER_2D_SHADOW?(Oa.compareFunction=so,s=Oa):s=Za,e.setTexture2D(A||s,i)}function IT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(A||Ka,i)}function rT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(A||Xa,i)}function aT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(A||Ja,i)}function MT(D){switch(D){case 5126:return qz;case 35664:return _z;case 35665:return $z;case 35666:return AT;case 35674:return eT;case 35675:return tT;case 35676:return DT;case 5124:case 35670:return iT;case 35667:case 35671:return sT;case 35668:case 35672:return nT;case 35669:case 35673:return wT;case 5125:return CT;case 36294:return PT;case 36295:return BT;case 36296:return gT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return aT}}function cT(D,A){D.uniform1fv(this.addr,A)}function ET(D,A){let e=vn(A,this.size,2);D.uniform2fv(this.addr,e)}function zT(D,A){let e=vn(A,this.size,3);D.uniform3fv(this.addr,e)}function TT(D,A){let e=vn(A,this.size,4);D.uniform4fv(this.addr,e)}function QT(D,A){let e=vn(A,this.size,4);D.uniformMatrix2fv(this.addr,!1,e)}function lT(D,A){let e=vn(A,this.size,9);D.uniformMatrix3fv(this.addr,!1,e)}function jT(D,A){let e=vn(A,this.size,16);D.uniformMatrix4fv(this.addr,!1,e)}function dT(D,A){D.uniform1iv(this.addr,A)}function vT(D,A){D.uniform2iv(this.addr,A)}function uT(D,A){D.uniform3iv(this.addr,A)}function hT(D,A){D.uniform4iv(this.addr,A)}function OT(D,A){D.uniform1uiv(this.addr,A)}function fT(D,A){D.uniform2uiv(this.addr,A)}function mT(D,A){D.uniform3uiv(this.addr,A)}function GT(D,A){D.uniform4uiv(this.addr,A)}function UT(D,A,e){let t=this.cache,i=A.length,s=OB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture2D(A[n]||Za,s[n])}function xT(D,A,e){let t=this.cache,i=A.length,s=OB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture3D(A[n]||Ka,s[n])}function yT(D,A,e){let t=this.cache,i=A.length,s=OB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTextureCube(A[n]||Xa,s[n])}function LT(D,A,e){let t=this.cache,i=A.length,s=OB(e,i);yt(t,s)||(D.uniform1iv(this.addr,s),Lt(t,s));for(let n=0;n!==i;++n)e.setTexture2DArray(A[n]||Ja,s[n])}function RT(D){switch(D){case 5126:return cT;case 35664:return ET;case 35665:return zT;case 35666:return TT;case 35674:return QT;case 35675:return lT;case 35676:return jT;case 5124:case 35670:return dT;case 35667:case 35671:return vT;case 35668:case 35672:return uT;case 35669:case 35673:return hT;case 5125:return OT;case 36294:return fT;case 36295:return mT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return yT;case 36289:case 36303:case 36311:case 36292:return LT}}var Qo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=MT(e.type)}},lo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=RT(e.type)}},jo=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let i=this.seq;for(let s=0,n=i.length;s!==n;++s){let w=i[s];w.setValue(A,e[w.id],t)}}},To=/(\w+)(\])?(\[|\.)?/g;function ya(D,A){D.seq.push(A),D.map[A.id]=A}function NT(D,A,e){let t=D.name,i=t.length;for(To.lastIndex=0;;){let s=To.exec(t),n=To.lastIndex,w=s[1],C=s[2]==="]",P=s[3];if(C&&(w=w|0),P===void 0||P==="["&&n+2===i){ya(e,P===void 0?new Qo(w,D,A):new lo(w,D,A));break}else{let B=e.map[w];B===void 0&&(B=new jo(w),ya(e,B)),e=B}}}var jn=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=A.getActiveUniform(e,i),n=A.getUniformLocation(e,s.name);NT(s,n,this)}}setValue(A,e,t,i){let s=this.map[e];s!==void 0&&s.setValue(A,t,i)}setOptional(A,e,t){let i=e[t];i!==void 0&&this.setValue(A,t,i)}static upload(A,e,t,i){for(let s=0,n=e.length;s!==n;++s){let w=e[s],C=t[w.id];C.needsUpdate!==!1&&w.setValue(A,C.value,i)}}static seqWithValue(A,e){let t=[];for(let i=0,s=A.length;i!==s;++i){let n=A[i];n.id in e&&t.push(n)}return t}};function La(D,A,e){let t=D.createShader(A);return D.shaderSource(t,e),D.compileShader(t),t}var bT=37297,YT=0;function pT(D,A){let e=D.split(`
`),t=[],i=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let n=i;n<s;n++){let w=n+1;t.push(`${w===A?">":" "} ${w}: ${e[n]}`)}return t.join(`
`)}var Ra=new Ue;function FT(D){ke._getMatrix(Ra,ke.workingColorSpace,D);let A=`mat3( ${Ra.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(D)){case nw:return[A,"LinearTransferOETF"];case nt:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",D),[A,"LinearTransferOETF"]}}function Na(D,A,e){let t=D.getShaderParameter(A,D.COMPILE_STATUS),i=D.getShaderInfoLog(A).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let n=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+pT(D.getShaderSource(A),n)}else return i}function ST(D,A){let e=FT(A);return[`vec4 ${D}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function HT(D,A){let e;switch(A){case yP:e="Linear";break;case LP:e="Reinhard";break;case RP:e="Cineon";break;case cn:e="ACESFilmic";break;case NP:e="AgX";break;case bP:e="Neutral";break;case Xr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+D+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uB=new K;function kT(){ke.getLuminanceCoefficients(uB);let D=uB.x.toFixed(4),A=uB.y.toFixed(4),e=uB.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kw).join(`
`)}function ZT(D){let A=[];for(let e in D){let t=D[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function JT(D,A){let e={},t=D.getProgramParameter(A,D.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=D.getActiveAttrib(A,i),n=s.name,w=1;s.type===D.FLOAT_MAT2&&(w=2),s.type===D.FLOAT_MAT3&&(w=3),s.type===D.FLOAT_MAT4&&(w=4),e[n]={type:s.type,location:D.getAttribLocation(A,n),locationSize:w}}return e}function Kw(D){return D!==""}function ba(D,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return D.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function Ya(D,A){return D.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var KT=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(D){return D.replace(KT,WT)}var XT=new Map;function WT(D,A){let e=He[A];if(e===void 0){let t=XT.get(A);if(t!==void 0)e=He[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return vo(e)}var qT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pa(D){return D.replace(qT,_T)}function _T(D,A,e,t){let i="";for(let s=parseInt(A);s<parseInt(e);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Fa(D){let A=`precision ${D.precision} float;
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
#define LOW_PRECISION`),A}function $T(D){let A="SHADOWMAP_TYPE_BASIC";return D.shadowMapType===kg?A="SHADOWMAP_TYPE_PCF":D.shadowMapType===vP?A="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===XD&&(A="SHADOWMAP_TYPE_VSM"),A}function AQ(D){let A="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case zs:case Ts:A="ENVMAP_TYPE_CUBE";break;case Fw:A="ENVMAP_TYPE_CUBE_UV";break}return A}function eQ(D){let A="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===Ts&&(A="ENVMAP_MODE_REFRACTION"),A}function tQ(D){let A="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case Jg:A="ENVMAP_BLENDING_MULTIPLY";break;case Jr:A="ENVMAP_BLENDING_MIX";break;case Kr:A="ENVMAP_BLENDING_ADD";break}return A}function DQ(D){let A=D.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function iQ(D,A,e,t){let i=D.getContext(),s=e.defines,n=e.vertexShader,w=e.fragmentShader,C=$T(e),P=AQ(e),g=eQ(e),B=tQ(e),o=DQ(e),I=VT(e),a=ZT(s),z=i.createProgram(),c,r,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(c=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a].filter(Kw).join(`
`),c.length>0&&(c+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a].filter(Kw).join(`
`),r.length>0&&(r+=`
`)):(c=[Fa(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?
