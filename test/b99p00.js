var Or=0,Fn=1,hr=2;var Sn=1,Qw=2,FD=3,OD=0,Gt=1,$e=2,vt=0,qi=1,ni=2,kn=3,Hn=4,jw=5,tD=100,fr=101,Ur=102,Gr=103,mr=104,ns=200,Lr=201,Nr=202,xr=203,XB=204,WB=205,NP=206,yr=207,xP=208,Yr=209,br=210,Rr=211,pr=212,Fr=213,Sr=214,lw=0,vw=1,dw=2,_i=3,uw=4,Ow=5,hw=6,fw=7,Vn=0,kr=1,Hr=2,Ii=0,Uw=1,Gw=2,mw=3,wC=4,Vr=5,Lw=6,Nw=7,Un="attached",Zr="detached",Zn=300,Is=301,os=302,xw=303,yw=304,yP=306,Bt=1e3,xD=1001,Ws=1002,lt=1003,Yw=1004;var rs=1005;var kt=1006,gC=1007;var UD=1008;var ID=1009,Jn=1010,Kn=1011,nC=1012,bw=1013,mi=1014,oD=1015,xt=1016,Rw=1017,pw=1018,oi=1020,Xn=35902,Wn=1021,qn=1022,Vt=1023,_n=1024,$n=1025,Wi=1026,ti=1027,Fw=1028,Sw=1029,AI=1030,kw=1031;var Hw=1033,YP=33776,bP=33777,RP=33778,pP=33779,Vw=35840,Zw=35841,Jw=35842,Kw=35843,Xw=36196,Ww=37492,qw=37496,_w=37808,$w=37809,Ag=37810,eg=37811,tg=37812,Dg=37813,ig=37814,sg=37815,Cg=37816,Pg=37817,Bg=37818,wg=37819,gg=37820,ng=37821,FP=36492,Ig=36494,og=36495,eI=36283,rg=36284,Mg=36285,ag=36286,Jr=2200,Kr=2201,Xr=2202,$i=2300,As=2301,KB=2302,Ki=2400,Xi=2401,_C=2402,cg=2500,Wr=2501,tI=0,SP=1,IC=2,qr=3200,_r=3201;var Eg=0,$r=1,ri="",ne="srgb",Lt="srgb-linear",$C="linear",qe="srgb";var Ji=7680;var Gn=519,AM=512,eM=513,tM=514,DI=515,DM=516,iM=517,sM=518,CM=519,qB=35044;var iI="300 es",yD=2e3,AP=2001,YD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let D=this._listeners[A];if(D!==void 0){let s=D.indexOf(e);s!==-1&&D.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let D=t.slice(0);for(let s=0,C=D.length;s<C;s++)D[s].call(this,A);A.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xo=1234567,KC=Math.PI/180,es=180/Math.PI;function gD(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[A&255]+bt[A>>8&255]+"-"+bt[A>>16&15|64]+bt[A>>24&255]+"-"+bt[e&63|128]+bt[e>>8&255]+"-"+bt[e>>16&255]+bt[e>>24&255]+bt[t&255]+bt[t>>8&255]+bt[t>>16&255]+bt[t>>24&255]).toLowerCase()}function xe(i,A,e){return Math.max(A,Math.min(e,i))}function sI(i,A){return(i%A+A)%A}function fa(i,A,e,t,D){return t+(i-A)*(D-t)/(e-A)}function Ua(i,A,e){return i!==A?(e-i)/(A-i):0}function XC(i,A,e){return(1-e)*i+e*A}function Ga(i,A,e,t){return XC(i,A,1-Math.exp(-e*t))}function ma(i,A=1){return A-Math.abs(sI(i,A*2)-A)}function La(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*(3-2*i))}function Na(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*i*(i*(i*6-15)+10))}function xa(i,A){return i+Math.floor(Math.random()*(A-i+1))}function ya(i,A){return i+Math.random()*(A-i)}function Ya(i){return i*(.5-Math.random())}function ba(i){i!==void 0&&(xo=i);let A=xo+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ra(i){return i*KC}function pa(i){return i*es}function Fa(i){return(i&i-1)===0&&i!==0}function Sa(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ka(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ha(i,A,e,t,D){let s=Math.cos,C=Math.sin,P=s(e/2),B=C(e/2),w=s((A+t)/2),g=C((A+t)/2),n=s((A-t)/2),I=C((A-t)/2),o=s((t-A)/2),M=C((t-A)/2);switch(D){case"XYX":i.set(P*g,B*n,B*I,P*w);break;case"YZY":i.set(B*I,P*g,B*n,P*w);break;case"ZXZ":i.set(B*n,B*I,P*g,P*w);break;case"XZX":i.set(P*g,B*M,B*o,P*w);break;case"YXY":i.set(B*o,P*g,B*M,P*w);break;case"ZYZ":i.set(B*M,B*o,P*g,P*w);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+D)}}function uD(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function it(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var CI={DEG2RAD:KC,RAD2DEG:es,generateUUID:gD,clamp:xe,euclideanModulo:sI,mapLinear:fa,inverseLerp:Ua,lerp:XC,damp:Ga,pingpong:ma,smoothstep:La,smootherstep:Na,randInt:xa,randFloat:ya,randFloatSpread:Ya,seededRandom:ba,degToRad:Ra,radToDeg:pa,isPowerOfTwo:Fa,ceilPowerOfTwo:Sa,floorPowerOfTwo:ka,setQuaternionFromProperEuler:Ha,normalize:it,denormalize:uD},jA=class i{constructor(A=0,e=0){i.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,D=A.elements;return this.x=D[0]*e+D[3]*t+D[6],this.y=D[1]*e+D[4]*t+D[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=xe(this.x,A.x,e.x),this.y=xe(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=xe(this.x,A,e),this.y=xe(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(xe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(xe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),D=Math.sin(e),s=this.x-A.x,C=this.y-A.y;return this.x=s*t-C*D+A.x,this.y=s*D+C*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(A,e,t,D,s,C,P,B,w){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,D,s,C,P,B,w)}set(A,e,t,D,s,C,P,B,w){let g=this.elements;return g[0]=A,g[1]=D,g[2]=P,g[3]=e,g[4]=s,g[5]=B,g[6]=t,g[7]=C,g[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,s=this.elements,C=t[0],P=t[3],B=t[6],w=t[1],g=t[4],n=t[7],I=t[2],o=t[5],M=t[8],E=D[0],a=D[3],r=D[6],T=D[1],z=D[4],c=D[7],h=D[2],u=D[5],j=D[8];return s[0]=C*E+P*T+B*h,s[3]=C*a+P*z+B*u,s[6]=C*r+P*c+B*j,s[1]=w*E+g*T+n*h,s[4]=w*a+g*z+n*u,s[7]=w*r+g*c+n*j,s[2]=I*E+o*T+M*h,s[5]=I*a+o*z+M*u,s[8]=I*r+o*c+M*j,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],B=A[6],w=A[7],g=A[8];return e*C*g-e*P*w-t*s*g+t*P*B+D*s*w-D*C*B}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],B=A[6],w=A[7],g=A[8],n=g*C-P*w,I=P*B-g*s,o=w*s-C*B,M=e*n+t*I+D*o;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(D*w-g*t)*E,A[2]=(P*t-D*C)*E,A[3]=I*E,A[4]=(g*e-D*B)*E,A[5]=(D*s-P*e)*E,A[6]=o*E,A[7]=(t*B-w*e)*E,A[8]=(C*e-t*s)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,D,s,C,P){let B=Math.cos(s),w=Math.sin(s);return this.set(t*B,t*w,-t*(B*C+w*P)+C+A,-D*w,D*B,-D*(-w*C+B*P)+P+e,0,0,1),this}scale(A,e){return this.premultiply(An.makeScale(A,e)),this}rotate(A){return this.premultiply(An.makeRotation(-A)),this}translate(A,e){return this.premultiply(An.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<9;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},An=new he;function PI(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function PM(){let i=qs("canvas");return i.style.display="block",i}var yo={};function Ms(i){i in yo||(yo[i]=!0,console.warn(i))}function BM(i,A,e){return new Promise(function(t,D){function s(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:D();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function wM(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function gM(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var Yo=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bo=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Va(){let i={enabled:!0,workingColorSpace:Lt,spaces:{},convert:function(D,s,C){return this.enabled===!1||s===C||!s||!C||(this.spaces[s].transfer===qe&&(D.r=ei(D.r),D.g=ei(D.g),D.b=ei(D.b)),this.spaces[s].primaries!==this.spaces[C].primaries&&(D.applyMatrix3(this.spaces[s].toXYZ),D.applyMatrix3(this.spaces[C].fromXYZ)),this.spaces[C].transfer===qe&&(D.r=Ks(D.r),D.g=Ks(D.g),D.b=Ks(D.b))),D},fromWorkingColorSpace:function(D,s){return this.convert(D,this.workingColorSpace,s)},toWorkingColorSpace:function(D,s){return this.convert(D,s,this.workingColorSpace)},getPrimaries:function(D){return this.spaces[D].primaries},getTransfer:function(D){return D===ri?$C:this.spaces[D].transfer},getLuminanceCoefficients:function(D,s=this.workingColorSpace){return D.fromArray(this.spaces[s].luminanceCoefficients)},define:function(D){Object.assign(this.spaces,D)},_getMatrix:function(D,s,C){return D.copy(this.spaces[s].toXYZ).multiply(this.spaces[C].fromXYZ)},_getDrawingBufferColorSpace:function(D){return this.spaces[D].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(D=this.workingColorSpace){return this.spaces[D].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return i.define({[Lt]:{primaries:A,whitePoint:t,transfer:$C,toXYZ:Yo,fromXYZ:bo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:A,whitePoint:t,transfer:qe,toXYZ:Yo,fromXYZ:bo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),i}var Re=Va();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,_B=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Us===void 0&&(Us=qs("canvas")),Us.width=A.width,Us.height=A.height;let t=Us.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=qs("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let D=t.getImageData(0,0,A.width,A.height),s=D.data;for(let C=0;C<s.length;C++)s[C]=ei(s[C]/255)*255;return t.putImageData(D,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(ei(e[t]/255)*255):e[t]=ei(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Za=0,eP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=gD(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},D=this.data;if(D!==null){let s;if(Array.isArray(D)){s=[];for(let C=0,P=D.length;C<P;C++)D[C].isDataTexture?s.push(en(D[C].image)):s.push(en(D[C]))}else s=en(D);t.url=s}return e||(A.images[this.uuid]=t),t}};function en(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_B.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ja=0,ut=class i extends YD{constructor(A=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,t=xD,D=xD,s=kt,C=UD,P=Vt,B=ID,w=i.DEFAULT_ANISOTROPY,g=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ja++}),this.uuid=gD(),this.name="",this.source=new eP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=D,this.magFilter=s,this.minFilter=C,this.anisotropy=w,this.format=P,this.internalFormat=null,this.type=B,this.offset=new jA(0,0),this.repeat=new jA(1,1),this.center=new jA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Zn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Bt:A.x=A.x-Math.floor(A.x);break;case xD:A.x=A.x<0?0:1;break;case Ws:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Bt:A.y=A.y-Math.floor(A.y);break;case xD:A.y=A.y<0?0:1;break;case Ws:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ut.DEFAULT_IMAGE=null;ut.DEFAULT_MAPPING=Zn;ut.DEFAULT_ANISOTROPY=1;var Xe=class i{constructor(A=0,e=0,t=0,D=1){i.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=D}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,D){return this.x=A,this.y=e,this.z=t,this.w=D,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,s=this.w,C=A.elements;return this.x=C[0]*e+C[4]*t+C[8]*D+C[12]*s,this.y=C[1]*e+C[5]*t+C[9]*D+C[13]*s,this.z=C[2]*e+C[6]*t+C[10]*D+C[14]*s,this.w=C[3]*e+C[7]*t+C[11]*D+C[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,D,s,B=A.elements,w=B[0],g=B[4],n=B[8],I=B[1],o=B[5],M=B[9],E=B[2],a=B[6],r=B[10];if(Math.abs(g-I)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+I)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(w+o+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(w+1)/2,c=(o+1)/2,h=(r+1)/2,u=(g+I)/4,j=(n+E)/4,O=(M+a)/4;return z>c&&z>h?z<.01?(t=0,D=.707106781,s=.707106781):(t=Math.sqrt(z),D=u/t,s=j/t):c>h?c<.01?(t=.707106781,D=0,s=.707106781):(D=Math.sqrt(c),t=u/D,s=O/D):h<.01?(t=.707106781,D=.707106781,s=0):(s=Math.sqrt(h),t=j/s,D=O/s),this.set(t,D,s,e),this}let T=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(I-g)*(I-g));return Math.abs(T)<.001&&(T=1),this.x=(a-M)/T,this.y=(n-E)/T,this.z=(I-g)/T,this.w=Math.acos((w+o+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=xe(this.x,A.x,e.x),this.y=xe(this.y,A.y,e.y),this.z=xe(this.z,A.z,e.z),this.w=xe(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=xe(this.x,A,e),this.y=xe(this.y,A,e),this.z=xe(this.z,A,e),this.w=xe(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(xe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$B=class extends YD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new Xe(0,0,A,e),this.scissorTest=!1,this.viewport=new Xe(0,0,A,e);let D={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new ut(D,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let C=t.count;for(let P=0;P<C;P++)this.textures[P]=s.clone(),this.textures[P].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let D=0,s=this.textures.length;D<s;D++)this.textures[D].image.width=A,this.textures[D].image.height=e,this.textures[D].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,D=A.textures.length;t<D;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new eP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends $B{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},tP=class extends ut{constructor(A=null,e=1,t=1,D=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=lt,this.minFilter=lt,this.wrapR=xD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aw=class extends ut{constructor(A=null,e=1,t=1,D=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=lt,this.minFilter=lt,this.wrapR=xD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(A=0,e=0,t=0,D=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=D}static slerpFlat(A,e,t,D,s,C,P){let B=t[D+0],w=t[D+1],g=t[D+2],n=t[D+3],I=s[C+0],o=s[C+1],M=s[C+2],E=s[C+3];if(P===0){A[e+0]=B,A[e+1]=w,A[e+2]=g,A[e+3]=n;return}if(P===1){A[e+0]=I,A[e+1]=o,A[e+2]=M,A[e+3]=E;return}if(n!==E||B!==I||w!==o||g!==M){let a=1-P,r=B*I+w*o+g*M+n*E,T=r>=0?1:-1,z=1-r*r;if(z>Number.EPSILON){let h=Math.sqrt(z),u=Math.atan2(h,r*T);a=Math.sin(a*u)/h,P=Math.sin(P*u)/h}let c=P*T;if(B=B*a+I*c,w=w*a+o*c,g=g*a+M*c,n=n*a+E*c,a===1-P){let h=1/Math.sqrt(B*B+w*w+g*g+n*n);B*=h,w*=h,g*=h,n*=h}}A[e]=B,A[e+1]=w,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,t,D,s,C){let P=t[D],B=t[D+1],w=t[D+2],g=t[D+3],n=s[C],I=s[C+1],o=s[C+2],M=s[C+3];return A[e]=P*M+g*n+B*o-w*I,A[e+1]=B*M+g*I+w*n-P*o,A[e+2]=w*M+g*o+P*I-B*n,A[e+3]=g*M-P*n-B*I-w*o,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,D){return this._x=A,this._y=e,this._z=t,this._w=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,D=A._y,s=A._z,C=A._order,P=Math.cos,B=Math.sin,w=P(t/2),g=P(D/2),n=P(s/2),I=B(t/2),o=B(D/2),M=B(s/2);switch(C){case"XYZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"YXZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"ZXY":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"ZYX":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"YZX":this._x=I*g*n+w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n-I*o*M;break;case"XZY":this._x=I*g*n-w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n+I*o*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+C)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,D=Math.sin(t);return this._x=A.x*D,this._y=A.y*D,this._z=A.z*D,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],D=e[4],s=e[8],C=e[1],P=e[5],B=e[9],w=e[2],g=e[6],n=e[10],I=t+P+n;if(I>0){let o=.5/Math.sqrt(I+1);this._w=.25/o,this._x=(g-B)*o,this._y=(s-w)*o,this._z=(C-D)*o}else if(t>P&&t>n){let o=2*Math.sqrt(1+t-P-n);this._w=(g-B)/o,this._x=.25*o,this._y=(D+C)/o,this._z=(s+w)/o}else if(P>n){let o=2*Math.sqrt(1+P-t-n);this._w=(s-w)/o,this._x=(D+C)/o,this._y=.25*o,this._z=(B+g)/o}else{let o=2*Math.sqrt(1+n-t-P);this._w=(C-D)/o,this._x=(s+w)/o,this._y=(B+g)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(xe(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let D=Math.min(1,e/t);return this.slerp(A,D),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,D=A._y,s=A._z,C=A._w,P=e._x,B=e._y,w=e._z,g=e._w;return this._x=t*g+C*P+D*w-s*B,this._y=D*g+C*B+s*P-t*w,this._z=s*g+C*w+t*B-D*P,this._w=C*g-t*P-D*B-s*w,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,D=this._y,s=this._z,C=this._w,P=C*A._w+t*A._x+D*A._y+s*A._z;if(P<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,P=-P):this.copy(A),P>=1)return this._w=C,this._x=t,this._y=D,this._z=s,this;let B=1-P*P;if(B<=Number.EPSILON){let o=1-e;return this._w=o*C+e*this._w,this._x=o*t+e*this._x,this._y=o*D+e*this._y,this._z=o*s+e*this._z,this.normalize(),this}let w=Math.sqrt(B),g=Math.atan2(w,P),n=Math.sin((1-e)*g)/w,I=Math.sin(e*g)/w;return this._w=C*n+this._w*I,this._x=t*n+this._x*I,this._y=D*n+this._y*I,this._z=s*n+this._z*I,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),D=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(D*Math.sin(A),D*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(A=0,e=0,t=0){i.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(Ro.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(Ro.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,D=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*D,this.y=s[1]*e+s[4]*t+s[7]*D,this.z=s[2]*e+s[5]*t+s[8]*D,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,s=A.elements,C=1/(s[3]*e+s[7]*t+s[11]*D+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*D+s[12])*C,this.y=(s[1]*e+s[5]*t+s[9]*D+s[13])*C,this.z=(s[2]*e+s[6]*t+s[10]*D+s[14])*C,this}applyQuaternion(A){let e=this.x,t=this.y,D=this.z,s=A.x,C=A.y,P=A.z,B=A.w,w=2*(C*D-P*t),g=2*(P*e-s*D),n=2*(s*t-C*e);return this.x=e+B*w+C*n-P*g,this.y=t+B*g+P*w-s*n,this.z=D+B*n+s*g-C*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,D=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*D,this.y=s[1]*e+s[5]*t+s[9]*D,this.z=s[2]*e+s[6]*t+s[10]*D,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=xe(this.x,A.x,e.x),this.y=xe(this.y,A.y,e.y),this.z=xe(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=xe(this.x,A,e),this.y=xe(this.y,A,e),this.z=xe(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(xe(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,D=A.y,s=A.z,C=e.x,P=e.y,B=e.z;return this.x=D*B-s*P,this.y=s*C-t*B,this.z=t*P-D*C,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return tn.copy(this).projectOnVector(A),this.sub(tn)}reflect(A){return this.sub(tn.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(xe(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,D=this.z-A.z;return e*e+t*t+D*D}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let D=Math.sin(e)*A;return this.x=D*Math.sin(t),this.y=Math.cos(e)*A,this.z=D*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),D=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=D,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tn=new R,Ro=new jt,Nt=class{constructor(A=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(lD.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(lD.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=lD.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let C=0,P=s.count;C<P;C++)A.isMesh===!0?A.getVertexPosition(C,lD):lD.fromBufferAttribute(s,C),lD.applyMatrix4(A.matrixWorld),this.expandByPoint(lD);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),EB.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),EB.copy(t.boundingBox)),EB.applyMatrix4(A.matrixWorld),this.union(EB)}let D=A.children;for(let s=0,C=D.length;s<C;s++)this.expandByObject(D[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,lD),lD.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(YC),zB.subVectors(this.max,YC),Gs.subVectors(A.a,YC),ms.subVectors(A.b,YC),Ls.subVectors(A.c,YC),Ti.subVectors(ms,Gs),Qi.subVectors(Ls,ms),ki.subVectors(Gs,Ls);let e=[0,-Ti.z,Ti.y,0,-Qi.z,Qi.y,0,-ki.z,ki.y,Ti.z,0,-Ti.x,Qi.z,0,-Qi.x,ki.z,0,-ki.x,-Ti.y,Ti.x,0,-Qi.y,Qi.x,0,-ki.y,ki.x,0];return!Dn(e,Gs,ms,Ls,zB)||(e=[1,0,0,0,1,0,0,0,1],!Dn(e,Gs,ms,Ls,zB))?!1:(TB.crossVectors(Ti,Qi),e=[TB.x,TB.y,TB.z],Dn(e,Gs,ms,Ls,zB))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,lD).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(lD).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(JD[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),JD[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),JD[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),JD[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),JD[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),JD[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),JD[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),JD[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(JD),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},JD=[new R,new R,new R,new R,new R,new R,new R,new R],lD=new R,EB=new Nt,Gs=new R,ms=new R,Ls=new R,Ti=new R,Qi=new R,ki=new R,YC=new R,zB=new R,TB=new R,Hi=new R;function Dn(i,A,e,t,D){for(let s=0,C=i.length-3;s<=C;s+=3){Hi.fromArray(i,s);let P=D.x*Math.abs(Hi.x)+D.y*Math.abs(Hi.y)+D.z*Math.abs(Hi.z),B=A.dot(Hi),w=e.dot(Hi),g=t.dot(Hi);if(Math.max(-Math.max(B,w,g),Math.min(B,w,g))>P)return!1}return!0}var Ka=new Nt,bC=new R,sn=new R,qt=class{constructor(A=new R,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):Ka.setFromPoints(A).getCenter(t);let D=0;for(let s=0,C=A.length;s<C;s++)D=Math.max(D,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(D),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;bC.subVectors(A,this.center);let e=bC.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),D=(t-this.radius)*.5;this.center.addScaledVector(bC,D/t),this.radius+=D}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(sn.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(bC.copy(A.center).add(sn)),this.expandByPoint(bC.copy(A.center).sub(sn))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},KD=new R,Cn=new R,QB=new R,ji=new R,Pn=new R,jB=new R,Bn=new R,ui=class{constructor(A=new R,e=new R(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,KD)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=KD.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(KD.copy(this.origin).addScaledVector(this.direction,e),KD.distanceToSquared(A))}distanceSqToSegment(A,e,t,D){Cn.copy(A).add(e).multiplyScalar(.5),QB.copy(e).sub(A).normalize(),ji.copy(this.origin).sub(Cn);let s=A.distanceTo(e)*.5,C=-this.direction.dot(QB),P=ji.dot(this.direction),B=-ji.dot(QB),w=ji.lengthSq(),g=Math.abs(1-C*C),n,I,o,M;if(g>0)if(n=C*B-P,I=C*P-B,M=s*g,n>=0)if(I>=-M)if(I<=M){let E=1/g;n*=E,I*=E,o=n*(n+C*I+2*P)+I*(C*n+I+2*B)+w}else I=s,n=Math.max(0,-(C*I+P)),o=-n*n+I*(I+2*B)+w;else I=-s,n=Math.max(0,-(C*I+P)),o=-n*n+I*(I+2*B)+w;else I<=-M?(n=Math.max(0,-(-C*s+P)),I=n>0?-s:Math.min(Math.max(-s,-B),s),o=-n*n+I*(I+2*B)+w):I<=M?(n=0,I=Math.min(Math.max(-s,-B),s),o=I*(I+2*B)+w):(n=Math.max(0,-(C*s+P)),I=n>0?s:Math.min(Math.max(-s,-B),s),o=-n*n+I*(I+2*B)+w);else I=C>0?-s:s,n=Math.max(0,-(C*I+P)),o=-n*n+I*(I+2*B)+w;return t&&t.copy(this.origin).addScaledVector(this.direction,n),D&&D.copy(Cn).addScaledVector(QB,I),o}intersectSphere(A,e){KD.subVectors(A.center,this.origin);let t=KD.dot(this.direction),D=KD.dot(KD)-t*t,s=A.radius*A.radius;if(D>s)return null;let C=Math.sqrt(s-D),P=t-C,B=t+C;return B<0?null:P<0?this.at(B,e):this.at(P,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,D,s,C,P,B,w=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,I=this.origin;return w>=0?(t=(A.min.x-I.x)*w,D=(A.max.x-I.x)*w):(t=(A.max.x-I.x)*w,D=(A.min.x-I.x)*w),g>=0?(s=(A.min.y-I.y)*g,C=(A.max.y-I.y)*g):(s=(A.max.y-I.y)*g,C=(A.min.y-I.y)*g),t>C||s>D||((s>t||isNaN(t))&&(t=s),(C<D||isNaN(D))&&(D=C),n>=0?(P=(A.min.z-I.z)*n,B=(A.max.z-I.z)*n):(P=(A.max.z-I.z)*n,B=(A.min.z-I.z)*n),t>B||P>D)||((P>t||t!==t)&&(t=P),(B<D||D!==D)&&(D=B),D<0)?null:this.at(t>=0?t:D,e)}intersectsBox(A){return this.intersectBox(A,KD)!==null}intersectTriangle(A,e,t,D,s){Pn.subVectors(e,A),jB.subVectors(t,A),Bn.crossVectors(Pn,jB);let C=this.direction.dot(Bn),P;if(C>0){if(D)return null;P=1}else if(C<0)P=-1,C=-C;else return null;ji.subVectors(this.origin,A);let B=P*this.direction.dot(jB.crossVectors(ji,jB));if(B<0)return null;let w=P*this.direction.dot(Pn.cross(ji));if(w<0||B+w>C)return null;let g=-P*ji.dot(Bn);return g<0?null:this.at(g/C,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class i{constructor(A,e,t,D,s,C,P,B,w,g,n,I,o,M,E,a){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,D,s,C,P,B,w,g,n,I,o,M,E,a)}set(A,e,t,D,s,C,P,B,w,g,n,I,o,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=t,r[12]=D,r[1]=s,r[5]=C,r[9]=P,r[13]=B,r[2]=w,r[6]=g,r[10]=n,r[14]=I,r[3]=o,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,D=1/Ns.setFromMatrixColumn(A,0).length(),s=1/Ns.setFromMatrixColumn(A,1).length(),C=1/Ns.setFromMatrixColumn(A,2).length();return e[0]=t[0]*D,e[1]=t[1]*D,e[2]=t[2]*D,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*C,e[9]=t[9]*C,e[10]=t[10]*C,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,D=A.y,s=A.z,C=Math.cos(t),P=Math.sin(t),B=Math.cos(D),w=Math.sin(D),g=Math.cos(s),n=Math.sin(s);if(A.order==="XYZ"){let I=C*g,o=C*n,M=P*g,E=P*n;e[0]=B*g,e[4]=-B*n,e[8]=w,e[1]=o+M*w,e[5]=I-E*w,e[9]=-P*B,e[2]=E-I*w,e[6]=M+o*w,e[10]=C*B}else if(A.order==="YXZ"){let I=B*g,o=B*n,M=w*g,E=w*n;e[0]=I+E*P,e[4]=M*P-o,e[8]=C*w,e[1]=C*n,e[5]=C*g,e[9]=-P,e[2]=o*P-M,e[6]=E+I*P,e[10]=C*B}else if(A.order==="ZXY"){let I=B*g,o=B*n,M=w*g,E=w*n;e[0]=I-E*P,e[4]=-C*n,e[8]=M+o*P,e[1]=o+M*P,e[5]=C*g,e[9]=E-I*P,e[2]=-C*w,e[6]=P,e[10]=C*B}else if(A.order==="ZYX"){let I=C*g,o=C*n,M=P*g,E=P*n;e[0]=B*g,e[4]=M*w-o,e[8]=I*w+E,e[1]=B*n,e[5]=E*w+I,e[9]=o*w-M,e[2]=-w,e[6]=P*B,e[10]=C*B}else if(A.order==="YZX"){let I=C*B,o=C*w,M=P*B,E=P*w;e[0]=B*g,e[4]=E-I*n,e[8]=M*n+o,e[1]=n,e[5]=C*g,e[9]=-P*g,e[2]=-w*g,e[6]=o*n+M,e[10]=I-E*n}else if(A.order==="XZY"){let I=C*B,o=C*w,M=P*B,E=P*w;e[0]=B*g,e[4]=-n,e[8]=w*g,e[1]=I*n+E,e[5]=C*g,e[9]=o*n-M,e[2]=M*n-o,e[6]=P*g,e[10]=E*n+I}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Xa,A,Wa)}lookAt(A,e,t){let D=this.elements;return AD.subVectors(A,e),AD.lengthSq()===0&&(AD.z=1),AD.normalize(),li.crossVectors(t,AD),li.lengthSq()===0&&(Math.abs(t.z)===1?AD.x+=1e-4:AD.z+=1e-4,AD.normalize(),li.crossVectors(t,AD)),li.normalize(),lB.crossVectors(AD,li),D[0]=li.x,D[4]=lB.x,D[8]=AD.x,D[1]=li.y,D[5]=lB.y,D[9]=AD.y,D[2]=li.z,D[6]=lB.z,D[10]=AD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,s=this.elements,C=t[0],P=t[4],B=t[8],w=t[12],g=t[1],n=t[5],I=t[9],o=t[13],M=t[2],E=t[6],a=t[10],r=t[14],T=t[3],z=t[7],c=t[11],h=t[15],u=D[0],j=D[4],O=D[8],v=D[12],Q=D[1],Y=D[5],q=D[9],tA=D[13],DA=D[2],nA=D[6],PA=D[10],oA=D[14],iA=D[3],rA=D[7],NA=D[11],KA=D[15];return s[0]=C*u+P*Q+B*DA+w*iA,s[4]=C*j+P*Y+B*nA+w*rA,s[8]=C*O+P*q+B*PA+w*NA,s[12]=C*v+P*tA+B*oA+w*KA,s[1]=g*u+n*Q+I*DA+o*iA,s[5]=g*j+n*Y+I*nA+o*rA,s[9]=g*O+n*q+I*PA+o*NA,s[13]=g*v+n*tA+I*oA+o*KA,s[2]=M*u+E*Q+a*DA+r*iA,s[6]=M*j+E*Y+a*nA+r*rA,s[10]=M*O+E*q+a*PA+r*NA,s[14]=M*v+E*tA+a*oA+r*KA,s[3]=T*u+z*Q+c*DA+h*iA,s[7]=T*j+z*Y+c*nA+h*rA,s[11]=T*O+z*q+c*PA+h*NA,s[15]=T*v+z*tA+c*oA+h*KA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],D=A[8],s=A[12],C=A[1],P=A[5],B=A[9],w=A[13],g=A[2],n=A[6],I=A[10],o=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+s*B*n-D*w*n-s*P*I+t*w*I+D*P*o-t*B*o)+E*(+e*B*o-e*w*I+s*C*I-D*C*o+D*w*g-s*B*g)+a*(+e*w*n-e*P*o-s*C*n+t*C*o+s*P*g-t*w*g)+r*(-D*P*g-e*B*n+e*P*I+D*C*n-t*C*I+t*B*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let D=this.elements;return A.isVector3?(D[12]=A.x,D[13]=A.y,D[14]=A.z):(D[12]=A,D[13]=e,D[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],B=A[6],w=A[7],g=A[8],n=A[9],I=A[10],o=A[11],M=A[12],E=A[13],a=A[14],r=A[15],T=n*a*w-E*I*w+E*B*o-P*a*o-n*B*r+P*I*r,z=M*I*w-g*a*w-M*B*o+C*a*o+g*B*r-C*I*r,c=g*E*w-M*n*w+M*P*o-C*E*o-g*P*r+C*n*r,h=M*n*B-g*E*B-M*P*I+C*E*I+g*P*a-C*n*a,u=e*T+t*z+D*c+s*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/u;return A[0]=T*j,A[1]=(E*I*s-n*a*s-E*D*o+t*a*o+n*D*r-t*I*r)*j,A[2]=(P*a*s-E*B*s+E*D*w-t*a*w-P*D*r+t*B*r)*j,A[3]=(n*B*s-P*I*s-n*D*w+t*I*w+P*D*o-t*B*o)*j,A[4]=z*j,A[5]=(g*a*s-M*I*s+M*D*o-e*a*o-g*D*r+e*I*r)*j,A[6]=(M*B*s-C*a*s-M*D*w+e*a*w+C*D*r-e*B*r)*j,A[7]=(C*I*s-g*B*s+g*D*w-e*I*w-C*D*o+e*B*o)*j,A[8]=c*j,A[9]=(M*n*s-g*E*s-M*t*o+e*E*o+g*t*r-e*n*r)*j,A[10]=(C*E*s-M*P*s+M*t*w-e*E*w-C*t*r+e*P*r)*j,A[11]=(g*P*s-C*n*s-g*t*w+e*n*w+C*t*o-e*P*o)*j,A[12]=h*j,A[13]=(g*E*D-M*n*D+M*t*I-e*E*I-g*t*a+e*n*a)*j,A[14]=(M*P*D-C*E*D-M*t*B+e*E*B+C*t*a-e*P*a)*j,A[15]=(C*n*D-g*P*D+g*t*B-e*n*B-C*t*I+e*P*I)*j,this}scale(A){let e=this.elements,t=A.x,D=A.y,s=A.z;return e[0]*=t,e[4]*=D,e[8]*=s,e[1]*=t,e[5]*=D,e[9]*=s,e[2]*=t,e[6]*=D,e[10]*=s,e[3]*=t,e[7]*=D,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],D=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,D))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),D=Math.sin(e),s=1-t,C=A.x,P=A.y,B=A.z,w=s*C,g=s*P;return this.set(w*C+t,w*P-D*B,w*B+D*P,0,w*P+D*B,g*P+t,g*B-D*C,0,w*B-D*P,g*B+D*C,s*B*B+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,D,s,C){return this.set(1,t,s,0,A,1,C,0,e,D,1,0,0,0,0,1),this}compose(A,e,t){let D=this.elements,s=e._x,C=e._y,P=e._z,B=e._w,w=s+s,g=C+C,n=P+P,I=s*w,o=s*g,M=s*n,E=C*g,a=C*n,r=P*n,T=B*w,z=B*g,c=B*n,h=t.x,u=t.y,j=t.z;return D[0]=(1-(E+r))*h,D[1]=(o+c)*h,D[2]=(M-z)*h,D[3]=0,D[4]=(o-c)*u,D[5]=(1-(I+r))*u,D[6]=(a+T)*u,D[7]=0,D[8]=(M+z)*j,D[9]=(a-T)*j,D[10]=(1-(I+E))*j,D[11]=0,D[12]=A.x,D[13]=A.y,D[14]=A.z,D[15]=1,this}decompose(A,e,t){let D=this.elements,s=Ns.set(D[0],D[1],D[2]).length(),C=Ns.set(D[4],D[5],D[6]).length(),P=Ns.set(D[8],D[9],D[10]).length();this.determinant()<0&&(s=-s),A.x=D[12],A.y=D[13],A.z=D[14],vD.copy(this);let w=1/s,g=1/C,n=1/P;return vD.elements[0]*=w,vD.elements[1]*=w,vD.elements[2]*=w,vD.elements[4]*=g,vD.elements[5]*=g,vD.elements[6]*=g,vD.elements[8]*=n,vD.elements[9]*=n,vD.elements[10]*=n,e.setFromRotationMatrix(vD),t.x=s,t.y=C,t.z=P,this}makePerspective(A,e,t,D,s,C,P=yD){let B=this.elements,w=2*s/(e-A),g=2*s/(t-D),n=(e+A)/(e-A),I=(t+D)/(t-D),o,M;if(P===yD)o=-(C+s)/(C-s),M=-2*C*s/(C-s);else if(P===AP)o=-C/(C-s),M=-C*s/(C-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+P);return B[0]=w,B[4]=0,B[8]=n,B[12]=0,B[1]=0,B[5]=g,B[9]=I,B[13]=0,B[2]=0,B[6]=0,B[10]=o,B[14]=M,B[3]=0,B[7]=0,B[11]=-1,B[15]=0,this}makeOrthographic(A,e,t,D,s,C,P=yD){let B=this.elements,w=1/(e-A),g=1/(t-D),n=1/(C-s),I=(e+A)*w,o=(t+D)*g,M,E;if(P===yD)M=(C+s)*n,E=-2*n;else if(P===AP)M=s*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+P);return B[0]=2*w,B[4]=0,B[8]=0,B[12]=-I,B[1]=0,B[5]=2*g,B[9]=0,B[13]=-o,B[2]=0,B[6]=0,B[10]=E,B[14]=-M,B[3]=0,B[7]=0,B[11]=0,B[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<16;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},Ns=new R,vD=new ze,Xa=new R(0,0,0),Wa=new R(1,1,1),li=new R,lB=new R,AD=new R,po=new ze,Fo=new jt,hD=class i{constructor(A=0,e=0,t=0,D=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=D}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,D=this._order){return this._x=A,this._y=e,this._z=t,this._order=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let D=A.elements,s=D[0],C=D[4],P=D[8],B=D[1],w=D[5],g=D[9],n=D[2],I=D[6],o=D[10];switch(e){case"XYZ":this._y=Math.asin(xe(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(-g,o),this._z=Math.atan2(-C,s)):(this._x=Math.atan2(I,w),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(P,o),this._z=Math.atan2(B,w)):(this._y=Math.atan2(-n,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-n,o),this._z=Math.atan2(-C,w)):(this._y=0,this._z=Math.atan2(B,s));break;case"ZYX":this._y=Math.asin(-xe(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(I,o),this._z=Math.atan2(B,s)):(this._x=0,this._z=Math.atan2(-C,w));break;case"YZX":this._z=Math.asin(xe(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-g,w),this._y=Math.atan2(-n,s)):(this._x=0,this._y=Math.atan2(P,o));break;case"XZY":this._z=Math.asin(-xe(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(I,w),this._y=Math.atan2(P,s)):(this._x=Math.atan2(-g,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return po.makeRotationFromQuaternion(A),this.setFromRotationMatrix(po,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return Fo.setFromEuler(this),this.setFromQuaternion(Fo,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hD.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},qa=0,So=new R,xs=new jt,XD=new ze,vB=new R,RC=new R,_a=new R,$a=new jt,ko=new R(1,0,0),Ho=new R(0,1,0),Vo=new R(0,0,1),Zo={type:"added"},Ac={type:"removed"},ys={type:"childadded",child:null},wn={type:"childremoved",child:null},et=class i extends YD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qa++}),this.uuid=gD(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new R,e=new hD,t=new jt,D=new R(1,1,1);function s(){t.setFromEuler(e,!1)}function C(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(C),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:D},modelViewMatrix:{value:new ze},normalMatrix:{value:new he}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return xs.setFromAxisAngle(A,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(A,e){return xs.setFromAxisAngle(A,e),this.quaternion.premultiply(xs),this}rotateX(A){return this.rotateOnAxis(ko,A)}rotateY(A){return this.rotateOnAxis(Ho,A)}rotateZ(A){return this.rotateOnAxis(Vo,A)}translateOnAxis(A,e){return So.copy(A).applyQuaternion(this.quaternion),this.position.add(So.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(ko,A)}translateY(A){return this.translateOnAxis(Ho,A)}translateZ(A){return this.translateOnAxis(Vo,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(XD.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?vB.copy(A):vB.set(A,e,t);let D=this.parent;this.updateWorldMatrix(!0,!1),RC.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?XD.lookAt(RC,vB,this.up):XD.lookAt(vB,RC,this.up),this.quaternion.setFromRotationMatrix(XD),D&&(XD.extractRotation(D.matrixWorld),xs.setFromRotationMatrix(XD),this.quaternion.premultiply(xs.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Zo),ys.child=A,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(Ac),wn.child=A,this.dispatchEvent(wn),wn.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),XD.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),XD.multiply(A.parent.matrixWorld)),A.applyMatrix4(XD),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Zo),ys.child=A,this.dispatchEvent(ys),ys.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,D=this.children.length;t<D;t++){let C=this.children[t].getObjectByProperty(A,e);if(C!==void 0)return C}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let D=this.children;for(let s=0,C=D.length;s<C;s++)D[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(RC,A,_a),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(RC,$a,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let D=this.children;for(let s=0,C=D.length;s<C;s++)D[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let D={};D.uuid=this.uuid,D.type=this.type,this.name!==""&&(D.name=this.name),this.castShadow===!0&&(D.castShadow=!0),this.receiveShadow===!0&&(D.receiveShadow=!0),this.visible===!1&&(D.visible=!1),this.frustumCulled===!1&&(D.frustumCulled=!1),this.renderOrder!==0&&(D.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(D.userData=this.userData),D.layers=this.layers.mask,D.matrix=this.matrix.toArray(),D.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(D.matrixAutoUpdate=!1),this.isInstancedMesh&&(D.type="InstancedMesh",D.count=this.count,D.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(D.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(D.type="BatchedMesh",D.perObjectFrustumCulled=this.perObjectFrustumCulled,D.sortObjects=this.sortObjects,D.drawRanges=this._drawRanges,D.reservedRanges=this._reservedRanges,D.visibility=this._visibility,D.active=this._active,D.bounds=this._bounds.map(P=>({boxInitialized:P.boxInitialized,boxMin:P.box.min.toArray(),boxMax:P.box.max.toArray(),sphereInitialized:P.sphereInitialized,sphereRadius:P.sphere.radius,sphereCenter:P.sphere.center.toArray()})),D.maxInstanceCount=this._maxInstanceCount,D.maxVertexCount=this._maxVertexCount,D.maxIndexCount=this._maxIndexCount,D.geometryInitialized=this._geometryInitialized,D.geometryCount=this._geometryCount,D.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(D.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(D.boundingSphere={center:D.boundingSphere.center.toArray(),radius:D.boundingSphere.radius}),this.boundingBox!==null&&(D.boundingBox={min:D.boundingBox.min.toArray(),max:D.boundingBox.max.toArray()}));function s(P,B){return P[B.uuid]===void 0&&(P[B.uuid]=B.toJSON(A)),B.uuid}if(this.isScene)this.background&&(this.background.isColor?D.background=this.background.toJSON():this.background.isTexture&&(D.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(D.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){D.geometry=s(A.geometries,this.geometry);let P=this.geometry.parameters;if(P!==void 0&&P.shapes!==void 0){let B=P.shapes;if(Array.isArray(B))for(let w=0,g=B.length;w<g;w++){let n=B[w];s(A.shapes,n)}else s(A.shapes,B)}}if(this.isSkinnedMesh&&(D.bindMode=this.bindMode,D.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),D.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let P=[];for(let B=0,w=this.material.length;B<w;B++)P.push(s(A.materials,this.material[B]));D.material=P}else D.material=s(A.materials,this.material);if(this.children.length>0){D.children=[];for(let P=0;P<this.children.length;P++)D.children.push(this.children[P].toJSON(A).object)}if(this.animations.length>0){D.animations=[];for(let P=0;P<this.animations.length;P++){let B=this.animations[P];D.animations.push(s(A.animations,B))}}if(e){let P=C(A.geometries),B=C(A.materials),w=C(A.textures),g=C(A.images),n=C(A.shapes),I=C(A.skeletons),o=C(A.animations),M=C(A.nodes);P.length>0&&(t.geometries=P),B.length>0&&(t.materials=B),w.length>0&&(t.textures=w),g.length>0&&(t.images=g),n.length>0&&(t.shapes=n),I.length>0&&(t.skeletons=I),o.length>0&&(t.animations=o),M.length>0&&(t.nodes=M)}return t.object=D,t;function C(P){let B=[];for(let w in P){let g=P[w];delete g.metadata,B.push(g)}return B}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let D=A.children[t];this.add(D.clone())}return this}};et.DEFAULT_UP=new R(0,1,0);et.DEFAULT_MATRIX_AUTO_UPDATE=!0;et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dD=new R,WD=new R,gn=new R,qD=new R,Ys=new R,bs=new R,Jo=new R,nn=new R,In=new R,on=new R,rn=new Xe,Mn=new Xe,an=new Xe,$D=class i{constructor(A=new R,e=new R,t=new R){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,D){D.subVectors(t,e),dD.subVectors(A,e),D.cross(dD);let s=D.lengthSq();return s>0?D.multiplyScalar(1/Math.sqrt(s)):D.set(0,0,0)}static getBarycoord(A,e,t,D,s){dD.subVectors(D,e),WD.subVectors(t,e),gn.subVectors(A,e);let C=dD.dot(dD),P=dD.dot(WD),B=dD.dot(gn),w=WD.dot(WD),g=WD.dot(gn),n=C*w-P*P;if(n===0)return s.set(0,0,0),null;let I=1/n,o=(w*B-P*g)*I,M=(C*g-P*B)*I;return s.set(1-o-M,M,o)}static containsPoint(A,e,t,D){return this.getBarycoord(A,e,t,D,qD)===null?!1:qD.x>=0&&qD.y>=0&&qD.x+qD.y<=1}static getInterpolation(A,e,t,D,s,C,P,B){return this.getBarycoord(A,e,t,D,qD)===null?(B.x=0,B.y=0,"z"in B&&(B.z=0),"w"in B&&(B.w=0),null):(B.setScalar(0),B.addScaledVector(s,qD.x),B.addScaledVector(C,qD.y),B.addScaledVector(P,qD.z),B)}static getInterpolatedAttribute(A,e,t,D,s,C){return rn.setScalar(0),Mn.setScalar(0),an.setScalar(0),rn.fromBufferAttribute(A,e),Mn.fromBufferAttribute(A,t),an.fromBufferAttribute(A,D),C.setScalar(0),C.addScaledVector(rn,s.x),C.addScaledVector(Mn,s.y),C.addScaledVector(an,s.z),C}static isFrontFacing(A,e,t,D){return dD.subVectors(t,e),WD.subVectors(A,e),dD.cross(WD).dot(D)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,D){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[D]),this}setFromAttributeAndIndices(A,e,t,D){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,D),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return dD.subVectors(this.c,this.b),WD.subVectors(this.a,this.b),dD.cross(WD).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return i.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,D,s){return i.getInterpolation(A,this.a,this.b,this.c,e,t,D,s)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,D=this.b,s=this.c,C,P;Ys.subVectors(D,t),bs.subVectors(s,t),nn.subVectors(A,t);let B=Ys.dot(nn),w=bs.dot(nn);if(B<=0&&w<=0)return e.copy(t);In.subVectors(A,D);let g=Ys.dot(In),n=bs.dot(In);if(g>=0&&n<=g)return e.copy(D);let I=B*n-g*w;if(I<=0&&B>=0&&g<=0)return C=B/(B-g),e.copy(t).addScaledVector(Ys,C);on.subVectors(A,s);let o=Ys.dot(on),M=bs.dot(on);if(M>=0&&o<=M)return e.copy(s);let E=o*w-B*M;if(E<=0&&w>=0&&M<=0)return P=w/(w-M),e.copy(t).addScaledVector(bs,P);let a=g*M-o*n;if(a<=0&&n-g>=0&&o-M>=0)return Jo.subVectors(s,D),P=(n-g)/(n-g+(o-M)),e.copy(D).addScaledVector(Jo,P);let r=1/(a+E+I);return C=E*r,P=I*r,e.copy(t).addScaledVector(Ys,C).addScaledVector(bs,P)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},nM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},dB={h:0,s:0,l:0};function cn(i,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(A-i)*6*e:e<1/2?A:e<2/3?i+(A-i)*6*(2/3-e):i}var VA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let D=A;D&&D.isColor?this.copy(D):typeof D=="number"?this.setHex(D):typeof D=="string"&&this.setStyle(D)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=ne){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,Re.toWorkingColorSpace(this,e),this}setRGB(A,e,t,D=Re.workingColorSpace){return this.r=A,this.g=e,this.b=t,Re.toWorkingColorSpace(this,D),this}setHSL(A,e,t,D=Re.workingColorSpace){if(A=sI(A,1),e=xe(e,0,1),t=xe(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,C=2*t-s;this.r=cn(C,s,A+1/3),this.g=cn(C,s,A),this.b=cn(C,s,A-1/3)}return Re.toWorkingColorSpace(this,D),this}setStyle(A,e=ne){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let D;if(D=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,C=D[1],P=D[2];switch(C){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(D=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=D[1],C=s.length;if(C===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(C===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=ne){let t=nM[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=ei(A.r),this.g=ei(A.g),this.b=ei(A.b),this}copyLinearToSRGB(A){return this.r=Ks(A.r),this.g=Ks(A.g),this.b=Ks(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ne){return Re.fromWorkingColorSpace(Rt.copy(this),A),Math.round(xe(Rt.r*255,0,255))*65536+Math.round(xe(Rt.g*255,0,255))*256+Math.round(xe(Rt.b*255,0,255))}getHexString(A=ne){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=Re.workingColorSpace){Re.fromWorkingColorSpace(Rt.copy(this),e);let t=Rt.r,D=Rt.g,s=Rt.b,C=Math.max(t,D,s),P=Math.min(t,D,s),B,w,g=(P+C)/2;if(P===C)B=0,w=0;else{let n=C-P;switch(w=g<=.5?n/(C+P):n/(2-C-P),C){case t:B=(D-s)/n+(D<s?6:0);break;case D:B=(s-t)/n+2;break;case s:B=(t-D)/n+4;break}B/=6}return A.h=B,A.s=w,A.l=g,A}getRGB(A,e=Re.workingColorSpace){return Re.fromWorkingColorSpace(Rt.copy(this),e),A.r=Rt.r,A.g=Rt.g,A.b=Rt.b,A}getStyle(A=ne){Re.fromWorkingColorSpace(Rt.copy(this),A);let e=Rt.r,t=Rt.g,D=Rt.b;return A!==ne?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${D.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(D*255)})`}offsetHSL(A,e,t){return this.getHSL(vi),this.setHSL(vi.h+A,vi.s+e,vi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(vi),A.getHSL(dB);let t=XC(vi.h,dB.h,e),D=XC(vi.s,dB.s,e),s=XC(vi.l,dB.l,e);return this.setHSL(t,D,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,D=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*D,this.g=s[1]*e+s[4]*t+s[7]*D,this.b=s[2]*e+s[5]*t+s[8]*D,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new VA;VA.NAMES=nM;var ec=0,pt=class extends YD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=gD(),this.name="",this.type="Material",this.blending=qi,this.side=OD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=XB,this.blendDst=WB,this.blendEquation=tD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new VA(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gn,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let D=this[e];if(D===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}D&&D.isColor?D.set(t):D&&D.isVector3&&t&&t.isVector3?D.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(t.blending=this.blending),this.side!==OD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==XB&&(t.blendSrc=this.blendSrc),this.blendDst!==WB&&(t.blendDst=this.blendDst),this.blendEquation!==tD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gn&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function D(s){let C=[];for(let P in s){let B=s[P];delete B.metadata,C.push(B)}return C}if(e){let s=D(A.textures),C=D(A.images);s.length>0&&(t.textures=s),C.length>0&&(t.images=C)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let D=e.length;t=new Array(D);for(let s=0;s!==D;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_e=class extends pt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new VA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hD,this.combine=Vn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var Tt=new R,uB=new jA,At=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=qB,this.updateRanges=[],this.gpuType=oD,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let D=0,s=this.itemSize;D<s;D++)this.array[A+D]=e.array[t+D];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)uB.fromBufferAttribute(this,e),uB.applyMatrix3(A),this.setXY(e,uB.x,uB.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyMatrix3(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyMatrix4(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyNormalMatrix(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.transformDirection(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=uD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=it(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=uD(e,this.array)),e}setX(A,e){return this.normalized&&(e=it(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=uD(e,this.array)),e}setY(A,e){return this.normalized&&(e=it(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=uD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=it(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=uD(e,this.array)),e}setW(A,e){return this.normalized&&(e=it(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=it(e,this.array),t=it(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,D){return A*=this.itemSize,this.normalized&&(e=it(e,this.array),t=it(t,this.array),D=it(D,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this}setXYZW(A,e,t,D,s){return A*=this.itemSize,this.normalized&&(e=it(e,this.array),t=it(t,this.array),D=it(D,this.array),s=it(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==qB&&(A.usage=this.usage),A}};var DP=class extends At{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var iP=class extends At{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var ye=class extends At{constructor(A,e,t){super(new Float32Array(A),e,t)}},tc=0,wD=new ze,En=new et,Rs=new R,eD=new Nt,pC=new Nt,Ut=new R,tt=class i extends YD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=gD(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(PI(A)?iP:DP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new he().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let D=this.attributes.tangent;return D!==void 0&&(D.transformDirection(A),D.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return wD.makeRotationFromQuaternion(A),this.applyMatrix4(wD),this}rotateX(A){return wD.makeRotationX(A),this.applyMatrix4(wD),this}rotateY(A){return wD.makeRotationY(A),this.applyMatrix4(wD),this}rotateZ(A){return wD.makeRotationZ(A),this.applyMatrix4(wD),this}translate(A,e,t){return wD.makeTranslation(A,e,t),this.applyMatrix4(wD),this}scale(A,e,t){return wD.makeScale(A,e,t),this.applyMatrix4(wD),this}lookAt(A){return En.lookAt(A),En.updateMatrix(),this.applyMatrix4(En.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let D=0,s=A.length;D<s;D++){let C=A[D];t.push(C.x,C.y,C.z||0)}this.setAttribute("position",new ye(t,3))}else{let t=Math.min(A.length,e.count);for(let D=0;D<t;D++){let s=A[D];e.setXYZ(D,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,D=e.length;t<D;t++){let s=e[t];eD.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,eD.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,eD.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(eD.min),this.boundingBox.expandByPoint(eD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(A){let t=this.boundingSphere.center;if(eD.setFromBufferAttribute(A),e)for(let s=0,C=e.length;s<C;s++){let P=e[s];pC.setFromBufferAttribute(P),this.morphTargetsRelative?(Ut.addVectors(eD.min,pC.min),eD.expandByPoint(Ut),Ut.addVectors(eD.max,pC.max),eD.expandByPoint(Ut)):(eD.expandByPoint(pC.min),eD.expandByPoint(pC.max))}eD.getCenter(t);let D=0;for(let s=0,C=A.count;s<C;s++)Ut.fromBufferAttribute(A,s),D=Math.max(D,t.distanceToSquared(Ut));if(e)for(let s=0,C=e.length;s<C;s++){let P=e[s],B=this.morphTargetsRelative;for(let w=0,g=P.count;w<g;w++)Ut.fromBufferAttribute(P,w),B&&(Rs.fromBufferAttribute(A,w),Ut.add(Rs)),D=Math.max(D,t.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(D),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,D=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*t.count),4));let C=this.getAttribute("tangent"),P=[],B=[];for(let O=0;O<t.count;O++)P[O]=new R,B[O]=new R;let w=new R,g=new R,n=new R,I=new jA,o=new jA,M=new jA,E=new R,a=new R;function r(O,v,Q){w.fromBufferAttribute(t,O),g.fromBufferAttribute(t,v),n.fromBufferAttribute(t,Q),I.fromBufferAttribute(s,O),o.fromBufferAttribute(s,v),M.fromBufferAttribute(s,Q),g.sub(w),n.sub(w),o.sub(I),M.sub(I);let Y=1/(o.x*M.y-M.x*o.y);isFinite(Y)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-o.y).multiplyScalar(Y),a.copy(n).multiplyScalar(o.x).addScaledVector(g,-M.x).multiplyScalar(Y),P[O].add(E),P[v].add(E),P[Q].add(E),B[O].add(a),B[v].add(a),B[Q].add(a))}let T=this.groups;T.length===0&&(T=[{start:0,count:A.count}]);for(let O=0,v=T.length;O<v;++O){let Q=T[O],Y=Q.start,q=Q.count;for(let tA=Y,DA=Y+q;tA<DA;tA+=3)r(A.getX(tA+0),A.getX(tA+1),A.getX(tA+2))}let z=new R,c=new R,h=new R,u=new R;function j(O){h.fromBufferAttribute(D,O),u.copy(h);let v=P[O];z.copy(v),z.sub(h.multiplyScalar(h.dot(v))).normalize(),c.crossVectors(u,v);let Y=c.dot(B[O])<0?-1:1;C.setXYZW(O,z.x,z.y,z.z,Y)}for(let O=0,v=T.length;O<v;++O){let Q=T[O],Y=Q.start,q=Q.count;for(let tA=Y,DA=Y+q;tA<DA;tA+=3)j(A.getX(tA+0)),j(A.getX(tA+1)),j(A.getX(tA+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let I=0,o=t.count;I<o;I++)t.setXYZ(I,0,0,0);let D=new R,s=new R,C=new R,P=new R,B=new R,w=new R,g=new R,n=new R;if(A)for(let I=0,o=A.count;I<o;I+=3){let M=A.getX(I+0),E=A.getX(I+1),a=A.getX(I+2);D.fromBufferAttribute(e,M),s.fromBufferAttribute(e,E),C.fromBufferAttribute(e,a),g.subVectors(C,s),n.subVectors(D,s),g.cross(n),P.fromBufferAttribute(t,M),B.fromBufferAttribute(t,E),w.fromBufferAttribute(t,a),P.add(g),B.add(g),w.add(g),t.setXYZ(M,P.x,P.y,P.z),t.setXYZ(E,B.x,B.y,B.z),t.setXYZ(a,w.x,w.y,w.z)}else for(let I=0,o=e.count;I<o;I+=3)D.fromBufferAttribute(e,I+0),s.fromBufferAttribute(e,I+1),C.fromBufferAttribute(e,I+2),g.subVectors(C,s),n.subVectors(D,s),g.cross(n),t.setXYZ(I+0,g.x,g.y,g.z),t.setXYZ(I+1,g.x,g.y,g.z),t.setXYZ(I+2,g.x,g.y,g.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Ut.fromBufferAttribute(A,e),Ut.normalize(),A.setXYZ(e,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function A(P,B){let w=P.array,g=P.itemSize,n=P.normalized,I=new w.constructor(B.length*g),o=0,M=0;for(let E=0,a=B.length;E<a;E++){P.isInterleavedBufferAttribute?o=B[E]*P.data.stride+P.offset:o=B[E]*g;for(let r=0;r<g;r++)I[M++]=w[o++]}return new At(I,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,t=this.index.array,D=this.attributes;for(let P in D){let B=D[P],w=A(B,t);e.setAttribute(P,w)}let s=this.morphAttributes;for(let P in s){let B=[],w=s[P];for(let g=0,n=w.length;g<n;g++){let I=w[g],o=A(I,t);B.push(o)}e.morphAttributes[P]=B}e.morphTargetsRelative=this.morphTargetsRelative;let C=this.groups;for(let P=0,B=C.length;P<B;P++){let w=C[P];e.addGroup(w.start,w.count,w.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let B=this.parameters;for(let w in B)B[w]!==void 0&&(A[w]=B[w]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let B in t){let w=t[B];A.data.attributes[B]=w.toJSON(A.data)}let D={},s=!1;for(let B in this.morphAttributes){let w=this.morphAttributes[B],g=[];for(let n=0,I=w.length;n<I;n++){let o=w[n];g.push(o.toJSON(A.data))}g.length>0&&(D[B]=g,s=!0)}s&&(A.data.morphAttributes=D,A.data.morphTargetsRelative=this.morphTargetsRelative);let C=this.groups;C.length>0&&(A.data.groups=JSON.parse(JSON.stringify(C)));let P=this.boundingSphere;return P!==null&&(A.data.boundingSphere={center:P.center.toArray(),radius:P.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let D=A.attributes;for(let w in D){let g=D[w];this.setAttribute(w,g.clone(e))}let s=A.morphAttributes;for(let w in s){let g=[],n=s[w];for(let I=0,o=n.length;I<o;I++)g.push(n[I].clone(e));this.morphAttributes[w]=g}this.morphTargetsRelative=A.morphTargetsRelative;let C=A.groups;for(let w=0,g=C.length;w<g;w++){let n=C[w];this.addGroup(n.start,n.count,n.materialIndex)}let P=A.boundingBox;P!==null&&(this.boundingBox=P.clone());let B=A.boundingSphere;return B!==null&&(this.boundingSphere=B.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ko=new ze,Vi=new ui,OB=new qt,Xo=new R,hB=new R,fB=new R,UB=new R,zn=new R,GB=new R,Wo=new R,mB=new R,f=class extends et{constructor(A=new tt,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}getVertexPosition(A,e){let t=this.geometry,D=t.attributes.position,s=t.morphAttributes.position,C=t.morphTargetsRelative;e.fromBufferAttribute(D,A);let P=this.morphTargetInfluences;if(s&&P){GB.set(0,0,0);for(let B=0,w=s.length;B<w;B++){let g=P[B],n=s[B];g!==0&&(zn.fromBufferAttribute(n,A),C?GB.addScaledVector(zn,g):GB.addScaledVector(zn.sub(e),g))}e.add(GB)}return e}raycast(A,e){let t=this.geometry,D=this.material,s=this.matrixWorld;D!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),OB.copy(t.boundingSphere),OB.applyMatrix4(s),Vi.copy(A.ray).recast(A.near),!(OB.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(OB,Xo)===null||Vi.origin.distanceToSquared(Xo)>(A.far-A.near)**2))&&(Ko.copy(s).invert(),Vi.copy(A.ray).applyMatrix4(Ko),!(t.boundingBox!==null&&Vi.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,Vi)))}_computeIntersections(A,e,t){let D,s=this.geometry,C=this.material,P=s.index,B=s.attributes.position,w=s.attributes.uv,g=s.attributes.uv1,n=s.attributes.normal,I=s.groups,o=s.drawRange;if(P!==null)if(Array.isArray(C))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=C[a.materialIndex],T=Math.max(a.start,o.start),z=Math.min(P.count,Math.min(a.start+a.count,o.start+o.count));for(let c=T,h=z;c<h;c+=3){let u=P.getX(c),j=P.getX(c+1),O=P.getX(c+2);D=LB(this,r,A,t,w,g,n,u,j,O),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,o.start),E=Math.min(P.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let T=P.getX(a),z=P.getX(a+1),c=P.getX(a+2);D=LB(this,C,A,t,w,g,n,T,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}else if(B!==void 0)if(Array.isArray(C))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=C[a.materialIndex],T=Math.max(a.start,o.start),z=Math.min(B.count,Math.min(a.start+a.count,o.start+o.count));for(let c=T,h=z;c<h;c+=3){let u=c,j=c+1,O=c+2;D=LB(this,r,A,t,w,g,n,u,j,O),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,o.start),E=Math.min(B.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let T=a,z=a+1,c=a+2;D=LB(this,C,A,t,w,g,n,T,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}}};function Dc(i,A,e,t,D,s,C,P){let B;if(A.side===Gt?B=t.intersectTriangle(C,s,D,!0,P):B=t.intersectTriangle(D,s,C,A.side===OD,P),B===null)return null;mB.copy(P),mB.applyMatrix4(i.matrixWorld);let w=e.ray.origin.distanceTo(mB);return w<e.near||w>e.far?null:{distance:w,point:mB.clone(),object:i}}function LB(i,A,e,t,D,s,C,P,B,w){i.getVertexPosition(P,hB),i.getVertexPosition(B,fB),i.getVertexPosition(w,UB);let g=Dc(i,A,e,t,hB,fB,UB,Wo);if(g){let n=new R;$D.getBarycoord(Wo,hB,fB,UB,n),D&&(g.uv=$D.getInterpolatedAttribute(D,P,B,w,n,new jA)),s&&(g.uv1=$D.getInterpolatedAttribute(s,P,B,w,n,new jA)),C&&(g.normal=$D.getInterpolatedAttribute(C,P,B,w,n,new R),g.normal.dot(t.direction)>0&&g.normal.multiplyScalar(-1));let I={a:P,b:B,c:w,normal:new R,materialIndex:0};$D.getNormal(hB,fB,UB,I.normal),g.face=I,g.barycoord=n}return g}var Ce=class i extends tt{constructor(A=1,e=1,t=1,D=1,s=1,C=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:D,heightSegments:s,depthSegments:C};let P=this;D=Math.floor(D),s=Math.floor(s),C=Math.floor(C);let B=[],w=[],g=[],n=[],I=0,o=0;M("z","y","x",-1,-1,t,e,A,C,s,0),M("z","y","x",1,-1,t,e,-A,C,s,1),M("x","z","y",1,1,A,t,e,D,C,2),M("x","z","y",1,-1,A,t,-e,D,C,3),M("x","y","z",1,-1,A,e,t,D,s,4),M("x","y","z",-1,-1,A,e,-t,D,s,5),this.setIndex(B),this.setAttribute("position",new ye(w,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(n,2));function M(E,a,r,T,z,c,h,u,j,O,v){let Q=c/j,Y=h/O,q=c/2,tA=h/2,DA=u/2,nA=j+1,PA=O+1,oA=0,iA=0,rA=new R;for(let NA=0;NA<PA;NA++){let KA=NA*Y-tA;for(let Pe=0;Pe<nA;Pe++){let Ie=Pe*Q-q;rA[E]=Ie*T,rA[a]=KA*z,rA[r]=DA,w.push(rA.x,rA.y,rA.z),rA[E]=0,rA[a]=0,rA[r]=u>0?1:-1,g.push(rA.x,rA.y,rA.z),n.push(Pe/j),n.push(1-NA/O),oA+=1}}for(let NA=0;NA<O;NA++)for(let KA=0;KA<j;KA++){let Pe=I+KA+nA*NA,Ie=I+KA+nA*(NA+1),TA=I+(KA+1)+nA*(NA+1),IA=I+(KA+1)+nA*NA;B.push(Pe,Ie,IA),B.push(Ie,TA,IA),iA+=6}P.addGroup(o,iA,v),o+=iA,I+=oA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function as(i){let A={};for(let e in i){A[e]={};for(let t in i[e]){let D=i[e][t];D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)?D.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=D.clone():Array.isArray(D)?A[e][t]=D.slice():A[e][t]=D}}return A}function Ft(i){let A={};for(let e=0;e<i.length;e++){let t=as(i[e]);for(let D in t)A[D]=t[D]}return A}function ic(i){let A=[];for(let e=0;e<i.length;e++)A.push(i[e].clone());return A}function BI(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Re.workingColorSpace}var Zt={clone:as,merge:Ft},sc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends pt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=as(A.uniforms),this.uniformsGroups=ic(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let D in this.uniforms){let C=this.uniforms[D].value;C&&C.isTexture?e.uniforms[D]={type:"t",value:C.toJSON(A).uuid}:C&&C.isColor?e.uniforms[D]={type:"c",value:C.getHex()}:C&&C.isVector2?e.uniforms[D]={type:"v2",value:C.toArray()}:C&&C.isVector3?e.uniforms[D]={type:"v3",value:C.toArray()}:C&&C.isVector4?e.uniforms[D]={type:"v4",value:C.toArray()}:C&&C.isMatrix3?e.uniforms[D]={type:"m3",value:C.toArray()}:C&&C.isMatrix4?e.uniforms[D]={type:"m4",value:C.toArray()}:e.uniforms[D]={value:C}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let D in this.extensions)this.extensions[D]===!0&&(t[D]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},sP=class extends et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=yD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new R,qo=new jA,_o=new jA,Qt=class extends sP{constructor(A=50,e=1,t=.1,D=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=D,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(KC*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return es*2*Math.atan(Math.tan(KC*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-A/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-A/di.z)}getViewSize(A,e){return this.getViewBounds(A,qo,_o),e.subVectors(_o,qo)}setViewOffset(A,e,t,D,s,C){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(KC*.5*this.fov)/this.zoom,t=2*e,D=this.aspect*t,s=-.5*D,C=this.view;if(this.view!==null&&this.view.enabled){let B=C.fullWidth,w=C.fullHeight;s+=C.offsetX*D/B,e-=C.offsetY*t/w,D*=C.width/B,t*=C.height/w}let P=this.filmOffset;P!==0&&(s+=A*P/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+D,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,Fs=1,ew=class extends et{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let D=new Qt(ps,Fs,A,e);D.layers=this.layers,this.add(D);let s=new Qt(ps,Fs,A,e);s.layers=this.layers,this.add(s);let C=new Qt(ps,Fs,A,e);C.layers=this.layers,this.add(C);let P=new Qt(ps,Fs,A,e);P.layers=this.layers,this.add(P);let B=new Qt(ps,Fs,A,e);B.layers=this.layers,this.add(B);let w=new Qt(ps,Fs,A,e);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,D,s,C,P,B]=e;for(let w of e)this.remove(w);if(A===yD)t.up.set(0,1,0),t.lookAt(1,0,0),D.up.set(0,1,0),D.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),C.up.set(0,0,1),C.lookAt(0,-1,0),P.up.set(0,1,0),P.lookAt(0,0,1),B.up.set(0,1,0),B.lookAt(0,0,-1);else if(A===AP)t.up.set(0,-1,0),t.lookAt(-1,0,0),D.up.set(0,-1,0),D.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),C.up.set(0,0,-1),C.lookAt(0,-1,0),P.up.set(0,-1,0),P.lookAt(0,0,1),B.up.set(0,-1,0),B.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let w of e)this.add(w),w.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:D}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,C,P,B,w,g]=this.children,n=A.getRenderTarget(),I=A.getActiveCubeFace(),o=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,D),A.render(e,s),A.setRenderTarget(t,1,D),A.render(e,C),A.setRenderTarget(t,2,D),A.render(e,P),A.setRenderTarget(t,3,D),A.render(e,B),A.setRenderTarget(t,4,D),A.render(e,w),t.texture.generateMipmaps=E,A.setRenderTarget(t,5,D),A.render(e,g),A.setRenderTarget(n,I,o),A.xr.enabled=M,t.texture.needsPMREMUpdate=!0}},CP=class extends ut{constructor(A,e,t,D,s,C,P,B,w,g){A=A!==void 0?A:[],e=e!==void 0?e:Is,super(A,e,t,D,s,C,P,B,w,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},tw=class extends Et{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},D=[t,t,t,t,t,t];this.texture=new CP(D,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kt}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},D=new Ce(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:as(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Gt,blending:vt});s.uniforms.tEquirect.value=e;let C=new f(D,s),P=e.minFilter;return e.minFilter===UD&&(e.minFilter=kt),new ew(1,10,this).update(A,C),e.minFilter=P,C.geometry.dispose(),C.material.dispose(),this}clear(A,e,t,D){let s=A.getRenderTarget();for(let C=0;C<6;C++)A.setRenderTarget(this,C),A.clear(e,t,D);A.setRenderTarget(s)}};var PP=class i{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new VA(A),this.near=e,this.far=t}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hD,this.environmentIntensity=1,this.environmentRotation=new hD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=qB,this.updateRanges=[],this.version=0,this.uuid=gD()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let D=0,s=this.stride;D<s;D++)this.array[A+D]=e.array[t+D];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},St=new R,Oi=class i{constructor(A,e,t,D=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=D}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)St.fromBufferAttribute(this,e),St.applyMatrix4(A),this.setXYZ(e,St.x,St.y,St.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)St.fromBufferAttribute(this,e),St.applyNormalMatrix(A),this.setXYZ(e,St.x,St.y,St.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)St.fromBufferAttribute(this,e),St.transformDirection(A),this.setXYZ(e,St.x,St.y,St.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=uD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=it(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=it(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=it(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=it(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=uD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=uD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=uD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=uD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=it(e,this.array),t=it(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,D){return A=A*this.data.stride+this.offset,this.normalized&&(e=it(e,this.array),t=it(t,this.array),D=it(D,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this}setXYZW(A,e,t,D,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=it(e,this.array),t=it(t,this.array),D=it(D,this.array),s=it(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[D+s])}return new At(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[D+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ds=class extends pt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new VA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Ss,FC=new R,ks=new R,Hs=new R,Vs=new jA,SC=new jA,IM=new ze,NB=new R,kC=new R,xB=new R,$o=new jA,Tn=new jA,Ar=new jA,BP=class extends et{constructor(A=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new tt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new ts(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Oi(t,3,0,!1)),Ss.setAttribute("uv",new Oi(t,2,3,!1))}this.geometry=Ss,this.material=A,this.center=new jA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),IM.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Hs.z);let t=this.material.rotation,D,s;t!==0&&(s=Math.cos(t),D=Math.sin(t));let C=this.center;yB(NB.set(-.5,-.5,0),Hs,C,ks,D,s),yB(kC.set(.5,-.5,0),Hs,C,ks,D,s),yB(xB.set(.5,.5,0),Hs,C,ks,D,s),$o.set(0,0),Tn.set(1,0),Ar.set(1,1);let P=A.ray.intersectTriangle(NB,kC,xB,!1,FC);if(P===null&&(yB(kC.set(-.5,.5,0),Hs,C,ks,D,s),Tn.set(0,1),P=A.ray.intersectTriangle(NB,xB,kC,!1,FC),P===null))return;let B=A.ray.origin.distanceTo(FC);B<A.near||B>A.far||e.push({distance:B,point:FC.clone(),uv:$D.getInterpolation(FC,NB,kC,xB,$o,Tn,Ar,new jA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function yB(i,A,e,t,D,s){Vs.subVectors(i,e).addScalar(.5).multiply(t),D!==void 0?(SC.x=s*Vs.x-D*Vs.y,SC.y=D*Vs.x+s*Vs.y):SC.copy(Vs),i.copy(A),i.x+=SC.x,i.y+=SC.y,i.applyMatrix4(IM)}var er=new R,tr=new Xe,Dr=new Xe,Pc=new R,ir=new ze,YB=new R,Qn=new qt,sr=new ze,jn=new ui,hi=class extends f{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Un,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,YB),this.boundingBox.expandByPoint(YB)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,YB),this.boundingSphere.expandByPoint(YB)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,D=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qn.copy(this.boundingSphere),Qn.applyMatrix4(D),A.ray.intersectsSphere(Qn)!==!1&&(sr.copy(D).invert(),jn.copy(A.ray).applyMatrix4(sr),!(this.boundingBox!==null&&jn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,jn)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new Xe,e=this.geometry.attributes.skinWeight;for(let t=0,D=e.count;t<D;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Un?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,D=this.geometry;tr.fromBufferAttribute(D.attributes.skinIndex,A),Dr.fromBufferAttribute(D.attributes.skinWeight,A),er.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let C=Dr.getComponent(s);if(C!==0){let P=tr.getComponent(s);ir.multiplyMatrices(t.bones[P].matrixWorld,t.boneInverses[P]),e.addScaledVector(Pc.copy(er).applyMatrix4(ir),C)}}return e.applyMatrix4(this.bindMatrixInverse)}},AC=class extends et{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends ut{constructor(A=null,e=1,t=1,D,s,C,P,B,w=lt,g=lt,n,I){super(null,C,P,B,w,g,D,s,n,I),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cr=new ze,Bc=new ze,wP=class i{constructor(A=[],e=[]){this.uuid=gD(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,D=this.bones.length;t<D;t++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new ze;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,D=this.boneTexture;for(let s=0,C=A.length;s<C;s++){let P=A[s]?A[s].matrixWorld:Bc;Cr.multiplyMatrices(P,e[s]),Cr.toArray(t,s*16)}D!==null&&(D.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new Di(e,A,A,Vt,oD);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let D=this.bones[e];if(D.name===A)return D}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,D=A.bones.length;t<D;t++){let s=A.bones[t],C=e[s];C===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),C=new AC),this.bones.push(C),this.boneInverses.push(new ze().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let D=0,s=e.length;D<s;D++){let C=e[D];A.bones.push(C.uuid);let P=t[D];A.boneInverses.push(P.toArray())}return A}},fi=class extends At{constructor(A,e,t,D=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=D}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Zs=new ze,Pr=new ze,bB=[],Br=new Nt,wc=new ze,HC=new f,VC=new qt,Ht=class extends f{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let D=0;D<t;D++)this.setMatrixAt(D,wc)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Zs),Br.copy(A.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Br)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Zs),VC.copy(A.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(VC)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,D=this.morphTexture.source.data.data,s=t.length+1,C=A*s+1;for(let P=0;P<t.length;P++)t[P]=D[C+P]}raycast(A,e){let t=this.matrixWorld,D=this.count;if(HC.geometry=this.geometry,HC.material=this.material,HC.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),VC.copy(this.boundingSphere),VC.applyMatrix4(t),A.ray.intersectsSphere(VC)!==!1))for(let s=0;s<D;s++){this.getMatrixAt(s,Zs),Pr.multiplyMatrices(t,Zs),HC.matrixWorld=Pr,HC.raycast(A,bB);for(let C=0,P=bB.length;C<P;C++){let B=bB[C];B.instanceId=s,B.object=this,e.push(B)}bB.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,D=t.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(D*this.count),D,this.count,Fw,oD));let s=this.morphTexture.source.data.data,C=0;for(let w=0;w<t.length;w++)C+=t[w];let P=this.geometry.morphTargetsRelative?1:1-C,B=D*A;s[B]=P,s.set(t,B+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ln=new R,gc=new R,nc=new he,ND=class{constructor(A=new R(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,D){return this.normal.set(A,e,t),this.constant=D,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let D=ln.subVectors(t,e).cross(gc.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(D,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(ln),D=this.normal.dot(t);if(D===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/D;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||nc.getNormalMatrix(A),D=this.coplanarPoint(ln).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-D.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new qt,RB=new R,eC=class{constructor(A=new ND,e=new ND,t=new ND,D=new ND,s=new ND,C=new ND){this.planes=[A,e,t,D,s,C]}set(A,e,t,D,s,C){let P=this.planes;return P[0].copy(A),P[1].copy(e),P[2].copy(t),P[3].copy(D),P[4].copy(s),P[5].copy(C),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=yD){let t=this.planes,D=A.elements,s=D[0],C=D[1],P=D[2],B=D[3],w=D[4],g=D[5],n=D[6],I=D[7],o=D[8],M=D[9],E=D[10],a=D[11],r=D[12],T=D[13],z=D[14],c=D[15];if(t[0].setComponents(B-s,I-w,a-o,c-r).normalize(),t[1].setComponents(B+s,I+w,a+o,c+r).normalize(),t[2].setComponents(B+C,I+g,a+M,c+T).normalize(),t[3].setComponents(B-C,I-g,a-M,c-T).normalize(),t[4].setComponents(B-P,I-n,a-E,c-z).normalize(),e===yD)t[5].setComponents(B+P,I+n,a+E,c+z).normalize();else if(e===AP)t[5].setComponents(P,n,E,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Zi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(A){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(A.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(A){let e=this.planes,t=A.center,D=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<D)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let D=e[t];if(RB.x=D.normal.x>0?A.max.x:A.min.x,RB.y=D.normal.y>0?A.max.y:A.min.y,RB.z=D.normal.z>0?A.max.z:A.min.z,D.distanceToPoint(RB)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tC=class extends pt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new VA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Dw=new R,iw=new R,wr=new ze,ZC=new ui,pB=new qt,vn=new R,gr=new R,is=class extends et{constructor(A=new tt,e=new tC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let D=1,s=e.count;D<s;D++)Dw.fromBufferAttribute(e,D-1),iw.fromBufferAttribute(e,D),t[D]=t[D-1],t[D]+=Dw.distanceTo(iw);A.setAttribute("lineDistance",new ye(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,s=A.params.Line.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),pB.copy(t.boundingSphere),pB.applyMatrix4(D),pB.radius+=s,A.ray.intersectsSphere(pB)===!1)return;wr.copy(D).invert(),ZC.copy(A.ray).applyMatrix4(wr);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),B=P*P,w=this.isLineSegments?2:1,g=t.index,I=t.attributes.position;if(g!==null){let o=Math.max(0,C.start),M=Math.min(g.count,C.start+C.count);for(let E=o,a=M-1;E<a;E+=w){let r=g.getX(E),T=g.getX(E+1),z=FB(this,A,ZC,B,r,T);z&&e.push(z)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(o),r=FB(this,A,ZC,B,E,a);r&&e.push(r)}}else{let o=Math.max(0,C.start),M=Math.min(I.count,C.start+C.count);for(let E=o,a=M-1;E<a;E+=w){let r=FB(this,A,ZC,B,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=FB(this,A,ZC,B,M-1,o);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function FB(i,A,e,t,D,s){let C=i.geometry.attributes.position;if(Dw.fromBufferAttribute(C,D),iw.fromBufferAttribute(C,s),e.distanceSqToSegment(Dw,iw,vn,gr)>t)return;vn.applyMatrix4(i.matrixWorld);let B=A.ray.origin.distanceTo(vn);if(!(B<A.near||B>A.far))return{distance:B,point:gr.clone().applyMatrix4(i.matrixWorld),index:D,face:null,faceIndex:null,barycoord:null,object:i}}var nr=new R,Ir=new R,gP=class extends is{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let D=0,s=e.count;D<s;D+=2)nr.fromBufferAttribute(e,D),Ir.fromBufferAttribute(e,D+1),t[D]=D===0?0:t[D-1],t[D+1]=t[D]+nr.distanceTo(Ir);A.setAttribute("lineDistance",new ye(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nP=class extends is{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},ii=class extends pt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new VA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},or=new ze,mn=new ui,SB=new qt,kB=new R,Ui=class extends et{constructor(A=new tt,e=new ii){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,s=A.params.Points.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),SB.copy(t.boundingSphere),SB.applyMatrix4(D),SB.radius+=s,A.ray.intersectsSphere(SB)===!1)return;or.copy(D).invert(),mn.copy(A.ray).applyMatrix4(or);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),B=P*P,w=t.index,n=t.attributes.position;if(w!==null){let I=Math.max(0,C.start),o=Math.min(w.count,C.start+C.count);for(let M=I,E=o;M<E;M++){let a=w.getX(M);kB.fromBufferAttribute(n,a),rr(kB,a,B,D,A,e,this)}}else{let I=Math.max(0,C.start),o=Math.min(n.count,C.start+C.count);for(let M=I,E=o;M<E;M++)kB.fromBufferAttribute(n,M),rr(kB,M,B,D,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function rr(i,A,e,t,D,s,C){let P=mn.distanceSqToPoint(i);if(P<e){let B=new R;mn.closestPointToPoint(i,B),B.applyMatrix4(t);let w=D.ray.origin.distanceTo(B);if(w<D.near||w>D.far)return;s.push({distance:w,distanceToRay:Math.sqrt(P),point:B,index:A,face:null,faceIndex:null,barycoord:null,object:C})}}var ce=class extends et{constructor(){super(),this.isGroup=!0,this.type="Group"}};var de=class extends ut{constructor(A,e,t,D,s,C,P,B,w){super(A,e,t,D,s,C,P,B,w),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends ut{constructor(A,e,t,D,s,C,P,B,w,g=Wi){if(g!==Wi&&g!==ti)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&g===Wi&&(t=mi),t===void 0&&g===ti&&(t=oi),super(null,D,s,C,P,B,g,t,w),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=P!==void 0?P:lt,this.minFilter=B!==void 0?B:lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},DD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,D=this.getPoint(0),s=0;e.push(0);for(let C=1;C<=A;C++)t=this.getPoint(C/A),s+=t.distanceTo(D),e.push(s),D=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),D=0,s=t.length,C;e?C=e:C=A*t[s-1];let P=0,B=s-1,w;for(;P<=B;)if(D=Math.floor(P+(B-P)/2),w=t[D]-C,w<0)P=D+1;else if(w>0)B=D-1;else{B=D;break}if(D=B,t[D]===C)return D/(s-1);let g=t[D],I=t[D+1]-g,o=(C-g)/I;return(D+o)/(s-1)}getTangent(A,e){let D=A-1e-4,s=A+1e-4;D<0&&(D=0),s>1&&(s=1);let C=this.getPoint(D),P=this.getPoint(s),B=e||(C.isVector2?new jA:new R);return B.copy(P).sub(C).normalize(),B}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new R,D=[],s=[],C=[],P=new R,B=new ze;for(let o=0;o<=A;o++){let M=o/A;D[o]=this.getTangentAt(M,new R)}s[0]=new R,C[0]=new R;let w=Number.MAX_VALUE,g=Math.abs(D[0].x),n=Math.abs(D[0].y),I=Math.abs(D[0].z);g<=w&&(w=g,t.set(1,0,0)),n<=w&&(w=n,t.set(0,1,0)),I<=w&&t.set(0,0,1),P.crossVectors(D[0],t).normalize(),s[0].crossVectors(D[0],P),C[0].crossVectors(D[0],s[0]);for(let o=1;o<=A;o++){if(s[o]=s[o-1].clone(),C[o]=C[o-1].clone(),P.crossVectors(D[o-1],D[o]),P.length()>Number.EPSILON){P.normalize();let M=Math.acos(xe(D[o-1].dot(D[o]),-1,1));s[o].applyMatrix4(B.makeRotationAxis(P,M))}C[o].crossVectors(D[o],s[o])}if(e===!0){let o=Math.acos(xe(s[0].dot(s[A]),-1,1));o/=A,D[0].dot(P.crossVectors(s[0],s[A]))>0&&(o=-o);for(let M=1;M<=A;M++)s[M].applyMatrix4(B.makeRotationAxis(D[M],o*M)),C[M].crossVectors(D[M],s[M])}return{tangents:D,normals:s,binormals:C}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},DC=class extends DD{constructor(A=0,e=0,t=1,D=1,s=0,C=Math.PI*2,P=!1,B=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=D,this.aStartAngle=s,this.aEndAngle=C,this.aClockwise=P,this.aRotation=B}getPoint(A,e=new jA){let t=e,D=Math.PI*2,s=this.aEndAngle-this.aStartAngle,C=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=D;for(;s>D;)s-=D;s<Number.EPSILON&&(C?s=0:s=D),this.aClockwise===!0&&!C&&(s===D?s=-D:s=s-D);let P=this.aStartAngle+A*s,B=this.aX+this.xRadius*Math.cos(P),w=this.aY+this.yRadius*Math.sin(P);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),I=B-this.aX,o=w-this.aY;B=I*g-o*n+this.aX,w=I*n+o*g+this.aY}return t.set(B,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},sw=class extends DC{constructor(A,e,t,D,s,C){super(A,e,t,t,D,s,C),this.isArcCurve=!0,this.type="ArcCurve"}};function wI(){let i=0,A=0,e=0,t=0;function D(s,C,P,B){i=s,A=P,e=-3*s+3*C-2*P-B,t=2*s-2*C+P+B}return{initCatmullRom:function(s,C,P,B,w){D(C,P,w*(P-s),w*(B-C))},initNonuniformCatmullRom:function(s,C,P,B,w,g,n){let I=(C-s)/w-(P-s)/(w+g)+(P-C)/g,o=(P-C)/g-(B-C)/(g+n)+(B-P)/n;I*=g,o*=g,D(C,P,I,o)},calc:function(s){let C=s*s,P=C*s;return i+A*s+e*C+t*P}}}var HB=new R,dn=new wI,un=new wI,On=new wI,Cw=class extends DD{constructor(A=[],e=!1,t="centripetal",D=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=D}getPoint(A,e=new R){let t=e,D=this.points,s=D.length,C=(s-(this.closed?0:1))*A,P=Math.floor(C),B=C-P;this.closed?P+=P>0?0:(Math.floor(Math.abs(P)/s)+1)*s:B===0&&P===s-1&&(P=s-2,B=1);let w,g;this.closed||P>0?w=D[(P-1)%s]:(HB.subVectors(D[0],D[1]).add(D[0]),w=HB);let n=D[P%s],I=D[(P+1)%s];if(this.closed||P+2<s?g=D[(P+2)%s]:(HB.subVectors(D[s-1],D[s-2]).add(D[s-1]),g=HB),this.curveType==="centripetal"||this.curveType==="chordal"){let o=this.curveType==="chordal"?.5:.25,M=Math.pow(w.distanceToSquared(n),o),E=Math.pow(n.distanceToSquared(I),o),a=Math.pow(I.distanceToSquared(g),o);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),dn.initNonuniformCatmullRom(w.x,n.x,I.x,g.x,M,E,a),un.initNonuniformCatmullRom(w.y,n.y,I.y,g.y,M,E,a),On.initNonuniformCatmullRom(w.z,n.z,I.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(dn.initCatmullRom(w.x,n.x,I.x,g.x,this.tension),un.initCatmullRom(w.y,n.y,I.y,g.y,this.tension),On.initCatmullRom(w.z,n.z,I.z,g.z,this.tension));return t.set(dn.calc(B),un.calc(B),On.calc(B)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new R().fromArray(D))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Mr(i,A,e,t,D){let s=(t-A)*.5,C=(D-e)*.5,P=i*i,B=i*P;return(2*e-2*t+s+C)*B+(-3*e+3*t-2*s-C)*P+s*i+e}function Ic(i,A){let e=1-i;return e*e*A}function oc(i,A){return 2*(1-i)*i*A}function rc(i,A){return i*i*A}function WC(i,A,e,t){return Ic(i,A)+oc(i,e)+rc(i,t)}function Mc(i,A){let e=1-i;return e*e*e*A}function ac(i,A){let e=1-i;return 3*e*e*i*A}function cc(i,A){return 3*(1-i)*i*i*A}function Ec(i,A){return i*i*i*A}function qC(i,A,e,t,D){return Mc(i,A)+ac(i,e)+cc(i,t)+Ec(i,D)}var IP=class extends DD{constructor(A=new jA,e=new jA,t=new jA,D=new jA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new jA){let t=e,D=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(qC(A,D.x,s.x,C.x,P.x),qC(A,D.y,s.y,C.y,P.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Pw=class extends DD{constructor(A=new R,e=new R,t=new R,D=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new R){let t=e,D=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(qC(A,D.x,s.x,C.x,P.x),qC(A,D.y,s.y,C.y,P.y),qC(A,D.z,s.z,C.z,P.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},oP=class extends DD{constructor(A=new jA,e=new jA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new jA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new jA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Bw=class extends DD{constructor(A=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new R){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},rP=class extends DD{constructor(A=new jA,e=new jA,t=new jA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new jA){let t=e,D=this.v0,s=this.v1,C=this.v2;return t.set(WC(A,D.x,s.x,C.x),WC(A,D.y,s.y,C.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},ww=class extends DD{constructor(A=new R,e=new R,t=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new R){let t=e,D=this.v0,s=this.v1,C=this.v2;return t.set(WC(A,D.x,s.x,C.x),WC(A,D.y,s.y,C.y),WC(A,D.z,s.z,C.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},MP=class extends DD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new jA){let t=e,D=this.points,s=(D.length-1)*A,C=Math.floor(s),P=s-C,B=D[C===0?C:C-1],w=D[C],g=D[C>D.length-2?D.length-1:C+1],n=D[C>D.length-3?D.length-1:C+2];return t.set(Mr(P,B.x,w.x,g.x,n.x),Mr(P,B.y,w.y,g.y,n.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new jA().fromArray(D))}return this}},ar=Object.freeze({__proto__:null,ArcCurve:sw,CatmullRomCurve3:Cw,CubicBezierCurve:IP,CubicBezierCurve3:Pw,EllipseCurve:DC,LineCurve:oP,LineCurve3:Bw,QuadraticBezierCurve:rP,QuadraticBezierCurve3:ww,SplineCurve:MP}),gw=class extends DD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ar[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),D=this.getCurveLengths(),s=0;for(;s<D.length;){if(D[s]>=t){let C=D[s]-t,P=this.curves[s],B=P.getLength(),w=B===0?0:1-C/B;return P.getPointAt(w,e)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,D=this.curves.length;t<D;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let D=0,s=this.curves;D<s.length;D++){let C=s[D],P=C.isEllipseCurve?A*2:C.isLineCurve||C.isLineCurve3?1:C.isSplineCurve?A*C.points.length:A,B=C.getPoints(P);for(let w=0;w<B.length;w++){let g=B[w];t&&t.equals(g)||(e.push(g),t=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(D.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let D=this.curves[e];A.curves.push(D.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(new ar[D.type]().fromJSON(D))}return this}},iC=class extends gw{constructor(A){super(),this.type="Path",this.currentPoint=new jA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new oP(this.currentPoint.clone(),new jA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,D){let s=new rP(this.currentPoint.clone(),new jA(A,e),new jA(t,D));return this.curves.push(s),this.currentPoint.set(t,D),this}bezierCurveTo(A,e,t,D,s,C){let P=new IP(this.currentPoint.clone(),new jA(A,e),new jA(t,D),new jA(s,C));return this.curves.push(P),this.currentPoint.set(s,C),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new MP(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,D,s,C){let P=this.currentPoint.x,B=this.currentPoint.y;return this.absarc(A+P,e+B,t,D,s,C),this}absarc(A,e,t,D,s,C){return this.absellipse(A,e,t,t,D,s,C),this}ellipse(A,e,t,D,s,C,P,B){let w=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+w,e+g,t,D,s,C,P,B),this}absellipse(A,e,t,D,s,C,P,B){let w=new DC(A,e,t,D,s,C,P,B);if(this.curves.length>0){let n=w.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(w);let g=w.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},sC=class i extends tt{constructor(A=[new jA(0,-.5),new jA(.5,0),new jA(0,.5)],e=12,t=0,D=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:D},e=Math.floor(e),D=xe(D,0,Math.PI*2);let s=[],C=[],P=[],B=[],w=[],g=1/e,n=new R,I=new jA,o=new R,M=new R,E=new R,a=0,r=0;for(let T=0;T<=A.length-1;T++)switch(T){case 0:a=A[T+1].x-A[T].x,r=A[T+1].y-A[T].y,o.x=r*1,o.y=-a,o.z=r*0,E.copy(o),o.normalize(),B.push(o.x,o.y,o.z);break;case A.length-1:B.push(E.x,E.y,E.z);break;default:a=A[T+1].x-A[T].x,r=A[T+1].y-A[T].y,o.x=r*1,o.y=-a,o.z=r*0,M.copy(o),o.x+=E.x,o.y+=E.y,o.z+=E.z,o.normalize(),B.push(o.x,o.y,o.z),E.copy(M)}for(let T=0;T<=e;T++){let z=t+T*g*D,c=Math.sin(z),h=Math.cos(z);for(let u=0;u<=A.length-1;u++){n.x=A[u].x*c,n.y=A[u].y,n.z=A[u].x*h,C.push(n.x,n.y,n.z),I.x=T/e,I.y=u/(A.length-1),P.push(I.x,I.y);let j=B[3*u+0]*c,O=B[3*u+1],v=B[3*u+0]*h;w.push(j,O,v)}}for(let T=0;T<e;T++)for(let z=0;z<A.length-1;z++){let c=z+T*A.length,h=c,u=c+A.length,j=c+A.length+1,O=c+1;s.push(h,u,O),s.push(j,O,u)}this.setIndex(s),this.setAttribute("position",new ye(C,3)),this.setAttribute("uv",new ye(P,2)),this.setAttribute("normal",new ye(w,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},aP=class i extends sC{constructor(A=1,e=1,t=4,D=8){let s=new iC;s.absarc(0,-e/2,A,Math.PI*1.5,0),s.absarc(0,e/2,A,0,Math.PI*.5),super(s.getPoints(t),D),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:D}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},Ot=class i extends tt{constructor(A=1,e=32,t=0,D=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:D},e=Math.max(3,e);let s=[],C=[],P=[],B=[],w=new R,g=new jA;C.push(0,0,0),P.push(0,0,1),B.push(.5,.5);for(let n=0,I=3;n<=e;n++,I+=3){let o=t+n/e*D;w.x=A*Math.cos(o),w.y=A*Math.sin(o),C.push(w.x,w.y,w.z),P.push(0,0,1),g.x=(C[I]/A+1)/2,g.y=(C[I+1]/A+1)/2,B.push(g.x,g.y)}for(let n=1;n<=e;n++)s.push(n,n+1,0);this.setIndex(s),this.setAttribute("position",new ye(C,3)),this.setAttribute("normal",new ye(P,3)),this.setAttribute("uv",new ye(B,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},bA=class i extends tt{constructor(A=1,e=1,t=1,D=32,s=1,C=!1,P=0,B=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:D,heightSegments:s,openEnded:C,thetaStart:P,thetaLength:B};let w=this;D=Math.floor(D),s=Math.floor(s);let g=[],n=[],I=[],o=[],M=0,E=[],a=t/2,r=0;T(),C===!1&&(A>0&&z(!0),e>0&&z(!1)),this.setIndex(g),this.setAttribute("position",new ye(n,3)),this.setAttribute("normal",new ye(I,3)),this.setAttribute("uv",new ye(o,2));function T(){let c=new R,h=new R,u=0,j=(e-A)/t;for(let O=0;O<=s;O++){let v=[],Q=O/s,Y=Q*(e-A)+A;for(let q=0;q<=D;q++){let tA=q/D,DA=tA*B+P,nA=Math.sin(DA),PA=Math.cos(DA);h.x=Y*nA,h.y=-Q*t+a,h.z=Y*PA,n.push(h.x,h.y,h.z),c.set(nA,j,PA).normalize(),I.push(c.x,c.y,c.z),o.push(tA,1-Q),v.push(M++)}E.push(v)}for(let O=0;O<D;O++)for(let v=0;v<s;v++){let Q=E[v][O],Y=E[v+1][O],q=E[v+1][O+1],tA=E[v][O+1];(A>0||v!==0)&&(g.push(Q,Y,tA),u+=3),(e>0||v!==s-1)&&(g.push(Y,q,tA),u+=3)}w.addGroup(r,u,0),r+=u}function z(c){let h=M,u=new jA,j=new R,O=0,v=c===!0?A:e,Q=c===!0?1:-1;for(let q=1;q<=D;q++)n.push(0,a*Q,0),I.push(0,Q,0),o.push(.5,.5),M++;let Y=M;for(let q=0;q<=D;q++){let DA=q/D*B+P,nA=Math.cos(DA),PA=Math.sin(DA);j.x=v*PA,j.y=a*Q,j.z=v*nA,n.push(j.x,j.y,j.z),I.push(0,Q,0),u.x=nA*.5+.5,u.y=PA*.5*Q+.5,o.push(u.x,u.y),M++}for(let q=0;q<D;q++){let tA=h+q,DA=Y+q;c===!0?g.push(DA,DA+1,tA):g.push(DA+1,DA,tA),O+=3}w.addGroup(r,O,c===!0?1:2),r+=O}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},nD=class i extends bA{constructor(A=1,e=1,t=32,D=1,s=!1,C=0,P=Math.PI*2){super(0,A,e,t,D,s,C,P),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:D,openEnded:s,thetaStart:C,thetaLength:P}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},CC=class i extends tt{constructor(A=[],e=[],t=1,D=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:D};let s=[],C=[];P(D),w(t),g(),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(s.slice(),3)),this.setAttribute("uv",new ye(C,2)),D===0?this.computeVertexNormals():this.normalizeNormals();function P(T){let z=new R,c=new R,h=new R;for(let u=0;u<e.length;u+=3)o(e[u+0],z),o(e[u+1],c),o(e[u+2],h),B(z,c,h,T)}function B(T,z,c,h){let u=h+1,j=[];for(let O=0;O<=u;O++){j[O]=[];let v=T.clone().lerp(c,O/u),Q=z.clone().lerp(c,O/u),Y=u-O;for(let q=0;q<=Y;q++)q===0&&O===u?j[O][q]=v:j[O][q]=v.clone().lerp(Q,q/Y)}for(let O=0;O<u;O++)for(let v=0;v<2*(u-O)-1;v++){let Q=Math.floor(v/2);v%2===0?(I(j[O][Q+1]),I(j[O+1][Q]),I(j[O][Q])):(I(j[O][Q+1]),I(j[O+1][Q+1]),I(j[O+1][Q]))}}function w(T){let z=new R;for(let c=0;c<s.length;c+=3)z.x=s[c+0],z.y=s[c+1],z.z=s[c+2],z.normalize().multiplyScalar(T),s[c+0]=z.x,s[c+1]=z.y,s[c+2]=z.z}function g(){let T=new R;for(let z=0;z<s.length;z+=3){T.x=s[z+0],T.y=s[z+1],T.z=s[z+2];let c=a(T)/2/Math.PI+.5,h=r(T)/Math.PI+.5;C.push(c,1-h)}M(),n()}function n(){for(let T=0;T<C.length;T+=6){let z=C[T+0],c=C[T+2],h=C[T+4],u=Math.max(z,c,h),j=Math.min(z,c,h);u>.9&&j<.1&&(z<.2&&(C[T+0]+=1),c<.2&&(C[T+2]+=1),h<.2&&(C[T+4]+=1))}}function I(T){s.push(T.x,T.y,T.z)}function o(T,z){let c=T*3;z.x=A[c+0],z.y=A[c+1],z.z=A[c+2]}function M(){let T=new R,z=new R,c=new R,h=new R,u=new jA,j=new jA,O=new jA;for(let v=0,Q=0;v<s.length;v+=9,Q+=6){T.set(s[v+0],s[v+1],s[v+2]),z.set(s[v+3],s[v+4],s[v+5]),c.set(s[v+6],s[v+7],s[v+8]),u.set(C[Q+0],C[Q+1]),j.set(C[Q+2],C[Q+3]),O.set(C[Q+4],C[Q+5]),h.copy(T).add(z).add(c).divideScalar(3);let Y=a(h);E(u,Q+0,T,Y),E(j,Q+2,z,Y),E(O,Q+4,c,Y)}}function E(T,z,c,h){h<0&&T.x===1&&(C[z]=T.x-1),c.x===0&&c.z===0&&(C[z]=h/2/Math.PI+.5)}function a(T){return Math.atan2(T.z,-T.x)}function r(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.vertices,A.indices,A.radius,A.details)}},cP=class i extends CC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,D=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-D,-t,0,-D,t,0,D,-t,0,D,t,-D,-t,0,-D,t,0,D,-t,0,D,t,0,-t,0,-D,t,0,-D,-t,0,D,t,0,D],C=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,C,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}};var PC=class extends iC{constructor(A){super(A),this.uuid=gD(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,D=this.holes.length;t<D;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let D=A.holes[e];this.holes.push(D.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let D=this.holes[e];A.holes.push(D.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let D=A.holes[e];this.holes.push(new iC().fromJSON(D))}return this}},zc={triangulate:function(i,A,e=2){let t=A&&A.length,D=t?A[0]*e:i.length,s=oM(i,0,D,e,!0),C=[];if(!s||s.next===s.prev)return C;let P,B,w,g,n,I,o;if(t&&(s=vc(i,A,s,e)),i.length>80*e){P=w=i[0],B=g=i[1];for(let M=e;M<D;M+=e)n=i[M],I=i[M+1],n<P&&(P=n),I<B&&(B=I),n>w&&(w=n),I>g&&(g=I);o=Math.max(w-P,g-B),o=o!==0?32767/o:0}return EP(s,C,e,P,B,o,0),C}};function oM(i,A,e,t,D){let s,C;if(D===xc(i,A,e,t)>0)for(s=A;s<e;s+=t)C=cr(s,i[s],i[s+1],C);else for(s=e-t;s>=A;s-=t)C=cr(s,i[s],i[s+1],C);return C&&zg(C,C.next)&&(TP(C),C=C.next),C}function Cs(i,A){if(!i)return i;A||(A=i);let e=i,t;do if(t=!1,!e.steiner&&(zg(e,e.next)||ot(e.prev,e,e.next)===0)){if(TP(e),e=A=e.prev,e===e.next)break;t=!0}else e=e.next;while(t||e!==A);return A}function EP(i,A,e,t,D,s,C){if(!i)return;!C&&s&&fc(i,t,D,s);let P=i,B,w;for(;i.prev!==i.next;){if(B=i.prev,w=i.next,s?Qc(i,t,D,s):Tc(i)){A.push(B.i/e|0),A.push(i.i/e|0),A.push(w.i/e|0),TP(i),i=w.next,P=w.next;continue}if(i=w,i===P){C?C===1?(i=jc(Cs(i),A,e),EP(i,A,e,t,D,s,2)):C===2&&lc(i,A,e,t,D,s):EP(Cs(i),A,e,t,D,s,1);break}}}function Tc(i){let A=i.prev,e=i,t=i.next;if(ot(A,e,t)>=0)return!1;let D=A.x,s=e.x,C=t.x,P=A.y,B=e.y,w=t.y,g=D<s?D<C?D:C:s<C?s:C,n=P<B?P<w?P:w:B<w?B:w,I=D>s?D>C?D:C:s>C?s:C,o=P>B?P>w?P:w:B>w?B:w,M=t.next;for(;M!==A;){if(M.x>=g&&M.x<=I&&M.y>=n&&M.y<=o&&Js(D,P,s,B,C,w,M.x,M.y)&&ot(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Qc(i,A,e,t){let D=i.prev,s=i,C=i.next;if(ot(D,s,C)>=0)return!1;let P=D.x,B=s.x,w=C.x,g=D.y,n=s.y,I=C.y,o=P<B?P<w?P:w:B<w?B:w,M=g<n?g<I?g:I:n<I?n:I,E=P>B?P>w?P:w:B>w?B:w,a=g>n?g>I?g:I:n>I?n:I,r=Ln(o,M,A,e,t),T=Ln(E,a,A,e,t),z=i.prevZ,c=i.nextZ;for(;z&&z.z>=r&&c&&c.z<=T;){if(z.x>=o&&z.x<=E&&z.y>=M&&z.y<=a&&z!==D&&z!==C&&Js(P,g,B,n,w,I,z.x,z.y)&&ot(z.prev,z,z.next)>=0||(z=z.prevZ,c.x>=o&&c.x<=E&&c.y>=M&&c.y<=a&&c!==D&&c!==C&&Js(P,g,B,n,w,I,c.x,c.y)&&ot(c.prev,c,c.next)>=0))return!1;c=c.nextZ}for(;z&&z.z>=r;){if(z.x>=o&&z.x<=E&&z.y>=M&&z.y<=a&&z!==D&&z!==C&&Js(P,g,B,n,w,I,z.x,z.y)&&ot(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;c&&c.z<=T;){if(c.x>=o&&c.x<=E&&c.y>=M&&c.y<=a&&c!==D&&c!==C&&Js(P,g,B,n,w,I,c.x,c.y)&&ot(c.prev,c,c.next)>=0)return!1;c=c.nextZ}return!0}function jc(i,A,e){let t=i;do{let D=t.prev,s=t.next.next;!zg(D,s)&&rM(D,t,t.next,s)&&zP(D,s)&&zP(s,D)&&(A.push(D.i/e|0),A.push(t.i/e|0),A.push(s.i/e|0),TP(t),TP(t.next),t=i=s),t=t.next}while(t!==i);return Cs(t)}function lc(i,A,e,t,D,s){let C=i;do{let P=C.next.next;for(;P!==C.prev;){if(C.i!==P.i&&mc(C,P)){let B=MM(C,P);C=Cs(C,C.next),B=Cs(B,B.next),EP(C,A,e,t,D,s,0),EP(B,A,e,t,D,s,0);return}P=P.next}C=C.next}while(C!==i)}function vc(i,A,e,t){let D=[],s,C,P,B,w;for(s=0,C=A.length;s<C;s++)P=A[s]*t,B=s<C-1?A[s+1]*t:i.length,w=oM(i,P,B,t,!1),w===w.next&&(w.steiner=!0),D.push(Gc(w));for(D.sort(dc),s=0;s<D.length;s++)e=uc(D[s],e);return e}function dc(i,A){return i.x-A.x}function uc(i,A){let e=Oc(i,A);if(!e)return A;let t=MM(e,i);return Cs(t,t.next),Cs(e,e.next)}function Oc(i,A){let e=A,t=-1/0,D,s=i.x,C=i.y;do{if(C<=e.y&&C>=e.next.y&&e.next.y!==e.y){let I=e.x+(C-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(I<=s&&I>t&&(t=I,D=e.x<e.next.x?e:e.next,I===s))return D}e=e.next}while(e!==A);if(!D)return null;let P=D,B=D.x,w=D.y,g=1/0,n;e=D;do s>=e.x&&e.x>=B&&s!==e.x&&Js(C<w?s:t,C,B,w,C<w?t:s,C,e.x,e.y)&&(n=Math.abs(C-e.y)/(s-e.x),zP(e,i)&&(n<g||n===g&&(e.x>D.x||e.x===D.x&&hc(D,e)))&&(D=e,g=n)),e=e.next;while(e!==P);return D}function hc(i,A){return ot(i.prev,i,A.prev)<0&&ot(A.next,i,i.next)<0}function fc(i,A,e,t){let D=i;do D.z===0&&(D.z=Ln(D.x,D.y,A,e,t)),D.prevZ=D.prev,D.nextZ=D.next,D=D.next;while(D!==i);D.prevZ.nextZ=null,D.prevZ=null,Uc(D)}function Uc(i){let A,e,t,D,s,C,P,B,w=1;do{for(e=i,i=null,s=null,C=0;e;){for(C++,t=e,P=0,A=0;A<w&&(P++,t=t.nextZ,!!t);A++);for(B=w;P>0||B>0&&t;)P!==0&&(B===0||!t||e.z<=t.z)?(D=e,e=e.nextZ,P--):(D=t,t=t.nextZ,B--),s?s.nextZ=D:i=D,D.prevZ=s,s=D;e=t}s.nextZ=null,w*=2}while(C>1);return i}function Ln(i,A,e,t,D){return i=(i-e)*D|0,A=(A-t)*D|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,i|A<<1}function Gc(i){let A=i,e=i;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==i);return e}function Js(i,A,e,t,D,s,C,P){return(D-C)*(A-P)>=(i-C)*(s-P)&&(i-C)*(t-P)>=(e-C)*(A-P)&&(e-C)*(s-P)>=(D-C)*(t-P)}function mc(i,A){return i.next.i!==A.i&&i.prev.i!==A.i&&!Lc(i,A)&&(zP(i,A)&&zP(A,i)&&Nc(i,A)&&(ot(i.prev,i,A.prev)||ot(i,A.prev,A))||zg(i,A)&&ot(i.prev,i,i.next)>0&&ot(A.prev,A,A.next)>0)}function ot(i,A,e){return(A.y-i.y)*(e.x-A.x)-(A.x-i.x)*(e.y-A.y)}function zg(i,A){return i.x===A.x&&i.y===A.y}function rM(i,A,e,t){let D=ZB(ot(i,A,e)),s=ZB(ot(i,A,t)),C=ZB(ot(e,t,i)),P=ZB(ot(e,t,A));return!!(D!==s&&C!==P||D===0&&VB(i,e,A)||s===0&&VB(i,t,A)||C===0&&VB(e,i,t)||P===0&&VB(e,A,t))}function VB(i,A,e){return A.x<=Math.max(i.x,e.x)&&A.x>=Math.min(i.x,e.x)&&A.y<=Math.max(i.y,e.y)&&A.y>=Math.min(i.y,e.y)}function ZB(i){return i>0?1:i<0?-1:0}function Lc(i,A){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==A.i&&e.next.i!==A.i&&rM(e,e.next,i,A))return!0;e=e.next}while(e!==i);return!1}function zP(i,A){return ot(i.prev,i,i.next)<0?ot(i,A,i.next)>=0&&ot(i,i.prev,A)>=0:ot(i,A,i.prev)<0||ot(i,i.next,A)<0}function Nc(i,A){let e=i,t=!1,D=(i.x+A.x)/2,s=(i.y+A.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&D<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(t=!t),e=e.next;while(e!==i);return t}function MM(i,A){let e=new Nn(i.i,i.x,i.y),t=new Nn(A.i,A.x,A.y),D=i.next,s=A.prev;return i.next=A,A.prev=i,e.next=D,D.prev=e,t.next=e,e.prev=t,s.next=t,t.prev=s,t}function cr(i,A,e,t){let D=new Nn(i,A,e);return t?(D.next=t.next,D.prev=t,t.next.prev=D,t.next=D):(D.prev=D,D.next=D),D}function TP(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nn(i,A,e){this.i=i,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xc(i,A,e,t){let D=0;for(let s=A,C=e-t;s<e;s+=t)D+=(i[C]-i[s])*(i[s+1]+i[C+1]),C=s;return D}var Xs=class i{static area(A){let e=A.length,t=0;for(let D=e-1,s=0;s<e;D=s++)t+=A[D].x*A[s].y-A[s].x*A[D].y;return t*.5}static isClockWise(A){return i.area(A)<0}static triangulateShape(A,e){let t=[],D=[],s=[];Er(A),zr(t,A);let C=A.length;e.forEach(Er);for(let B=0;B<e.length;B++)D.push(C),C+=e[B].length,zr(t,e[B]);let P=zc.triangulate(t,D);for(let B=0;B<P.length;B+=3)s.push(P.slice(B,B+3));return s}};function Er(i){let A=i.length;A>2&&i[A-1].equals(i[0])&&i.pop()}function zr(i,A){for(let e=0;e<A.length;e++)i.push(A[e].x),i.push(A[e].y)}var QP=class i extends CC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,D=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(D,s,A,e),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},jP=class i extends CC{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],D=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,D,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},ZA=class i extends tt{constructor(A=1,e=1,t=1,D=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:D};let s=A/2,C=e/2,P=Math.floor(t),B=Math.floor(D),w=P+1,g=B+1,n=A/P,I=e/B,o=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let T=r*I-C;for(let z=0;z<w;z++){let c=z*n-s;M.push(c,-T,0),E.push(0,0,1),a.push(z/P),a.push(1-r/B)}}for(let r=0;r<B;r++)for(let T=0;T<P;T++){let z=T+w*r,c=T+w*(r+1),h=T+1+w*(r+1),u=T+1+w*r;o.push(z,c,u),o.push(c,h,u)}this.setIndex(o),this.setAttribute("position",new ye(M,3)),this.setAttribute("normal",new ye(E,3)),this.setAttribute("uv",new ye(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}},Ps=class i extends tt{constructor(A=.5,e=1,t=32,D=1,s=0,C=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:D,thetaStart:s,thetaLength:C},t=Math.max(3,t),D=Math.max(1,D);let P=[],B=[],w=[],g=[],n=A,I=(e-A)/D,o=new R,M=new jA;for(let E=0;E<=D;E++){for(let a=0;a<=t;a++){let r=s+a/t*C;o.x=n*Math.cos(r),o.y=n*Math.sin(r),B.push(o.x,o.y,o.z),w.push(0,0,1),M.x=(o.x/e+1)/2,M.y=(o.y/e+1)/2,g.push(M.x,M.y)}n+=I}for(let E=0;E<D;E++){let a=E*(t+1);for(let r=0;r<t;r++){let T=r+a,z=T,c=T+t+1,h=T+t+2,u=T+1;P.push(z,c,u),P.push(c,h,u)}}this.setIndex(P),this.setAttribute("position",new ye(B,3)),this.setAttribute("normal",new ye(w,3)),this.setAttribute("uv",new ye(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},lP=class i extends tt{constructor(A=new PC([new jA(0,.5),new jA(-.5,-.5),new jA(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let t=[],D=[],s=[],C=[],P=0,B=0;if(Array.isArray(A)===!1)w(A);else for(let g=0;g<A.length;g++)w(A[g]),this.addGroup(P,B,g),P+=B,B=0;this.setIndex(t),this.setAttribute("position",new ye(D,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(C,2));function w(g){let n=D.length/3,I=g.extractPoints(e),o=I.shape,M=I.holes;Xs.isClockWise(o)===!1&&(o=o.reverse());for(let a=0,r=M.length;a<r;a++){let T=M[a];Xs.isClockWise(T)===!0&&(M[a]=T.reverse())}let E=Xs.triangulateShape(o,M);for(let a=0,r=M.length;a<r;a++){let T=M[a];o=o.concat(T)}for(let a=0,r=o.length;a<r;a++){let T=o[a];D.push(T.x,T.y,0),s.push(0,0,1),C.push(T.x,T.y)}for(let a=0,r=E.length;a<r;a++){let T=E[a],z=T[0]+n,c=T[1]+n,h=T[2]+n;t.push(z,c,h),B+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),e=this.parameters.shapes;return yc(e,A)}static fromJSON(A,e){let t=[];for(let D=0,s=A.shapes.length;D<s;D++){let C=e[A.shapes[D]];t.push(C)}return new i(t,A.curveSegments)}};function yc(i,A){if(A.shapes=[],Array.isArray(i))for(let e=0,t=i.length;e<t;e++){let D=i[e];A.shapes.push(D.uuid)}else A.shapes.push(i.uuid);return A}var Qe=class i extends tt{constructor(A=1,e=32,t=16,D=0,s=Math.PI*2,C=0,P=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:D,phiLength:s,thetaStart:C,thetaLength:P},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let B=Math.min(C+P,Math.PI),w=0,g=[],n=new R,I=new R,o=[],M=[],E=[],a=[];for(let r=0;r<=t;r++){let T=[],z=r/t,c=0;r===0&&C===0?c=.5/e:r===t&&B===Math.PI&&(c=-.5/e);for(let h=0;h<=e;h++){let u=h/e;n.x=-A*Math.cos(D+u*s)*Math.sin(C+z*P),n.y=A*Math.cos(C+z*P),n.z=A*Math.sin(D+u*s)*Math.sin(C+z*P),M.push(n.x,n.y,n.z),I.copy(n).normalize(),E.push(I.x,I.y,I.z),a.push(u+c,1-z),T.push(w++)}g.push(T)}for(let r=0;r<t;r++)for(let T=0;T<e;T++){let z=g[r][T+1],c=g[r][T],h=g[r+1][T],u=g[r+1][T+1];(r!==0||C>0)&&o.push(z,c,u),(r!==t-1||B<Math.PI)&&o.push(c,h,u)}this.setIndex(o),this.setAttribute("position",new ye(M,3)),this.setAttribute("normal",new ye(E,3)),this.setAttribute("uv",new ye(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var si=class i extends tt{constructor(A=1,e=.4,t=12,D=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:D,arc:s},t=Math.floor(t),D=Math.floor(D);let C=[],P=[],B=[],w=[],g=new R,n=new R,I=new R;for(let o=0;o<=t;o++)for(let M=0;M<=D;M++){let E=M/D*s,a=o/t*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),P.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),I.subVectors(n,g).normalize(),B.push(I.x,I.y,I.z),w.push(M/D),w.push(o/t)}for(let o=1;o<=t;o++)for(let M=1;M<=D;M++){let E=(D+1)*o+M-1,a=(D+1)*(o-1)+M-1,r=(D+1)*(o-1)+M,T=(D+1)*o+M;C.push(E,a,T),C.push(a,r,T)}this.setIndex(C),this.setAttribute("position",new ye(P,3)),this.setAttribute("normal",new ye(B,3)),this.setAttribute("uv",new ye(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var vP=class extends Ct{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},U=class extends pt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new VA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new VA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eg,this.normalScale=new jA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},wt=class extends U{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new VA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new VA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new VA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var dP=class extends pt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eg,this.normalScale=new jA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var nw=class extends pt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Iw=class extends pt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function JB(i,A,e){return!i||!e&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Yc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bc(i){function A(D,s){return i[D]-i[s]}let e=i.length,t=new Array(e);for(let D=0;D!==e;++D)t[D]=D;return t.sort(A),t}function Tr(i,A,e){let t=i.length,D=new i.constructor(t);for(let s=0,C=0;C!==t;++s){let P=e[s]*A;for(let B=0;B!==A;++B)D[C++]=i[P+B]}return D}function aM(i,A,e,t){let D=1,s=i[0];for(;s!==void 0&&s[t]===void 0;)s=i[D++];if(s===void 0)return;let C=s[t];if(C!==void 0)if(Array.isArray(C))do C=s[t],C!==void 0&&(A.push(s.time),e.push.apply(e,C)),s=i[D++];while(s!==void 0);else if(C.toArray!==void 0)do C=s[t],C!==void 0&&(A.push(s.time),C.toArray(e,e.length)),s=i[D++];while(s!==void 0);else do C=s[t],C!==void 0&&(A.push(s.time),e.push(C)),s=i[D++];while(s!==void 0)}var Ci=class{constructor(A,e,t,D){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=D!==void 0?D:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,D=e[t],s=e[t-1];A:{e:{let C;t:{D:if(!(A<D)){for(let P=t+2;;){if(D===void 0){if(A<s)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===P)break;if(s=D,D=e[++t],A<D)break e}C=e.length;break t}if(!(A>=s)){let P=e[1];A<P&&(t=2,s=P);for(let B=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===B)break;if(D=s,s=e[--t-1],A>=s)break e}C=t,t=0;break t}break A}for(;t<C;){let P=t+C>>>1;A<e[P]?C=P:t=P+1}if(D=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(D===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,D)}return this.interpolate_(t,s,A,D)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,D=this.valueSize,s=A*D;for(let C=0;C!==D;++C)e[C]=t[s+C];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ow=class extends Ci{constructor(A,e,t,D){super(A,e,t,D),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ki,endingEnd:Ki}}intervalChanged_(A,e,t){let D=this.parameterPositions,s=A-2,C=A+1,P=D[s],B=D[C];if(P===void 0)switch(this.getSettings_().endingStart){case Xi:s=A,P=2*e-t;break;case _C:s=D.length-2,P=e+D[s]-D[s+1];break;default:s=A,P=t}if(B===void 0)switch(this.getSettings_().endingEnd){case Xi:C=A,B=2*t-e;break;case _C:C=1,B=t+D[1]-D[0];break;default:C=A-1,B=e}let w=(t-e)*.5,g=this.valueSize;this._weightPrev=w/(e-P),this._weightNext=w/(B-t),this._offsetPrev=s*g,this._offsetNext=C*g}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,B=A*P,w=B-P,g=this._offsetPrev,n=this._offsetNext,I=this._weightPrev,o=this._weightNext,M=(t-e)/(D-e),E=M*M,a=E*M,r=-I*a+2*I*E-I*M,T=(1+I)*a+(-1.5-2*I)*E+(-.5+I)*M+1,z=(-1-o)*a+(1.5+o)*E+.5*M,c=o*a-o*E;for(let h=0;h!==P;++h)s[h]=r*C[g+h]+T*C[w+h]+z*C[B+h]+c*C[n+h];return s}},uP=class extends Ci{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,B=A*P,w=B-P,g=(t-e)/(D-e),n=1-g;for(let I=0;I!==P;++I)s[I]=C[w+I]*n+C[B+I]*g;return s}},rw=class extends Ci{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A){return this.copySampleValue_(A-1)}},iD=class{constructor(A,e,t,D){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=JB(e,this.TimeBufferType),this.values=JB(t,this.ValueBufferType),this.setInterpolation(D||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:JB(A.times,Array),values:JB(A.values,Array)};let D=A.getInterpolation();D!==A.DefaultInterpolation&&(t.interpolation=D)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new rw(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new uP(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ow(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case $i:e=this.InterpolantFactoryMethodDiscrete;break;case As:e=this.InterpolantFactoryMethodLinear;break;case KB:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return KB}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]*=A}return this}trim(A,e){let t=this.times,D=t.length,s=0,C=D-1;for(;s!==D&&t[s]<A;)++s;for(;C!==-1&&t[C]>e;)--C;if(++C,s!==0||C!==D){s>=C&&(C=Math.max(C,1),s=C-1);let P=this.getValueSize();this.times=t.slice(s,C),this.values=this.values.slice(s*P,C*P)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,D=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let C=null;for(let P=0;P!==s;P++){let B=t[P];if(typeof B=="number"&&isNaN(B)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,P,B),A=!1;break}if(C!==null&&C>B){console.error("THREE.KeyframeTrack: Out of order keys.",this,P,B,C),A=!1;break}C=B}if(D!==void 0&&Yc(D))for(let P=0,B=D.length;P!==B;++P){let w=D[P];if(isNaN(w)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,P,w),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),D=this.getInterpolation()===KB,s=A.length-1,C=1;for(let P=1;P<s;++P){let B=!1,w=A[P],g=A[P+1];if(w!==g&&(P!==1||w!==A[0]))if(D)B=!0;else{let n=P*t,I=n-t,o=n+t;for(let M=0;M!==t;++M){let E=e[n+M];if(E!==e[I+M]||E!==e[o+M]){B=!0;break}}}if(B){if(P!==C){A[C]=A[P];let n=P*t,I=C*t;for(let o=0;o!==t;++o)e[I+o]=e[n+o]}++C}}if(s>0){A[C]=A[s];for(let P=s*t,B=C*t,w=0;w!==t;++w)e[B+w]=e[P+w];++C}return C!==A.length?(this.times=A.slice(0,C),this.values=e.slice(0,C*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,D=new t(this.name,A,e);return D.createInterpolant=this.createInterpolant,D}};iD.prototype.TimeBufferType=Float32Array;iD.prototype.ValueBufferType=Float32Array;iD.prototype.DefaultInterpolation=As;var Pi=class extends iD{constructor(A,e,t){super(A,e,t)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=$i;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var OP=class extends iD{};OP.prototype.ValueTypeName="color";var bD=class extends iD{};bD.prototype.ValueTypeName="number";var Mw=class extends Ci{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,B=(t-e)/(D-e),w=A*P;for(let g=w+P;w!==g;w+=4)jt.slerpFlat(s,0,C,w-P,C,w,B);return s}},sD=class extends iD{InterpolantFactoryMethodLinear(A){return new Mw(this.times,this.values,this.getValueSize(),A)}};sD.prototype.ValueTypeName="quaternion";sD.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends iD{constructor(A,e,t){super(A,e,t)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=$i;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var fD=class extends iD{};fD.prototype.ValueTypeName="vector";var RD=class{constructor(A="",e=-1,t=[],D=cg){this.name=A,this.tracks=t,this.duration=e,this.blendMode=D,this.uuid=gD(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,D=1/(A.fps||1);for(let C=0,P=t.length;C!==P;++C)e.push(pc(t[C]).scale(D));let s=new this(A.name,A.duration,e,A.blendMode);return s.uuid=A.uuid,s}static toJSON(A){let e=[],t=A.tracks,D={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let s=0,C=t.length;s!==C;++s)e.push(iD.toJSON(t[s]));return D}static CreateFromMorphTargetSequence(A,e,t,D){let s=e.length,C=[];for(let P=0;P<s;P++){let B=[],w=[];B.push((P+s-1)%s,P,(P+1)%s),w.push(0,1,0);let g=bc(B);B=Tr(B,1,g),w=Tr(w,1,g),!D&&B[0]===0&&(B.push(s),w.push(w[0])),C.push(new bD(".morphTargetInfluences["+e[P].name+"]",B,w).scale(1/t))}return new this(A,-1,C)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let D=A;t=D.geometry&&D.geometry.animations||D.animations}for(let D=0;D<t.length;D++)if(t[D].name===e)return t[D];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let D={},s=/^([\w-]*?)([\d]+)$/;for(let P=0,B=A.length;P<B;P++){let w=A[P],g=w.name.match(s);if(g&&g.length>1){let n=g[1],I=D[n];I||(D[n]=I=[]),I.push(w)}}let C=[];for(let P in D)C.push(this.CreateFromMorphTargetSequence(P,D[P],e,t));return C}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(n,I,o,M,E){if(o.length!==0){let a=[],r=[];aM(o,a,r,M),a.length!==0&&E.push(new n(I,a,r))}},D=[],s=A.name||"default",C=A.fps||30,P=A.blendMode,B=A.length||-1,w=A.hierarchy||[];for(let n=0;n<w.length;n++){let I=w[n].keys;if(!(!I||I.length===0))if(I[0].morphTargets){let o={},M;for(M=0;M<I.length;M++)if(I[M].morphTargets)for(let E=0;E<I[M].morphTargets.length;E++)o[I[M].morphTargets[E]]=-1;for(let E in o){let a=[],r=[];for(let T=0;T!==I[M].morphTargets.length;++T){let z=I[M];a.push(z.time),r.push(z.morphTarget===E?1:0)}D.push(new bD(".morphTargetInfluence["+E+"]",a,r))}B=o.length*C}else{let o=".bones["+e[n].name+"]";t(fD,o+".position",I,"pos",D),t(sD,o+".quaternion",I,"rot",D),t(fD,o+".scale",I,"scl",D)}}return D.length===0?null:new this(s,B,D,P)}resetDuration(){let A=this.tracks,e=0;for(let t=0,D=A.length;t!==D;++t){let s=this.tracks[t];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Rc(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bD;case"vector":case"vector2":case"vector3":case"vector4":return fD;case"color":return OP;case"quaternion":return sD;case"bool":case"boolean":return Pi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pc(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Rc(i.type);if(i.times===void 0){let e=[],t=[];aM(i.keys,e,t,"value"),i.times=e,i.values=t}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var Ai={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},aw=class{constructor(A,e,t){let D=this,s=!1,C=0,P=0,B,w=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(g){P++,s===!1&&D.onStart!==void 0&&D.onStart(g,C,P),s=!0},this.itemEnd=function(g){C++,D.onProgress!==void 0&&D.onProgress(g,C,P),C===P&&(s=!1,D.onLoad!==void 0&&D.onLoad())},this.itemError=function(g){D.onError!==void 0&&D.onError(g)},this.resolveURL=function(g){return B?B(g):g},this.setURLModifier=function(g){return B=g,this},this.addHandler=function(g,n){return w.push(g,n),this},this.removeHandler=function(g){let n=w.indexOf(g);return n!==-1&&w.splice(n,2),this},this.getHandler=function(g){for(let n=0,I=w.length;n<I;n+=2){let o=w[n],M=w[n+1];if(o.global&&(o.lastIndex=0),o.test(g))return M}return null}}},cM=new aw,pD=class{constructor(A){this.manager=A!==void 0?A:cM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(D,s){t.load(A,D,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};pD.DEFAULT_MATERIAL_NAME="__DEFAULT";var _D={},xn=class extends Error{constructor(A,e){super(A),this.response=e}},BC=class extends pD{constructor(A){super(A)}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=Ai.get(A);if(s!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(s),this.manager.itemEnd(A)},0),s;if(_D[A]!==void 0){_D[A].push({onLoad:e,onProgress:t,onError:D});return}_D[A]=[],_D[A].push({onLoad:e,onProgress:t,onError:D});let C=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),P=this.mimeType,B=this.responseType;fetch(C).then(w=>{if(w.status===200||w.status===0){if(w.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||w.body===void 0||w.body.getReader===void 0)return w;let g=_D[A],n=w.body.getReader(),I=w.headers.get("X-File-Size")||w.headers.get("Content-Length"),o=I?parseInt(I):0,M=o!==0,E=0,a=new ReadableStream({start(r){T();function T(){n.read().then(({done:z,value:c})=>{if(z)r.close();else{E+=c.byteLength;let h=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:o});for(let u=0,j=g.length;u<j;u++){let O=g[u];O.onProgress&&O.onProgress(h)}r.enqueue(c),T()}},z=>{r.error(z)})}}});return new Response(a)}else throw new xn(`fetch for "${w.url}" responded with ${w.status}: ${w.statusText}`,w)}).then(w=>{switch(B){case"arraybuffer":return w.arrayBuffer();case"blob":return w.blob();case"document":return w.text().then(g=>new DOMParser().parseFromString(g,P));case"json":return w.json();default:if(P===void 0)return w.text();{let n=/charset="?([^;"\s]*)"?/i.exec(P),I=n&&n[1]?n[1].toLowerCase():void 0,o=new TextDecoder(I);return w.arrayBuffer().then(M=>o.decode(M))}}}).then(w=>{Ai.add(A,w);let g=_D[A];delete _D[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onLoad&&o.onLoad(w)}}).catch(w=>{let g=_D[A];if(g===void 0)throw this.manager.itemError(A),w;delete _D[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onError&&o.onError(w)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var cw=class extends pD{constructor(A){super(A)}load(A,e,t,D){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=Ai.get(A);if(C!==void 0)return s.manager.itemStart(A),setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C;let P=qs("img");function B(){g(),Ai.add(A,this),e&&e(this),s.manager.itemEnd(A)}function w(n){g(),D&&D(n),s.manager.itemError(A),s.manager.itemEnd(A)}function g(){P.removeEventListener("load",B,!1),P.removeEventListener("error",w,!1)}return P.addEventListener("load",B,!1),P.addEventListener("error",w,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(P.crossOrigin=this.crossOrigin),s.manager.itemStart(A),P.src=A,P}};var hP=class extends pD{constructor(A){super(A)}load(A,e,t,D){let s=new ut,C=new cw(this.manager);return C.setCrossOrigin(this.crossOrigin),C.setPath(this.path),C.load(A,function(P){s.image=P,s.needsUpdate=!0,e!==void 0&&e(s)},t,D),s}},Bs=class extends et{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new VA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fP=class extends Bs{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new VA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},hn=new ze,Qr=new R,jr=new R,UP=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jA(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eC,this._frameExtents=new jA(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;Qr.setFromMatrixPosition(A.matrixWorld),e.position.copy(Qr),jr.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(jr),e.updateMatrixWorld(),hn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hn),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(hn)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},yn=class extends UP{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=es*2*A.angle*this.focus,D=this.mapSize.width/this.mapSize.height,s=A.distance||e.far;(t!==e.fov||D!==e.aspect||s!==e.far)&&(e.fov=t,e.aspect=D,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},GP=class extends Bs{constructor(A,e,t=0,D=Math.PI/3,s=0,C=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.distance=t,this.angle=D,this.penumbra=s,this.decay=C,this.map=null,this.shadow=new yn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},lr=new ze,JC=new R,fn=new R,Yn=class extends UP{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jA(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,D=this.matrix,s=A.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),JC.setFromMatrixPosition(A.matrixWorld),t.position.copy(JC),fn.copy(t.position),fn.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(fn),t.updateMatrixWorld(),D.makeTranslation(-JC.x,-JC.y,-JC.z),lr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lr)}},ct=class extends Bs{constructor(A,e,t=0,D=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=D,this.shadow=new Yn}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},wi=class extends sP{constructor(A=-1,e=1,t=1,D=-1,s=.1,C=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=D,this.near=s,this.far=C,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,D,s,C){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,D=(this.top+this.bottom)/2,s=t-A,C=t+A,P=D+e,B=D-e;if(this.view!==null&&this.view.enabled){let w=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=w*this.view.offsetX,C=s+w*this.view.width,P-=g*this.view.offsetY,B=P-g*this.view.height}this.projectionMatrix.makeOrthographic(s,C,P,B,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bn=class extends UP{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Bs{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(et.DEFAULT_UP),this.updateMatrix(),this.target=new et,this.shadow=new bn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var gi=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,D=A.length;t<D;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var mP=class extends pD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=Ai.get(A);if(C!==void 0){if(s.manager.itemStart(A),C.then){C.then(w=>{e&&e(w),s.manager.itemEnd(A)}).catch(w=>{D&&D(w)});return}return setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C}let P={};P.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",P.headers=this.requestHeader;let B=fetch(A,P).then(function(w){return w.blob()}).then(function(w){return createImageBitmap(w,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(w){return Ai.add(A,w),e&&e(w),s.manager.itemEnd(A),w}).catch(function(w){D&&D(w),Ai.remove(A),s.manager.itemError(A),s.manager.itemEnd(A)});Ai.add(A,B),s.manager.itemStart(A)}};var Ew=class extends Qt{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},gs=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vr(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vr();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function vr(){return performance.now()}var zw=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let D,s,C;switch(e){case"quaternion":D=this._slerp,s=this._slerpAdditive,C=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":D=this._select,s=this._select,C=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:D=this._lerp,s=this._lerpAdditive,C=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=D,this._mixBufferRegionAdditive=s,this._setIdentity=C,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,D=this.valueSize,s=A*D+D,C=this.cumulativeWeight;if(C===0){for(let P=0;P!==D;++P)t[s+P]=t[P];C=e}else{C+=e;let P=e/C;this._mixBufferRegion(t,s,0,P,D)}this.cumulativeWeight=C}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,D=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,D,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,D=A*e+e,s=this.cumulativeWeight,C=this.cumulativeWeightAdditive,P=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let B=e*this._origIndex;this._mixBufferRegion(t,D,B,1-s,e)}C>0&&this._mixBufferRegionAdditive(t,D,this._addIndex*e,1,e);for(let B=e,w=e+e;B!==w;++B)if(t[B]!==t[B+e]){P.setValue(t,D);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,D=t*this._origIndex;A.getValue(e,D);for(let s=t,C=D;s!==C;++s)e[s]=e[D+s%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,D,s){if(D>=.5)for(let C=0;C!==s;++C)A[e+C]=A[t+C]}_slerp(A,e,t,D){jt.slerpFlat(A,e,A,e,A,t,D)}_slerpAdditive(A,e,t,D,s){let C=this._workIndex*s;jt.multiplyQuaternionsFlat(A,C,A,e,A,t),jt.slerpFlat(A,e,A,e,A,C,D)}_lerp(A,e,t,D,s){let C=1-D;for(let P=0;P!==s;++P){let B=e+P;A[B]=A[B]*C+A[t+P]*D}}_lerpAdditive(A,e,t,D,s){for(let C=0;C!==s;++C){let P=e+C;A[P]=A[P]+A[t+C]*D}}},gI="\\[\\]\\.:\\/",Fc=new RegExp("["+gI+"]","g"),nI="[^"+gI+"]",Sc="[^"+gI.replace("\\.","")+"]",kc=/((?:WC+[\/:])*)/.source.replace("WC",nI),Hc=/(WCOD+)?/.source.replace("WCOD",Sc),Vc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nI),Zc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nI),Jc=new RegExp("^"+kc+Hc+Vc+Zc+"$"),Kc=["material","materials","bones","map"],Rn=class{constructor(A,e,t){let D=t||st.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,D)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,D=this._bindings[t];D!==void 0&&D.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let D=this._targetGroup.nCachedObjects_,s=t.length;D!==s;++D)t[D].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},st=class i{constructor(A,e,t){this.path=e,this.parsedPath=t||i.parseTrackName(e),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new i.Composite(A,e,t):new i(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Fc,"")}static parseTrackName(A){let e=Jc.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},D=t.nodeName&&t.nodeName.lastIndexOf(".");if(D!==void 0&&D!==-1){let s=t.nodeName.substring(D+1);Kc.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,D),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let C=0;C<s.length;C++){let P=s[C];if(P.name===e||P.uuid===e)return P;let B=t(P.children);if(B)return B}return null},D=t(A.children);if(D)return D}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)A[e++]=t[D]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,D=e.propertyName,s=e.propertyIndex;if(A||(A=i.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let w=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===w){w=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(w!==void 0){if(A[w]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[w]}}let C=A[D];if(C===void 0){let w=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+w+"."+D+" but it wasn't found.",A);return}let P=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?P=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(P=this.Versioning.MatrixWorldNeedsUpdate);let B=this.BindingType.Direct;if(s!==void 0){if(D==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}B=this.BindingType.ArrayElement,this.resolvedProperty=C,this.propertyIndex=s}else C.fromArray!==void 0&&C.toArray!==void 0?(B=this.BindingType.HasFromToArray,this.resolvedProperty=C):Array.isArray(C)?(B=this.BindingType.EntireArray,this.resolvedProperty=C):this.propertyName=D;this.getValue=this.GetterByBindingType[B],this.setValue=this.SetterByBindingTypeAndVersioning[B][P]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Rn;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tw=class{constructor(A,e,t=null,D=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=D;let s=e.tracks,C=s.length,P=new Array(C),B={endingStart:Ki,endingEnd:Ki};for(let w=0;w!==C;++w){let g=s[w].createInterpolant(null);P[w]=g,g.settings=B}this._interpolantSettings=B,this._interpolants=P,this._propertyBindings=new Array(C),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Kr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let D=this._clip.duration,s=A._clip.duration,C=s/D,P=D/s;A.warp(1,C,e),this.warp(P,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let D=this._mixer,s=D.time,C=this.timeScale,P=this._timeScaleInterpolant;P===null&&(P=D._lendControlInterpolant(),this._timeScaleInterpolant=P);let B=P.parameterPositions,w=P.sampleValues;return B[0]=s,B[1]=s+t,w[0]=A/C,w[1]=e/C,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,D){if(!this.enabled){this._updateWeight(A);return}let s=this._startTime;if(s!==null){let B=(A-s)*t;B<0||t===0?e=0:(this._startTime=null,e=t*B)}e*=this._updateTimeScale(A);let C=this._updateTime(e),P=this._updateWeight(A);if(P>0){let B=this._interpolants,w=this._propertyBindings;switch(this.blendMode){case Wr:for(let g=0,n=B.length;g!==n;++g)B[g].evaluate(C),w[g].accumulateAdditive(P);break;case cg:default:for(let g=0,n=B.length;g!==n;++g)B[g].evaluate(C),w[g].accumulate(D,P)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopFading(),D===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,D=this.time+A,s=this._loopCount,C=t===Xr;if(A===0)return s===-1?D:C&&(s&1)===1?e-D:D;if(t===Jr){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(D>=e)D=e;else if(D<0)D=0;else{this.time=D;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(s===-1&&(A>=0?(s=0,this._setEndings(!0,this.repetitions===0,C)):this._setEndings(this.repetitions===0,!0,C)),D>=e||D<0){let P=Math.floor(D/e);D-=e*P,s+=Math.abs(P);let B=this.repetitions-s;if(B<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,D=A>0?e:0,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(B===1){let w=A<0;this._setEndings(w,!w,C)}else this._setEndings(!1,!1,C);this._loopCount=s,this.time=D,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:P})}}else this.time=D;if(C&&(s&1)===1)return e-D}return D}_setEndings(A,e,t){let D=this._interpolantSettings;t?(D.endingStart=Xi,D.endingEnd=Xi):(A?D.endingStart=this.zeroSlopeAtStart?Xi:Ki:D.endingStart=_C,e?D.endingEnd=this.zeroSlopeAtEnd?Xi:Ki:D.endingEnd=_C)}_scheduleFading(A,e,t){let D=this._mixer,s=D.time,C=this._weightInterpolant;C===null&&(C=D._lendControlInterpolant(),this._weightInterpolant=C);let P=C.parameterPositions,B=C.sampleValues;return P[0]=s,B[0]=e,P[1]=s+A,B[1]=t,this}},Xc=new Float32Array(1),Gi=class extends YD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,D=A._clip.tracks,s=D.length,C=A._propertyBindings,P=A._interpolants,B=t.uuid,w=this._bindingsByRootAndName,g=w[B];g===void 0&&(g={},w[B]=g);for(let n=0;n!==s;++n){let I=D[n],o=I.name,M=g[o];if(M!==void 0)++M.referenceCount,C[n]=M;else{if(M=C[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,B,o));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new zw(st.create(t,o,E),I.ValueTypeName,I.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,B,o),C[n]=M}P[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,D=A._clip.uuid,s=this._actionsByClip[D];this._bindAction(A,s&&s.knownActions[0]),this._addInactiveAction(A,D,t)}let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let D=this._actions,s=this._actionsByClip,C=s[e];if(C===void 0)C={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,s[e]=C;else{let P=C.knownActions;A._byClipCacheIndex=P.length,P.push(A)}A._cacheIndex=D.length,D.push(A),C.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],D=A._cacheIndex;t._cacheIndex=D,e[D]=t,e.pop(),A._cacheIndex=null;let s=A._clip.uuid,C=this._actionsByClip,P=C[s],B=P.knownActions,w=B[B.length-1],g=A._byClipCacheIndex;w._byClipCacheIndex=g,B[g]=w,B.pop(),A._byClipCacheIndex=null;let n=P.actionByRoot,I=(A._localRoot||this._root).uuid;delete n[I],B.length===0&&delete C[s],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,D=this._nActiveActions++,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,D=--this._nActiveActions,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_addInactiveBinding(A,e,t){let D=this._bindingsByRootAndName,s=this._bindings,C=D[e];C===void 0&&(C={},D[e]=C),C[t]=A,A._cacheIndex=s.length,s.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,D=t.rootNode.uuid,s=t.path,C=this._bindingsByRootAndName,P=C[D],B=e[e.length-1],w=A._cacheIndex;B._cacheIndex=w,e[w]=B,e.pop(),delete P[s],Object.keys(P).length===0&&delete C[D]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,D=this._nActiveBindings++,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,D=--this._nActiveBindings,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new uP(new Float32Array(2),new Float32Array(2),1,Xc),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,D=--this._nActiveControlInterpolants,s=e[D];A.__cacheIndex=D,e[D]=A,s.__cacheIndex=t,e[t]=s}clipAction(A,e,t){let D=e||this._root,s=D.uuid,C=typeof A=="string"?RD.findByName(D,A):A,P=C!==null?C.uuid:A,B=this._actionsByClip[P],w=null;if(t===void 0&&(C!==null?t=C.blendMode:t=cg),B!==void 0){let n=B.actionByRoot[s];if(n!==void 0&&n.blendMode===t)return n;w=B.knownActions[0],C===null&&(C=w._clip)}if(C===null)return null;let g=new Tw(this,C,e,t);return this._bindAction(g,w),this._addInactiveAction(g,P,s),g}existingAction(A,e){let t=e||this._root,D=t.uuid,s=typeof A=="string"?RD.findByName(t,A):A,C=s?s.uuid:A,P=this._actionsByClip[C];return P!==void 0&&P.actionByRoot[D]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,D=this.time+=A,s=Math.sign(A),C=this._accuIndex^=1;for(let w=0;w!==t;++w)e[w]._update(D,A,s,C);let P=this._bindings,B=this._nActiveBindings;for(let w=0;w!==B;++w)P[w].apply(C);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,D=this._actionsByClip,s=D[t];if(s!==void 0){let C=s.knownActions;for(let P=0,B=C.length;P!==B;++P){let w=C[P];this._deactivateAction(w);let g=w._cacheIndex,n=e[e.length-1];w._cacheIndex=null,w._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(w)}delete D[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let C in t){let P=t[C].actionByRoot,B=P[e];B!==void 0&&(this._deactivateAction(B),this._removeInactiveAction(B))}let D=this._bindingsByRootAndName,s=D[e];if(s!==void 0)for(let C in s){let P=s[C];P.restoreOriginalState(),this._removeInactiveBinding(P)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var dr=new ze,LP=class{constructor(A,e,t=0,D=1/0){this.ray=new ui(A,e),this.near=t,this.far=D,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return dr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dr),this}intersectObject(A,e=!0,t=[]){return pn(A,this,t,e),t.sort(ur),t}intersectObjects(A,e=!0,t=[]){for(let D=0,s=A.length;D<s;D++)pn(A[D],this,t,e);return t.sort(ur),t}};function ur(i,A){return i.distance-A.distance}function pn(i,A,e,t){let D=!0;if(i.layers.test(A.layers)&&i.raycast(A,e)===!1&&(D=!1),D===!0&&t===!0){let s=i.children;for(let C=0,P=s.length;C<P;C++)pn(s[C],A,e,!0)}}function II(i,A,e,t){let D=Wc(t);switch(e){case Wn:return i*A;case _n:return i*A;case $n:return i*A*2;case Fw:return i*A/D.components*D.byteLength;case Sw:return i*A/D.components*D.byteLength;case AI:return i*A*2/D.components*D.byteLength;case kw:return i*A*2/D.components*D.byteLength;case qn:return i*A*3/D.components*D.byteLength;case Vt:return i*A*4/D.components*D.byteLength;case Hw:return i*A*4/D.components*D.byteLength;case YP:case bP:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case RP:case pP:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Zw:case Kw:return Math.max(i,16)*Math.max(A,8)/4;case Vw:case Jw:return Math.max(i,8)*Math.max(A,8)/2;case Xw:case Ww:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case qw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case _w:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case $w:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case Ag:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case eg:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case tg:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case Dg:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case ig:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case sg:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case Cg:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case Pg:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case Bg:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case wg:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case gg:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case ng:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case FP:case Ig:case og:return Math.ceil(i/4)*Math.ceil(A/4)*16;case eI:case rg:return Math.ceil(i/4)*Math.ceil(A/4)*8;case Mg:case ag:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wc(i){switch(i){case ID:case Jn:return{byteLength:1,components:1};case nC:case Kn:case xt:return{byteLength:2,components:1};case Rw:case pw:return{byteLength:2,components:4};case mi:case bw:case oD:return{byteLength:4,components:1};case Xn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function FM(){let i=null,A=!1,e=null,t=null;function D(s,C){e(s,C),t=i.requestAnimationFrame(D)}return{start:function(){A!==!0&&e!==null&&(t=i.requestAnimationFrame(D),A=!0)},stop:function(){i.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $c(i){let A=new WeakMap;function e(P,B){let w=P.array,g=P.usage,n=w.byteLength,I=i.createBuffer();i.bindBuffer(B,I),i.bufferData(B,w,g),P.onUploadCallback();let o;if(w instanceof Float32Array)o=i.FLOAT;else if(w instanceof Uint16Array)P.isFloat16BufferAttribute?o=i.HALF_FLOAT:o=i.UNSIGNED_SHORT;else if(w instanceof Int16Array)o=i.SHORT;else if(w instanceof Uint32Array)o=i.UNSIGNED_INT;else if(w instanceof Int32Array)o=i.INT;else if(w instanceof Int8Array)o=i.BYTE;else if(w instanceof Uint8Array)o=i.UNSIGNED_BYTE;else if(w instanceof Uint8ClampedArray)o=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+w);return{buffer:I,type:o,bytesPerElement:w.BYTES_PER_ELEMENT,version:P.version,size:n}}function t(P,B,w){let g=B.array,n=B.updateRanges;if(i.bindBuffer(w,P),n.length===0)i.bufferSubData(w,0,g);else{n.sort((o,M)=>o.start-M.start);let I=0;for(let o=1;o<n.length;o++){let M=n[I],E=n[o];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++I,n[I]=E)}n.length=I+1;for(let o=0,M=n.length;o<M;o++){let E=n[o];i.bufferSubData(w,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}B.clearUpdateRanges()}B.onUploadCallback()}function D(P){return P.isInterleavedBufferAttribute&&(P=P.data),A.get(P)}function s(P){P.isInterleavedBufferAttribute&&(P=P.data);let B=A.get(P);B&&(i.deleteBuffer(B.buffer),A.delete(P))}function C(P,B){if(P.isInterleavedBufferAttribute&&(P=P.data),P.isGLBufferAttribute){let g=A.get(P);(!g||g.version<P.version)&&A.set(P,{buffer:P.buffer,type:P.type,bytesPerElement:P.elementSize,version:P.version});return}let w=A.get(P);if(w===void 0)A.set(P,e(P,B));else if(w.version<P.version){if(w.size!==P.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(w.buffer,P,B),w.version=P.version}}return{get:D,remove:s,update:C}}var AE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eE=`#ifdef USE_ALPHAHASH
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
#endif`,tE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,DE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sE=`#ifdef USE_ALPHATEST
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
#endif`,wE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,oE=`#ifdef USE_IRIDESCENCE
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
#endif`,rE=`#ifdef USE_BUMPMAP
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
#endif`,ME=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,aE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,TE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,QE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lE=`#define PI 3.141592653589793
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
} // validated`,vE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dE=`vec3 transformedNormal = objectNormal;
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
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,OE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,UE="gl_FragColor = linearToOutputTexel( gl_FragColor );",GE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mE=`#ifdef USE_ENVMAP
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
	
#endif`,NE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yE=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FE=`#ifdef USE_GRADIENTMAP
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
}`,SE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VE=`uniform bool receiveShadow;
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
#endif`,ZE=`#ifdef USE_ENVMAP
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
#endif`,JE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qE=`PhysicalMaterial material;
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
#endif`,_E=`struct PhysicalMaterial {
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
}`,$E=`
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
#endif`,Az=`#if defined( RE_IndirectDiffuse )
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
#endif`,ez=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tz=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dz=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iz=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sz=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cz=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pz=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bz=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wz=`#if defined( USE_POINTS_UV )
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
#endif`,gz=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nz=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iz=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oz=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rz=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mz=`#ifdef USE_MORPHTARGETS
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
#endif`,az=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cz=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ez=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qz=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jz=`#ifdef USE_NORMALMAP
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
#endif`,lz=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vz=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dz=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uz=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oz=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hz=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fz=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uz=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gz=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mz=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lz=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nz=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xz=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yz=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yz=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bz=`float getShadowMask() {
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
}`,Rz=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pz=`#ifdef USE_SKINNING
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
#endif`,Fz=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sz=`#ifdef USE_SKINNING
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
#endif`,kz=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hz=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vz=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zz=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jz=`#ifdef USE_TRANSMISSION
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
#endif`,Kz=`#ifdef USE_TRANSMISSION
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
#endif`,Xz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_z=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$z=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,I0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,M0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,z0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,u0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,G0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:AE,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:DE,alphatest_fragment:iE,alphatest_pars_fragment:sE,aomap_fragment:CE,aomap_pars_fragment:PE,batching_pars_vertex:BE,batching_vertex:wE,begin_vertex:gE,beginnormal_vertex:nE,bsdfs:IE,iridescence_fragment:oE,bumpmap_pars_fragment:rE,clipping_planes_fragment:ME,clipping_planes_pars_fragment:aE,clipping_planes_pars_vertex:cE,clipping_planes_vertex:EE,color_fragment:zE,color_pars_fragment:TE,color_pars_vertex:QE,color_vertex:jE,common:lE,cube_uv_reflection_fragment:vE,defaultnormal_vertex:dE,displacementmap_pars_vertex:uE,displacementmap_vertex:OE,emissivemap_fragment:hE,emissivemap_pars_fragment:fE,colorspace_fragment:UE,colorspace_pars_fragment:GE,envmap_fragment:mE,envmap_common_pars_fragment:LE,envmap_pars_fragment:NE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:ZE,envmap_vertex:yE,fog_vertex:YE,fog_pars_vertex:bE,fog_fragment:RE,fog_pars_fragment:pE,gradientmap_pars_fragment:FE,lightmap_pars_fragment:SE,lights_lambert_fragment:kE,lights_lambert_pars_fragment:HE,lights_pars_begin:VE,lights_toon_fragment:JE,lights_toon_pars_fragment:KE,lights_phong_fragment:XE,lights_phong_pars_fragment:WE,lights_physical_fragment:qE,lights_physical_pars_fragment:_E,lights_fragment_begin:$E,lights_fragment_maps:Az,lights_fragment_end:ez,logdepthbuf_fragment:tz,logdepthbuf_pars_fragment:Dz,logdepthbuf_pars_vertex:iz,logdepthbuf_vertex:sz,map_fragment:Cz,map_pars_fragment:Pz,map_particle_fragment:Bz,map_particle_pars_fragment:wz,metalnessmap_fragment:gz,metalnessmap_pars_fragment:nz,morphinstance_vertex:Iz,morphcolor_vertex:oz,morphnormal_vertex:rz,morphtarget_pars_vertex:Mz,morphtarget_vertex:az,normal_fragment_begin:cz,normal_fragment_maps:Ez,normal_pars_fragment:zz,normal_pars_vertex:Tz,normal_vertex:Qz,normalmap_pars_fragment:jz,clearcoat_normal_fragment_begin:lz,clearcoat_normal_fragment_maps:vz,clearcoat_pars_fragment:dz,iridescence_pars_fragment:uz,opaque_fragment:Oz,packing:hz,premultiplied_alpha_fragment:fz,project_vertex:Uz,dithering_fragment:Gz,dithering_pars_fragment:mz,roughnessmap_fragment:Lz,roughnessmap_pars_fragment:Nz,shadowmap_pars_fragment:xz,shadowmap_pars_vertex:yz,shadowmap_vertex:Yz,shadowmask_pars_fragment:bz,skinbase_vertex:Rz,skinning_pars_vertex:pz,skinning_vertex:Fz,skinnormal_vertex:Sz,specularmap_fragment:kz,specularmap_pars_fragment:Hz,tonemapping_fragment:Vz,tonemapping_pars_fragment:Zz,transmission_fragment:Jz,transmission_pars_fragment:Kz,uv_pars_fragment:Xz,uv_pars_vertex:Wz,uv_vertex:qz,worldpos_vertex:_z,background_vert:$z,background_frag:A0,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:D0,cube_frag:i0,depth_vert:s0,depth_frag:C0,distanceRGBA_vert:P0,distanceRGBA_frag:B0,equirect_vert:w0,equirect_frag:g0,linedashed_vert:n0,linedashed_frag:I0,meshbasic_vert:o0,meshbasic_frag:r0,meshlambert_vert:M0,meshlambert_frag:a0,meshmatcap_vert:c0,meshmatcap_frag:E0,meshnormal_vert:z0,meshnormal_frag:T0,meshphong_vert:Q0,meshphong_frag:j0,meshphysical_vert:l0,meshphysical_frag:v0,meshtoon_vert:d0,meshtoon_frag:u0,points_vert:O0,points_frag:h0,shadow_vert:f0,shadow_frag:U0,sprite_vert:G0,sprite_frag:m0},qA={common:{diffuse:{value:new VA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new jA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new VA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new VA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new VA(16777215)},opacity:{value:1},center:{value:new jA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},SD={basic:{uniforms:Ft([qA.common,qA.specularmap,qA.envmap,qA.aomap,qA.lightmap,qA.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Ft([qA.common,qA.specularmap,qA.envmap,qA.aomap,qA.lightmap,qA.emissivemap,qA.bumpmap,qA.normalmap,qA.displacementmap,qA.fog,qA.lights,{emissive:{value:new VA(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Ft([qA.common,qA.specularmap,qA.envmap,qA.aomap,qA.lightmap,qA.emissivemap,qA.bumpmap,qA.normalmap,qA.displacementmap,qA.fog,qA.lights,{emissive:{value:new VA(0)},specular:{value:new VA(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Ft([qA.common,qA.envmap,qA.aomap,qA.lightmap,qA.emissivemap,qA.bumpmap,qA.normalmap,qA.displacementmap,qA.roughnessmap,qA.metalnessmap,qA.fog,qA.lights,{emissive:{value:new VA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Ft([qA.common,qA.aomap,qA.lightmap,qA.emissivemap,qA.bumpmap,qA.normalmap,qA.displacementmap,qA.gradientmap,qA.fog,qA.lights,{emissive:{value:new VA(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Ft([qA.common,qA.bumpmap,qA.normalmap,qA.displacementmap,qA.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Ft([qA.points,qA.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Ft([qA.common,qA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Ft([qA.common,qA.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Ft([qA.common,qA.bumpmap,qA.normalmap,qA.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Ft([qA.sprite,qA.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Ft([qA.common,qA.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Ft([qA.lights,qA.fog,{color:{value:new VA(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};SD.physical={uniforms:Ft([SD.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new jA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new VA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new jA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new VA(0)},specularColor:{value:new VA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new jA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Tg={r:0,b:0,g:0},cs=new hD,L0=new ze;function N0(i,A,e,t,D,s,C){let P=new VA(0),B=s===!0?0:1,w,g,n=null,I=0,o=null;function M(z){let c=z.isScene===!0?z.background:null;return c&&c.isTexture&&(c=(z.backgroundBlurriness>0?e:A).get(c)),c}function E(z){let c=!1,h=M(z);h===null?r(P,B):h&&h.isColor&&(r(h,1),c=!0);let u=i.xr.getEnvironmentBlendMode();u==="additive"?t.buffers.color.setClear(0,0,0,1,C):u==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,C),(i.autoClear||c)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function a(z,c){let h=M(c);h&&(h.isCubeTexture||h.mapping===yP)?(g===void 0&&(g=new f(new Ce(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:as(SD.backgroundCube.uniforms),vertexShader:SD.backgroundCube.vertexShader,fragmentShader:SD.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(u,j,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),D.update(g)),cs.copy(c.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.material.uniforms.envMap.value=h,g.material.uniforms.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(cs)),g.material.toneMapped=Re.getTransfer(h.colorSpace)!==qe,(n!==h||I!==h.version||o!==i.toneMapping)&&(g.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):h&&h.isTexture&&(w===void 0&&(w=new f(new ZA(2,2),new Ct({name:"BackgroundMaterial",uniforms:as(SD.background.uniforms),vertexShader:SD.background.vertexShader,fragmentShader:SD.background.fragmentShader,side:OD,depthTest:!1,depthWrite:!1,fog:!1})),w.geometry.deleteAttribute("normal"),Object.defineProperty(w.material,"map",{get:function(){return this.uniforms.t2D.value}}),D.update(w)),w.material.uniforms.t2D.value=h,w.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,w.material.toneMapped=Re.getTransfer(h.colorSpace)!==qe,h.matrixAutoUpdate===!0&&h.updateMatrix(),w.material.uniforms.uvTransform.value.copy(h.matrix),(n!==h||I!==h.version||o!==i.toneMapping)&&(w.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),w.layers.enableAll(),z.unshift(w,w.geometry,w.material,0,0,null))}function r(z,c){z.getRGB(Tg,BI(i)),t.buffers.color.setClear(Tg.r,Tg.g,Tg.b,c,C)}function T(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),w!==void 0&&(w.geometry.dispose(),w.material.dispose())}return{getClearColor:function(){return P},setClearColor:function(z,c=1){P.set(z),B=c,r(P,B)},getClearAlpha:function(){return B},setClearAlpha:function(z){B=z,r(P,B)},render:E,addToRenderList:a,dispose:T}}function x0(i,A){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),t={},D=I(null),s=D,C=!1;function P(Q,Y,q,tA,DA){let nA=!1,PA=n(tA,q,Y);s!==PA&&(s=PA,w(s.object)),nA=o(Q,tA,q,DA),nA&&M(Q,tA,q,DA),DA!==null&&A.update(DA,i.ELEMENT_ARRAY_BUFFER),(nA||C)&&(C=!1,c(Q,Y,q,tA),DA!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(DA).buffer))}function B(){return i.createVertexArray()}function w(Q){return i.bindVertexArray(Q)}function g(Q){return i.deleteVertexArray(Q)}function n(Q,Y,q){let tA=q.wireframe===!0,DA=t[Q.id];DA===void 0&&(DA={},t[Q.id]=DA);let nA=DA[Y.id];nA===void 0&&(nA={},DA[Y.id]=nA);let PA=nA[tA];return PA===void 0&&(PA=I(B()),nA[tA]=PA),PA}function I(Q){let Y=[],q=[],tA=[];for(let DA=0;DA<e;DA++)Y[DA]=0,q[DA]=0,tA[DA]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:q,attributeDivisors:tA,object:Q,attributes:{},index:null}}function o(Q,Y,q,tA){let DA=s.attributes,nA=Y.attributes,PA=0,oA=q.getAttributes();for(let iA in oA)if(oA[iA].location>=0){let NA=DA[iA],KA=nA[iA];if(KA===void 0&&(iA==="instanceMatrix"&&Q.instanceMatrix&&(KA=Q.instanceMatrix),iA==="instanceColor"&&Q.instanceColor&&(KA=Q.instanceColor)),NA===void 0||NA.attribute!==KA||KA&&NA.data!==KA.data)return!0;PA++}return s.attributesNum!==PA||s.index!==tA}function M(Q,Y,q,tA){let DA={},nA=Y.attributes,PA=0,oA=q.getAttributes();for(let iA in oA)if(oA[iA].location>=0){let NA=nA[iA];NA===void 0&&(iA==="instanceMatrix"&&Q.instanceMatrix&&(NA=Q.instanceMatrix),iA==="instanceColor"&&Q.instanceColor&&(NA=Q.instanceColor));let KA={};KA.attribute=NA,NA&&NA.data&&(KA.data=NA.data),DA[iA]=KA,PA++}s.attributes=DA,s.attributesNum=PA,s.index=tA}function E(){let Q=s.newAttributes;for(let Y=0,q=Q.length;Y<q;Y++)Q[Y]=0}function a(Q){r(Q,0)}function r(Q,Y){let q=s.newAttributes,tA=s.enabledAttributes,DA=s.attributeDivisors;q[Q]=1,tA[Q]===0&&(i.enableVertexAttribArray(Q),tA[Q]=1),DA[Q]!==Y&&(i.vertexAttribDivisor(Q,Y),DA[Q]=Y)}function T(){let Q=s.newAttributes,Y=s.enabledAttributes;for(let q=0,tA=Y.length;q<tA;q++)Y[q]!==Q[q]&&(i.disableVertexAttribArray(q),Y[q]=0)}function z(Q,Y,q,tA,DA,nA,PA){PA===!0?i.vertexAttribIPointer(Q,Y,q,DA,nA):i.vertexAttribPointer(Q,Y,q,tA,DA,nA)}function c(Q,Y,q,tA){E();let DA=tA.attributes,nA=q.getAttributes(),PA=Y.defaultAttributeValues;for(let oA in nA){let iA=nA[oA];if(iA.location>=0){let rA=DA[oA];if(rA===void 0&&(oA==="instanceMatrix"&&Q.instanceMatrix&&(rA=Q.instanceMatrix),oA==="instanceColor"&&Q.instanceColor&&(rA=Q.instanceColor)),rA!==void 0){let NA=rA.normalized,KA=rA.itemSize,Pe=A.get(rA);if(Pe===void 0)continue;let Ie=Pe.buffer,TA=Pe.type,IA=Pe.bytesPerElement,yA=TA===i.INT||TA===i.UNSIGNED_INT||rA.gpuType===bw;if(rA.isInterleavedBufferAttribute){let OA=rA.data,SA=OA.stride,oe=rA.offset;if(OA.isInstancedInterleavedBuffer){for(let XA=0;XA<iA.locationSize;XA++)r(iA.location+XA,OA.meshPerAttribute);Q.isInstancedMesh!==!0&&tA._maxInstanceCount===void 0&&(tA._maxInstanceCount=OA.meshPerAttribute*OA.count)}else for(let XA=0;XA<iA.locationSize;XA++)a(iA.location+XA);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let XA=0;XA<iA.locationSize;XA++)z(iA.location+XA,KA/iA.locationSize,TA,NA,SA*IA,(oe+KA/iA.locationSize*XA)*IA,yA)}else{if(rA.isInstancedBufferAttribute){for(let OA=0;OA<iA.locationSize;OA++)r(iA.location+OA,rA.meshPerAttribute);Q.isInstancedMesh!==!0&&tA._maxInstanceCount===void 0&&(tA._maxInstanceCount=rA.meshPerAttribute*rA.count)}else for(let OA=0;OA<iA.locationSize;OA++)a(iA.location+OA);i.bindBuffer(i.ARRAY_BUFFER,Ie);for(let OA=0;OA<iA.locationSize;OA++)z(iA.location+OA,KA/iA.locationSize,TA,NA,KA*IA,KA/iA.locationSize*OA*IA,yA)}}else if(PA!==void 0){let NA=PA[oA];if(NA!==void 0)switch(NA.length){case 2:i.vertexAttrib2fv(iA.location,NA);break;case 3:i.vertexAttrib3fv(iA.location,NA);break;case 4:i.vertexAttrib4fv(iA.location,NA);break;default:i.vertexAttrib1fv(iA.location,NA)}}}}T()}function h(){O();for(let Q in t){let Y=t[Q];for(let q in Y){let tA=Y[q];for(let DA in tA)g(tA[DA].object),delete tA[DA];delete Y[q]}delete t[Q]}}function u(Q){if(t[Q.id]===void 0)return;let Y=t[Q.id];for(let q in Y){let tA=Y[q];for(let DA in tA)g(tA[DA].object),delete tA[DA];delete Y[q]}delete t[Q.id]}function j(Q){for(let Y in t){let q=t[Y];if(q[Q.id]===void 0)continue;let tA=q[Q.id];for(let DA in tA)g(tA[DA].object),delete tA[DA];delete q[Q.id]}}function O(){v(),C=!0,s!==D&&(s=D,w(s.object))}function v(){D.geometry=null,D.program=null,D.wireframe=!1}return{setup:P,reset:O,resetDefaultState:v,dispose:h,releaseStatesOfGeometry:u,releaseStatesOfProgram:j,initAttributes:E,enableAttribute:a,disableUnusedAttributes:T}}function y0(i,A,e){let t;function D(w){t=w}function s(w,g){i.drawArrays(t,w,g),e.update(g,t,1)}function C(w,g,n){n!==0&&(i.drawArraysInstanced(t,w,g,n),e.update(g,t,n))}function P(w,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,w,0,g,0,n);let o=0;for(let M=0;M<n;M++)o+=g[M];e.update(o,t,1)}function B(w,g,n,I){if(n===0)return;let o=A.get("WEBGL_multi_draw");if(o===null)for(let M=0;M<w.length;M++)C(w[M],g[M],I[M]);else{o.multiDrawArraysInstancedWEBGL(t,w,0,g,0,I,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*I[E];e.update(M,t,1)}}this.setMode=D,this.render=s,this.renderInstances=C,this.renderMultiDraw=P,this.renderMultiDrawInstances=B}function Y0(i,A,e,t){let D;function s(){if(D!==void 0)return D;if(A.has("EXT_texture_filter_anisotropic")===!0){let j=A.get("EXT_texture_filter_anisotropic");D=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else D=0;return D}function C(j){return!(j!==Vt&&t.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function P(j){let O=j===xt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(j!==ID&&t.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==oD&&!O)}function B(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=e.precision!==void 0?e.precision:"highp",g=B(w);g!==w&&(console.warn("THREE.WebGLRenderer:",w,"not supported, using",g,"instead."),w=g);let n=e.logarithmicDepthBuffer===!0,I=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),o=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),a=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),h=M>0,u=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:B,textureFormatReadable:C,textureTypeReadable:P,precision:w,logarithmicDepthBuffer:n,reverseDepthBuffer:I,maxTextures:o,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:T,maxVaryings:z,maxFragmentUniforms:c,vertexTextures:h,maxSamples:u}}function b0(i){let A=this,e=null,t=0,D=!1,s=!1,C=new ND,P=new he,B={value:null,needsUpdate:!1};this.uniform=B,this.numPlanes=0,this.numIntersection=0,this.init=function(n,I){let o=n.length!==0||I||t!==0||D;return D=I,t=n.length,o},this.beginShadows=function(){s=!0,g(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(n,I){e=g(n,I,0)},this.setState=function(n,I,o){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=i.get(n);if(!D||M===null||M.length===0||s&&!a)s?g(null):w();else{let T=s?0:t,z=T*4,c=r.clippingState||null;B.value=c,c=g(M,I,z,o);for(let h=0;h!==z;++h)c[h]=e[h];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=T}};function w(){B.value!==e&&(B.value=e,B.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function g(n,I,o,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=B.value,M!==!0||a===null){let r=o+E*4,T=I.matrixWorldInverse;P.getNormalMatrix(T),(a===null||a.length<r)&&(a=new Float32Array(r));for(let z=0,c=o;z!==E;++z,c+=4)C.copy(n[z]).applyMatrix4(T,P),C.normal.toArray(a,c),a[c+3]=C.constant}B.value=a,B.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function R0(i){let A=new WeakMap;function e(C,P){return P===xw?C.mapping=Is:P===yw&&(C.mapping=os),C}function t(C){if(C&&C.isTexture){let P=C.mapping;if(P===xw||P===yw)if(A.has(C)){let B=A.get(C).texture;return e(B,C.mapping)}else{let B=C.image;if(B&&B.height>0){let w=new tw(B.height);return w.fromEquirectangularTexture(i,C),A.set(C,w),C.addEventListener("dispose",D),e(w.texture,C.mapping)}else return null}}return C}function D(C){let P=C.target;P.removeEventListener("dispose",D);let B=A.get(P);B!==void 0&&(A.delete(P),B.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var rC=4,EM=[.125,.215,.35,.446,.526,.582],Ts=20,oI=new wi,zM=new VA,rI=null,MI=0,aI=0,cI=!1,zs=(1+Math.sqrt(5))/2,oC=1/zs,TM=[new R(-zs,oC,0),new R(zs,oC,0),new R(-oC,0,zs),new R(oC,0,zs),new R(0,zs,-oC),new R(0,zs,oC),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],aC=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,D=100){rI=this._renderer.getRenderTarget(),MI=this._renderer.getActiveCubeFace(),aI=this._renderer.getActiveMipmapLevel(),cI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,D,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(rI,MI,aI),this._renderer.xr.enabled=cI,A.scissorTest=!1,Qg(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Is||A.mapping===os?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),rI=this._renderer.getRenderTarget(),MI=this._renderer.getActiveCubeFace(),aI=this._renderer.getActiveMipmapLevel(),cI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:kt,minFilter:kt,generateMipmaps:!1,type:xt,format:Vt,colorSpace:Lt,depthBuffer:!1},D=QM(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=QM(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(s)),this._blurMaterial=F0(s,A,e)}return D}_compileMaterial(A){let e=new f(this._lodPlanes[0],A);this._renderer.compile(e,oI)}_sceneToCubeUV(A,e,t,D){let P=new Qt(90,1,e,t),B=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,I=g.toneMapping;g.getClearColor(zM),g.toneMapping=Ii,g.autoClear=!1;let o=new _e({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),M=new f(new Ce,o),E=!1,a=A.background;a?a.isColor&&(o.color.copy(a),A.background=null,E=!0):(o.color.copy(zM),E=!0);for(let r=0;r<6;r++){let T=r%3;T===0?(P.up.set(0,B[r],0),P.lookAt(w[r],0,0)):T===1?(P.up.set(0,0,B[r]),P.lookAt(0,w[r],0)):(P.up.set(0,B[r],0),P.lookAt(0,0,w[r]));let z=this._cubeSize;Qg(D,T*z,r>2?z:0,z,z),g.setRenderTarget(D),E&&g.render(M,P),g.render(A,P)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=I,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let t=this._renderer,D=A.mapping===Is||A.mapping===os;D?(this._cubemapMaterial===null&&(this._cubemapMaterial=lM()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jM());let s=D?this._cubemapMaterial:this._equirectMaterial,C=new f(this._lodPlanes[0],s),P=s.uniforms;P.envMap.value=A;let B=this._cubeSize;Qg(e,0,0,3*B,2*B),t.setRenderTarget(e),t.render(C,oI)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let D=this._lodPlanes.length;for(let s=1;s<D;s++){let C=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),P=TM[(D-s-1)%TM.length];this._blur(A,s-1,s,C,P)}e.autoClear=t}_blur(A,e,t,D,s){let C=this._pingPongRenderTarget;this._halfBlur(A,C,e,t,D,"latitudinal",s),this._halfBlur(C,A,t,t,D,"longitudinal",s)}_halfBlur(A,e,t,D,s,C,P){let B=this._renderer,w=this._blurMaterial;C!=="latitudinal"&&C!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new f(this._lodPlanes[D],w),I=w.uniforms,o=this._sizeLods[t]-1,M=isFinite(s)?Math.PI/(2*o):2*Math.PI/(2*Ts-1),E=s/M,a=isFinite(s)?1+Math.floor(g*E):Ts;a>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${Ts}`);let r=[],T=0;for(let j=0;j<Ts;++j){let O=j/E,v=Math.exp(-O*O/2);r.push(v),j===0?T+=v:j<a&&(T+=2*v)}for(let j=0;j<r.length;j++)r[j]=r[j]/T;I.envMap.value=A.texture,I.samples.value=a,I.weights.value=r,I.latitudinal.value=C==="latitudinal",P&&(I.poleAxis.value=P);let{_lodMax:z}=this;I.dTheta.value=M,I.mipInt.value=z-t;let c=this._sizeLods[D],h=3*c*(D>z-rC?D-z+rC:0),u=4*(this._cubeSize-c);Qg(e,h,u,3*c,2*c),B.setRenderTarget(e),B.render(n,oI)}};function p0(i){let A=[],e=[],t=[],D=i,s=i-rC+1+EM.length;for(let C=0;C<s;C++){let P=Math.pow(2,D);e.push(P);let B=1/P;C>i-rC?B=EM[C-i+rC-1]:C===0&&(B=0),t.push(B);let w=1/(P-2),g=-w,n=1+w,I=[g,g,n,g,n,n,g,g,n,n,g,n],o=6,M=6,E=3,a=2,r=1,T=new Float32Array(E*M*o),z=new Float32Array(a*M*o),c=new Float32Array(r*M*o);for(let u=0;u<o;u++){let j=u%3*2/3-1,O=u>2?0:-1,v=[j,O,0,j+2/3,O,0,j+2/3,O+1,0,j,O,0,j+2/3,O+1,0,j,O+1,0];T.set(v,E*M*u),z.set(I,a*M*u);let Q=[u,u,u,u,u,u];c.set(Q,r*M*u)}let h=new tt;h.setAttribute("position",new At(T,E)),h.setAttribute("uv",new At(z,a)),h.setAttribute("faceIndex",new At(c,r)),A.push(h),D>rC&&D--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function QM(i,A,e){let t=new Et(i,A,e);return t.texture.mapping=yP,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Qg(i,A,e,t,D){i.viewport.set(A,e,t,D),i.scissor.set(A,e,t,D)}function F0(i,A,e){let t=new Float32Array(Ts),D=new R(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:D}},vertexShader:OI(),fragmentShader:`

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
		`,blending:vt,depthTest:!1,depthWrite:!1})}function jM(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:OI(),fragmentShader:`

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
		`,blending:vt,depthTest:!1,depthWrite:!1})}function lM(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:OI(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vt,depthTest:!1,depthWrite:!1})}function OI(){return`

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
	`}function S0(i){let A=new WeakMap,e=null;function t(P){if(P&&P.isTexture){let B=P.mapping,w=B===xw||B===yw,g=B===Is||B===os;if(w||g){let n=A.get(P),I=n!==void 0?n.texture.pmremVersion:0;if(P.isRenderTargetTexture&&P.pmremVersion!==I)return e===null&&(e=new aC(i)),n=w?e.fromEquirectangular(P,n):e.fromCubemap(P,n),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),n.texture;if(n!==void 0)return n.texture;{let o=P.image;return w&&o&&o.height>0||g&&o&&D(o)?(e===null&&(e=new aC(i)),n=w?e.fromEquirectangular(P):e.fromCubemap(P),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),P.addEventListener("dispose",s),n.texture):null}}}return P}function D(P){let B=0,w=6;for(let g=0;g<w;g++)P[g]!==void 0&&B++;return B===w}function s(P){let B=P.target;B.removeEventListener("dispose",s);let w=A.get(B);w!==void 0&&(A.delete(B),w.dispose())}function C(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:C}}function k0(i){let A={};function e(t){if(A[t]!==void 0)return A[t];let D;switch(t){case"WEBGL_depth_texture":D=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":D=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":D=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":D=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:D=i.getExtension(t)}return A[t]=D,D}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let D=e(t);return D===null&&Ms("THREE.WebGLRenderer: "+t+" extension not supported."),D}}}function H0(i,A,e,t){let D={},s=new WeakMap;function C(n){let I=n.target;I.index!==null&&A.remove(I.index);for(let M in I.attributes)A.remove(I.attributes[M]);I.removeEventListener("dispose",C),delete D[I.id];let o=s.get(I);o&&(A.remove(o),s.delete(I)),t.releaseStatesOfGeometry(I),I.isInstancedBufferGeometry===!0&&delete I._maxInstanceCount,e.memory.geometries--}function P(n,I){return D[I.id]===!0||(I.addEventListener("dispose",C),D[I.id]=!0,e.memory.geometries++),I}function B(n){let I=n.attributes;for(let o in I)A.update(I[o],i.ARRAY_BUFFER)}function w(n){let I=[],o=n.index,M=n.attributes.position,E=0;if(o!==null){let T=o.array;E=o.version;for(let z=0,c=T.length;z<c;z+=3){let h=T[z+0],u=T[z+1],j=T[z+2];I.push(h,u,u,j,j,h)}}else if(M!==void 0){let T=M.array;E=M.version;for(let z=0,c=T.length/3-1;z<c;z+=3){let h=z+0,u=z+1,j=z+2;I.push(h,u,u,j,j,h)}}else return;let a=new(PI(I)?iP:DP)(I,1);a.version=E;let r=s.get(n);r&&A.remove(r),s.set(n,a)}function g(n){let I=s.get(n);if(I){let o=n.index;o!==null&&I.version<o.version&&w(n)}else w(n);return s.get(n)}return{get:P,update:B,getWireframeAttribute:g}}function V0(i,A,e){let t;function D(I){t=I}let s,C;function P(I){s=I.type,C=I.bytesPerElement}function B(I,o){i.drawElements(t,o,s,I*C),e.update(o,t,1)}function w(I,o,M){M!==0&&(i.drawElementsInstanced(t,o,s,I*C,M),e.update(o,t,M))}function g(I,o,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,o,0,s,I,0,M);let a=0;for(let r=0;r<M;r++)a+=o[r];e.update(a,t,1)}function n(I,o,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<I.length;r++)w(I[r]/C,o[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(t,o,0,s,I,0,E,0,M);let r=0;for(let T=0;T<M;T++)r+=o[T]*E[T];e.update(r,t,1)}}this.setMode=D,this.setIndex=P,this.render=B,this.renderInstances=w,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function Z0(i){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,C,P){switch(e.calls++,C){case i.TRIANGLES:e.triangles+=P*(s/3);break;case i.LINES:e.lines+=P*(s/2);break;case i.LINE_STRIP:e.lines+=P*(s-1);break;case i.LINE_LOOP:e.lines+=P*s;break;case i.POINTS:e.points+=P*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",C);break}}function D(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:D,update:t}}function J0(i,A,e){let t=new WeakMap,D=new Xe;function s(C,P,B){let w=C.morphTargetInfluences,g=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,n=g!==void 0?g.length:0,I=t.get(P);if(I===void 0||I.count!==n){let v=function(){j.dispose(),t.delete(P),P.removeEventListener("dispose",v)};I!==void 0&&I.texture.dispose();let o=P.morphAttributes.position!==void 0,M=P.morphAttributes.normal!==void 0,E=P.morphAttributes.color!==void 0,a=P.morphAttributes.position||[],r=P.morphAttributes.normal||[],T=P.morphAttributes.color||[],z=0;o===!0&&(z=1),M===!0&&(z=2),E===!0&&(z=3);let c=P.attributes.position.count*z,h=1;c>A.maxTextureSize&&(h=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let u=new Float32Array(c*h*4*n),j=new tP(u,c,h,n);j.type=oD,j.needsUpdate=!0;let O=z*4;for(let Q=0;Q<n;Q++){let Y=a[Q],q=r[Q],tA=T[Q],DA=c*h*4*Q;for(let nA=0;nA<Y.count;nA++){let PA=nA*O;o===!0&&(D.fromBufferAttribute(Y,nA),u[DA+PA+0]=D.x,u[DA+PA+1]=D.y,u[DA+PA+2]=D.z,u[DA+PA+3]=0),M===!0&&(D.fromBufferAttribute(q,nA),u[DA+PA+4]=D.x,u[DA+PA+5]=D.y,u[DA+PA+6]=D.z,u[DA+PA+7]=0),E===!0&&(D.fromBufferAttribute(tA,nA),u[DA+PA+8]=D.x,u[DA+PA+9]=D.y,u[DA+PA+10]=D.z,u[DA+PA+11]=tA.itemSize===4?D.w:1)}}I={count:n,texture:j,size:new jA(c,h)},t.set(P,I),P.addEventListener("dispose",v)}if(C.isInstancedMesh===!0&&C.morphTexture!==null)B.getUniforms().setValue(i,"morphTexture",C.morphTexture,e);else{let o=0;for(let E=0;E<w.length;E++)o+=w[E];let M=P.morphTargetsRelative?1:1-o;B.getUniforms().setValue(i,"morphTargetBaseInfluence",M),B.getUniforms().setValue(i,"morphTargetInfluences",w)}B.getUniforms().setValue(i,"morphTargetsTexture",I.texture,e),B.getUniforms().setValue(i,"morphTargetsTextureSize",I.size)}return{update:s}}function K0(i,A,e,t){let D=new WeakMap;function s(B){let w=t.render.frame,g=B.geometry,n=A.get(B,g);if(D.get(n)!==w&&(A.update(n),D.set(n,w)),B.isInstancedMesh&&(B.hasEventListener("dispose",P)===!1&&B.addEventListener("dispose",P),D.get(B)!==w&&(e.update(B.instanceMatrix,i.ARRAY_BUFFER),B.instanceColor!==null&&e.update(B.instanceColor,i.ARRAY_BUFFER),D.set(B,w))),B.isSkinnedMesh){let I=B.skeleton;D.get(I)!==w&&(I.update(),D.set(I,w))}return n}function C(){D=new WeakMap}function P(B){let w=B.target;w.removeEventListener("dispose",P),e.remove(w.instanceMatrix),w.instanceColor!==null&&e.remove(w.instanceColor)}return{update:s,dispose:C}}var SM=new ut,vM=new ss(1,1),kM=new tP,HM=new Aw,VM=new CP,dM=[],uM=[],OM=new Float32Array(16),hM=new Float32Array(9),fM=new Float32Array(4);function cC(i,A,e){let t=i[0];if(t<=0||t>0)return i;let D=A*e,s=dM[D];if(s===void 0&&(s=new Float32Array(D),dM[D]=s),A!==0){t.toArray(s,0);for(let C=1,P=0;C!==A;++C)P+=e,i[C].toArray(s,P)}return s}function ht(i,A){if(i.length!==A.length)return!1;for(let e=0,t=i.length;e<t;e++)if(i[e]!==A[e])return!1;return!0}function ft(i,A){for(let e=0,t=A.length;e<t;e++)i[e]=A[e]}function vg(i,A){let e=uM[A];e===void 0&&(e=new Int32Array(A),uM[A]=e);for(let t=0;t!==A;++t)e[t]=i.allocateTextureUnit();return e}function X0(i,A){let e=this.cache;e[0]!==A&&(i.uniform1f(this.addr,A),e[0]=A)}function W0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2fv(this.addr,A),ft(e,A)}}function q0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(ht(e,A))return;i.uniform3fv(this.addr,A),ft(e,A)}}function _0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4fv(this.addr,A),ft(e,A)}}function $0(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix2fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;fM.set(t),i.uniformMatrix2fv(this.addr,!1,fM),ft(e,t)}}function AT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix3fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;hM.set(t),i.uniformMatrix3fv(this.addr,!1,hM),ft(e,t)}}function eT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix4fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;OM.set(t),i.uniformMatrix4fv(this.addr,!1,OM),ft(e,t)}}function tT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1i(this.addr,A),e[0]=A)}function DT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2iv(this.addr,A),ft(e,A)}}function iT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(ht(e,A))return;i.uniform3iv(this.addr,A),ft(e,A)}}function sT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4iv(this.addr,A),ft(e,A)}}function CT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1ui(this.addr,A),e[0]=A)}function PT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2uiv(this.addr,A),ft(e,A)}}function BT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(ht(e,A))return;i.uniform3uiv(this.addr,A),ft(e,A)}}function wT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4uiv(this.addr,A),ft(e,A)}}function gT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D);let s;this.type===i.SAMPLER_2D_SHADOW?(vM.compareFunction=DI,s=vM):s=SM,e.setTexture2D(A||s,D)}function nT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture3D(A||HM,D)}function IT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTextureCube(A||VM,D)}function oT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture2DArray(A||kM,D)}function rT(i){switch(i){case 5126:return X0;case 35664:return W0;case 35665:return q0;case 35666:return _0;case 35674:return $0;case 35675:return AT;case 35676:return eT;case 5124:case 35670:return tT;case 35667:case 35671:return DT;case 35668:case 35672:return iT;case 35669:case 35673:return sT;case 5125:return CT;case 36294:return PT;case 36295:return BT;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return nT;case 35680:case 36300:case 36308:case 36293:return IT;case 36289:case 36303:case 36311:case 36292:return oT}}function MT(i,A){i.uniform1fv(this.addr,A)}function aT(i,A){let e=cC(A,this.size,2);i.uniform2fv(this.addr,e)}function cT(i,A){let e=cC(A,this.size,3);i.uniform3fv(this.addr,e)}function ET(i,A){let e=cC(A,this.size,4);i.uniform4fv(this.addr,e)}function zT(i,A){let e=cC(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function TT(i,A){let e=cC(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function QT(i,A){let e=cC(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jT(i,A){i.uniform1iv(this.addr,A)}function lT(i,A){i.uniform2iv(this.addr,A)}function vT(i,A){i.uniform3iv(this.addr,A)}function dT(i,A){i.uniform4iv(this.addr,A)}function uT(i,A){i.uniform1uiv(this.addr,A)}function OT(i,A){i.uniform2uiv(this.addr,A)}function hT(i,A){i.uniform3uiv(this.addr,A)}function fT(i,A){i.uniform4uiv(this.addr,A)}function UT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture2D(A[C]||SM,s[C])}function GT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture3D(A[C]||HM,s[C])}function mT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTextureCube(A[C]||VM,s[C])}function LT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture2DArray(A[C]||kM,s[C])}function NT(i){switch(i){case 5126:return MT;case 35664:return aT;case 35665:return cT;case 35666:return ET;case 35674:return zT;case 35675:return TT;case 35676:return QT;case 5124:case 35670:return jT;case 35667:case 35671:return lT;case 35668:case 35672:return vT;case 35669:case 35673:return dT;case 5125:return uT;case 36294:return OT;case 36295:return hT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return LT}}var zI=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=rT(e.type)}},TI=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=NT(e.type)}},QI=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let D=this.seq;for(let s=0,C=D.length;s!==C;++s){let P=D[s];P.setValue(A,e[P.id],t)}}},EI=/(\w+)(\])?(\[|\.)?/g;function UM(i,A){i.seq.push(A),i.map[A.id]=A}function xT(i,A,e){let t=i.name,D=t.length;for(EI.lastIndex=0;;){let s=EI.exec(t),C=EI.lastIndex,P=s[1],B=s[2]==="]",w=s[3];if(B&&(P=P|0),w===void 0||w==="["&&C+2===D){UM(e,w===void 0?new zI(P,i,A):new TI(P,i,A));break}else{let n=e.map[P];n===void 0&&(n=new QI(P),UM(e,n)),e=n}}}var MC=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let D=0;D<t;++D){let s=A.getActiveUniform(e,D),C=A.getUniformLocation(e,s.name);xT(s,C,this)}}setValue(A,e,t,D){let s=this.map[e];s!==void 0&&s.setValue(A,t,D)}setOptional(A,e,t){let D=e[t];D!==void 0&&this.setValue(A,t,D)}static upload(A,e,t,D){for(let s=0,C=e.length;s!==C;++s){let P=e[s],B=t[P.id];B.needsUpdate!==!1&&P.setValue(A,B.value,D)}}static seqWithValue(A,e){let t=[];for(let D=0,s=A.length;D!==s;++D){let C=A[D];C.id in e&&t.push(C)}return t}};function GM(i,A,e){let t=i.createShader(A);return i.shaderSource(t,e),i.compileShader(t),t}var yT=37297,YT=0;function bT(i,A){let e=i.split(`
`),t=[],D=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let C=D;C<s;C++){let P=C+1;t.push(`${P===A?">":" "} ${P}: ${e[C]}`)}return t.join(`
`)}var mM=new he;function RT(i){Re._getMatrix(mM,Re.workingColorSpace,i);let A=`mat3( ${mM.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case $C:return[A,"LinearTransferOETF"];case qe:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function LM(i,A,e){let t=i.getShaderParameter(A,i.COMPILE_STATUS),D=i.getShaderInfoLog(A).trim();if(t&&D==="")return"";let s=/ERROR: 0:(\d+)/.exec(D);if(s){let C=parseInt(s[1]);return e.toUpperCase()+`

`+D+`

`+bT(i.getShaderSource(A),C)}else return D}function pT(i,A){let e=RT(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function FT(i,A){let e;switch(A){case Uw:e="Linear";break;case Gw:e="Reinhard";break;case mw:e="Cineon";break;case wC:e="ACESFilmic";break;case Lw:e="AgX";break;case Nw:e="Neutral";break;case Vr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jg=new R;function ST(){Re.getLuminanceCoefficients(jg);let i=jg.x.toFixed(4),A=jg.y.toFixed(4),e=jg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kP).join(`
`)}function HT(i){let A=[];for(let e in i){let t=i[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function VT(i,A){let e={},t=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let D=0;D<t;D++){let s=i.getActiveAttrib(A,D),C=s.name,P=1;s.type===i.FLOAT_MAT2&&(P=2),s.type===i.FLOAT_MAT3&&(P=3),s.type===i.FLOAT_MAT4&&(P=4),e[C]={type:s.type,location:i.getAttribLocation(A,C),locationSize:P}}return e}function kP(i){return i!==""}function NM(i,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function xM(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var ZT=/^[ \t]*#include +<([\w\d./]+)>/gm;function jI(i){return i.replace(ZT,KT)}var JT=new Map;function KT(i,A){let e=Ye[A];if(e===void 0){let t=JT.get(A);if(t!==void 0)e=Ye[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return jI(e)}var XT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yM(i){return i.replace(XT,WT)}function WT(i,A,e,t){let D="";for(let s=parseInt(A);s<parseInt(e);s++)D+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return D}function YM(i){let A=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?A+=`
#define HIGH_PRECISION`:i.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function qT(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sn?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qw?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===FD&&(A="SHADOWMAP_TYPE_VSM"),A}function _T(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case os:A="ENVMAP_TYPE_CUBE";break;case yP:A="ENVMAP_TYPE_CUBE_UV";break}return A}function $T(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===os&&(A="ENVMAP_MODE_REFRACTION"),A}function AQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vn:A="ENVMAP_BLENDING_MULTIPLY";break;case kr:A="ENVMAP_BLENDING_MIX";break;case Hr:A="ENVMAP_BLENDING_ADD";break}return A}function eQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function tQ(i,A,e,t){let D=i.getContext(),s=e.defines,C=e.vertexShader,P=e.fragmentShader,B=qT(e),w=_T(e),g=$T(e),n=AQ(e),I=eQ(e),o=kT(e),M=HT(s),E=D.createProgram(),a,r,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(kP).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(kP).join(`
`),r.length>0&&(r+=`
`)):(a=[YM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.
