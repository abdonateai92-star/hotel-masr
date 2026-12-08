var Or=0,Fn=1,hr=2;var Sn=1,QB=2,SD=3,hD=0,Gt=1,Je=2,vt=0,qi=1,oi=2,kn=3,Hn=4,jB=5,DD=100,fr=101,Ur=102,Gr=103,mr=104,ns=200,Lr=201,Nr=202,xr=203,Xw=204,Ww=205,NP=206,yr=207,xP=208,Rr=209,br=210,Yr=211,pr=212,Fr=213,Sr=214,lB=0,vB=1,dB=2,_i=3,uB=4,OB=5,hB=6,fB=7,Vn=0,kr=1,Hr=2,Ii=0,UB=1,GB=2,mB=3,gC=4,Vr=5,LB=6,NB=7,Un="attached",Zr="detached",Zn=300,os=301,Is=302,xB=303,yB=304,yP=306,Bt=1e3,yD=1001,Ws=1002,lt=1003,RB=1004;var rs=1005;var Ht=1006,nC=1007;var GD=1008;var ID=1009,Jn=1010,Kn=1011,oC=1012,bB=1013,mi=1014,rD=1015,xt=1016,YB=1017,pB=1018,ri=1020,Xn=35902,Wn=1021,qn=1022,Zt=1023,_n=1024,$n=1025,Wi=1026,ii=1027,FB=1028,SB=1029,Ao=1030,kB=1031;var HB=1033,RP=33776,bP=33777,YP=33778,pP=33779,VB=35840,ZB=35841,JB=35842,KB=35843,XB=36196,WB=37492,qB=37496,_B=37808,$B=37809,Ag=37810,eg=37811,tg=37812,Dg=37813,ig=37814,sg=37815,Cg=37816,Pg=37817,wg=37818,Bg=37819,gg=37820,ng=37821,FP=36492,og=36494,Ig=36495,eo=36283,rg=36284,Mg=36285,ag=36286,Jr=2200,Kr=2201,Xr=2202,$i=2300,As=2301,Kw=2302,Ki=2400,Xi=2401,$C=2402,cg=2500,Wr=2501,to=0,SP=1,IC=2,qr=3200,_r=3201;var Eg=0,$r=1,Mi="",ne="srgb",Lt="srgb-linear",AP="linear",At="srgb";var Ji=7680;var Gn=519,AM=512,eM=513,tM=514,Do=515,DM=516,iM=517,sM=518,CM=519,qw=35044;var io="300 es",RD=2e3,eP=2001,bD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let D=this._listeners[A];if(D!==void 0){let s=D.indexOf(e);s!==-1&&D.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let D=t.slice(0);for(let s=0,C=D.length;s<C;s++)D[s].call(this,A);A.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xI=1234567,XC=Math.PI/180,es=180/Math.PI;function oD(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[A&255]+bt[A>>8&255]+"-"+bt[A>>16&15|64]+bt[A>>24&255]+"-"+bt[e&63|128]+bt[e>>8&255]+"-"+bt[e>>16&255]+bt[e>>24&255]+bt[t&255]+bt[t>>8&255]+bt[t>>16&255]+bt[t>>24&255]).toLowerCase()}function ye(i,A,e){return Math.max(A,Math.min(e,i))}function so(i,A){return(i%A+A)%A}function fa(i,A,e,t,D){return t+(i-A)*(D-t)/(e-A)}function Ua(i,A,e){return i!==A?(e-i)/(A-i):0}function WC(i,A,e){return(1-e)*i+e*A}function Ga(i,A,e,t){return WC(i,A,1-Math.exp(-e*t))}function ma(i,A=1){return A-Math.abs(so(i,A*2)-A)}function La(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*(3-2*i))}function Na(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*i*(i*(i*6-15)+10))}function xa(i,A){return i+Math.floor(Math.random()*(A-i+1))}function ya(i,A){return i+Math.random()*(A-i)}function Ra(i){return i*(.5-Math.random())}function ba(i){i!==void 0&&(xI=i);let A=xI+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ya(i){return i*XC}function pa(i){return i*es}function Fa(i){return(i&i-1)===0&&i!==0}function Sa(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ka(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ha(i,A,e,t,D){let s=Math.cos,C=Math.sin,P=s(e/2),w=C(e/2),B=s((A+t)/2),g=C((A+t)/2),n=s((A-t)/2),o=C((A-t)/2),I=s((t-A)/2),M=C((t-A)/2);switch(D){case"XYX":i.set(P*g,w*n,w*o,P*B);break;case"YZY":i.set(w*o,P*g,w*n,P*B);break;case"ZXZ":i.set(w*n,w*o,P*g,P*B);break;case"XZX":i.set(P*g,w*M,w*I,P*B);break;case"YXY":i.set(w*I,P*g,w*M,P*B);break;case"ZYZ":i.set(w*M,w*I,P*g,P*B);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+D)}}function OD(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Co={DEG2RAD:XC,RAD2DEG:es,generateUUID:oD,clamp:ye,euclideanModulo:so,mapLinear:fa,inverseLerp:Ua,lerp:WC,damp:Ga,pingpong:ma,smoothstep:La,smootherstep:Na,randInt:xa,randFloat:ya,randFloatSpread:Ra,seededRandom:ba,degToRad:Ya,radToDeg:pa,isPowerOfTwo:Fa,ceilPowerOfTwo:Sa,floorPowerOfTwo:ka,setQuaternionFromProperEuler:Ha,normalize:st,denormalize:OD},OA=class i{constructor(A=0,e=0){i.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,D=A.elements;return this.x=D[0]*e+D[3]*t+D[6],this.y=D[1]*e+D[4]*t+D[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=ye(this.x,A.x,e.x),this.y=ye(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=ye(this.x,A,e),this.y=ye(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ye(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(ye(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),D=Math.sin(e),s=this.x-A.x,C=this.y-A.y;return this.x=s*t-C*D+A.x,this.y=s*D+C*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(A,e,t,D,s,C,P,w,B){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,D,s,C,P,w,B)}set(A,e,t,D,s,C,P,w,B){let g=this.elements;return g[0]=A,g[1]=D,g[2]=P,g[3]=e,g[4]=s,g[5]=w,g[6]=t,g[7]=C,g[8]=B,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,s=this.elements,C=t[0],P=t[3],w=t[6],B=t[1],g=t[4],n=t[7],o=t[2],I=t[5],M=t[8],E=D[0],a=D[3],r=D[6],Q=D[1],z=D[4],c=D[7],f=D[2],O=D[5],j=D[8];return s[0]=C*E+P*Q+w*f,s[3]=C*a+P*z+w*O,s[6]=C*r+P*c+w*j,s[1]=B*E+g*Q+n*f,s[4]=B*a+g*z+n*O,s[7]=B*r+g*c+n*j,s[2]=o*E+I*Q+M*f,s[5]=o*a+I*z+M*O,s[8]=o*r+I*c+M*j,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8];return e*C*g-e*P*B-t*s*g+t*P*w+D*s*B-D*C*w}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8],n=g*C-P*B,o=P*w-g*s,I=B*s-C*w,M=e*n+t*o+D*I;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(D*B-g*t)*E,A[2]=(P*t-D*C)*E,A[3]=o*E,A[4]=(g*e-D*w)*E,A[5]=(D*s-P*e)*E,A[6]=I*E,A[7]=(t*w-B*e)*E,A[8]=(C*e-t*s)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,D,s,C,P){let w=Math.cos(s),B=Math.sin(s);return this.set(t*w,t*B,-t*(w*C+B*P)+C+A,-D*B,D*w,-D*(-B*C+w*P)+P+e,0,0,1),this}scale(A,e){return this.premultiply(An.makeScale(A,e)),this}rotate(A){return this.premultiply(An.makeRotation(-A)),this}translate(A,e){return this.premultiply(An.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<9;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},An=new he;function Po(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function PM(){let i=qs("canvas");return i.style.display="block",i}var yI={};function Ms(i){i in yI||(yI[i]=!0,console.warn(i))}function wM(i,A,e){return new Promise(function(t,D){function s(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:D();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function BM(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function gM(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var RI=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bI=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Va(){let i={enabled:!0,workingColorSpace:Lt,spaces:{},convert:function(D,s,C){return this.enabled===!1||s===C||!s||!C||(this.spaces[s].transfer===At&&(D.r=Di(D.r),D.g=Di(D.g),D.b=Di(D.b)),this.spaces[s].primaries!==this.spaces[C].primaries&&(D.applyMatrix3(this.spaces[s].toXYZ),D.applyMatrix3(this.spaces[C].fromXYZ)),this.spaces[C].transfer===At&&(D.r=Ks(D.r),D.g=Ks(D.g),D.b=Ks(D.b))),D},fromWorkingColorSpace:function(D,s){return this.convert(D,this.workingColorSpace,s)},toWorkingColorSpace:function(D,s){return this.convert(D,s,this.workingColorSpace)},getPrimaries:function(D){return this.spaces[D].primaries},getTransfer:function(D){return D===Mi?AP:this.spaces[D].transfer},getLuminanceCoefficients:function(D,s=this.workingColorSpace){return D.fromArray(this.spaces[s].luminanceCoefficients)},define:function(D){Object.assign(this.spaces,D)},_getMatrix:function(D,s,C){return D.copy(this.spaces[s].toXYZ).multiply(this.spaces[C].fromXYZ)},_getDrawingBufferColorSpace:function(D){return this.spaces[D].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(D=this.workingColorSpace){return this.spaces[D].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return i.define({[Lt]:{primaries:A,whitePoint:t,transfer:AP,toXYZ:RI,fromXYZ:bI,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:A,whitePoint:t,transfer:At,toXYZ:RI,fromXYZ:bI,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),i}var Ye=Va();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,_w=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{Us===void 0&&(Us=qs("canvas")),Us.width=A.width,Us.height=A.height;let t=Us.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=qs("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let D=t.getImageData(0,0,A.width,A.height),s=D.data;for(let C=0;C<s.length;C++)s[C]=Di(s[C]/255)*255;return t.putImageData(D,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(Di(e[t]/255)*255):e[t]=Di(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Za=0,tP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Za++}),this.uuid=oD(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},D=this.data;if(D!==null){let s;if(Array.isArray(D)){s=[];for(let C=0,P=D.length;C<P;C++)D[C].isDataTexture?s.push(en(D[C].image)):s.push(en(D[C]))}else s=en(D);t.url=s}return e||(A.images[this.uuid]=t),t}};function en(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_w.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ja=0,ut=class i extends bD{constructor(A=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,t=yD,D=yD,s=Ht,C=GD,P=Zt,w=ID,B=i.DEFAULT_ANISOTROPY,g=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ja++}),this.uuid=oD(),this.name="",this.source=new tP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=D,this.magFilter=s,this.minFilter=C,this.anisotropy=B,this.format=P,this.internalFormat=null,this.type=w,this.offset=new OA(0,0),this.repeat=new OA(1,1),this.center=new OA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Zn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Bt:A.x=A.x-Math.floor(A.x);break;case yD:A.x=A.x<0?0:1;break;case Ws:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Bt:A.y=A.y-Math.floor(A.y);break;case yD:A.y=A.y<0?0:1;break;case Ws:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ut.DEFAULT_IMAGE=null;ut.DEFAULT_MAPPING=Zn;ut.DEFAULT_ANISOTROPY=1;var qe=class i{constructor(A=0,e=0,t=0,D=1){i.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=D}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,D){return this.x=A,this.y=e,this.z=t,this.w=D,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,s=this.w,C=A.elements;return this.x=C[0]*e+C[4]*t+C[8]*D+C[12]*s,this.y=C[1]*e+C[5]*t+C[9]*D+C[13]*s,this.z=C[2]*e+C[6]*t+C[10]*D+C[14]*s,this.w=C[3]*e+C[7]*t+C[11]*D+C[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,D,s,w=A.elements,B=w[0],g=w[4],n=w[8],o=w[1],I=w[5],M=w[9],E=w[2],a=w[6],r=w[10];if(Math.abs(g-o)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+o)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(B+I+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(B+1)/2,c=(I+1)/2,f=(r+1)/2,O=(g+o)/4,j=(n+E)/4,U=(M+a)/4;return z>c&&z>f?z<.01?(t=0,D=.707106781,s=.707106781):(t=Math.sqrt(z),D=O/t,s=j/t):c>f?c<.01?(t=.707106781,D=0,s=.707106781):(D=Math.sqrt(c),t=O/D,s=U/D):f<.01?(t=.707106781,D=.707106781,s=0):(s=Math.sqrt(f),t=j/s,D=U/s),this.set(t,D,s,e),this}let Q=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(o-g)*(o-g));return Math.abs(Q)<.001&&(Q=1),this.x=(a-M)/Q,this.y=(n-E)/Q,this.z=(o-g)/Q,this.w=Math.acos((B+I+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=ye(this.x,A.x,e.x),this.y=ye(this.y,A.y,e.y),this.z=ye(this.z,A.z,e.z),this.w=ye(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=ye(this.x,A,e),this.y=ye(this.y,A,e),this.z=ye(this.z,A,e),this.w=ye(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ye(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$w=class extends bD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new qe(0,0,A,e),this.scissorTest=!1,this.viewport=new qe(0,0,A,e);let D={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new ut(D,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let C=t.count;for(let P=0;P<C;P++)this.textures[P]=s.clone(),this.textures[P].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let D=0,s=this.textures.length;D<s;D++)this.textures[D].image.width=A,this.textures[D].image.height=e,this.textures[D].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,D=A.textures.length;t<D;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new tP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends $w{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},DP=class extends ut{constructor(A=null,e=1,t=1,D=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=lt,this.minFilter=lt,this.wrapR=yD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var AB=class extends ut{constructor(A=null,e=1,t=1,D=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=lt,this.minFilter=lt,this.wrapR=yD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(A=0,e=0,t=0,D=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=D}static slerpFlat(A,e,t,D,s,C,P){let w=t[D+0],B=t[D+1],g=t[D+2],n=t[D+3],o=s[C+0],I=s[C+1],M=s[C+2],E=s[C+3];if(P===0){A[e+0]=w,A[e+1]=B,A[e+2]=g,A[e+3]=n;return}if(P===1){A[e+0]=o,A[e+1]=I,A[e+2]=M,A[e+3]=E;return}if(n!==E||w!==o||B!==I||g!==M){let a=1-P,r=w*o+B*I+g*M+n*E,Q=r>=0?1:-1,z=1-r*r;if(z>Number.EPSILON){let f=Math.sqrt(z),O=Math.atan2(f,r*Q);a=Math.sin(a*O)/f,P=Math.sin(P*O)/f}let c=P*Q;if(w=w*a+o*c,B=B*a+I*c,g=g*a+M*c,n=n*a+E*c,a===1-P){let f=1/Math.sqrt(w*w+B*B+g*g+n*n);w*=f,B*=f,g*=f,n*=f}}A[e]=w,A[e+1]=B,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,t,D,s,C){let P=t[D],w=t[D+1],B=t[D+2],g=t[D+3],n=s[C],o=s[C+1],I=s[C+2],M=s[C+3];return A[e]=P*M+g*n+w*I-B*o,A[e+1]=w*M+g*o+B*n-P*I,A[e+2]=B*M+g*I+P*o-w*n,A[e+3]=g*M-P*n-w*o-B*I,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,D){return this._x=A,this._y=e,this._z=t,this._w=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,D=A._y,s=A._z,C=A._order,P=Math.cos,w=Math.sin,B=P(t/2),g=P(D/2),n=P(s/2),o=w(t/2),I=w(D/2),M=w(s/2);switch(C){case"XYZ":this._x=o*g*n+B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n-o*I*M;break;case"YXZ":this._x=o*g*n+B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n+o*I*M;break;case"ZXY":this._x=o*g*n-B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n-o*I*M;break;case"ZYX":this._x=o*g*n-B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n+o*I*M;break;case"YZX":this._x=o*g*n+B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n-o*I*M;break;case"XZY":this._x=o*g*n-B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n+o*I*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+C)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,D=Math.sin(t);return this._x=A.x*D,this._y=A.y*D,this._z=A.z*D,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],D=e[4],s=e[8],C=e[1],P=e[5],w=e[9],B=e[2],g=e[6],n=e[10],o=t+P+n;if(o>0){let I=.5/Math.sqrt(o+1);this._w=.25/I,this._x=(g-w)*I,this._y=(s-B)*I,this._z=(C-D)*I}else if(t>P&&t>n){let I=2*Math.sqrt(1+t-P-n);this._w=(g-w)/I,this._x=.25*I,this._y=(D+C)/I,this._z=(s+B)/I}else if(P>n){let I=2*Math.sqrt(1+P-t-n);this._w=(s-B)/I,this._x=(D+C)/I,this._y=.25*I,this._z=(w+g)/I}else{let I=2*Math.sqrt(1+n-t-P);this._w=(C-D)/I,this._x=(s+B)/I,this._y=(w+g)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ye(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let D=Math.min(1,e/t);return this.slerp(A,D),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,D=A._y,s=A._z,C=A._w,P=e._x,w=e._y,B=e._z,g=e._w;return this._x=t*g+C*P+D*B-s*w,this._y=D*g+C*w+s*P-t*B,this._z=s*g+C*B+t*w-D*P,this._w=C*g-t*P-D*w-s*B,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,D=this._y,s=this._z,C=this._w,P=C*A._w+t*A._x+D*A._y+s*A._z;if(P<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,P=-P):this.copy(A),P>=1)return this._w=C,this._x=t,this._y=D,this._z=s,this;let w=1-P*P;if(w<=Number.EPSILON){let I=1-e;return this._w=I*C+e*this._w,this._x=I*t+e*this._x,this._y=I*D+e*this._y,this._z=I*s+e*this._z,this.normalize(),this}let B=Math.sqrt(w),g=Math.atan2(B,P),n=Math.sin((1-e)*g)/B,o=Math.sin(e*g)/B;return this._w=C*n+this._w*o,this._x=t*n+this._x*o,this._y=D*n+this._y*o,this._z=s*n+this._z*o,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),D=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(D*Math.sin(A),D*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(A=0,e=0,t=0){i.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(YI.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(YI.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,D=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*D,this.y=s[1]*e+s[4]*t+s[7]*D,this.z=s[2]*e+s[5]*t+s[8]*D,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,s=A.elements,C=1/(s[3]*e+s[7]*t+s[11]*D+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*D+s[12])*C,this.y=(s[1]*e+s[5]*t+s[9]*D+s[13])*C,this.z=(s[2]*e+s[6]*t+s[10]*D+s[14])*C,this}applyQuaternion(A){let e=this.x,t=this.y,D=this.z,s=A.x,C=A.y,P=A.z,w=A.w,B=2*(C*D-P*t),g=2*(P*e-s*D),n=2*(s*t-C*e);return this.x=e+w*B+C*n-P*g,this.y=t+w*g+P*B-s*n,this.z=D+w*n+s*g-C*B,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,D=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*D,this.y=s[1]*e+s[5]*t+s[9]*D,this.z=s[2]*e+s[6]*t+s[10]*D,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=ye(this.x,A.x,e.x),this.y=ye(this.y,A.y,e.y),this.z=ye(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=ye(this.x,A,e),this.y=ye(this.y,A,e),this.z=ye(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(ye(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,D=A.y,s=A.z,C=e.x,P=e.y,w=e.z;return this.x=D*w-s*P,this.y=s*C-t*w,this.z=t*P-D*C,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return tn.copy(this).projectOnVector(A),this.sub(tn)}reflect(A){return this.sub(tn.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(ye(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,D=this.z-A.z;return e*e+t*t+D*D}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let D=Math.sin(e)*A;return this.x=D*Math.sin(t),this.y=Math.cos(e)*A,this.z=D*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),D=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=D,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tn=new k,YI=new jt,Nt=class{constructor(A=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(vD.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(vD.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=vD.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let C=0,P=s.count;C<P;C++)A.isMesh===!0?A.getVertexPosition(C,vD):vD.fromBufferAttribute(s,C),vD.applyMatrix4(A.matrixWorld),this.expandByPoint(vD);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ew.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Ew.copy(t.boundingBox)),Ew.applyMatrix4(A.matrixWorld),this.union(Ew)}let D=A.children;for(let s=0,C=D.length;s<C;s++)this.expandByObject(D[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,vD),vD.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(bC),zw.subVectors(this.max,bC),Gs.subVectors(A.a,bC),ms.subVectors(A.b,bC),Ls.subVectors(A.c,bC),Ti.subVectors(ms,Gs),Qi.subVectors(Ls,ms),ki.subVectors(Gs,Ls);let e=[0,-Ti.z,Ti.y,0,-Qi.z,Qi.y,0,-ki.z,ki.y,Ti.z,0,-Ti.x,Qi.z,0,-Qi.x,ki.z,0,-ki.x,-Ti.y,Ti.x,0,-Qi.y,Qi.x,0,-ki.y,ki.x,0];return!Dn(e,Gs,ms,Ls,zw)||(e=[1,0,0,0,1,0,0,0,1],!Dn(e,Gs,ms,Ls,zw))?!1:(Tw.crossVectors(Ti,Qi),e=[Tw.x,Tw.y,Tw.z],Dn(e,Gs,ms,Ls,zw))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,vD).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(vD).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(XD[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),XD[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),XD[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),XD[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),XD[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),XD[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),XD[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),XD[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(XD),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},XD=[new k,new k,new k,new k,new k,new k,new k,new k],vD=new k,Ew=new Nt,Gs=new k,ms=new k,Ls=new k,Ti=new k,Qi=new k,ki=new k,bC=new k,zw=new k,Tw=new k,Hi=new k;function Dn(i,A,e,t,D){for(let s=0,C=i.length-3;s<=C;s+=3){Hi.fromArray(i,s);let P=D.x*Math.abs(Hi.x)+D.y*Math.abs(Hi.y)+D.z*Math.abs(Hi.z),w=A.dot(Hi),B=e.dot(Hi),g=t.dot(Hi);if(Math.max(-Math.max(w,B,g),Math.min(w,B,g))>P)return!1}return!0}var Ka=new Nt,YC=new k,sn=new k,_t=class{constructor(A=new k,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):Ka.setFromPoints(A).getCenter(t);let D=0;for(let s=0,C=A.length;s<C;s++)D=Math.max(D,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(D),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;YC.subVectors(A,this.center);let e=YC.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),D=(t-this.radius)*.5;this.center.addScaledVector(YC,D/t),this.radius+=D}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(sn.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(YC.copy(A.center).add(sn)),this.expandByPoint(YC.copy(A.center).sub(sn))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},WD=new k,Cn=new k,Qw=new k,ji=new k,Pn=new k,jw=new k,wn=new k,ui=class{constructor(A=new k,e=new k(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,WD)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=WD.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(WD.copy(this.origin).addScaledVector(this.direction,e),WD.distanceToSquared(A))}distanceSqToSegment(A,e,t,D){Cn.copy(A).add(e).multiplyScalar(.5),Qw.copy(e).sub(A).normalize(),ji.copy(this.origin).sub(Cn);let s=A.distanceTo(e)*.5,C=-this.direction.dot(Qw),P=ji.dot(this.direction),w=-ji.dot(Qw),B=ji.lengthSq(),g=Math.abs(1-C*C),n,o,I,M;if(g>0)if(n=C*w-P,o=C*P-w,M=s*g,n>=0)if(o>=-M)if(o<=M){let E=1/g;n*=E,o*=E,I=n*(n+C*o+2*P)+o*(C*n+o+2*w)+B}else o=s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;else o=-s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;else o<=-M?(n=Math.max(0,-(-C*s+P)),o=n>0?-s:Math.min(Math.max(-s,-w),s),I=-n*n+o*(o+2*w)+B):o<=M?(n=0,o=Math.min(Math.max(-s,-w),s),I=o*(o+2*w)+B):(n=Math.max(0,-(C*s+P)),o=n>0?s:Math.min(Math.max(-s,-w),s),I=-n*n+o*(o+2*w)+B);else o=C>0?-s:s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;return t&&t.copy(this.origin).addScaledVector(this.direction,n),D&&D.copy(Cn).addScaledVector(Qw,o),I}intersectSphere(A,e){WD.subVectors(A.center,this.origin);let t=WD.dot(this.direction),D=WD.dot(WD)-t*t,s=A.radius*A.radius;if(D>s)return null;let C=Math.sqrt(s-D),P=t-C,w=t+C;return w<0?null:P<0?this.at(w,e):this.at(P,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,D,s,C,P,w,B=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,o=this.origin;return B>=0?(t=(A.min.x-o.x)*B,D=(A.max.x-o.x)*B):(t=(A.max.x-o.x)*B,D=(A.min.x-o.x)*B),g>=0?(s=(A.min.y-o.y)*g,C=(A.max.y-o.y)*g):(s=(A.max.y-o.y)*g,C=(A.min.y-o.y)*g),t>C||s>D||((s>t||isNaN(t))&&(t=s),(C<D||isNaN(D))&&(D=C),n>=0?(P=(A.min.z-o.z)*n,w=(A.max.z-o.z)*n):(P=(A.max.z-o.z)*n,w=(A.min.z-o.z)*n),t>w||P>D)||((P>t||t!==t)&&(t=P),(w<D||D!==D)&&(D=w),D<0)?null:this.at(t>=0?t:D,e)}intersectsBox(A){return this.intersectBox(A,WD)!==null}intersectTriangle(A,e,t,D,s){Pn.subVectors(e,A),jw.subVectors(t,A),wn.crossVectors(Pn,jw);let C=this.direction.dot(wn),P;if(C>0){if(D)return null;P=1}else if(C<0)P=-1,C=-C;else return null;ji.subVectors(this.origin,A);let w=P*this.direction.dot(jw.crossVectors(ji,jw));if(w<0)return null;let B=P*this.direction.dot(Pn.cross(ji));if(B<0||w+B>C)return null;let g=-P*ji.dot(wn);return g<0?null:this.at(g/C,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class i{constructor(A,e,t,D,s,C,P,w,B,g,n,o,I,M,E,a){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,D,s,C,P,w,B,g,n,o,I,M,E,a)}set(A,e,t,D,s,C,P,w,B,g,n,o,I,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=t,r[12]=D,r[1]=s,r[5]=C,r[9]=P,r[13]=w,r[2]=B,r[6]=g,r[10]=n,r[14]=o,r[3]=I,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,D=1/Ns.setFromMatrixColumn(A,0).length(),s=1/Ns.setFromMatrixColumn(A,1).length(),C=1/Ns.setFromMatrixColumn(A,2).length();return e[0]=t[0]*D,e[1]=t[1]*D,e[2]=t[2]*D,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*C,e[9]=t[9]*C,e[10]=t[10]*C,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,D=A.y,s=A.z,C=Math.cos(t),P=Math.sin(t),w=Math.cos(D),B=Math.sin(D),g=Math.cos(s),n=Math.sin(s);if(A.order==="XYZ"){let o=C*g,I=C*n,M=P*g,E=P*n;e[0]=w*g,e[4]=-w*n,e[8]=B,e[1]=I+M*B,e[5]=o-E*B,e[9]=-P*w,e[2]=E-o*B,e[6]=M+I*B,e[10]=C*w}else if(A.order==="YXZ"){let o=w*g,I=w*n,M=B*g,E=B*n;e[0]=o+E*P,e[4]=M*P-I,e[8]=C*B,e[1]=C*n,e[5]=C*g,e[9]=-P,e[2]=I*P-M,e[6]=E+o*P,e[10]=C*w}else if(A.order==="ZXY"){let o=w*g,I=w*n,M=B*g,E=B*n;e[0]=o-E*P,e[4]=-C*n,e[8]=M+I*P,e[1]=I+M*P,e[5]=C*g,e[9]=E-o*P,e[2]=-C*B,e[6]=P,e[10]=C*w}else if(A.order==="ZYX"){let o=C*g,I=C*n,M=P*g,E=P*n;e[0]=w*g,e[4]=M*B-I,e[8]=o*B+E,e[1]=w*n,e[5]=E*B+o,e[9]=I*B-M,e[2]=-B,e[6]=P*w,e[10]=C*w}else if(A.order==="YZX"){let o=C*w,I=C*B,M=P*w,E=P*B;e[0]=w*g,e[4]=E-o*n,e[8]=M*n+I,e[1]=n,e[5]=C*g,e[9]=-P*g,e[2]=-B*g,e[6]=I*n+M,e[10]=o-E*n}else if(A.order==="XZY"){let o=C*w,I=C*B,M=P*w,E=P*B;e[0]=w*g,e[4]=-n,e[8]=B*g,e[1]=o*n+E,e[5]=C*g,e[9]=I*n-M,e[2]=M*n-I,e[6]=P*g,e[10]=E*n+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Xa,A,Wa)}lookAt(A,e,t){let D=this.elements;return eD.subVectors(A,e),eD.lengthSq()===0&&(eD.z=1),eD.normalize(),li.crossVectors(t,eD),li.lengthSq()===0&&(Math.abs(t.z)===1?eD.x+=1e-4:eD.z+=1e-4,eD.normalize(),li.crossVectors(t,eD)),li.normalize(),lw.crossVectors(eD,li),D[0]=li.x,D[4]=lw.x,D[8]=eD.x,D[1]=li.y,D[5]=lw.y,D[9]=eD.y,D[2]=li.z,D[6]=lw.z,D[10]=eD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,s=this.elements,C=t[0],P=t[4],w=t[8],B=t[12],g=t[1],n=t[5],o=t[9],I=t[13],M=t[2],E=t[6],a=t[10],r=t[14],Q=t[3],z=t[7],c=t[11],f=t[15],O=D[0],j=D[4],U=D[8],v=D[12],l=D[1],b=D[5],AA=D[9],DA=D[13],sA=D[2],IA=D[6],BA=D[10],oA=D[14],PA=D[3],cA=D[7],NA=D[11],WA=D[15];return s[0]=C*O+P*l+w*sA+B*PA,s[4]=C*j+P*b+w*IA+B*cA,s[8]=C*U+P*AA+w*BA+B*NA,s[12]=C*v+P*DA+w*oA+B*WA,s[1]=g*O+n*l+o*sA+I*PA,s[5]=g*j+n*b+o*IA+I*cA,s[9]=g*U+n*AA+o*BA+I*NA,s[13]=g*v+n*DA+o*oA+I*WA,s[2]=M*O+E*l+a*sA+r*PA,s[6]=M*j+E*b+a*IA+r*cA,s[10]=M*U+E*AA+a*BA+r*NA,s[14]=M*v+E*DA+a*oA+r*WA,s[3]=Q*O+z*l+c*sA+f*PA,s[7]=Q*j+z*b+c*IA+f*cA,s[11]=Q*U+z*AA+c*BA+f*NA,s[15]=Q*v+z*DA+c*oA+f*WA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],D=A[8],s=A[12],C=A[1],P=A[5],w=A[9],B=A[13],g=A[2],n=A[6],o=A[10],I=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+s*w*n-D*B*n-s*P*o+t*B*o+D*P*I-t*w*I)+E*(+e*w*I-e*B*o+s*C*o-D*C*I+D*B*g-s*w*g)+a*(+e*B*n-e*P*I-s*C*n+t*C*I+s*P*g-t*B*g)+r*(-D*P*g-e*w*n+e*P*o+D*C*n-t*C*o+t*w*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let D=this.elements;return A.isVector3?(D[12]=A.x,D[13]=A.y,D[14]=A.z):(D[12]=A,D[13]=e,D[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8],n=A[9],o=A[10],I=A[11],M=A[12],E=A[13],a=A[14],r=A[15],Q=n*a*B-E*o*B+E*w*I-P*a*I-n*w*r+P*o*r,z=M*o*B-g*a*B-M*w*I+C*a*I+g*w*r-C*o*r,c=g*E*B-M*n*B+M*P*I-C*E*I-g*P*r+C*n*r,f=M*n*w-g*E*w-M*P*o+C*E*o+g*P*a-C*n*a,O=e*Q+t*z+D*c+s*f;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/O;return A[0]=Q*j,A[1]=(E*o*s-n*a*s-E*D*I+t*a*I+n*D*r-t*o*r)*j,A[2]=(P*a*s-E*w*s+E*D*B-t*a*B-P*D*r+t*w*r)*j,A[3]=(n*w*s-P*o*s-n*D*B+t*o*B+P*D*I-t*w*I)*j,A[4]=z*j,A[5]=(g*a*s-M*o*s+M*D*I-e*a*I-g*D*r+e*o*r)*j,A[6]=(M*w*s-C*a*s-M*D*B+e*a*B+C*D*r-e*w*r)*j,A[7]=(C*o*s-g*w*s+g*D*B-e*o*B-C*D*I+e*w*I)*j,A[8]=c*j,A[9]=(M*n*s-g*E*s-M*t*I+e*E*I+g*t*r-e*n*r)*j,A[10]=(C*E*s-M*P*s+M*t*B-e*E*B-C*t*r+e*P*r)*j,A[11]=(g*P*s-C*n*s-g*t*B+e*n*B+C*t*I-e*P*I)*j,A[12]=f*j,A[13]=(g*E*D-M*n*D+M*t*o-e*E*o-g*t*a+e*n*a)*j,A[14]=(M*P*D-C*E*D-M*t*w+e*E*w+C*t*a-e*P*a)*j,A[15]=(C*n*D-g*P*D+g*t*w-e*n*w-C*t*o+e*P*o)*j,this}scale(A){let e=this.elements,t=A.x,D=A.y,s=A.z;return e[0]*=t,e[4]*=D,e[8]*=s,e[1]*=t,e[5]*=D,e[9]*=s,e[2]*=t,e[6]*=D,e[10]*=s,e[3]*=t,e[7]*=D,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],D=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,D))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),D=Math.sin(e),s=1-t,C=A.x,P=A.y,w=A.z,B=s*C,g=s*P;return this.set(B*C+t,B*P-D*w,B*w+D*P,0,B*P+D*w,g*P+t,g*w-D*C,0,B*w-D*P,g*w+D*C,s*w*w+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,D,s,C){return this.set(1,t,s,0,A,1,C,0,e,D,1,0,0,0,0,1),this}compose(A,e,t){let D=this.elements,s=e._x,C=e._y,P=e._z,w=e._w,B=s+s,g=C+C,n=P+P,o=s*B,I=s*g,M=s*n,E=C*g,a=C*n,r=P*n,Q=w*B,z=w*g,c=w*n,f=t.x,O=t.y,j=t.z;return D[0]=(1-(E+r))*f,D[1]=(I+c)*f,D[2]=(M-z)*f,D[3]=0,D[4]=(I-c)*O,D[5]=(1-(o+r))*O,D[6]=(a+Q)*O,D[7]=0,D[8]=(M+z)*j,D[9]=(a-Q)*j,D[10]=(1-(o+E))*j,D[11]=0,D[12]=A.x,D[13]=A.y,D[14]=A.z,D[15]=1,this}decompose(A,e,t){let D=this.elements,s=Ns.set(D[0],D[1],D[2]).length(),C=Ns.set(D[4],D[5],D[6]).length(),P=Ns.set(D[8],D[9],D[10]).length();this.determinant()<0&&(s=-s),A.x=D[12],A.y=D[13],A.z=D[14],dD.copy(this);let B=1/s,g=1/C,n=1/P;return dD.elements[0]*=B,dD.elements[1]*=B,dD.elements[2]*=B,dD.elements[4]*=g,dD.elements[5]*=g,dD.elements[6]*=g,dD.elements[8]*=n,dD.elements[9]*=n,dD.elements[10]*=n,e.setFromRotationMatrix(dD),t.x=s,t.y=C,t.z=P,this}makePerspective(A,e,t,D,s,C,P=RD){let w=this.elements,B=2*s/(e-A),g=2*s/(t-D),n=(e+A)/(e-A),o=(t+D)/(t-D),I,M;if(P===RD)I=-(C+s)/(C-s),M=-2*C*s/(C-s);else if(P===eP)I=-C/(C-s),M=-C*s/(C-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+P);return w[0]=B,w[4]=0,w[8]=n,w[12]=0,w[1]=0,w[5]=g,w[9]=o,w[13]=0,w[2]=0,w[6]=0,w[10]=I,w[14]=M,w[3]=0,w[7]=0,w[11]=-1,w[15]=0,this}makeOrthographic(A,e,t,D,s,C,P=RD){let w=this.elements,B=1/(e-A),g=1/(t-D),n=1/(C-s),o=(e+A)*B,I=(t+D)*g,M,E;if(P===RD)M=(C+s)*n,E=-2*n;else if(P===eP)M=s*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+P);return w[0]=2*B,w[4]=0,w[8]=0,w[12]=-o,w[1]=0,w[5]=2*g,w[9]=0,w[13]=-I,w[2]=0,w[6]=0,w[10]=E,w[14]=-M,w[3]=0,w[7]=0,w[11]=0,w[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<16;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},Ns=new k,dD=new Te,Xa=new k(0,0,0),Wa=new k(1,1,1),li=new k,lw=new k,eD=new k,pI=new Te,FI=new jt,fD=class i{constructor(A=0,e=0,t=0,D=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=D}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,D=this._order){return this._x=A,this._y=e,this._z=t,this._order=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let D=A.elements,s=D[0],C=D[4],P=D[8],w=D[1],B=D[5],g=D[9],n=D[2],o=D[6],I=D[10];switch(e){case"XYZ":this._y=Math.asin(ye(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(-g,I),this._z=Math.atan2(-C,s)):(this._x=Math.atan2(o,B),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(P,I),this._z=Math.atan2(w,B)):(this._y=Math.atan2(-n,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-n,I),this._z=Math.atan2(-C,B)):(this._y=0,this._z=Math.atan2(w,s));break;case"ZYX":this._y=Math.asin(-ye(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(o,I),this._z=Math.atan2(w,s)):(this._x=0,this._z=Math.atan2(-C,B));break;case"YZX":this._z=Math.asin(ye(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(-g,B),this._y=Math.atan2(-n,s)):(this._x=0,this._y=Math.atan2(P,I));break;case"XZY":this._z=Math.asin(-ye(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(o,B),this._y=Math.atan2(P,s)):(this._x=Math.atan2(-g,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return pI.makeRotationFromQuaternion(A),this.setFromRotationMatrix(pI,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return FI.setFromEuler(this),this.setFromQuaternion(FI,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fD.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},qa=0,SI=new k,xs=new jt,qD=new Te,vw=new k,pC=new k,_a=new k,$a=new jt,kI=new k(1,0,0),HI=new k(0,1,0),VI=new k(0,0,1),ZI={type:"added"},Ac={type:"removed"},ys={type:"childadded",child:null},Bn={type:"childremoved",child:null},tt=class i extends bD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qa++}),this.uuid=oD(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new k,e=new fD,t=new jt,D=new k(1,1,1);function s(){t.setFromEuler(e,!1)}function C(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(C),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:D},modelViewMatrix:{value:new Te},normalMatrix:{value:new he}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return xs.setFromAxisAngle(A,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(A,e){return xs.setFromAxisAngle(A,e),this.quaternion.premultiply(xs),this}rotateX(A){return this.rotateOnAxis(kI,A)}rotateY(A){return this.rotateOnAxis(HI,A)}rotateZ(A){return this.rotateOnAxis(VI,A)}translateOnAxis(A,e){return SI.copy(A).applyQuaternion(this.quaternion),this.position.add(SI.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(kI,A)}translateY(A){return this.translateOnAxis(HI,A)}translateZ(A){return this.translateOnAxis(VI,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(qD.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?vw.copy(A):vw.set(A,e,t);let D=this.parent;this.updateWorldMatrix(!0,!1),pC.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qD.lookAt(pC,vw,this.up):qD.lookAt(vw,pC,this.up),this.quaternion.setFromRotationMatrix(qD),D&&(qD.extractRotation(D.matrixWorld),xs.setFromRotationMatrix(qD),this.quaternion.premultiply(xs.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(ZI),ys.child=A,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(Ac),Bn.child=A,this.dispatchEvent(Bn),Bn.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),qD.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),qD.multiply(A.parent.matrixWorld)),A.applyMatrix4(qD),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(ZI),ys.child=A,this.dispatchEvent(ys),ys.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,D=this.children.length;t<D;t++){let C=this.children[t].getObjectByProperty(A,e);if(C!==void 0)return C}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let D=this.children;for(let s=0,C=D.length;s<C;s++)D[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pC,A,_a),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pC,$a,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let D=this.children;for(let s=0,C=D.length;s<C;s++)D[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let D={};D.uuid=this.uuid,D.type=this.type,this.name!==""&&(D.name=this.name),this.castShadow===!0&&(D.castShadow=!0),this.receiveShadow===!0&&(D.receiveShadow=!0),this.visible===!1&&(D.visible=!1),this.frustumCulled===!1&&(D.frustumCulled=!1),this.renderOrder!==0&&(D.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(D.userData=this.userData),D.layers=this.layers.mask,D.matrix=this.matrix.toArray(),D.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(D.matrixAutoUpdate=!1),this.isInstancedMesh&&(D.type="InstancedMesh",D.count=this.count,D.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(D.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(D.type="BatchedMesh",D.perObjectFrustumCulled=this.perObjectFrustumCulled,D.sortObjects=this.sortObjects,D.drawRanges=this._drawRanges,D.reservedRanges=this._reservedRanges,D.visibility=this._visibility,D.active=this._active,D.bounds=this._bounds.map(P=>({boxInitialized:P.boxInitialized,boxMin:P.box.min.toArray(),boxMax:P.box.max.toArray(),sphereInitialized:P.sphereInitialized,sphereRadius:P.sphere.radius,sphereCenter:P.sphere.center.toArray()})),D.maxInstanceCount=this._maxInstanceCount,D.maxVertexCount=this._maxVertexCount,D.maxIndexCount=this._maxIndexCount,D.geometryInitialized=this._geometryInitialized,D.geometryCount=this._geometryCount,D.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(D.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(D.boundingSphere={center:D.boundingSphere.center.toArray(),radius:D.boundingSphere.radius}),this.boundingBox!==null&&(D.boundingBox={min:D.boundingBox.min.toArray(),max:D.boundingBox.max.toArray()}));function s(P,w){return P[w.uuid]===void 0&&(P[w.uuid]=w.toJSON(A)),w.uuid}if(this.isScene)this.background&&(this.background.isColor?D.background=this.background.toJSON():this.background.isTexture&&(D.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(D.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){D.geometry=s(A.geometries,this.geometry);let P=this.geometry.parameters;if(P!==void 0&&P.shapes!==void 0){let w=P.shapes;if(Array.isArray(w))for(let B=0,g=w.length;B<g;B++){let n=w[B];s(A.shapes,n)}else s(A.shapes,w)}}if(this.isSkinnedMesh&&(D.bindMode=this.bindMode,D.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),D.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let P=[];for(let w=0,B=this.material.length;w<B;w++)P.push(s(A.materials,this.material[w]));D.material=P}else D.material=s(A.materials,this.material);if(this.children.length>0){D.children=[];for(let P=0;P<this.children.length;P++)D.children.push(this.children[P].toJSON(A).object)}if(this.animations.length>0){D.animations=[];for(let P=0;P<this.animations.length;P++){let w=this.animations[P];D.animations.push(s(A.animations,w))}}if(e){let P=C(A.geometries),w=C(A.materials),B=C(A.textures),g=C(A.images),n=C(A.shapes),o=C(A.skeletons),I=C(A.animations),M=C(A.nodes);P.length>0&&(t.geometries=P),w.length>0&&(t.materials=w),B.length>0&&(t.textures=B),g.length>0&&(t.images=g),n.length>0&&(t.shapes=n),o.length>0&&(t.skeletons=o),I.length>0&&(t.animations=I),M.length>0&&(t.nodes=M)}return t.object=D,t;function C(P){let w=[];for(let B in P){let g=P[B];delete g.metadata,w.push(g)}return w}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let D=A.children[t];this.add(D.clone())}return this}};tt.DEFAULT_UP=new k(0,1,0);tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var uD=new k,_D=new k,gn=new k,$D=new k,Rs=new k,bs=new k,JI=new k,nn=new k,on=new k,In=new k,rn=new qe,Mn=new qe,an=new qe,ei=class i{constructor(A=new k,e=new k,t=new k){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,D){D.subVectors(t,e),uD.subVectors(A,e),D.cross(uD);let s=D.lengthSq();return s>0?D.multiplyScalar(1/Math.sqrt(s)):D.set(0,0,0)}static getBarycoord(A,e,t,D,s){uD.subVectors(D,e),_D.subVectors(t,e),gn.subVectors(A,e);let C=uD.dot(uD),P=uD.dot(_D),w=uD.dot(gn),B=_D.dot(_D),g=_D.dot(gn),n=C*B-P*P;if(n===0)return s.set(0,0,0),null;let o=1/n,I=(B*w-P*g)*o,M=(C*g-P*w)*o;return s.set(1-I-M,M,I)}static containsPoint(A,e,t,D){return this.getBarycoord(A,e,t,D,$D)===null?!1:$D.x>=0&&$D.y>=0&&$D.x+$D.y<=1}static getInterpolation(A,e,t,D,s,C,P,w){return this.getBarycoord(A,e,t,D,$D)===null?(w.x=0,w.y=0,"z"in w&&(w.z=0),"w"in w&&(w.w=0),null):(w.setScalar(0),w.addScaledVector(s,$D.x),w.addScaledVector(C,$D.y),w.addScaledVector(P,$D.z),w)}static getInterpolatedAttribute(A,e,t,D,s,C){return rn.setScalar(0),Mn.setScalar(0),an.setScalar(0),rn.fromBufferAttribute(A,e),Mn.fromBufferAttribute(A,t),an.fromBufferAttribute(A,D),C.setScalar(0),C.addScaledVector(rn,s.x),C.addScaledVector(Mn,s.y),C.addScaledVector(an,s.z),C}static isFrontFacing(A,e,t,D){return uD.subVectors(t,e),_D.subVectors(A,e),uD.cross(_D).dot(D)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,D){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[D]),this}setFromAttributeAndIndices(A,e,t,D){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,D),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return uD.subVectors(this.c,this.b),_D.subVectors(this.a,this.b),uD.cross(_D).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return i.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,D,s){return i.getInterpolation(A,this.a,this.b,this.c,e,t,D,s)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,D=this.b,s=this.c,C,P;Rs.subVectors(D,t),bs.subVectors(s,t),nn.subVectors(A,t);let w=Rs.dot(nn),B=bs.dot(nn);if(w<=0&&B<=0)return e.copy(t);on.subVectors(A,D);let g=Rs.dot(on),n=bs.dot(on);if(g>=0&&n<=g)return e.copy(D);let o=w*n-g*B;if(o<=0&&w>=0&&g<=0)return C=w/(w-g),e.copy(t).addScaledVector(Rs,C);In.subVectors(A,s);let I=Rs.dot(In),M=bs.dot(In);if(M>=0&&I<=M)return e.copy(s);let E=I*B-w*M;if(E<=0&&B>=0&&M<=0)return P=B/(B-M),e.copy(t).addScaledVector(bs,P);let a=g*M-I*n;if(a<=0&&n-g>=0&&I-M>=0)return JI.subVectors(s,D),P=(n-g)/(n-g+(I-M)),e.copy(D).addScaledVector(JI,P);let r=1/(a+E+o);return C=E*r,P=o*r,e.copy(t).addScaledVector(Rs,C).addScaledVector(bs,P)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},nM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},dw={h:0,s:0,l:0};function cn(i,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(A-i)*6*e:e<1/2?A:e<2/3?i+(A-i)*6*(2/3-e):i}var KA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let D=A;D&&D.isColor?this.copy(D):typeof D=="number"?this.setHex(D):typeof D=="string"&&this.setStyle(D)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=ne){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,Ye.toWorkingColorSpace(this,e),this}setRGB(A,e,t,D=Ye.workingColorSpace){return this.r=A,this.g=e,this.b=t,Ye.toWorkingColorSpace(this,D),this}setHSL(A,e,t,D=Ye.workingColorSpace){if(A=so(A,1),e=ye(e,0,1),t=ye(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,C=2*t-s;this.r=cn(C,s,A+1/3),this.g=cn(C,s,A),this.b=cn(C,s,A-1/3)}return Ye.toWorkingColorSpace(this,D),this}setStyle(A,e=ne){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let D;if(D=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,C=D[1],P=D[2];switch(C){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(D=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=D[1],C=s.length;if(C===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(C===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=ne){let t=nM[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Di(A.r),this.g=Di(A.g),this.b=Di(A.b),this}copyLinearToSRGB(A){return this.r=Ks(A.r),this.g=Ks(A.g),this.b=Ks(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ne){return Ye.fromWorkingColorSpace(Yt.copy(this),A),Math.round(ye(Yt.r*255,0,255))*65536+Math.round(ye(Yt.g*255,0,255))*256+Math.round(ye(Yt.b*255,0,255))}getHexString(A=ne){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Yt.copy(this),e);let t=Yt.r,D=Yt.g,s=Yt.b,C=Math.max(t,D,s),P=Math.min(t,D,s),w,B,g=(P+C)/2;if(P===C)w=0,B=0;else{let n=C-P;switch(B=g<=.5?n/(C+P):n/(2-C-P),C){case t:w=(D-s)/n+(D<s?6:0);break;case D:w=(s-t)/n+2;break;case s:w=(t-D)/n+4;break}w/=6}return A.h=w,A.s=B,A.l=g,A}getRGB(A,e=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Yt.copy(this),e),A.r=Yt.r,A.g=Yt.g,A.b=Yt.b,A}getStyle(A=ne){Ye.fromWorkingColorSpace(Yt.copy(this),A);let e=Yt.r,t=Yt.g,D=Yt.b;return A!==ne?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${D.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(D*255)})`}offsetHSL(A,e,t){return this.getHSL(vi),this.setHSL(vi.h+A,vi.s+e,vi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(vi),A.getHSL(dw);let t=WC(vi.h,dw.h,e),D=WC(vi.s,dw.s,e),s=WC(vi.l,dw.l,e);return this.setHSL(t,D,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,D=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*D,this.g=s[1]*e+s[4]*t+s[7]*D,this.b=s[2]*e+s[5]*t+s[8]*D,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new KA;KA.NAMES=nM;var ec=0,pt=class extends bD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=oD(),this.name="",this.type="Material",this.blending=qi,this.side=hD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xw,this.blendDst=Ww,this.blendEquation=DD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new KA(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gn,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let D=this[e];if(D===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}D&&D.isColor?D.set(t):D&&D.isVector3&&t&&t.isVector3?D.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(t.blending=this.blending),this.side!==hD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Xw&&(t.blendSrc=this.blendSrc),this.blendDst!==Ww&&(t.blendDst=this.blendDst),this.blendEquation!==DD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gn&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function D(s){let C=[];for(let P in s){let w=s[P];delete w.metadata,C.push(w)}return C}if(e){let s=D(A.textures),C=D(A.images);s.length>0&&(t.textures=s),C.length>0&&(t.images=C)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let D=e.length;t=new Array(D);for(let s=0;s!==D;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_e=class extends pt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new KA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fD,this.combine=Vn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var Tt=new k,uw=new OA,et=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=qw,this.updateRanges=[],this.gpuType=rD,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let D=0,s=this.itemSize;D<s;D++)this.array[A+D]=e.array[t+D];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)uw.fromBufferAttribute(this,e),uw.applyMatrix3(A),this.setXY(e,uw.x,uw.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyMatrix3(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyMatrix4(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.applyNormalMatrix(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Tt.fromBufferAttribute(this,e),Tt.transformDirection(A),this.setXYZ(e,Tt.x,Tt.y,Tt.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=OD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=st(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=OD(e,this.array)),e}setX(A,e){return this.normalized&&(e=st(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=OD(e,this.array)),e}setY(A,e){return this.normalized&&(e=st(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=OD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=st(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=OD(e,this.array)),e}setW(A,e){return this.normalized&&(e=st(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=st(e,this.array),t=st(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,D){return A*=this.itemSize,this.normalized&&(e=st(e,this.array),t=st(t,this.array),D=st(D,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this}setXYZW(A,e,t,D,s){return A*=this.itemSize,this.normalized&&(e=st(e,this.array),t=st(t,this.array),D=st(D,this.array),s=st(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==qw&&(A.usage=this.usage),A}};var iP=class extends et{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var sP=class extends et{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var Re=class extends et{constructor(A,e,t){super(new Float32Array(A),e,t)}},tc=0,nD=new Te,En=new tt,Ys=new k,tD=new Nt,FC=new Nt,Ut=new k,Dt=class i extends bD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=oD(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(Po(A)?sP:iP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new he().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let D=this.attributes.tangent;return D!==void 0&&(D.transformDirection(A),D.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return nD.makeRotationFromQuaternion(A),this.applyMatrix4(nD),this}rotateX(A){return nD.makeRotationX(A),this.applyMatrix4(nD),this}rotateY(A){return nD.makeRotationY(A),this.applyMatrix4(nD),this}rotateZ(A){return nD.makeRotationZ(A),this.applyMatrix4(nD),this}translate(A,e,t){return nD.makeTranslation(A,e,t),this.applyMatrix4(nD),this}scale(A,e,t){return nD.makeScale(A,e,t),this.applyMatrix4(nD),this}lookAt(A){return En.lookAt(A),En.updateMatrix(),this.applyMatrix4(En.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let D=0,s=A.length;D<s;D++){let C=A[D];t.push(C.x,C.y,C.z||0)}this.setAttribute("position",new Re(t,3))}else{let t=Math.min(A.length,e.count);for(let D=0;D<t;D++){let s=A[D];e.setXYZ(D,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,D=e.length;t<D;t++){let s=e[t];tD.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,tD.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,tD.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(tD.min),this.boundingBox.expandByPoint(tD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(A){let t=this.boundingSphere.center;if(tD.setFromBufferAttribute(A),e)for(let s=0,C=e.length;s<C;s++){let P=e[s];FC.setFromBufferAttribute(P),this.morphTargetsRelative?(Ut.addVectors(tD.min,FC.min),tD.expandByPoint(Ut),Ut.addVectors(tD.max,FC.max),tD.expandByPoint(Ut)):(tD.expandByPoint(FC.min),tD.expandByPoint(FC.max))}tD.getCenter(t);let D=0;for(let s=0,C=A.count;s<C;s++)Ut.fromBufferAttribute(A,s),D=Math.max(D,t.distanceToSquared(Ut));if(e)for(let s=0,C=e.length;s<C;s++){let P=e[s],w=this.morphTargetsRelative;for(let B=0,g=P.count;B<g;B++)Ut.fromBufferAttribute(P,B),w&&(Ys.fromBufferAttribute(A,B),Ut.add(Ys)),D=Math.max(D,t.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(D),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,D=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*t.count),4));let C=this.getAttribute("tangent"),P=[],w=[];for(let U=0;U<t.count;U++)P[U]=new k,w[U]=new k;let B=new k,g=new k,n=new k,o=new OA,I=new OA,M=new OA,E=new k,a=new k;function r(U,v,l){B.fromBufferAttribute(t,U),g.fromBufferAttribute(t,v),n.fromBufferAttribute(t,l),o.fromBufferAttribute(s,U),I.fromBufferAttribute(s,v),M.fromBufferAttribute(s,l),g.sub(B),n.sub(B),I.sub(o),M.sub(o);let b=1/(I.x*M.y-M.x*I.y);isFinite(b)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-I.y).multiplyScalar(b),a.copy(n).multiplyScalar(I.x).addScaledVector(g,-M.x).multiplyScalar(b),P[U].add(E),P[v].add(E),P[l].add(E),w[U].add(a),w[v].add(a),w[l].add(a))}let Q=this.groups;Q.length===0&&(Q=[{start:0,count:A.count}]);for(let U=0,v=Q.length;U<v;++U){let l=Q[U],b=l.start,AA=l.count;for(let DA=b,sA=b+AA;DA<sA;DA+=3)r(A.getX(DA+0),A.getX(DA+1),A.getX(DA+2))}let z=new k,c=new k,f=new k,O=new k;function j(U){f.fromBufferAttribute(D,U),O.copy(f);let v=P[U];z.copy(v),z.sub(f.multiplyScalar(f.dot(v))).normalize(),c.crossVectors(O,v);let b=c.dot(w[U])<0?-1:1;C.setXYZW(U,z.x,z.y,z.z,b)}for(let U=0,v=Q.length;U<v;++U){let l=Q[U],b=l.start,AA=l.count;for(let DA=b,sA=b+AA;DA<sA;DA+=3)j(A.getX(DA+0)),j(A.getX(DA+1)),j(A.getX(DA+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new et(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let o=0,I=t.count;o<I;o++)t.setXYZ(o,0,0,0);let D=new k,s=new k,C=new k,P=new k,w=new k,B=new k,g=new k,n=new k;if(A)for(let o=0,I=A.count;o<I;o+=3){let M=A.getX(o+0),E=A.getX(o+1),a=A.getX(o+2);D.fromBufferAttribute(e,M),s.fromBufferAttribute(e,E),C.fromBufferAttribute(e,a),g.subVectors(C,s),n.subVectors(D,s),g.cross(n),P.fromBufferAttribute(t,M),w.fromBufferAttribute(t,E),B.fromBufferAttribute(t,a),P.add(g),w.add(g),B.add(g),t.setXYZ(M,P.x,P.y,P.z),t.setXYZ(E,w.x,w.y,w.z),t.setXYZ(a,B.x,B.y,B.z)}else for(let o=0,I=e.count;o<I;o+=3)D.fromBufferAttribute(e,o+0),s.fromBufferAttribute(e,o+1),C.fromBufferAttribute(e,o+2),g.subVectors(C,s),n.subVectors(D,s),g.cross(n),t.setXYZ(o+0,g.x,g.y,g.z),t.setXYZ(o+1,g.x,g.y,g.z),t.setXYZ(o+2,g.x,g.y,g.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Ut.fromBufferAttribute(A,e),Ut.normalize(),A.setXYZ(e,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function A(P,w){let B=P.array,g=P.itemSize,n=P.normalized,o=new B.constructor(w.length*g),I=0,M=0;for(let E=0,a=w.length;E<a;E++){P.isInterleavedBufferAttribute?I=w[E]*P.data.stride+P.offset:I=w[E]*g;for(let r=0;r<g;r++)o[M++]=B[I++]}return new et(o,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,t=this.index.array,D=this.attributes;for(let P in D){let w=D[P],B=A(w,t);e.setAttribute(P,B)}let s=this.morphAttributes;for(let P in s){let w=[],B=s[P];for(let g=0,n=B.length;g<n;g++){let o=B[g],I=A(o,t);w.push(I)}e.morphAttributes[P]=w}e.morphTargetsRelative=this.morphTargetsRelative;let C=this.groups;for(let P=0,w=C.length;P<w;P++){let B=C[P];e.addGroup(B.start,B.count,B.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let w=this.parameters;for(let B in w)w[B]!==void 0&&(A[B]=w[B]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let w in t){let B=t[w];A.data.attributes[w]=B.toJSON(A.data)}let D={},s=!1;for(let w in this.morphAttributes){let B=this.morphAttributes[w],g=[];for(let n=0,o=B.length;n<o;n++){let I=B[n];g.push(I.toJSON(A.data))}g.length>0&&(D[w]=g,s=!0)}s&&(A.data.morphAttributes=D,A.data.morphTargetsRelative=this.morphTargetsRelative);let C=this.groups;C.length>0&&(A.data.groups=JSON.parse(JSON.stringify(C)));let P=this.boundingSphere;return P!==null&&(A.data.boundingSphere={center:P.center.toArray(),radius:P.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let D=A.attributes;for(let B in D){let g=D[B];this.setAttribute(B,g.clone(e))}let s=A.morphAttributes;for(let B in s){let g=[],n=s[B];for(let o=0,I=n.length;o<I;o++)g.push(n[o].clone(e));this.morphAttributes[B]=g}this.morphTargetsRelative=A.morphTargetsRelative;let C=A.groups;for(let B=0,g=C.length;B<g;B++){let n=C[B];this.addGroup(n.start,n.count,n.materialIndex)}let P=A.boundingBox;P!==null&&(this.boundingBox=P.clone());let w=A.boundingSphere;return w!==null&&(this.boundingSphere=w.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},KI=new Te,Vi=new ui,Ow=new _t,XI=new k,hw=new k,fw=new k,Uw=new k,zn=new k,Gw=new k,WI=new k,mw=new k,d=class extends tt{constructor(A=new Dt,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}getVertexPosition(A,e){let t=this.geometry,D=t.attributes.position,s=t.morphAttributes.position,C=t.morphTargetsRelative;e.fromBufferAttribute(D,A);let P=this.morphTargetInfluences;if(s&&P){Gw.set(0,0,0);for(let w=0,B=s.length;w<B;w++){let g=P[w],n=s[w];g!==0&&(zn.fromBufferAttribute(n,A),C?Gw.addScaledVector(zn,g):Gw.addScaledVector(zn.sub(e),g))}e.add(Gw)}return e}raycast(A,e){let t=this.geometry,D=this.material,s=this.matrixWorld;D!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Ow.copy(t.boundingSphere),Ow.applyMatrix4(s),Vi.copy(A.ray).recast(A.near),!(Ow.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ow,XI)===null||Vi.origin.distanceToSquared(XI)>(A.far-A.near)**2))&&(KI.copy(s).invert(),Vi.copy(A.ray).applyMatrix4(KI),!(t.boundingBox!==null&&Vi.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,Vi)))}_computeIntersections(A,e,t){let D,s=this.geometry,C=this.material,P=s.index,w=s.attributes.position,B=s.attributes.uv,g=s.attributes.uv1,n=s.attributes.normal,o=s.groups,I=s.drawRange;if(P!==null)if(Array.isArray(C))for(let M=0,E=o.length;M<E;M++){let a=o[M],r=C[a.materialIndex],Q=Math.max(a.start,I.start),z=Math.min(P.count,Math.min(a.start+a.count,I.start+I.count));for(let c=Q,f=z;c<f;c+=3){let O=P.getX(c),j=P.getX(c+1),U=P.getX(c+2);D=Lw(this,r,A,t,B,g,n,O,j,U),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,I.start),E=Math.min(P.count,I.start+I.count);for(let a=M,r=E;a<r;a+=3){let Q=P.getX(a),z=P.getX(a+1),c=P.getX(a+2);D=Lw(this,C,A,t,B,g,n,Q,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}else if(w!==void 0)if(Array.isArray(C))for(let M=0,E=o.length;M<E;M++){let a=o[M],r=C[a.materialIndex],Q=Math.max(a.start,I.start),z=Math.min(w.count,Math.min(a.start+a.count,I.start+I.count));for(let c=Q,f=z;c<f;c+=3){let O=c,j=c+1,U=c+2;D=Lw(this,r,A,t,B,g,n,O,j,U),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,I.start),E=Math.min(w.count,I.start+I.count);for(let a=M,r=E;a<r;a+=3){let Q=a,z=a+1,c=a+2;D=Lw(this,C,A,t,B,g,n,Q,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}}};function Dc(i,A,e,t,D,s,C,P){let w;if(A.side===Gt?w=t.intersectTriangle(C,s,D,!0,P):w=t.intersectTriangle(D,s,C,A.side===hD,P),w===null)return null;mw.copy(P),mw.applyMatrix4(i.matrixWorld);let B=e.ray.origin.distanceTo(mw);return B<e.near||B>e.far?null:{distance:B,point:mw.clone(),object:i}}function Lw(i,A,e,t,D,s,C,P,w,B){i.getVertexPosition(P,hw),i.getVertexPosition(w,fw),i.getVertexPosition(B,Uw);let g=Dc(i,A,e,t,hw,fw,Uw,WI);if(g){let n=new k;ei.getBarycoord(WI,hw,fw,Uw,n),D&&(g.uv=ei.getInterpolatedAttribute(D,P,w,B,n,new OA)),s&&(g.uv1=ei.getInterpolatedAttribute(s,P,w,B,n,new OA)),C&&(g.normal=ei.getInterpolatedAttribute(C,P,w,B,n,new k),g.normal.dot(t.direction)>0&&g.normal.multiplyScalar(-1));let o={a:P,b:w,c:B,normal:new k,materialIndex:0};ei.getNormal(hw,fw,Uw,o.normal),g.face=o,g.barycoord=n}return g}var te=class i extends Dt{constructor(A=1,e=1,t=1,D=1,s=1,C=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:D,heightSegments:s,depthSegments:C};let P=this;D=Math.floor(D),s=Math.floor(s),C=Math.floor(C);let w=[],B=[],g=[],n=[],o=0,I=0;M("z","y","x",-1,-1,t,e,A,C,s,0),M("z","y","x",1,-1,t,e,-A,C,s,1),M("x","z","y",1,1,A,t,e,D,C,2),M("x","z","y",1,-1,A,t,-e,D,C,3),M("x","y","z",1,-1,A,e,t,D,s,4),M("x","y","z",-1,-1,A,e,-t,D,s,5),this.setIndex(w),this.setAttribute("position",new Re(B,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(n,2));function M(E,a,r,Q,z,c,f,O,j,U,v){let l=c/j,b=f/U,AA=c/2,DA=f/2,sA=O/2,IA=j+1,BA=U+1,oA=0,PA=0,cA=new k;for(let NA=0;NA<BA;NA++){let WA=NA*b-DA;for(let we=0;we<IA;we++){let re=we*l-AA;cA[E]=re*Q,cA[a]=WA*z,cA[r]=sA,B.push(cA.x,cA.y,cA.z),cA[E]=0,cA[a]=0,cA[r]=O>0?1:-1,g.push(cA.x,cA.y,cA.z),n.push(we/j),n.push(1-NA/U),oA+=1}}for(let NA=0;NA<U;NA++)for(let WA=0;WA<j;WA++){let we=o+WA+IA*NA,re=o+WA+IA*(NA+1),jA=o+(WA+1)+IA*(NA+1),nA=o+(WA+1)+IA*NA;w.push(we,re,nA),w.push(re,jA,nA),PA+=6}P.addGroup(I,PA,v),I+=PA,o+=oA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function as(i){let A={};for(let e in i){A[e]={};for(let t in i[e]){let D=i[e][t];D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)?D.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=D.clone():Array.isArray(D)?A[e][t]=D.slice():A[e][t]=D}}return A}function St(i){let A={};for(let e=0;e<i.length;e++){let t=as(i[e]);for(let D in t)A[D]=t[D]}return A}function ic(i){let A=[];for(let e=0;e<i.length;e++)A.push(i[e].clone());return A}function wo(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ye.workingColorSpace}var Jt={clone:as,merge:St},sc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends pt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sc,this.fragmentShader=Cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=as(A.uniforms),this.uniformsGroups=ic(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let D in this.uniforms){let C=this.uniforms[D].value;C&&C.isTexture?e.uniforms[D]={type:"t",value:C.toJSON(A).uuid}:C&&C.isColor?e.uniforms[D]={type:"c",value:C.getHex()}:C&&C.isVector2?e.uniforms[D]={type:"v2",value:C.toArray()}:C&&C.isVector3?e.uniforms[D]={type:"v3",value:C.toArray()}:C&&C.isVector4?e.uniforms[D]={type:"v4",value:C.toArray()}:C&&C.isMatrix3?e.uniforms[D]={type:"m3",value:C.toArray()}:C&&C.isMatrix4?e.uniforms[D]={type:"m4",value:C.toArray()}:e.uniforms[D]={value:C}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let D in this.extensions)this.extensions[D]===!0&&(t[D]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},CP=class extends tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=RD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new k,qI=new OA,_I=new OA,Qt=class extends CP{constructor(A=50,e=1,t=.1,D=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=D,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=es*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(XC*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return es*2*Math.atan(Math.tan(XC*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-A/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-A/di.z)}getViewSize(A,e){return this.getViewBounds(A,qI,_I),e.subVectors(_I,qI)}setViewOffset(A,e,t,D,s,C){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(XC*.5*this.fov)/this.zoom,t=2*e,D=this.aspect*t,s=-.5*D,C=this.view;if(this.view!==null&&this.view.enabled){let w=C.fullWidth,B=C.fullHeight;s+=C.offsetX*D/w,e-=C.offsetY*t/B,D*=C.width/w,t*=C.height/B}let P=this.filmOffset;P!==0&&(s+=A*P/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+D,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,Fs=1,eB=class extends tt{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let D=new Qt(ps,Fs,A,e);D.layers=this.layers,this.add(D);let s=new Qt(ps,Fs,A,e);s.layers=this.layers,this.add(s);let C=new Qt(ps,Fs,A,e);C.layers=this.layers,this.add(C);let P=new Qt(ps,Fs,A,e);P.layers=this.layers,this.add(P);let w=new Qt(ps,Fs,A,e);w.layers=this.layers,this.add(w);let B=new Qt(ps,Fs,A,e);B.layers=this.layers,this.add(B)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,D,s,C,P,w]=e;for(let B of e)this.remove(B);if(A===RD)t.up.set(0,1,0),t.lookAt(1,0,0),D.up.set(0,1,0),D.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),C.up.set(0,0,1),C.lookAt(0,-1,0),P.up.set(0,1,0),P.lookAt(0,0,1),w.up.set(0,1,0),w.lookAt(0,0,-1);else if(A===eP)t.up.set(0,-1,0),t.lookAt(-1,0,0),D.up.set(0,-1,0),D.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),C.up.set(0,0,-1),C.lookAt(0,-1,0),P.up.set(0,-1,0),P.lookAt(0,0,1),w.up.set(0,-1,0),w.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let B of e)this.add(B),B.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:D}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,C,P,w,B,g]=this.children,n=A.getRenderTarget(),o=A.getActiveCubeFace(),I=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,D),A.render(e,s),A.setRenderTarget(t,1,D),A.render(e,C),A.setRenderTarget(t,2,D),A.render(e,P),A.setRenderTarget(t,3,D),A.render(e,w),A.setRenderTarget(t,4,D),A.render(e,B),t.texture.generateMipmaps=E,A.setRenderTarget(t,5,D),A.render(e,g),A.setRenderTarget(n,o,I),A.xr.enabled=M,t.texture.needsPMREMUpdate=!0}},PP=class extends ut{constructor(A,e,t,D,s,C,P,w,B,g){A=A!==void 0?A:[],e=e!==void 0?e:os,super(A,e,t,D,s,C,P,w,B,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},tB=class extends Et{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},D=[t,t,t,t,t,t];this.texture=new PP(D,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ht}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},D=new te(5,5,5),s=new Pt({name:"CubemapFromEquirect",uniforms:as(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Gt,blending:vt});s.uniforms.tEquirect.value=e;let C=new d(D,s),P=e.minFilter;return e.minFilter===GD&&(e.minFilter=Ht),new eB(1,10,this).update(A,C),e.minFilter=P,C.geometry.dispose(),C.material.dispose(),this}clear(A,e,t,D){let s=A.getRenderTarget();for(let C=0;C<6;C++)A.setRenderTarget(this,C),A.clear(e,t,D);A.setRenderTarget(s)}};var wP=class i{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new KA(A),this.near=e,this.far=t}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fD,this.environmentIntensity=1,this.environmentRotation=new fD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ts=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=qw,this.updateRanges=[],this.version=0,this.uuid=oD()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let D=0,s=this.stride;D<s;D++)this.array[A+D]=e.array[t+D];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kt=new k,Oi=class i{constructor(A,e,t,D=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=D}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)kt.fromBufferAttribute(this,e),kt.applyMatrix4(A),this.setXYZ(e,kt.x,kt.y,kt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)kt.fromBufferAttribute(this,e),kt.applyNormalMatrix(A),this.setXYZ(e,kt.x,kt.y,kt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)kt.fromBufferAttribute(this,e),kt.transformDirection(A),this.setXYZ(e,kt.x,kt.y,kt.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=OD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=st(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=st(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=st(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=st(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=OD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=OD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=OD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=OD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=st(e,this.array),t=st(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,D){return A=A*this.data.stride+this.offset,this.normalized&&(e=st(e,this.array),t=st(t,this.array),D=st(D,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this}setXYZW(A,e,t,D,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=st(e,this.array),t=st(t,this.array),D=st(D,this.array),s=st(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[D+s])}return new et(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[D+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ds=class extends pt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new KA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Ss,SC=new k,ks=new k,Hs=new k,Vs=new OA,kC=new OA,oM=new Te,Nw=new k,HC=new k,xw=new k,$I=new OA,Tn=new OA,Ar=new OA,BP=class extends tt{constructor(A=new Ds){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new Dt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new ts(e,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new Oi(t,3,0,!1)),Ss.setAttribute("uv",new Oi(t,2,3,!1))}this.geometry=Ss,this.material=A,this.center=new OA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),oM.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Hs.z);let t=this.material.rotation,D,s;t!==0&&(s=Math.cos(t),D=Math.sin(t));let C=this.center;yw(Nw.set(-.5,-.5,0),Hs,C,ks,D,s),yw(HC.set(.5,-.5,0),Hs,C,ks,D,s),yw(xw.set(.5,.5,0),Hs,C,ks,D,s),$I.set(0,0),Tn.set(1,0),Ar.set(1,1);let P=A.ray.intersectTriangle(Nw,HC,xw,!1,SC);if(P===null&&(yw(HC.set(-.5,.5,0),Hs,C,ks,D,s),Tn.set(0,1),P=A.ray.intersectTriangle(Nw,xw,HC,!1,SC),P===null))return;let w=A.ray.origin.distanceTo(SC);w<A.near||w>A.far||e.push({distance:w,point:SC.clone(),uv:ei.getInterpolation(SC,Nw,HC,xw,$I,Tn,Ar,new OA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function yw(i,A,e,t,D,s){Vs.subVectors(i,e).addScalar(.5).multiply(t),D!==void 0?(kC.x=s*Vs.x-D*Vs.y,kC.y=D*Vs.x+s*Vs.y):kC.copy(Vs),i.copy(A),i.x+=kC.x,i.y+=kC.y,i.applyMatrix4(oM)}var er=new k,tr=new qe,Dr=new qe,Pc=new k,ir=new Te,Rw=new k,Qn=new _t,sr=new Te,jn=new ui,hi=class extends d{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Un,this.bindMatrix=new Te,this.bindMatrixInverse=new Te,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nt),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Rw),this.boundingBox.expandByPoint(Rw)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _t),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Rw),this.boundingSphere.expandByPoint(Rw)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,D=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qn.copy(this.boundingSphere),Qn.applyMatrix4(D),A.ray.intersectsSphere(Qn)!==!1&&(sr.copy(D).invert(),jn.copy(A.ray).applyMatrix4(sr),!(this.boundingBox!==null&&jn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,jn)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new qe,e=this.geometry.attributes.skinWeight;for(let t=0,D=e.count;t<D;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Un?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,D=this.geometry;tr.fromBufferAttribute(D.attributes.skinIndex,A),Dr.fromBufferAttribute(D.attributes.skinWeight,A),er.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let C=Dr.getComponent(s);if(C!==0){let P=tr.getComponent(s);ir.multiplyMatrices(t.bones[P].matrixWorld,t.boneInverses[P]),e.addScaledVector(Pc.copy(er).applyMatrix4(ir),C)}}return e.applyMatrix4(this.bindMatrixInverse)}},AC=class extends tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends ut{constructor(A=null,e=1,t=1,D,s,C,P,w,B=lt,g=lt,n,o){super(null,C,P,w,B,g,D,s,n,o),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cr=new Te,wc=new Te,gP=class i{constructor(A=[],e=[]){this.uuid=oD(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,D=this.bones.length;t<D;t++)this.boneInverses.push(new Te)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new Te;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,D=this.boneTexture;for(let s=0,C=A.length;s<C;s++){let P=A[s]?A[s].matrixWorld:wc;Cr.multiplyMatrices(P,e[s]),Cr.toArray(t,s*16)}D!==null&&(D.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new si(e,A,A,Zt,rD);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let D=this.bones[e];if(D.name===A)return D}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,D=A.bones.length;t<D;t++){let s=A.bones[t],C=e[s];C===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),C=new AC),this.bones.push(C),this.boneInverses.push(new Te().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let D=0,s=e.length;D<s;D++){let C=e[D];A.bones.push(C.uuid);let P=t[D];A.boneInverses.push(P.toArray())}return A}},fi=class extends et{constructor(A,e,t,D=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=D}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Zs=new Te,Pr=new Te,bw=[],wr=new Nt,Bc=new Te,VC=new d,ZC=new _t,Vt=class extends d{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let D=0;D<t;D++)this.setMatrixAt(D,Bc)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nt),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Zs),wr.copy(A.boundingBox).applyMatrix4(Zs),this.boundingBox.union(wr)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _t),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Zs),ZC.copy(A.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(ZC)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,D=this.morphTexture.source.data.data,s=t.length+1,C=A*s+1;for(let P=0;P<t.length;P++)t[P]=D[C+P]}raycast(A,e){let t=this.matrixWorld,D=this.count;if(VC.geometry=this.geometry,VC.material=this.material,VC.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ZC.copy(this.boundingSphere),ZC.applyMatrix4(t),A.ray.intersectsSphere(ZC)!==!1))for(let s=0;s<D;s++){this.getMatrixAt(s,Zs),Pr.multiplyMatrices(t,Zs),VC.matrixWorld=Pr,VC.raycast(A,bw);for(let C=0,P=bw.length;C<P;C++){let w=bw[C];w.instanceId=s,w.object=this,e.push(w)}bw.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,D=t.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(D*this.count),D,this.count,FB,rD));let s=this.morphTexture.source.data.data,C=0;for(let B=0;B<t.length;B++)C+=t[B];let P=this.geometry.morphTargetsRelative?1:1-C,w=D*A;s[w]=P,s.set(t,w+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ln=new k,gc=new k,nc=new he,xD=class{constructor(A=new k(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,D){return this.normal.set(A,e,t),this.constant=D,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let D=ln.subVectors(t,e).cross(gc.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(D,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(ln),D=this.normal.dot(t);if(D===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/D;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||nc.getNormalMatrix(A),D=this.coplanarPoint(ln).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-D.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new _t,Yw=new k,eC=class{constructor(A=new xD,e=new xD,t=new xD,D=new xD,s=new xD,C=new xD){this.planes=[A,e,t,D,s,C]}set(A,e,t,D,s,C){let P=this.planes;return P[0].copy(A),P[1].copy(e),P[2].copy(t),P[3].copy(D),P[4].copy(s),P[5].copy(C),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=RD){let t=this.planes,D=A.elements,s=D[0],C=D[1],P=D[2],w=D[3],B=D[4],g=D[5],n=D[6],o=D[7],I=D[8],M=D[9],E=D[10],a=D[11],r=D[12],Q=D[13],z=D[14],c=D[15];if(t[0].setComponents(w-s,o-B,a-I,c-r).normalize(),t[1].setComponents(w+s,o+B,a+I,c+r).normalize(),t[2].setComponents(w+C,o+g,a+M,c+Q).normalize(),t[3].setComponents(w-C,o-g,a-M,c-Q).normalize(),t[4].setComponents(w-P,o-n,a-E,c-z).normalize(),e===RD)t[5].setComponents(w+P,o+n,a+E,c+z).normalize();else if(e===eP)t[5].setComponents(P,n,E,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Zi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(A){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(A.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(A){let e=this.planes,t=A.center,D=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<D)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let D=e[t];if(Yw.x=D.normal.x>0?A.max.x:A.min.x,Yw.y=D.normal.y>0?A.max.y:A.min.y,Yw.z=D.normal.z>0?A.max.z:A.min.z,D.distanceToPoint(Yw)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tC=class extends pt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new KA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},DB=new k,iB=new k,Br=new Te,JC=new ui,pw=new _t,vn=new k,gr=new k,is=class extends tt{constructor(A=new Dt,e=new tC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let D=1,s=e.count;D<s;D++)DB.fromBufferAttribute(e,D-1),iB.fromBufferAttribute(e,D),t[D]=t[D-1],t[D]+=DB.distanceTo(iB);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,s=A.params.Line.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),pw.copy(t.boundingSphere),pw.applyMatrix4(D),pw.radius+=s,A.ray.intersectsSphere(pw)===!1)return;Br.copy(D).invert(),JC.copy(A.ray).applyMatrix4(Br);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),w=P*P,B=this.isLineSegments?2:1,g=t.index,o=t.attributes.position;if(g!==null){let I=Math.max(0,C.start),M=Math.min(g.count,C.start+C.count);for(let E=I,a=M-1;E<a;E+=B){let r=g.getX(E),Q=g.getX(E+1),z=Fw(this,A,JC,w,r,Q);z&&e.push(z)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(I),r=Fw(this,A,JC,w,E,a);r&&e.push(r)}}else{let I=Math.max(0,C.start),M=Math.min(o.count,C.start+C.count);for(let E=I,a=M-1;E<a;E+=B){let r=Fw(this,A,JC,w,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=Fw(this,A,JC,w,M-1,I);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function Fw(i,A,e,t,D,s){let C=i.geometry.attributes.position;if(DB.fromBufferAttribute(C,D),iB.fromBufferAttribute(C,s),e.distanceSqToSegment(DB,iB,vn,gr)>t)return;vn.applyMatrix4(i.matrixWorld);let w=A.ray.origin.distanceTo(vn);if(!(w<A.near||w>A.far))return{distance:w,point:gr.clone().applyMatrix4(i.matrixWorld),index:D,face:null,faceIndex:null,barycoord:null,object:i}}var nr=new k,or=new k,nP=class extends is{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let D=0,s=e.count;D<s;D+=2)nr.fromBufferAttribute(e,D),or.fromBufferAttribute(e,D+1),t[D]=D===0?0:t[D-1],t[D+1]=t[D]+nr.distanceTo(or);A.setAttribute("lineDistance",new Re(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oP=class extends is{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},Ci=class extends pt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new KA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Ir=new Te,mn=new ui,Sw=new _t,kw=new k,Ui=class extends tt{constructor(A=new Dt,e=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,s=A.params.Points.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Sw.copy(t.boundingSphere),Sw.applyMatrix4(D),Sw.radius+=s,A.ray.intersectsSphere(Sw)===!1)return;Ir.copy(D).invert(),mn.copy(A.ray).applyMatrix4(Ir);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),w=P*P,B=t.index,n=t.attributes.position;if(B!==null){let o=Math.max(0,C.start),I=Math.min(B.count,C.start+C.count);for(let M=o,E=I;M<E;M++){let a=B.getX(M);kw.fromBufferAttribute(n,a),rr(kw,a,w,D,A,e,this)}}else{let o=Math.max(0,C.start),I=Math.min(n.count,C.start+C.count);for(let M=o,E=I;M<E;M++)kw.fromBufferAttribute(n,M),rr(kw,M,w,D,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=D.length;s<C;s++){let P=D[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function rr(i,A,e,t,D,s,C){let P=mn.distanceSqToPoint(i);if(P<e){let w=new k;mn.closestPointToPoint(i,w),w.applyMatrix4(t);let B=D.ray.origin.distanceTo(w);if(B<D.near||B>D.far)return;s.push({distance:B,distanceToRay:Math.sqrt(P),point:w,index:A,face:null,faceIndex:null,barycoord:null,object:C})}}var Ee=class extends tt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var de=class extends ut{constructor(A,e,t,D,s,C,P,w,B){super(A,e,t,D,s,C,P,w,B),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends ut{constructor(A,e,t,D,s,C,P,w,B,g=Wi){if(g!==Wi&&g!==ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&g===Wi&&(t=mi),t===void 0&&g===ii&&(t=ri),super(null,D,s,C,P,w,g,t,B),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=P!==void 0?P:lt,this.minFilter=w!==void 0?w:lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},iD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,D=this.getPoint(0),s=0;e.push(0);for(let C=1;C<=A;C++)t=this.getPoint(C/A),s+=t.distanceTo(D),e.push(s),D=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),D=0,s=t.length,C;e?C=e:C=A*t[s-1];let P=0,w=s-1,B;for(;P<=w;)if(D=Math.floor(P+(w-P)/2),B=t[D]-C,B<0)P=D+1;else if(B>0)w=D-1;else{w=D;break}if(D=w,t[D]===C)return D/(s-1);let g=t[D],o=t[D+1]-g,I=(C-g)/o;return(D+I)/(s-1)}getTangent(A,e){let D=A-1e-4,s=A+1e-4;D<0&&(D=0),s>1&&(s=1);let C=this.getPoint(D),P=this.getPoint(s),w=e||(C.isVector2?new OA:new k);return w.copy(P).sub(C).normalize(),w}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new k,D=[],s=[],C=[],P=new k,w=new Te;for(let I=0;I<=A;I++){let M=I/A;D[I]=this.getTangentAt(M,new k)}s[0]=new k,C[0]=new k;let B=Number.MAX_VALUE,g=Math.abs(D[0].x),n=Math.abs(D[0].y),o=Math.abs(D[0].z);g<=B&&(B=g,t.set(1,0,0)),n<=B&&(B=n,t.set(0,1,0)),o<=B&&t.set(0,0,1),P.crossVectors(D[0],t).normalize(),s[0].crossVectors(D[0],P),C[0].crossVectors(D[0],s[0]);for(let I=1;I<=A;I++){if(s[I]=s[I-1].clone(),C[I]=C[I-1].clone(),P.crossVectors(D[I-1],D[I]),P.length()>Number.EPSILON){P.normalize();let M=Math.acos(ye(D[I-1].dot(D[I]),-1,1));s[I].applyMatrix4(w.makeRotationAxis(P,M))}C[I].crossVectors(D[I],s[I])}if(e===!0){let I=Math.acos(ye(s[0].dot(s[A]),-1,1));I/=A,D[0].dot(P.crossVectors(s[0],s[A]))>0&&(I=-I);for(let M=1;M<=A;M++)s[M].applyMatrix4(w.makeRotationAxis(D[M],I*M)),C[M].crossVectors(D[M],s[M])}return{tangents:D,normals:s,binormals:C}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},DC=class extends iD{constructor(A=0,e=0,t=1,D=1,s=0,C=Math.PI*2,P=!1,w=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=D,this.aStartAngle=s,this.aEndAngle=C,this.aClockwise=P,this.aRotation=w}getPoint(A,e=new OA){let t=e,D=Math.PI*2,s=this.aEndAngle-this.aStartAngle,C=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=D;for(;s>D;)s-=D;s<Number.EPSILON&&(C?s=0:s=D),this.aClockwise===!0&&!C&&(s===D?s=-D:s=s-D);let P=this.aStartAngle+A*s,w=this.aX+this.xRadius*Math.cos(P),B=this.aY+this.yRadius*Math.sin(P);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),o=w-this.aX,I=B-this.aY;w=o*g-I*n+this.aX,B=o*n+I*g+this.aY}return t.set(w,B)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},sB=class extends DC{constructor(A,e,t,D,s,C){super(A,e,t,t,D,s,C),this.isArcCurve=!0,this.type="ArcCurve"}};function Bo(){let i=0,A=0,e=0,t=0;function D(s,C,P,w){i=s,A=P,e=-3*s+3*C-2*P-w,t=2*s-2*C+P+w}return{initCatmullRom:function(s,C,P,w,B){D(C,P,B*(P-s),B*(w-C))},initNonuniformCatmullRom:function(s,C,P,w,B,g,n){let o=(C-s)/B-(P-s)/(B+g)+(P-C)/g,I=(P-C)/g-(w-C)/(g+n)+(w-P)/n;o*=g,I*=g,D(C,P,o,I)},calc:function(s){let C=s*s,P=C*s;return i+A*s+e*C+t*P}}}var Hw=new k,dn=new Bo,un=new Bo,On=new Bo,CB=class extends iD{constructor(A=[],e=!1,t="centripetal",D=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=D}getPoint(A,e=new k){let t=e,D=this.points,s=D.length,C=(s-(this.closed?0:1))*A,P=Math.floor(C),w=C-P;this.closed?P+=P>0?0:(Math.floor(Math.abs(P)/s)+1)*s:w===0&&P===s-1&&(P=s-2,w=1);let B,g;this.closed||P>0?B=D[(P-1)%s]:(Hw.subVectors(D[0],D[1]).add(D[0]),B=Hw);let n=D[P%s],o=D[(P+1)%s];if(this.closed||P+2<s?g=D[(P+2)%s]:(Hw.subVectors(D[s-1],D[s-2]).add(D[s-1]),g=Hw),this.curveType==="centripetal"||this.curveType==="chordal"){let I=this.curveType==="chordal"?.5:.25,M=Math.pow(B.distanceToSquared(n),I),E=Math.pow(n.distanceToSquared(o),I),a=Math.pow(o.distanceToSquared(g),I);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),dn.initNonuniformCatmullRom(B.x,n.x,o.x,g.x,M,E,a),un.initNonuniformCatmullRom(B.y,n.y,o.y,g.y,M,E,a),On.initNonuniformCatmullRom(B.z,n.z,o.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(dn.initCatmullRom(B.x,n.x,o.x,g.x,this.tension),un.initCatmullRom(B.y,n.y,o.y,g.y,this.tension),On.initCatmullRom(B.z,n.z,o.z,g.z,this.tension));return t.set(dn.calc(w),un.calc(w),On.calc(w)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new k().fromArray(D))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Mr(i,A,e,t,D){let s=(t-A)*.5,C=(D-e)*.5,P=i*i,w=i*P;return(2*e-2*t+s+C)*w+(-3*e+3*t-2*s-C)*P+s*i+e}function oc(i,A){let e=1-i;return e*e*A}function Ic(i,A){return 2*(1-i)*i*A}function rc(i,A){return i*i*A}function qC(i,A,e,t){return oc(i,A)+Ic(i,e)+rc(i,t)}function Mc(i,A){let e=1-i;return e*e*e*A}function ac(i,A){let e=1-i;return 3*e*e*i*A}function cc(i,A){return 3*(1-i)*i*i*A}function Ec(i,A){return i*i*i*A}function _C(i,A,e,t,D){return Mc(i,A)+ac(i,e)+cc(i,t)+Ec(i,D)}var IP=class extends iD{constructor(A=new OA,e=new OA,t=new OA,D=new OA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new OA){let t=e,D=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(_C(A,D.x,s.x,C.x,P.x),_C(A,D.y,s.y,C.y,P.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},PB=class extends iD{constructor(A=new k,e=new k,t=new k,D=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new k){let t=e,D=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(_C(A,D.x,s.x,C.x,P.x),_C(A,D.y,s.y,C.y,P.y),_C(A,D.z,s.z,C.z,P.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},rP=class extends iD{constructor(A=new OA,e=new OA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new OA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new OA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},wB=class extends iD{constructor(A=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new k){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},MP=class extends iD{constructor(A=new OA,e=new OA,t=new OA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new OA){let t=e,D=this.v0,s=this.v1,C=this.v2;return t.set(qC(A,D.x,s.x,C.x),qC(A,D.y,s.y,C.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},BB=class extends iD{constructor(A=new k,e=new k,t=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new k){let t=e,D=this.v0,s=this.v1,C=this.v2;return t.set(qC(A,D.x,s.x,C.x),qC(A,D.y,s.y,C.y),qC(A,D.z,s.z,C.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},aP=class extends iD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new OA){let t=e,D=this.points,s=(D.length-1)*A,C=Math.floor(s),P=s-C,w=D[C===0?C:C-1],B=D[C],g=D[C>D.length-2?D.length-1:C+1],n=D[C>D.length-3?D.length-1:C+2];return t.set(Mr(P,w.x,B.x,g.x,n.x),Mr(P,w.y,B.y,g.y,n.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new OA().fromArray(D))}return this}},ar=Object.freeze({__proto__:null,ArcCurve:sB,CatmullRomCurve3:CB,CubicBezierCurve:IP,CubicBezierCurve3:PB,EllipseCurve:DC,LineCurve:rP,LineCurve3:wB,QuadraticBezierCurve:MP,QuadraticBezierCurve3:BB,SplineCurve:aP}),gB=class extends iD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ar[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),D=this.getCurveLengths(),s=0;for(;s<D.length;){if(D[s]>=t){let C=D[s]-t,P=this.curves[s],w=P.getLength(),B=w===0?0:1-C/w;return P.getPointAt(B,e)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,D=this.curves.length;t<D;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let D=0,s=this.curves;D<s.length;D++){let C=s[D],P=C.isEllipseCurve?A*2:C.isLineCurve||C.isLineCurve3?1:C.isSplineCurve?A*C.points.length:A,w=C.getPoints(P);for(let B=0;B<w.length;B++){let g=w[B];t&&t.equals(g)||(e.push(g),t=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(D.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let D=this.curves[e];A.curves.push(D.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(new ar[D.type]().fromJSON(D))}return this}},iC=class extends gB{constructor(A){super(),this.type="Path",this.currentPoint=new OA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new rP(this.currentPoint.clone(),new OA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,D){let s=new MP(this.currentPoint.clone(),new OA(A,e),new OA(t,D));return this.curves.push(s),this.currentPoint.set(t,D),this}bezierCurveTo(A,e,t,D,s,C){let P=new IP(this.currentPoint.clone(),new OA(A,e),new OA(t,D),new OA(s,C));return this.curves.push(P),this.currentPoint.set(s,C),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new aP(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,D,s,C){let P=this.currentPoint.x,w=this.currentPoint.y;return this.absarc(A+P,e+w,t,D,s,C),this}absarc(A,e,t,D,s,C){return this.absellipse(A,e,t,t,D,s,C),this}ellipse(A,e,t,D,s,C,P,w){let B=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+B,e+g,t,D,s,C,P,w),this}absellipse(A,e,t,D,s,C,P,w){let B=new DC(A,e,t,D,s,C,P,w);if(this.curves.length>0){let n=B.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(B);let g=B.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},sC=class i extends Dt{constructor(A=[new OA(0,-.5),new OA(.5,0),new OA(0,.5)],e=12,t=0,D=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:D},e=Math.floor(e),D=ye(D,0,Math.PI*2);let s=[],C=[],P=[],w=[],B=[],g=1/e,n=new k,o=new OA,I=new k,M=new k,E=new k,a=0,r=0;for(let Q=0;Q<=A.length-1;Q++)switch(Q){case 0:a=A[Q+1].x-A[Q].x,r=A[Q+1].y-A[Q].y,I.x=r*1,I.y=-a,I.z=r*0,E.copy(I),I.normalize(),w.push(I.x,I.y,I.z);break;case A.length-1:w.push(E.x,E.y,E.z);break;default:a=A[Q+1].x-A[Q].x,r=A[Q+1].y-A[Q].y,I.x=r*1,I.y=-a,I.z=r*0,M.copy(I),I.x+=E.x,I.y+=E.y,I.z+=E.z,I.normalize(),w.push(I.x,I.y,I.z),E.copy(M)}for(let Q=0;Q<=e;Q++){let z=t+Q*g*D,c=Math.sin(z),f=Math.cos(z);for(let O=0;O<=A.length-1;O++){n.x=A[O].x*c,n.y=A[O].y,n.z=A[O].x*f,C.push(n.x,n.y,n.z),o.x=Q/e,o.y=O/(A.length-1),P.push(o.x,o.y);let j=w[3*O+0]*c,U=w[3*O+1],v=w[3*O+0]*f;B.push(j,U,v)}}for(let Q=0;Q<e;Q++)for(let z=0;z<A.length-1;z++){let c=z+Q*A.length,f=c,O=c+A.length,j=c+A.length+1,U=c+1;s.push(f,O,U),s.push(j,U,O)}this.setIndex(s),this.setAttribute("position",new Re(C,3)),this.setAttribute("uv",new Re(P,2)),this.setAttribute("normal",new Re(B,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},cP=class i extends sC{constructor(A=1,e=1,t=4,D=8){let s=new iC;s.absarc(0,-e/2,A,Math.PI*1.5,0),s.absarc(0,e/2,A,0,Math.PI*.5),super(s.getPoints(t),D),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:D}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},Ot=class i extends Dt{constructor(A=1,e=32,t=0,D=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:D},e=Math.max(3,e);let s=[],C=[],P=[],w=[],B=new k,g=new OA;C.push(0,0,0),P.push(0,0,1),w.push(.5,.5);for(let n=0,o=3;n<=e;n++,o+=3){let I=t+n/e*D;B.x=A*Math.cos(I),B.y=A*Math.sin(I),C.push(B.x,B.y,B.z),P.push(0,0,1),g.x=(C[o]/A+1)/2,g.y=(C[o+1]/A+1)/2,w.push(g.x,g.y)}for(let n=1;n<=e;n++)s.push(n,n+1,0);this.setIndex(s),this.setAttribute("position",new Re(C,3)),this.setAttribute("normal",new Re(P,3)),this.setAttribute("uv",new Re(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},vA=class i extends Dt{constructor(A=1,e=1,t=1,D=32,s=1,C=!1,P=0,w=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:D,heightSegments:s,openEnded:C,thetaStart:P,thetaLength:w};let B=this;D=Math.floor(D),s=Math.floor(s);let g=[],n=[],o=[],I=[],M=0,E=[],a=t/2,r=0;Q(),C===!1&&(A>0&&z(!0),e>0&&z(!1)),this.setIndex(g),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(I,2));function Q(){let c=new k,f=new k,O=0,j=(e-A)/t;for(let U=0;U<=s;U++){let v=[],l=U/s,b=l*(e-A)+A;for(let AA=0;AA<=D;AA++){let DA=AA/D,sA=DA*w+P,IA=Math.sin(sA),BA=Math.cos(sA);f.x=b*IA,f.y=-l*t+a,f.z=b*BA,n.push(f.x,f.y,f.z),c.set(IA,j,BA).normalize(),o.push(c.x,c.y,c.z),I.push(DA,1-l),v.push(M++)}E.push(v)}for(let U=0;U<D;U++)for(let v=0;v<s;v++){let l=E[v][U],b=E[v+1][U],AA=E[v+1][U+1],DA=E[v][U+1];(A>0||v!==0)&&(g.push(l,b,DA),O+=3),(e>0||v!==s-1)&&(g.push(b,AA,DA),O+=3)}B.addGroup(r,O,0),r+=O}function z(c){let f=M,O=new OA,j=new k,U=0,v=c===!0?A:e,l=c===!0?1:-1;for(let AA=1;AA<=D;AA++)n.push(0,a*l,0),o.push(0,l,0),I.push(.5,.5),M++;let b=M;for(let AA=0;AA<=D;AA++){let sA=AA/D*w+P,IA=Math.cos(sA),BA=Math.sin(sA);j.x=v*BA,j.y=a*l,j.z=v*IA,n.push(j.x,j.y,j.z),o.push(0,l,0),O.x=IA*.5+.5,O.y=BA*.5*l+.5,I.push(O.x,O.y),M++}for(let AA=0;AA<D;AA++){let DA=f+AA,sA=b+AA;c===!0?g.push(sA,sA+1,DA):g.push(sA+1,sA,DA),U+=3}B.addGroup(r,U,c===!0?1:2),r+=U}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Ft=class i extends vA{constructor(A=1,e=1,t=32,D=1,s=!1,C=0,P=Math.PI*2){super(0,A,e,t,D,s,C,P),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:D,openEnded:s,thetaStart:C,thetaLength:P}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},CC=class i extends Dt{constructor(A=[],e=[],t=1,D=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:D};let s=[],C=[];P(D),B(t),g(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(C,2)),D===0?this.computeVertexNormals():this.normalizeNormals();function P(Q){let z=new k,c=new k,f=new k;for(let O=0;O<e.length;O+=3)I(e[O+0],z),I(e[O+1],c),I(e[O+2],f),w(z,c,f,Q)}function w(Q,z,c,f){let O=f+1,j=[];for(let U=0;U<=O;U++){j[U]=[];let v=Q.clone().lerp(c,U/O),l=z.clone().lerp(c,U/O),b=O-U;for(let AA=0;AA<=b;AA++)AA===0&&U===O?j[U][AA]=v:j[U][AA]=v.clone().lerp(l,AA/b)}for(let U=0;U<O;U++)for(let v=0;v<2*(O-U)-1;v++){let l=Math.floor(v/2);v%2===0?(o(j[U][l+1]),o(j[U+1][l]),o(j[U][l])):(o(j[U][l+1]),o(j[U+1][l+1]),o(j[U+1][l]))}}function B(Q){let z=new k;for(let c=0;c<s.length;c+=3)z.x=s[c+0],z.y=s[c+1],z.z=s[c+2],z.normalize().multiplyScalar(Q),s[c+0]=z.x,s[c+1]=z.y,s[c+2]=z.z}function g(){let Q=new k;for(let z=0;z<s.length;z+=3){Q.x=s[z+0],Q.y=s[z+1],Q.z=s[z+2];let c=a(Q)/2/Math.PI+.5,f=r(Q)/Math.PI+.5;C.push(c,1-f)}M(),n()}function n(){for(let Q=0;Q<C.length;Q+=6){let z=C[Q+0],c=C[Q+2],f=C[Q+4],O=Math.max(z,c,f),j=Math.min(z,c,f);O>.9&&j<.1&&(z<.2&&(C[Q+0]+=1),c<.2&&(C[Q+2]+=1),f<.2&&(C[Q+4]+=1))}}function o(Q){s.push(Q.x,Q.y,Q.z)}function I(Q,z){let c=Q*3;z.x=A[c+0],z.y=A[c+1],z.z=A[c+2]}function M(){let Q=new k,z=new k,c=new k,f=new k,O=new OA,j=new OA,U=new OA;for(let v=0,l=0;v<s.length;v+=9,l+=6){Q.set(s[v+0],s[v+1],s[v+2]),z.set(s[v+3],s[v+4],s[v+5]),c.set(s[v+6],s[v+7],s[v+8]),O.set(C[l+0],C[l+1]),j.set(C[l+2],C[l+3]),U.set(C[l+4],C[l+5]),f.copy(Q).add(z).add(c).divideScalar(3);let b=a(f);E(O,l+0,Q,b),E(j,l+2,z,b),E(U,l+4,c,b)}}function E(Q,z,c,f){f<0&&Q.x===1&&(C[z]=Q.x-1),c.x===0&&c.z===0&&(C[z]=f/2/Math.PI+.5)}function a(Q){return Math.atan2(Q.z,-Q.x)}function r(Q){return Math.atan2(-Q.y,Math.sqrt(Q.x*Q.x+Q.z*Q.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.vertices,A.indices,A.radius,A.details)}},EP=class i extends CC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,D=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-D,-t,0,-D,t,0,D,-t,0,D,t,-D,-t,0,-D,t,0,D,-t,0,D,t,0,-t,0,-D,t,0,-D,-t,0,D,t,0,D],C=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,C,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}};var PC=class extends iC{constructor(A){super(A),this.uuid=oD(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,D=this.holes.length;t<D;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let D=A.holes[e];this.holes.push(D.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let D=this.holes[e];A.holes.push(D.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let D=A.holes[e];this.holes.push(new iC().fromJSON(D))}return this}},zc={triangulate:function(i,A,e=2){let t=A&&A.length,D=t?A[0]*e:i.length,s=IM(i,0,D,e,!0),C=[];if(!s||s.next===s.prev)return C;let P,w,B,g,n,o,I;if(t&&(s=vc(i,A,s,e)),i.length>80*e){P=B=i[0],w=g=i[1];for(let M=e;M<D;M+=e)n=i[M],o=i[M+1],n<P&&(P=n),o<w&&(w=o),n>B&&(B=n),o>g&&(g=o);I=Math.max(B-P,g-w),I=I!==0?32767/I:0}return zP(s,C,e,P,w,I,0),C}};function IM(i,A,e,t,D){let s,C;if(D===xc(i,A,e,t)>0)for(s=A;s<e;s+=t)C=cr(s,i[s],i[s+1],C);else for(s=e-t;s>=A;s-=t)C=cr(s,i[s],i[s+1],C);return C&&zg(C,C.next)&&(QP(C),C=C.next),C}function Cs(i,A){if(!i)return i;A||(A=i);let e=i,t;do if(t=!1,!e.steiner&&(zg(e,e.next)||It(e.prev,e,e.next)===0)){if(QP(e),e=A=e.prev,e===e.next)break;t=!0}else e=e.next;while(t||e!==A);return A}function zP(i,A,e,t,D,s,C){if(!i)return;!C&&s&&fc(i,t,D,s);let P=i,w,B;for(;i.prev!==i.next;){if(w=i.prev,B=i.next,s?Qc(i,t,D,s):Tc(i)){A.push(w.i/e|0),A.push(i.i/e|0),A.push(B.i/e|0),QP(i),i=B.next,P=B.next;continue}if(i=B,i===P){C?C===1?(i=jc(Cs(i),A,e),zP(i,A,e,t,D,s,2)):C===2&&lc(i,A,e,t,D,s):zP(Cs(i),A,e,t,D,s,1);break}}}function Tc(i){let A=i.prev,e=i,t=i.next;if(It(A,e,t)>=0)return!1;let D=A.x,s=e.x,C=t.x,P=A.y,w=e.y,B=t.y,g=D<s?D<C?D:C:s<C?s:C,n=P<w?P<B?P:B:w<B?w:B,o=D>s?D>C?D:C:s>C?s:C,I=P>w?P>B?P:B:w>B?w:B,M=t.next;for(;M!==A;){if(M.x>=g&&M.x<=o&&M.y>=n&&M.y<=I&&Js(D,P,s,w,C,B,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Qc(i,A,e,t){let D=i.prev,s=i,C=i.next;if(It(D,s,C)>=0)return!1;let P=D.x,w=s.x,B=C.x,g=D.y,n=s.y,o=C.y,I=P<w?P<B?P:B:w<B?w:B,M=g<n?g<o?g:o:n<o?n:o,E=P>w?P>B?P:B:w>B?w:B,a=g>n?g>o?g:o:n>o?n:o,r=Ln(I,M,A,e,t),Q=Ln(E,a,A,e,t),z=i.prevZ,c=i.nextZ;for(;z&&z.z>=r&&c&&c.z<=Q;){if(z.x>=I&&z.x<=E&&z.y>=M&&z.y<=a&&z!==D&&z!==C&&Js(P,g,w,n,B,o,z.x,z.y)&&It(z.prev,z,z.next)>=0||(z=z.prevZ,c.x>=I&&c.x<=E&&c.y>=M&&c.y<=a&&c!==D&&c!==C&&Js(P,g,w,n,B,o,c.x,c.y)&&It(c.prev,c,c.next)>=0))return!1;c=c.nextZ}for(;z&&z.z>=r;){if(z.x>=I&&z.x<=E&&z.y>=M&&z.y<=a&&z!==D&&z!==C&&Js(P,g,w,n,B,o,z.x,z.y)&&It(z.prev,z,z.next)>=0)return!1;z=z.prevZ}for(;c&&c.z<=Q;){if(c.x>=I&&c.x<=E&&c.y>=M&&c.y<=a&&c!==D&&c!==C&&Js(P,g,w,n,B,o,c.x,c.y)&&It(c.prev,c,c.next)>=0)return!1;c=c.nextZ}return!0}function jc(i,A,e){let t=i;do{let D=t.prev,s=t.next.next;!zg(D,s)&&rM(D,t,t.next,s)&&TP(D,s)&&TP(s,D)&&(A.push(D.i/e|0),A.push(t.i/e|0),A.push(s.i/e|0),QP(t),QP(t.next),t=i=s),t=t.next}while(t!==i);return Cs(t)}function lc(i,A,e,t,D,s){let C=i;do{let P=C.next.next;for(;P!==C.prev;){if(C.i!==P.i&&mc(C,P)){let w=MM(C,P);C=Cs(C,C.next),w=Cs(w,w.next),zP(C,A,e,t,D,s,0),zP(w,A,e,t,D,s,0);return}P=P.next}C=C.next}while(C!==i)}function vc(i,A,e,t){let D=[],s,C,P,w,B;for(s=0,C=A.length;s<C;s++)P=A[s]*t,w=s<C-1?A[s+1]*t:i.length,B=IM(i,P,w,t,!1),B===B.next&&(B.steiner=!0),D.push(Gc(B));for(D.sort(dc),s=0;s<D.length;s++)e=uc(D[s],e);return e}function dc(i,A){return i.x-A.x}function uc(i,A){let e=Oc(i,A);if(!e)return A;let t=MM(e,i);return Cs(t,t.next),Cs(e,e.next)}function Oc(i,A){let e=A,t=-1/0,D,s=i.x,C=i.y;do{if(C<=e.y&&C>=e.next.y&&e.next.y!==e.y){let o=e.x+(C-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(o<=s&&o>t&&(t=o,D=e.x<e.next.x?e:e.next,o===s))return D}e=e.next}while(e!==A);if(!D)return null;let P=D,w=D.x,B=D.y,g=1/0,n;e=D;do s>=e.x&&e.x>=w&&s!==e.x&&Js(C<B?s:t,C,w,B,C<B?t:s,C,e.x,e.y)&&(n=Math.abs(C-e.y)/(s-e.x),TP(e,i)&&(n<g||n===g&&(e.x>D.x||e.x===D.x&&hc(D,e)))&&(D=e,g=n)),e=e.next;while(e!==P);return D}function hc(i,A){return It(i.prev,i,A.prev)<0&&It(A.next,i,i.next)<0}function fc(i,A,e,t){let D=i;do D.z===0&&(D.z=Ln(D.x,D.y,A,e,t)),D.prevZ=D.prev,D.nextZ=D.next,D=D.next;while(D!==i);D.prevZ.nextZ=null,D.prevZ=null,Uc(D)}function Uc(i){let A,e,t,D,s,C,P,w,B=1;do{for(e=i,i=null,s=null,C=0;e;){for(C++,t=e,P=0,A=0;A<B&&(P++,t=t.nextZ,!!t);A++);for(w=B;P>0||w>0&&t;)P!==0&&(w===0||!t||e.z<=t.z)?(D=e,e=e.nextZ,P--):(D=t,t=t.nextZ,w--),s?s.nextZ=D:i=D,D.prevZ=s,s=D;e=t}s.nextZ=null,B*=2}while(C>1);return i}function Ln(i,A,e,t,D){return i=(i-e)*D|0,A=(A-t)*D|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,i|A<<1}function Gc(i){let A=i,e=i;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==i);return e}function Js(i,A,e,t,D,s,C,P){return(D-C)*(A-P)>=(i-C)*(s-P)&&(i-C)*(t-P)>=(e-C)*(A-P)&&(e-C)*(s-P)>=(D-C)*(t-P)}function mc(i,A){return i.next.i!==A.i&&i.prev.i!==A.i&&!Lc(i,A)&&(TP(i,A)&&TP(A,i)&&Nc(i,A)&&(It(i.prev,i,A.prev)||It(i,A.prev,A))||zg(i,A)&&It(i.prev,i,i.next)>0&&It(A.prev,A,A.next)>0)}function It(i,A,e){return(A.y-i.y)*(e.x-A.x)-(A.x-i.x)*(e.y-A.y)}function zg(i,A){return i.x===A.x&&i.y===A.y}function rM(i,A,e,t){let D=Zw(It(i,A,e)),s=Zw(It(i,A,t)),C=Zw(It(e,t,i)),P=Zw(It(e,t,A));return!!(D!==s&&C!==P||D===0&&Vw(i,e,A)||s===0&&Vw(i,t,A)||C===0&&Vw(e,i,t)||P===0&&Vw(e,A,t))}function Vw(i,A,e){return A.x<=Math.max(i.x,e.x)&&A.x>=Math.min(i.x,e.x)&&A.y<=Math.max(i.y,e.y)&&A.y>=Math.min(i.y,e.y)}function Zw(i){return i>0?1:i<0?-1:0}function Lc(i,A){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==A.i&&e.next.i!==A.i&&rM(e,e.next,i,A))return!0;e=e.next}while(e!==i);return!1}function TP(i,A){return It(i.prev,i,i.next)<0?It(i,A,i.next)>=0&&It(i,i.prev,A)>=0:It(i,A,i.prev)<0||It(i,i.next,A)<0}function Nc(i,A){let e=i,t=!1,D=(i.x+A.x)/2,s=(i.y+A.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&D<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(t=!t),e=e.next;while(e!==i);return t}function MM(i,A){let e=new Nn(i.i,i.x,i.y),t=new Nn(A.i,A.x,A.y),D=i.next,s=A.prev;return i.next=A,A.prev=i,e.next=D,D.prev=e,t.next=e,e.prev=t,s.next=t,t.prev=s,t}function cr(i,A,e,t){let D=new Nn(i,A,e);return t?(D.next=t.next,D.prev=t,t.next.prev=D,t.next=D):(D.prev=D,D.next=D),D}function QP(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nn(i,A,e){this.i=i,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xc(i,A,e,t){let D=0;for(let s=A,C=e-t;s<e;s+=t)D+=(i[C]-i[s])*(i[s+1]+i[C+1]),C=s;return D}var Xs=class i{static area(A){let e=A.length,t=0;for(let D=e-1,s=0;s<e;D=s++)t+=A[D].x*A[s].y-A[s].x*A[D].y;return t*.5}static isClockWise(A){return i.area(A)<0}static triangulateShape(A,e){let t=[],D=[],s=[];Er(A),zr(t,A);let C=A.length;e.forEach(Er);for(let w=0;w<e.length;w++)D.push(C),C+=e[w].length,zr(t,e[w]);let P=zc.triangulate(t,D);for(let w=0;w<P.length;w+=3)s.push(P.slice(w,w+3));return s}};function Er(i){let A=i.length;A>2&&i[A-1].equals(i[0])&&i.pop()}function zr(i,A){for(let e=0;e<A.length;e++)i.push(A[e].x),i.push(A[e].y)}var wC=class i extends CC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,D=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(D,s,A,e),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},jP=class i extends CC{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],D=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,D,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},HA=class i extends Dt{constructor(A=1,e=1,t=1,D=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:D};let s=A/2,C=e/2,P=Math.floor(t),w=Math.floor(D),B=P+1,g=w+1,n=A/P,o=e/w,I=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let Q=r*o-C;for(let z=0;z<B;z++){let c=z*n-s;M.push(c,-Q,0),E.push(0,0,1),a.push(z/P),a.push(1-r/w)}}for(let r=0;r<w;r++)for(let Q=0;Q<P;Q++){let z=Q+B*r,c=Q+B*(r+1),f=Q+1+B*(r+1),O=Q+1+B*r;I.push(z,c,O),I.push(c,f,O)}this.setIndex(I),this.setAttribute("position",new Re(M,3)),this.setAttribute("normal",new Re(E,3)),this.setAttribute("uv",new Re(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}},Ps=class i extends Dt{constructor(A=.5,e=1,t=32,D=1,s=0,C=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:D,thetaStart:s,thetaLength:C},t=Math.max(3,t),D=Math.max(1,D);let P=[],w=[],B=[],g=[],n=A,o=(e-A)/D,I=new k,M=new OA;for(let E=0;E<=D;E++){for(let a=0;a<=t;a++){let r=s+a/t*C;I.x=n*Math.cos(r),I.y=n*Math.sin(r),w.push(I.x,I.y,I.z),B.push(0,0,1),M.x=(I.x/e+1)/2,M.y=(I.y/e+1)/2,g.push(M.x,M.y)}n+=o}for(let E=0;E<D;E++){let a=E*(t+1);for(let r=0;r<t;r++){let Q=r+a,z=Q,c=Q+t+1,f=Q+t+2,O=Q+1;P.push(z,c,O),P.push(c,f,O)}}this.setIndex(P),this.setAttribute("position",new Re(w,3)),this.setAttribute("normal",new Re(B,3)),this.setAttribute("uv",new Re(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},lP=class i extends Dt{constructor(A=new PC([new OA(0,.5),new OA(-.5,-.5),new OA(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let t=[],D=[],s=[],C=[],P=0,w=0;if(Array.isArray(A)===!1)B(A);else for(let g=0;g<A.length;g++)B(A[g]),this.addGroup(P,w,g),P+=w,w=0;this.setIndex(t),this.setAttribute("position",new Re(D,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(C,2));function B(g){let n=D.length/3,o=g.extractPoints(e),I=o.shape,M=o.holes;Xs.isClockWise(I)===!1&&(I=I.reverse());for(let a=0,r=M.length;a<r;a++){let Q=M[a];Xs.isClockWise(Q)===!0&&(M[a]=Q.reverse())}let E=Xs.triangulateShape(I,M);for(let a=0,r=M.length;a<r;a++){let Q=M[a];I=I.concat(Q)}for(let a=0,r=I.length;a<r;a++){let Q=I[a];D.push(Q.x,Q.y,0),s.push(0,0,1),C.push(Q.x,Q.y)}for(let a=0,r=E.length;a<r;a++){let Q=E[a],z=Q[0]+n,c=Q[1]+n,f=Q[2]+n;t.push(z,c,f),w+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),e=this.parameters.shapes;return yc(e,A)}static fromJSON(A,e){let t=[];for(let D=0,s=A.shapes.length;D<s;D++){let C=e[A.shapes[D]];t.push(C)}return new i(t,A.curveSegments)}};function yc(i,A){if(A.shapes=[],Array.isArray(i))for(let e=0,t=i.length;e<t;e++){let D=i[e];A.shapes.push(D.uuid)}else A.shapes.push(i.uuid);return A}var ge=class i extends Dt{constructor(A=1,e=32,t=16,D=0,s=Math.PI*2,C=0,P=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:D,phiLength:s,thetaStart:C,thetaLength:P},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let w=Math.min(C+P,Math.PI),B=0,g=[],n=new k,o=new k,I=[],M=[],E=[],a=[];for(let r=0;r<=t;r++){let Q=[],z=r/t,c=0;r===0&&C===0?c=.5/e:r===t&&w===Math.PI&&(c=-.5/e);for(let f=0;f<=e;f++){let O=f/e;n.x=-A*Math.cos(D+O*s)*Math.sin(C+z*P),n.y=A*Math.cos(C+z*P),n.z=A*Math.sin(D+O*s)*Math.sin(C+z*P),M.push(n.x,n.y,n.z),o.copy(n).normalize(),E.push(o.x,o.y,o.z),a.push(O+c,1-z),Q.push(B++)}g.push(Q)}for(let r=0;r<t;r++)for(let Q=0;Q<e;Q++){let z=g[r][Q+1],c=g[r][Q],f=g[r+1][Q],O=g[r+1][Q+1];(r!==0||C>0)&&I.push(z,c,O),(r!==t-1||w<Math.PI)&&I.push(c,f,O)}this.setIndex(I),this.setAttribute("position",new Re(M,3)),this.setAttribute("normal",new Re(E,3)),this.setAttribute("uv",new Re(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var sD=class i extends Dt{constructor(A=1,e=.4,t=12,D=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:D,arc:s},t=Math.floor(t),D=Math.floor(D);let C=[],P=[],w=[],B=[],g=new k,n=new k,o=new k;for(let I=0;I<=t;I++)for(let M=0;M<=D;M++){let E=M/D*s,a=I/t*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),P.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),o.subVectors(n,g).normalize(),w.push(o.x,o.y,o.z),B.push(M/D),B.push(I/t)}for(let I=1;I<=t;I++)for(let M=1;M<=D;M++){let E=(D+1)*I+M-1,a=(D+1)*(I-1)+M-1,r=(D+1)*(I-1)+M,Q=(D+1)*I+M;C.push(E,a,Q),C.push(a,r,Q)}this.setIndex(C),this.setAttribute("position",new Re(P,3)),this.setAttribute("normal",new Re(w,3)),this.setAttribute("uv",new Re(B,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var vP=class extends Pt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},h=class extends pt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new KA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new KA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eg,this.normalScale=new OA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},gt=class extends h{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new OA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new KA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new KA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new KA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var dP=class extends pt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eg,this.normalScale=new OA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var nB=class extends pt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},oB=class extends pt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Jw(i,A,e){return!i||!e&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Rc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bc(i){function A(D,s){return i[D]-i[s]}let e=i.length,t=new Array(e);for(let D=0;D!==e;++D)t[D]=D;return t.sort(A),t}function Tr(i,A,e){let t=i.length,D=new i.constructor(t);for(let s=0,C=0;C!==t;++s){let P=e[s]*A;for(let w=0;w!==A;++w)D[C++]=i[P+w]}return D}function aM(i,A,e,t){let D=1,s=i[0];for(;s!==void 0&&s[t]===void 0;)s=i[D++];if(s===void 0)return;let C=s[t];if(C!==void 0)if(Array.isArray(C))do C=s[t],C!==void 0&&(A.push(s.time),e.push.apply(e,C)),s=i[D++];while(s!==void 0);else if(C.toArray!==void 0)do C=s[t],C!==void 0&&(A.push(s.time),C.toArray(e,e.length)),s=i[D++];while(s!==void 0);else do C=s[t],C!==void 0&&(A.push(s.time),e.push(C)),s=i[D++];while(s!==void 0)}var Pi=class{constructor(A,e,t,D){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=D!==void 0?D:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,D=e[t],s=e[t-1];A:{e:{let C;t:{D:if(!(A<D)){for(let P=t+2;;){if(D===void 0){if(A<s)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===P)break;if(s=D,D=e[++t],A<D)break e}C=e.length;break t}if(!(A>=s)){let P=e[1];A<P&&(t=2,s=P);for(let w=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===w)break;if(D=s,s=e[--t-1],A>=s)break e}C=t,t=0;break t}break A}for(;t<C;){let P=t+C>>>1;A<e[P]?C=P:t=P+1}if(D=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(D===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,D)}return this.interpolate_(t,s,A,D)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,D=this.valueSize,s=A*D;for(let C=0;C!==D;++C)e[C]=t[s+C];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},IB=class extends Pi{constructor(A,e,t,D){super(A,e,t,D),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ki,endingEnd:Ki}}intervalChanged_(A,e,t){let D=this.parameterPositions,s=A-2,C=A+1,P=D[s],w=D[C];if(P===void 0)switch(this.getSettings_().endingStart){case Xi:s=A,P=2*e-t;break;case $C:s=D.length-2,P=e+D[s]-D[s+1];break;default:s=A,P=t}if(w===void 0)switch(this.getSettings_().endingEnd){case Xi:C=A,w=2*t-e;break;case $C:C=1,w=t+D[1]-D[0];break;default:C=A-1,w=e}let B=(t-e)*.5,g=this.valueSize;this._weightPrev=B/(e-P),this._weightNext=B/(w-t),this._offsetPrev=s*g,this._offsetNext=C*g}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=A*P,B=w-P,g=this._offsetPrev,n=this._offsetNext,o=this._weightPrev,I=this._weightNext,M=(t-e)/(D-e),E=M*M,a=E*M,r=-o*a+2*o*E-o*M,Q=(1+o)*a+(-1.5-2*o)*E+(-.5+o)*M+1,z=(-1-I)*a+(1.5+I)*E+.5*M,c=I*a-I*E;for(let f=0;f!==P;++f)s[f]=r*C[g+f]+Q*C[B+f]+z*C[w+f]+c*C[n+f];return s}},uP=class extends Pi{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=A*P,B=w-P,g=(t-e)/(D-e),n=1-g;for(let o=0;o!==P;++o)s[o]=C[B+o]*n+C[w+o]*g;return s}},rB=class extends Pi{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A){return this.copySampleValue_(A-1)}},CD=class{constructor(A,e,t,D){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Jw(e,this.TimeBufferType),this.values=Jw(t,this.ValueBufferType),this.setInterpolation(D||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:Jw(A.times,Array),values:Jw(A.values,Array)};let D=A.getInterpolation();D!==A.DefaultInterpolation&&(t.interpolation=D)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new rB(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new uP(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new IB(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case $i:e=this.InterpolantFactoryMethodDiscrete;break;case As:e=this.InterpolantFactoryMethodLinear;break;case Kw:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $i;case this.InterpolantFactoryMethodLinear:return As;case this.InterpolantFactoryMethodSmooth:return Kw}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]*=A}return this}trim(A,e){let t=this.times,D=t.length,s=0,C=D-1;for(;s!==D&&t[s]<A;)++s;for(;C!==-1&&t[C]>e;)--C;if(++C,s!==0||C!==D){s>=C&&(C=Math.max(C,1),s=C-1);let P=this.getValueSize();this.times=t.slice(s,C),this.values=this.values.slice(s*P,C*P)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,D=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let C=null;for(let P=0;P!==s;P++){let w=t[P];if(typeof w=="number"&&isNaN(w)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,P,w),A=!1;break}if(C!==null&&C>w){console.error("THREE.KeyframeTrack: Out of order keys.",this,P,w,C),A=!1;break}C=w}if(D!==void 0&&Rc(D))for(let P=0,w=D.length;P!==w;++P){let B=D[P];if(isNaN(B)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,P,B),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),D=this.getInterpolation()===Kw,s=A.length-1,C=1;for(let P=1;P<s;++P){let w=!1,B=A[P],g=A[P+1];if(B!==g&&(P!==1||B!==A[0]))if(D)w=!0;else{let n=P*t,o=n-t,I=n+t;for(let M=0;M!==t;++M){let E=e[n+M];if(E!==e[o+M]||E!==e[I+M]){w=!0;break}}}if(w){if(P!==C){A[C]=A[P];let n=P*t,o=C*t;for(let I=0;I!==t;++I)e[o+I]=e[n+I]}++C}}if(s>0){A[C]=A[s];for(let P=s*t,w=C*t,B=0;B!==t;++B)e[w+B]=e[P+B];++C}return C!==A.length?(this.times=A.slice(0,C),this.values=e.slice(0,C*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,D=new t(this.name,A,e);return D.createInterpolant=this.createInterpolant,D}};CD.prototype.TimeBufferType=Float32Array;CD.prototype.ValueBufferType=Float32Array;CD.prototype.DefaultInterpolation=As;var wi=class extends CD{constructor(A,e,t){super(A,e,t)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=$i;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var OP=class extends CD{};OP.prototype.ValueTypeName="color";var YD=class extends CD{};YD.prototype.ValueTypeName="number";var MB=class extends Pi{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=(t-e)/(D-e),B=A*P;for(let g=B+P;B!==g;B+=4)jt.slerpFlat(s,0,C,B-P,C,B,w);return s}},PD=class extends CD{InterpolantFactoryMethodLinear(A){return new MB(this.times,this.values,this.getValueSize(),A)}};PD.prototype.ValueTypeName="quaternion";PD.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends CD{constructor(A,e,t){super(A,e,t)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=$i;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var UD=class extends CD{};UD.prototype.ValueTypeName="vector";var pD=class{constructor(A="",e=-1,t=[],D=cg){this.name=A,this.tracks=t,this.duration=e,this.blendMode=D,this.uuid=oD(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,D=1/(A.fps||1);for(let C=0,P=t.length;C!==P;++C)e.push(pc(t[C]).scale(D));let s=new this(A.name,A.duration,e,A.blendMode);return s.uuid=A.uuid,s}static toJSON(A){let e=[],t=A.tracks,D={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let s=0,C=t.length;s!==C;++s)e.push(CD.toJSON(t[s]));return D}static CreateFromMorphTargetSequence(A,e,t,D){let s=e.length,C=[];for(let P=0;P<s;P++){let w=[],B=[];w.push((P+s-1)%s,P,(P+1)%s),B.push(0,1,0);let g=bc(w);w=Tr(w,1,g),B=Tr(B,1,g),!D&&w[0]===0&&(w.push(s),B.push(B[0])),C.push(new YD(".morphTargetInfluences["+e[P].name+"]",w,B).scale(1/t))}return new this(A,-1,C)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let D=A;t=D.geometry&&D.geometry.animations||D.animations}for(let D=0;D<t.length;D++)if(t[D].name===e)return t[D];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let D={},s=/^([\w-]*?)([\d]+)$/;for(let P=0,w=A.length;P<w;P++){let B=A[P],g=B.name.match(s);if(g&&g.length>1){let n=g[1],o=D[n];o||(D[n]=o=[]),o.push(B)}}let C=[];for(let P in D)C.push(this.CreateFromMorphTargetSequence(P,D[P],e,t));return C}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(n,o,I,M,E){if(I.length!==0){let a=[],r=[];aM(I,a,r,M),a.length!==0&&E.push(new n(o,a,r))}},D=[],s=A.name||"default",C=A.fps||30,P=A.blendMode,w=A.length||-1,B=A.hierarchy||[];for(let n=0;n<B.length;n++){let o=B[n].keys;if(!(!o||o.length===0))if(o[0].morphTargets){let I={},M;for(M=0;M<o.length;M++)if(o[M].morphTargets)for(let E=0;E<o[M].morphTargets.length;E++)I[o[M].morphTargets[E]]=-1;for(let E in I){let a=[],r=[];for(let Q=0;Q!==o[M].morphTargets.length;++Q){let z=o[M];a.push(z.time),r.push(z.morphTarget===E?1:0)}D.push(new YD(".morphTargetInfluence["+E+"]",a,r))}w=I.length*C}else{let I=".bones["+e[n].name+"]";t(UD,I+".position",o,"pos",D),t(PD,I+".quaternion",o,"rot",D),t(UD,I+".scale",o,"scl",D)}}return D.length===0?null:new this(s,w,D,P)}resetDuration(){let A=this.tracks,e=0;for(let t=0,D=A.length;t!==D;++t){let s=this.tracks[t];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Yc(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return YD;case"vector":case"vector2":case"vector3":case"vector4":return UD;case"color":return OP;case"quaternion":return PD;case"bool":case"boolean":return wi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function pc(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Yc(i.type);if(i.times===void 0){let e=[],t=[];aM(i.keys,e,t,"value"),i.times=e,i.values=t}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var ti={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},aB=class{constructor(A,e,t){let D=this,s=!1,C=0,P=0,w,B=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(g){P++,s===!1&&D.onStart!==void 0&&D.onStart(g,C,P),s=!0},this.itemEnd=function(g){C++,D.onProgress!==void 0&&D.onProgress(g,C,P),C===P&&(s=!1,D.onLoad!==void 0&&D.onLoad())},this.itemError=function(g){D.onError!==void 0&&D.onError(g)},this.resolveURL=function(g){return w?w(g):g},this.setURLModifier=function(g){return w=g,this},this.addHandler=function(g,n){return B.push(g,n),this},this.removeHandler=function(g){let n=B.indexOf(g);return n!==-1&&B.splice(n,2),this},this.getHandler=function(g){for(let n=0,o=B.length;n<o;n+=2){let I=B[n],M=B[n+1];if(I.global&&(I.lastIndex=0),I.test(g))return M}return null}}},cM=new aB,FD=class{constructor(A){this.manager=A!==void 0?A:cM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(D,s){t.load(A,D,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};FD.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai={},xn=class extends Error{constructor(A,e){super(A),this.response=e}},BC=class extends FD{constructor(A){super(A)}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=ti.get(A);if(s!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(s),this.manager.itemEnd(A)},0),s;if(Ai[A]!==void 0){Ai[A].push({onLoad:e,onProgress:t,onError:D});return}Ai[A]=[],Ai[A].push({onLoad:e,onProgress:t,onError:D});let C=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),P=this.mimeType,w=this.responseType;fetch(C).then(B=>{if(B.status===200||B.status===0){if(B.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||B.body===void 0||B.body.getReader===void 0)return B;let g=Ai[A],n=B.body.getReader(),o=B.headers.get("X-File-Size")||B.headers.get("Content-Length"),I=o?parseInt(o):0,M=I!==0,E=0,a=new ReadableStream({start(r){Q();function Q(){n.read().then(({done:z,value:c})=>{if(z)r.close();else{E+=c.byteLength;let f=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:I});for(let O=0,j=g.length;O<j;O++){let U=g[O];U.onProgress&&U.onProgress(f)}r.enqueue(c),Q()}},z=>{r.error(z)})}}});return new Response(a)}else throw new xn(`fetch for "${B.url}" responded with ${B.status}: ${B.statusText}`,B)}).then(B=>{switch(w){case"arraybuffer":return B.arrayBuffer();case"blob":return B.blob();case"document":return B.text().then(g=>new DOMParser().parseFromString(g,P));case"json":return B.json();default:if(P===void 0)return B.text();{let n=/charset="?([^;"\s]*)"?/i.exec(P),o=n&&n[1]?n[1].toLowerCase():void 0,I=new TextDecoder(o);return B.arrayBuffer().then(M=>I.decode(M))}}}).then(B=>{ti.add(A,B);let g=Ai[A];delete Ai[A];for(let n=0,o=g.length;n<o;n++){let I=g[n];I.onLoad&&I.onLoad(B)}}).catch(B=>{let g=Ai[A];if(g===void 0)throw this.manager.itemError(A),B;delete Ai[A];for(let n=0,o=g.length;n<o;n++){let I=g[n];I.onError&&I.onError(B)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var cB=class extends FD{constructor(A){super(A)}load(A,e,t,D){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=ti.get(A);if(C!==void 0)return s.manager.itemStart(A),setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C;let P=qs("img");function w(){g(),ti.add(A,this),e&&e(this),s.manager.itemEnd(A)}function B(n){g(),D&&D(n),s.manager.itemError(A),s.manager.itemEnd(A)}function g(){P.removeEventListener("load",w,!1),P.removeEventListener("error",B,!1)}return P.addEventListener("load",w,!1),P.addEventListener("error",B,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(P.crossOrigin=this.crossOrigin),s.manager.itemStart(A),P.src=A,P}};var hP=class extends FD{constructor(A){super(A)}load(A,e,t,D){let s=new ut,C=new cB(this.manager);return C.setCrossOrigin(this.crossOrigin),C.setPath(this.path),C.load(A,function(P){s.image=P,s.needsUpdate=!0,e!==void 0&&e(s)},t,D),s}},ws=class extends tt{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new KA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fP=class extends ws{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new KA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},hn=new Te,Qr=new k,jr=new k,UP=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new OA(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eC,this._frameExtents=new OA(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;Qr.setFromMatrixPosition(A.matrixWorld),e.position.copy(Qr),jr.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(jr),e.updateMatrixWorld(),hn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hn),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(hn)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},yn=class extends UP{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=es*2*A.angle*this.focus,D=this.mapSize.width/this.mapSize.height,s=A.distance||e.far;(t!==e.fov||D!==e.aspect||s!==e.far)&&(e.fov=t,e.aspect=D,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},GP=class extends ws{constructor(A,e,t=0,D=Math.PI/3,s=0,C=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.distance=t,this.angle=D,this.penumbra=s,this.decay=C,this.map=null,this.shadow=new yn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},lr=new Te,KC=new k,fn=new k,Rn=class extends UP{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new OA(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,D=this.matrix,s=A.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),KC.setFromMatrixPosition(A.matrixWorld),t.position.copy(KC),fn.copy(t.position),fn.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(fn),t.updateMatrixWorld(),D.makeTranslation(-KC.x,-KC.y,-KC.z),lr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lr)}},ct=class extends ws{constructor(A,e,t=0,D=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=D,this.shadow=new Rn}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},gi=class extends CP{constructor(A=-1,e=1,t=1,D=-1,s=.1,C=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=D,this.near=s,this.far=C,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,D,s,C){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,D=(this.top+this.bottom)/2,s=t-A,C=t+A,P=D+e,w=D-e;if(this.view!==null&&this.view.enabled){let B=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=B*this.view.offsetX,C=s+B*this.view.width,P-=g*this.view.offsetY,w=P-g*this.view.height}this.projectionMatrix.makeOrthographic(s,C,P,w,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bn=class extends UP{constructor(){super(new gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends ws{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tt.DEFAULT_UP),this.updateMatrix(),this.target=new tt,this.shadow=new bn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var ni=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,D=A.length;t<D;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var mP=class extends FD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=ti.get(A);if(C!==void 0){if(s.manager.itemStart(A),C.then){C.then(B=>{e&&e(B),s.manager.itemEnd(A)}).catch(B=>{D&&D(B)});return}return setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C}let P={};P.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",P.headers=this.requestHeader;let w=fetch(A,P).then(function(B){return B.blob()}).then(function(B){return createImageBitmap(B,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(B){return ti.add(A,B),e&&e(B),s.manager.itemEnd(A),B}).catch(function(B){D&&D(B),ti.remove(A),s.manager.itemError(A),s.manager.itemEnd(A)});ti.add(A,w),s.manager.itemStart(A)}};var EB=class extends Qt{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},gs=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vr(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=vr();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function vr(){return performance.now()}var zB=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let D,s,C;switch(e){case"quaternion":D=this._slerp,s=this._slerpAdditive,C=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":D=this._select,s=this._select,C=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:D=this._lerp,s=this._lerpAdditive,C=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=D,this._mixBufferRegionAdditive=s,this._setIdentity=C,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,D=this.valueSize,s=A*D+D,C=this.cumulativeWeight;if(C===0){for(let P=0;P!==D;++P)t[s+P]=t[P];C=e}else{C+=e;let P=e/C;this._mixBufferRegion(t,s,0,P,D)}this.cumulativeWeight=C}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,D=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,D,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,D=A*e+e,s=this.cumulativeWeight,C=this.cumulativeWeightAdditive,P=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let w=e*this._origIndex;this._mixBufferRegion(t,D,w,1-s,e)}C>0&&this._mixBufferRegionAdditive(t,D,this._addIndex*e,1,e);for(let w=e,B=e+e;w!==B;++w)if(t[w]!==t[w+e]){P.setValue(t,D);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,D=t*this._origIndex;A.getValue(e,D);for(let s=t,C=D;s!==C;++s)e[s]=e[D+s%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,D,s){if(D>=.5)for(let C=0;C!==s;++C)A[e+C]=A[t+C]}_slerp(A,e,t,D){jt.slerpFlat(A,e,A,e,A,t,D)}_slerpAdditive(A,e,t,D,s){let C=this._workIndex*s;jt.multiplyQuaternionsFlat(A,C,A,e,A,t),jt.slerpFlat(A,e,A,e,A,C,D)}_lerp(A,e,t,D,s){let C=1-D;for(let P=0;P!==s;++P){let w=e+P;A[w]=A[w]*C+A[t+P]*D}}_lerpAdditive(A,e,t,D,s){for(let C=0;C!==s;++C){let P=e+C;A[P]=A[P]+A[t+C]*D}}},go="\\[\\]\\.:\\/",Fc=new RegExp("["+go+"]","g"),no="[^"+go+"]",Sc="[^"+go.replace("\\.","")+"]",kc=/((?:WC+[\/:])*)/.source.replace("WC",no),Hc=/(WCOD+)?/.source.replace("WCOD",Sc),Vc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",no),Zc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",no),Jc=new RegExp("^"+kc+Hc+Vc+Zc+"$"),Kc=["material","materials","bones","map"],Yn=class{constructor(A,e,t){let D=t||Ct.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,D)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,D=this._bindings[t];D!==void 0&&D.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let D=this._targetGroup.nCachedObjects_,s=t.length;D!==s;++D)t[D].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},Ct=class i{constructor(A,e,t){this.path=e,this.parsedPath=t||i.parseTrackName(e),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new i.Composite(A,e,t):new i(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Fc,"")}static parseTrackName(A){let e=Jc.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},D=t.nodeName&&t.nodeName.lastIndexOf(".");if(D!==void 0&&D!==-1){let s=t.nodeName.substring(D+1);Kc.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,D),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let C=0;C<s.length;C++){let P=s[C];if(P.name===e||P.uuid===e)return P;let w=t(P.children);if(w)return w}return null},D=t(A.children);if(D)return D}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)A[e++]=t[D]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,s=t.length;D!==s;++D)t[D]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,D=e.propertyName,s=e.propertyIndex;if(A||(A=i.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let B=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===B){B=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(B!==void 0){if(A[B]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[B]}}let C=A[D];if(C===void 0){let B=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+B+"."+D+" but it wasn't found.",A);return}let P=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?P=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(P=this.Versioning.MatrixWorldNeedsUpdate);let w=this.BindingType.Direct;if(s!==void 0){if(D==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}w=this.BindingType.ArrayElement,this.resolvedProperty=C,this.propertyIndex=s}else C.fromArray!==void 0&&C.toArray!==void 0?(w=this.BindingType.HasFromToArray,this.resolvedProperty=C):Array.isArray(C)?(w=this.BindingType.EntireArray,this.resolvedProperty=C):this.propertyName=D;this.getValue=this.GetterByBindingType[w],this.setValue=this.SetterByBindingTypeAndVersioning[w][P]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Yn;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TB=class{constructor(A,e,t=null,D=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=D;let s=e.tracks,C=s.length,P=new Array(C),w={endingStart:Ki,endingEnd:Ki};for(let B=0;B!==C;++B){let g=s[B].createInterpolant(null);P[B]=g,g.settings=w}this._interpolantSettings=w,this._interpolants=P,this._propertyBindings=new Array(C),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Kr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let D=this._clip.duration,s=A._clip.duration,C=s/D,P=D/s;A.warp(1,C,e),this.warp(P,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let D=this._mixer,s=D.time,C=this.timeScale,P=this._timeScaleInterpolant;P===null&&(P=D._lendControlInterpolant(),this._timeScaleInterpolant=P);let w=P.parameterPositions,B=P.sampleValues;return w[0]=s,w[1]=s+t,B[0]=A/C,B[1]=e/C,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,D){if(!this.enabled){this._updateWeight(A);return}let s=this._startTime;if(s!==null){let w=(A-s)*t;w<0||t===0?e=0:(this._startTime=null,e=t*w)}e*=this._updateTimeScale(A);let C=this._updateTime(e),P=this._updateWeight(A);if(P>0){let w=this._interpolants,B=this._propertyBindings;switch(this.blendMode){case Wr:for(let g=0,n=w.length;g!==n;++g)w[g].evaluate(C),B[g].accumulateAdditive(P);break;case cg:default:for(let g=0,n=w.length;g!==n;++g)w[g].evaluate(C),B[g].accumulate(D,P)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopFading(),D===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,D=this.time+A,s=this._loopCount,C=t===Xr;if(A===0)return s===-1?D:C&&(s&1)===1?e-D:D;if(t===Jr){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(D>=e)D=e;else if(D<0)D=0;else{this.time=D;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(s===-1&&(A>=0?(s=0,this._setEndings(!0,this.repetitions===0,C)):this._setEndings(this.repetitions===0,!0,C)),D>=e||D<0){let P=Math.floor(D/e);D-=e*P,s+=Math.abs(P);let w=this.repetitions-s;if(w<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,D=A>0?e:0,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(w===1){let B=A<0;this._setEndings(B,!B,C)}else this._setEndings(!1,!1,C);this._loopCount=s,this.time=D,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:P})}}else this.time=D;if(C&&(s&1)===1)return e-D}return D}_setEndings(A,e,t){let D=this._interpolantSettings;t?(D.endingStart=Xi,D.endingEnd=Xi):(A?D.endingStart=this.zeroSlopeAtStart?Xi:Ki:D.endingStart=$C,e?D.endingEnd=this.zeroSlopeAtEnd?Xi:Ki:D.endingEnd=$C)}_scheduleFading(A,e,t){let D=this._mixer,s=D.time,C=this._weightInterpolant;C===null&&(C=D._lendControlInterpolant(),this._weightInterpolant=C);let P=C.parameterPositions,w=C.sampleValues;return P[0]=s,w[0]=e,P[1]=s+A,w[1]=t,this}},Xc=new Float32Array(1),Gi=class extends bD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,D=A._clip.tracks,s=D.length,C=A._propertyBindings,P=A._interpolants,w=t.uuid,B=this._bindingsByRootAndName,g=B[w];g===void 0&&(g={},B[w]=g);for(let n=0;n!==s;++n){let o=D[n],I=o.name,M=g[I];if(M!==void 0)++M.referenceCount,C[n]=M;else{if(M=C[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,w,I));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new zB(Ct.create(t,I,E),o.ValueTypeName,o.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,w,I),C[n]=M}P[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,D=A._clip.uuid,s=this._actionsByClip[D];this._bindAction(A,s&&s.knownActions[0]),this._addInactiveAction(A,D,t)}let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let D=this._actions,s=this._actionsByClip,C=s[e];if(C===void 0)C={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,s[e]=C;else{let P=C.knownActions;A._byClipCacheIndex=P.length,P.push(A)}A._cacheIndex=D.length,D.push(A),C.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],D=A._cacheIndex;t._cacheIndex=D,e[D]=t,e.pop(),A._cacheIndex=null;let s=A._clip.uuid,C=this._actionsByClip,P=C[s],w=P.knownActions,B=w[w.length-1],g=A._byClipCacheIndex;B._byClipCacheIndex=g,w[g]=B,w.pop(),A._byClipCacheIndex=null;let n=P.actionByRoot,o=(A._localRoot||this._root).uuid;delete n[o],w.length===0&&delete C[s],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let s=e[t];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,D=this._nActiveActions++,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,D=--this._nActiveActions,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_addInactiveBinding(A,e,t){let D=this._bindingsByRootAndName,s=this._bindings,C=D[e];C===void 0&&(C={},D[e]=C),C[t]=A,A._cacheIndex=s.length,s.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,D=t.rootNode.uuid,s=t.path,C=this._bindingsByRootAndName,P=C[D],w=e[e.length-1],B=A._cacheIndex;w._cacheIndex=B,e[B]=w,e.pop(),delete P[s],Object.keys(P).length===0&&delete C[D]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,D=this._nActiveBindings++,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,D=--this._nActiveBindings,s=e[D];A._cacheIndex=D,e[D]=A,s._cacheIndex=t,e[t]=s}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new uP(new Float32Array(2),new Float32Array(2),1,Xc),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,D=--this._nActiveControlInterpolants,s=e[D];A.__cacheIndex=D,e[D]=A,s.__cacheIndex=t,e[t]=s}clipAction(A,e,t){let D=e||this._root,s=D.uuid,C=typeof A=="string"?pD.findByName(D,A):A,P=C!==null?C.uuid:A,w=this._actionsByClip[P],B=null;if(t===void 0&&(C!==null?t=C.blendMode:t=cg),w!==void 0){let n=w.actionByRoot[s];if(n!==void 0&&n.blendMode===t)return n;B=w.knownActions[0],C===null&&(C=B._clip)}if(C===null)return null;let g=new TB(this,C,e,t);return this._bindAction(g,B),this._addInactiveAction(g,P,s),g}existingAction(A,e){let t=e||this._root,D=t.uuid,s=typeof A=="string"?pD.findByName(t,A):A,C=s?s.uuid:A,P=this._actionsByClip[C];return P!==void 0&&P.actionByRoot[D]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,D=this.time+=A,s=Math.sign(A),C=this._accuIndex^=1;for(let B=0;B!==t;++B)e[B]._update(D,A,s,C);let P=this._bindings,w=this._nActiveBindings;for(let B=0;B!==w;++B)P[B].apply(C);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,D=this._actionsByClip,s=D[t];if(s!==void 0){let C=s.knownActions;for(let P=0,w=C.length;P!==w;++P){let B=C[P];this._deactivateAction(B);let g=B._cacheIndex,n=e[e.length-1];B._cacheIndex=null,B._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(B)}delete D[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let C in t){let P=t[C].actionByRoot,w=P[e];w!==void 0&&(this._deactivateAction(w),this._removeInactiveAction(w))}let D=this._bindingsByRootAndName,s=D[e];if(s!==void 0)for(let C in s){let P=s[C];P.restoreOriginalState(),this._removeInactiveBinding(P)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var dr=new Te,LP=class{constructor(A,e,t=0,D=1/0){this.ray=new ui(A,e),this.near=t,this.far=D,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return dr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dr),this}intersectObject(A,e=!0,t=[]){return pn(A,this,t,e),t.sort(ur),t}intersectObjects(A,e=!0,t=[]){for(let D=0,s=A.length;D<s;D++)pn(A[D],this,t,e);return t.sort(ur),t}};function ur(i,A){return i.distance-A.distance}function pn(i,A,e,t){let D=!0;if(i.layers.test(A.layers)&&i.raycast(A,e)===!1&&(D=!1),D===!0&&t===!0){let s=i.children;for(let C=0,P=s.length;C<P;C++)pn(s[C],A,e,!0)}}function oo(i,A,e,t){let D=Wc(t);switch(e){case Wn:return i*A;case _n:return i*A;case $n:return i*A*2;case FB:return i*A/D.components*D.byteLength;case SB:return i*A/D.components*D.byteLength;case Ao:return i*A*2/D.components*D.byteLength;case kB:return i*A*2/D.components*D.byteLength;case qn:return i*A*3/D.components*D.byteLength;case Zt:return i*A*4/D.components*D.byteLength;case HB:return i*A*4/D.components*D.byteLength;case RP:case bP:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case YP:case pP:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case ZB:case KB:return Math.max(i,16)*Math.max(A,8)/4;case VB:case JB:return Math.max(i,8)*Math.max(A,8)/2;case XB:case WB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case qB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case _B:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case $B:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case Ag:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case eg:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case tg:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case Dg:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case ig:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case sg:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case Cg:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case Pg:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case wg:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case Bg:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case gg:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case ng:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case FP:case og:case Ig:return Math.ceil(i/4)*Math.ceil(A/4)*16;case eo:case rg:return Math.ceil(i/4)*Math.ceil(A/4)*8;case Mg:case ag:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wc(i){switch(i){case ID:case Jn:return{byteLength:1,components:1};case oC:case Kn:case xt:return{byteLength:2,components:1};case YB:case pB:return{byteLength:2,components:4};case mi:case bB:case rD:return{byteLength:4,components:1};case Xn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function FM(){let i=null,A=!1,e=null,t=null;function D(s,C){e(s,C),t=i.requestAnimationFrame(D)}return{start:function(){A!==!0&&e!==null&&(t=i.requestAnimationFrame(D),A=!0)},stop:function(){i.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function $c(i){let A=new WeakMap;function e(P,w){let B=P.array,g=P.usage,n=B.byteLength,o=i.createBuffer();i.bindBuffer(w,o),i.bufferData(w,B,g),P.onUploadCallback();let I;if(B instanceof Float32Array)I=i.FLOAT;else if(B instanceof Uint16Array)P.isFloat16BufferAttribute?I=i.HALF_FLOAT:I=i.UNSIGNED_SHORT;else if(B instanceof Int16Array)I=i.SHORT;else if(B instanceof Uint32Array)I=i.UNSIGNED_INT;else if(B instanceof Int32Array)I=i.INT;else if(B instanceof Int8Array)I=i.BYTE;else if(B instanceof Uint8Array)I=i.UNSIGNED_BYTE;else if(B instanceof Uint8ClampedArray)I=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+B);return{buffer:o,type:I,bytesPerElement:B.BYTES_PER_ELEMENT,version:P.version,size:n}}function t(P,w,B){let g=w.array,n=w.updateRanges;if(i.bindBuffer(B,P),n.length===0)i.bufferSubData(B,0,g);else{n.sort((I,M)=>I.start-M.start);let o=0;for(let I=1;I<n.length;I++){let M=n[o],E=n[I];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++o,n[o]=E)}n.length=o+1;for(let I=0,M=n.length;I<M;I++){let E=n[I];i.bufferSubData(B,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}w.clearUpdateRanges()}w.onUploadCallback()}function D(P){return P.isInterleavedBufferAttribute&&(P=P.data),A.get(P)}function s(P){P.isInterleavedBufferAttribute&&(P=P.data);let w=A.get(P);w&&(i.deleteBuffer(w.buffer),A.delete(P))}function C(P,w){if(P.isInterleavedBufferAttribute&&(P=P.data),P.isGLBufferAttribute){let g=A.get(P);(!g||g.version<P.version)&&A.set(P,{buffer:P.buffer,type:P.type,bytesPerElement:P.elementSize,version:P.version});return}let B=A.get(P);if(B===void 0)A.set(P,e(P,w));else if(B.version<P.version){if(B.size!==P.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(B.buffer,P,w),B.version=P.version}}return{get:D,remove:s,update:C}}var AE=`#ifdef USE_ALPHAHASH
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
#endif`,wE=`#ifdef USE_BATCHING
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
#endif`,BE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IE=`#ifdef USE_IRIDESCENCE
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
#endif`,RE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YE=`#ifdef USE_FOG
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
#endif`,wz=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bz=`#if defined( USE_POINTS_UV )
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
#endif`,oz=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iz=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rz=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Yz=`#ifdef USE_SKINNING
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
}`,w0=`#define DISTANCE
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
}`,B0=`varying vec3 vWorldDirection;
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
}`,o0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,be={alphahash_fragment:AE,alphahash_pars_fragment:eE,alphamap_fragment:tE,alphamap_pars_fragment:DE,alphatest_fragment:iE,alphatest_pars_fragment:sE,aomap_fragment:CE,aomap_pars_fragment:PE,batching_pars_vertex:wE,batching_vertex:BE,begin_vertex:gE,beginnormal_vertex:nE,bsdfs:oE,iridescence_fragment:IE,bumpmap_pars_fragment:rE,clipping_planes_fragment:ME,clipping_planes_pars_fragment:aE,clipping_planes_pars_vertex:cE,clipping_planes_vertex:EE,color_fragment:zE,color_pars_fragment:TE,color_pars_vertex:QE,color_vertex:jE,common:lE,cube_uv_reflection_fragment:vE,defaultnormal_vertex:dE,displacementmap_pars_vertex:uE,displacementmap_vertex:OE,emissivemap_fragment:hE,emissivemap_pars_fragment:fE,colorspace_fragment:UE,colorspace_pars_fragment:GE,envmap_fragment:mE,envmap_common_pars_fragment:LE,envmap_pars_fragment:NE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:ZE,envmap_vertex:yE,fog_vertex:RE,fog_pars_vertex:bE,fog_fragment:YE,fog_pars_fragment:pE,gradientmap_pars_fragment:FE,lightmap_pars_fragment:SE,lights_lambert_fragment:kE,lights_lambert_pars_fragment:HE,lights_pars_begin:VE,lights_toon_fragment:JE,lights_toon_pars_fragment:KE,lights_phong_fragment:XE,lights_phong_pars_fragment:WE,lights_physical_fragment:qE,lights_physical_pars_fragment:_E,lights_fragment_begin:$E,lights_fragment_maps:Az,lights_fragment_end:ez,logdepthbuf_fragment:tz,logdepthbuf_pars_fragment:Dz,logdepthbuf_pars_vertex:iz,logdepthbuf_vertex:sz,map_fragment:Cz,map_pars_fragment:Pz,map_particle_fragment:wz,map_particle_pars_fragment:Bz,metalnessmap_fragment:gz,metalnessmap_pars_fragment:nz,morphinstance_vertex:oz,morphcolor_vertex:Iz,morphnormal_vertex:rz,morphtarget_pars_vertex:Mz,morphtarget_vertex:az,normal_fragment_begin:cz,normal_fragment_maps:Ez,normal_pars_fragment:zz,normal_pars_vertex:Tz,normal_vertex:Qz,normalmap_pars_fragment:jz,clearcoat_normal_fragment_begin:lz,clearcoat_normal_fragment_maps:vz,clearcoat_pars_fragment:dz,iridescence_pars_fragment:uz,opaque_fragment:Oz,packing:hz,premultiplied_alpha_fragment:fz,project_vertex:Uz,dithering_fragment:Gz,dithering_pars_fragment:mz,roughnessmap_fragment:Lz,roughnessmap_pars_fragment:Nz,shadowmap_pars_fragment:xz,shadowmap_pars_vertex:yz,shadowmap_vertex:Rz,shadowmask_pars_fragment:bz,skinbase_vertex:Yz,skinning_pars_vertex:pz,skinning_vertex:Fz,skinnormal_vertex:Sz,specularmap_fragment:kz,specularmap_pars_fragment:Hz,tonemapping_fragment:Vz,tonemapping_pars_fragment:Zz,transmission_fragment:Jz,transmission_pars_fragment:Kz,uv_pars_fragment:Xz,uv_pars_vertex:Wz,uv_vertex:qz,worldpos_vertex:_z,background_vert:$z,background_frag:A0,backgroundCube_vert:e0,backgroundCube_frag:t0,cube_vert:D0,cube_frag:i0,depth_vert:s0,depth_frag:C0,distanceRGBA_vert:P0,distanceRGBA_frag:w0,equirect_vert:B0,equirect_frag:g0,linedashed_vert:n0,linedashed_frag:o0,meshbasic_vert:I0,meshbasic_frag:r0,meshlambert_vert:M0,meshlambert_frag:a0,meshmatcap_vert:c0,meshmatcap_frag:E0,meshnormal_vert:z0,meshnormal_frag:T0,meshphong_vert:Q0,meshphong_frag:j0,meshphysical_vert:l0,meshphysical_frag:v0,meshtoon_vert:d0,meshtoon_frag:u0,points_vert:O0,points_frag:h0,shadow_vert:f0,shadow_frag:U0,sprite_vert:G0,sprite_frag:m0},_A={common:{diffuse:{value:new KA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new OA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new KA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new KA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new KA(16777215)},opacity:{value:1},center:{value:new OA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},kD={basic:{uniforms:St([_A.common,_A.specularmap,_A.envmap,_A.aomap,_A.lightmap,_A.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:St([_A.common,_A.specularmap,_A.envmap,_A.aomap,_A.lightmap,_A.emissivemap,_A.bumpmap,_A.normalmap,_A.displacementmap,_A.fog,_A.lights,{emissive:{value:new KA(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:St([_A.common,_A.specularmap,_A.envmap,_A.aomap,_A.lightmap,_A.emissivemap,_A.bumpmap,_A.normalmap,_A.displacementmap,_A.fog,_A.lights,{emissive:{value:new KA(0)},specular:{value:new KA(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:St([_A.common,_A.envmap,_A.aomap,_A.lightmap,_A.emissivemap,_A.bumpmap,_A.normalmap,_A.displacementmap,_A.roughnessmap,_A.metalnessmap,_A.fog,_A.lights,{emissive:{value:new KA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:St([_A.common,_A.aomap,_A.lightmap,_A.emissivemap,_A.bumpmap,_A.normalmap,_A.displacementmap,_A.gradientmap,_A.fog,_A.lights,{emissive:{value:new KA(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:St([_A.common,_A.bumpmap,_A.normalmap,_A.displacementmap,_A.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:St([_A.points,_A.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:St([_A.common,_A.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:St([_A.common,_A.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:St([_A.common,_A.bumpmap,_A.normalmap,_A.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:St([_A.sprite,_A.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:St([_A.common,_A.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:St([_A.lights,_A.fog,{color:{value:new KA(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};kD.physical={uniforms:St([kD.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new OA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new KA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new OA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new KA(0)},specularColor:{value:new KA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new OA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Tg={r:0,b:0,g:0},cs=new fD,L0=new Te;function N0(i,A,e,t,D,s,C){let P=new KA(0),w=s===!0?0:1,B,g,n=null,o=0,I=null;function M(z){let c=z.isScene===!0?z.background:null;return c&&c.isTexture&&(c=(z.backgroundBlurriness>0?e:A).get(c)),c}function E(z){let c=!1,f=M(z);f===null?r(P,w):f&&f.isColor&&(r(f,1),c=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,C):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,C),(i.autoClear||c)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function a(z,c){let f=M(c);f&&(f.isCubeTexture||f.mapping===yP)?(g===void 0&&(g=new d(new te(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:as(kD.backgroundCube.uniforms),vertexShader:kD.backgroundCube.vertexShader,fragmentShader:kD.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,j,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),D.update(g)),cs.copy(c.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.material.uniforms.envMap.value=f,g.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(cs)),g.material.toneMapped=Ye.getTransfer(f.colorSpace)!==At,(n!==f||o!==f.version||I!==i.toneMapping)&&(g.material.needsUpdate=!0,n=f,o=f.version,I=i.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):f&&f.isTexture&&(B===void 0&&(B=new d(new HA(2,2),new Pt({name:"BackgroundMaterial",uniforms:as(kD.background.uniforms),vertexShader:kD.background.vertexShader,fragmentShader:kD.background.fragmentShader,side:hD,depthTest:!1,depthWrite:!1,fog:!1})),B.geometry.deleteAttribute("normal"),Object.defineProperty(B.material,"map",{get:function(){return this.uniforms.t2D.value}}),D.update(B)),B.material.uniforms.t2D.value=f,B.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,B.material.toneMapped=Ye.getTransfer(f.colorSpace)!==At,f.matrixAutoUpdate===!0&&f.updateMatrix(),B.material.uniforms.uvTransform.value.copy(f.matrix),(n!==f||o!==f.version||I!==i.toneMapping)&&(B.material.needsUpdate=!0,n=f,o=f.version,I=i.toneMapping),B.layers.enableAll(),z.unshift(B,B.geometry,B.material,0,0,null))}function r(z,c){z.getRGB(Tg,wo(i)),t.buffers.color.setClear(Tg.r,Tg.g,Tg.b,c,C)}function Q(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),B!==void 0&&(B.geometry.dispose(),B.material.dispose())}return{getClearColor:function(){return P},setClearColor:function(z,c=1){P.set(z),w=c,r(P,w)},getClearAlpha:function(){return w},setClearAlpha:function(z){w=z,r(P,w)},render:E,addToRenderList:a,dispose:Q}}function x0(i,A){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),t={},D=o(null),s=D,C=!1;function P(l,b,AA,DA,sA){let IA=!1,BA=n(DA,AA,b);s!==BA&&(s=BA,B(s.object)),IA=I(l,DA,AA,sA),IA&&M(l,DA,AA,sA),sA!==null&&A.update(sA,i.ELEMENT_ARRAY_BUFFER),(IA||C)&&(C=!1,c(l,b,AA,DA),sA!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(sA).buffer))}function w(){return i.createVertexArray()}function B(l){return i.bindVertexArray(l)}function g(l){return i.deleteVertexArray(l)}function n(l,b,AA){let DA=AA.wireframe===!0,sA=t[l.id];sA===void 0&&(sA={},t[l.id]=sA);let IA=sA[b.id];IA===void 0&&(IA={},sA[b.id]=IA);let BA=IA[DA];return BA===void 0&&(BA=o(w()),IA[DA]=BA),BA}function o(l){let b=[],AA=[],DA=[];for(let sA=0;sA<e;sA++)b[sA]=0,AA[sA]=0,DA[sA]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:AA,attributeDivisors:DA,object:l,attributes:{},index:null}}function I(l,b,AA,DA){let sA=s.attributes,IA=b.attributes,BA=0,oA=AA.getAttributes();for(let PA in oA)if(oA[PA].location>=0){let NA=sA[PA],WA=IA[PA];if(WA===void 0&&(PA==="instanceMatrix"&&l.instanceMatrix&&(WA=l.instanceMatrix),PA==="instanceColor"&&l.instanceColor&&(WA=l.instanceColor)),NA===void 0||NA.attribute!==WA||WA&&NA.data!==WA.data)return!0;BA++}return s.attributesNum!==BA||s.index!==DA}function M(l,b,AA,DA){let sA={},IA=b.attributes,BA=0,oA=AA.getAttributes();for(let PA in oA)if(oA[PA].location>=0){let NA=IA[PA];NA===void 0&&(PA==="instanceMatrix"&&l.instanceMatrix&&(NA=l.instanceMatrix),PA==="instanceColor"&&l.instanceColor&&(NA=l.instanceColor));let WA={};WA.attribute=NA,NA&&NA.data&&(WA.data=NA.data),sA[PA]=WA,BA++}s.attributes=sA,s.attributesNum=BA,s.index=DA}function E(){let l=s.newAttributes;for(let b=0,AA=l.length;b<AA;b++)l[b]=0}function a(l){r(l,0)}function r(l,b){let AA=s.newAttributes,DA=s.enabledAttributes,sA=s.attributeDivisors;AA[l]=1,DA[l]===0&&(i.enableVertexAttribArray(l),DA[l]=1),sA[l]!==b&&(i.vertexAttribDivisor(l,b),sA[l]=b)}function Q(){let l=s.newAttributes,b=s.enabledAttributes;for(let AA=0,DA=b.length;AA<DA;AA++)b[AA]!==l[AA]&&(i.disableVertexAttribArray(AA),b[AA]=0)}function z(l,b,AA,DA,sA,IA,BA){BA===!0?i.vertexAttribIPointer(l,b,AA,sA,IA):i.vertexAttribPointer(l,b,AA,DA,sA,IA)}function c(l,b,AA,DA){E();let sA=DA.attributes,IA=AA.getAttributes(),BA=b.defaultAttributeValues;for(let oA in IA){let PA=IA[oA];if(PA.location>=0){let cA=sA[oA];if(cA===void 0&&(oA==="instanceMatrix"&&l.instanceMatrix&&(cA=l.instanceMatrix),oA==="instanceColor"&&l.instanceColor&&(cA=l.instanceColor)),cA!==void 0){let NA=cA.normalized,WA=cA.itemSize,we=A.get(cA);if(we===void 0)continue;let re=we.buffer,jA=we.type,nA=we.bytesPerElement,bA=jA===i.INT||jA===i.UNSIGNED_INT||cA.gpuType===bB;if(cA.isInterleavedBufferAttribute){let fA=cA.data,kA=fA.stride,oe=cA.offset;if(fA.isInstancedInterleavedBuffer){for(let XA=0;XA<PA.locationSize;XA++)r(PA.location+XA,fA.meshPerAttribute);l.isInstancedMesh!==!0&&DA._maxInstanceCount===void 0&&(DA._maxInstanceCount=fA.meshPerAttribute*fA.count)}else for(let XA=0;XA<PA.locationSize;XA++)a(PA.location+XA);i.bindBuffer(i.ARRAY_BUFFER,re);for(let XA=0;XA<PA.locationSize;XA++)z(PA.location+XA,WA/PA.locationSize,jA,NA,kA*nA,(oe+WA/PA.locationSize*XA)*nA,bA)}else{if(cA.isInstancedBufferAttribute){for(let fA=0;fA<PA.locationSize;fA++)r(PA.location+fA,cA.meshPerAttribute);l.isInstancedMesh!==!0&&DA._maxInstanceCount===void 0&&(DA._maxInstanceCount=cA.meshPerAttribute*cA.count)}else for(let fA=0;fA<PA.locationSize;fA++)a(PA.location+fA);i.bindBuffer(i.ARRAY_BUFFER,re);for(let fA=0;fA<PA.locationSize;fA++)z(PA.location+fA,WA/PA.locationSize,jA,NA,WA*nA,WA/PA.locationSize*fA*nA,bA)}}else if(BA!==void 0){let NA=BA[oA];if(NA!==void 0)switch(NA.length){case 2:i.vertexAttrib2fv(PA.location,NA);break;case 3:i.vertexAttrib3fv(PA.location,NA);break;case 4:i.vertexAttrib4fv(PA.location,NA);break;default:i.vertexAttrib1fv(PA.location,NA)}}}}Q()}function f(){U();for(let l in t){let b=t[l];for(let AA in b){let DA=b[AA];for(let sA in DA)g(DA[sA].object),delete DA[sA];delete b[AA]}delete t[l]}}function O(l){if(t[l.id]===void 0)return;let b=t[l.id];for(let AA in b){let DA=b[AA];for(let sA in DA)g(DA[sA].object),delete DA[sA];delete b[AA]}delete t[l.id]}function j(l){for(let b in t){let AA=t[b];if(AA[l.id]===void 0)continue;let DA=AA[l.id];for(let sA in DA)g(DA[sA].object),delete DA[sA];delete AA[l.id]}}function U(){v(),C=!0,s!==D&&(s=D,B(s.object))}function v(){D.geometry=null,D.program=null,D.wireframe=!1}return{setup:P,reset:U,resetDefaultState:v,dispose:f,releaseStatesOfGeometry:O,releaseStatesOfProgram:j,initAttributes:E,enableAttribute:a,disableUnusedAttributes:Q}}function y0(i,A,e){let t;function D(B){t=B}function s(B,g){i.drawArrays(t,B,g),e.update(g,t,1)}function C(B,g,n){n!==0&&(i.drawArraysInstanced(t,B,g,n),e.update(g,t,n))}function P(B,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,B,0,g,0,n);let I=0;for(let M=0;M<n;M++)I+=g[M];e.update(I,t,1)}function w(B,g,n,o){if(n===0)return;let I=A.get("WEBGL_multi_draw");if(I===null)for(let M=0;M<B.length;M++)C(B[M],g[M],o[M]);else{I.multiDrawArraysInstancedWEBGL(t,B,0,g,0,o,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*o[E];e.update(M,t,1)}}this.setMode=D,this.render=s,this.renderInstances=C,this.renderMultiDraw=P,this.renderMultiDrawInstances=w}function R0(i,A,e,t){let D;function s(){if(D!==void 0)return D;if(A.has("EXT_texture_filter_anisotropic")===!0){let j=A.get("EXT_texture_filter_anisotropic");D=i.getParameter(j.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else D=0;return D}function C(j){return!(j!==Zt&&t.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function P(j){let U=j===xt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(j!==ID&&t.convert(j)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&j!==rD&&!U)}function w(j){if(j==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";j="mediump"}return j==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let B=e.precision!==void 0?e.precision:"highp",g=w(B);g!==B&&(console.warn("THREE.WebGLRenderer:",B,"not supported, using",g,"instead."),B=g);let n=e.logarithmicDepthBuffer===!0,o=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),I=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),a=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),Q=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),f=M>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:w,textureFormatReadable:C,textureTypeReadable:P,precision:B,logarithmicDepthBuffer:n,reverseDepthBuffer:o,maxTextures:I,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:Q,maxVaryings:z,maxFragmentUniforms:c,vertexTextures:f,maxSamples:O}}function b0(i){let A=this,e=null,t=0,D=!1,s=!1,C=new xD,P=new he,w={value:null,needsUpdate:!1};this.uniform=w,this.numPlanes=0,this.numIntersection=0,this.init=function(n,o){let I=n.length!==0||o||t!==0||D;return D=o,t=n.length,I},this.beginShadows=function(){s=!0,g(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(n,o){e=g(n,o,0)},this.setState=function(n,o,I){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=i.get(n);if(!D||M===null||M.length===0||s&&!a)s?g(null):B();else{let Q=s?0:t,z=Q*4,c=r.clippingState||null;w.value=c,c=g(M,o,z,I);for(let f=0;f!==z;++f)c[f]=e[f];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=Q}};function B(){w.value!==e&&(w.value=e,w.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function g(n,o,I,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=w.value,M!==!0||a===null){let r=I+E*4,Q=o.matrixWorldInverse;P.getNormalMatrix(Q),(a===null||a.length<r)&&(a=new Float32Array(r));for(let z=0,c=I;z!==E;++z,c+=4)C.copy(n[z]).applyMatrix4(Q,P),C.normal.toArray(a,c),a[c+3]=C.constant}w.value=a,w.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function Y0(i){let A=new WeakMap;function e(C,P){return P===xB?C.mapping=os:P===yB&&(C.mapping=Is),C}function t(C){if(C&&C.isTexture){let P=C.mapping;if(P===xB||P===yB)if(A.has(C)){let w=A.get(C).texture;return e(w,C.mapping)}else{let w=C.image;if(w&&w.height>0){let B=new tB(w.height);return B.fromEquirectangularTexture(i,C),A.set(C,B),C.addEventListener("dispose",D),e(B.texture,C.mapping)}else return null}}return C}function D(C){let P=C.target;P.removeEventListener("dispose",D);let w=A.get(P);w!==void 0&&(A.delete(P),w.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var MC=4,EM=[.125,.215,.35,.446,.526,.582],Ts=20,Io=new gi,zM=new KA,ro=null,Mo=0,ao=0,co=!1,zs=(1+Math.sqrt(5))/2,rC=1/zs,TM=[new k(-zs,rC,0),new k(zs,rC,0),new k(-rC,0,zs),new k(rC,0,zs),new k(0,zs,-rC),new k(0,zs,rC),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],cC=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,D=100){ro=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,D,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(ro,Mo,ao),this._renderer.xr.enabled=co,A.scissorTest=!1,Qg(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===os||A.mapping===Is?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),ro=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),co=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:xt,format:Zt,colorSpace:Lt,depthBuffer:!1},D=QM(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=QM(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(s)),this._blurMaterial=F0(s,A,e)}return D}_compileMaterial(A){let e=new d(this._lodPlanes[0],A);this._renderer.compile(e,Io)}_sceneToCubeUV(A,e,t,D){let P=new Qt(90,1,e,t),w=[1,-1,1,1,1,1],B=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,o=g.toneMapping;g.getClearColor(zM),g.toneMapping=Ii,g.autoClear=!1;let I=new _e({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),M=new d(new te,I),E=!1,a=A.background;a?a.isColor&&(I.color.copy(a),A.background=null,E=!0):(I.color.copy(zM),E=!0);for(let r=0;r<6;r++){let Q=r%3;Q===0?(P.up.set(0,w[r],0),P.lookAt(B[r],0,0)):Q===1?(P.up.set(0,0,w[r]),P.lookAt(0,B[r],0)):(P.up.set(0,w[r],0),P.lookAt(0,0,B[r]));let z=this._cubeSize;Qg(D,Q*z,r>2?z:0,z,z),g.setRenderTarget(D),E&&g.render(M,P),g.render(A,P)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=o,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let t=this._renderer,D=A.mapping===os||A.mapping===Is;D?(this._cubemapMaterial===null&&(this._cubemapMaterial=lM()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jM());let s=D?this._cubemapMaterial:this._equirectMaterial,C=new d(this._lodPlanes[0],s),P=s.uniforms;P.envMap.value=A;let w=this._cubeSize;Qg(e,0,0,3*w,2*w),t.setRenderTarget(e),t.render(C,Io)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let D=this._lodPlanes.length;for(let s=1;s<D;s++){let C=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),P=TM[(D-s-1)%TM.length];this._blur(A,s-1,s,C,P)}e.autoClear=t}_blur(A,e,t,D,s){let C=this._pingPongRenderTarget;this._halfBlur(A,C,e,t,D,"latitudinal",s),this._halfBlur(C,A,t,t,D,"longitudinal",s)}_halfBlur(A,e,t,D,s,C,P){let w=this._renderer,B=this._blurMaterial;C!=="latitudinal"&&C!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new d(this._lodPlanes[D],B),o=B.uniforms,I=this._sizeLods[t]-1,M=isFinite(s)?Math.PI/(2*I):2*Math.PI/(2*Ts-1),E=s/M,a=isFinite(s)?1+Math.floor(g*E):Ts;a>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${Ts}`);let r=[],Q=0;for(let j=0;j<Ts;++j){let U=j/E,v=Math.exp(-U*U/2);r.push(v),j===0?Q+=v:j<a&&(Q+=2*v)}for(let j=0;j<r.length;j++)r[j]=r[j]/Q;o.envMap.value=A.texture,o.samples.value=a,o.weights.value=r,o.latitudinal.value=C==="latitudinal",P&&(o.poleAxis.value=P);let{_lodMax:z}=this;o.dTheta.value=M,o.mipInt.value=z-t;let c=this._sizeLods[D],f=3*c*(D>z-MC?D-z+MC:0),O=4*(this._cubeSize-c);Qg(e,f,O,3*c,2*c),w.setRenderTarget(e),w.render(n,Io)}};function p0(i){let A=[],e=[],t=[],D=i,s=i-MC+1+EM.length;for(let C=0;C<s;C++){let P=Math.pow(2,D);e.push(P);let w=1/P;C>i-MC?w=EM[C-i+MC-1]:C===0&&(w=0),t.push(w);let B=1/(P-2),g=-B,n=1+B,o=[g,g,n,g,n,n,g,g,n,n,g,n],I=6,M=6,E=3,a=2,r=1,Q=new Float32Array(E*M*I),z=new Float32Array(a*M*I),c=new Float32Array(r*M*I);for(let O=0;O<I;O++){let j=O%3*2/3-1,U=O>2?0:-1,v=[j,U,0,j+2/3,U,0,j+2/3,U+1,0,j,U,0,j+2/3,U+1,0,j,U+1,0];Q.set(v,E*M*O),z.set(o,a*M*O);let l=[O,O,O,O,O,O];c.set(l,r*M*O)}let f=new Dt;f.setAttribute("position",new et(Q,E)),f.setAttribute("uv",new et(z,a)),f.setAttribute("faceIndex",new et(c,r)),A.push(f),D>MC&&D--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function QM(i,A,e){let t=new Et(i,A,e);return t.texture.mapping=yP,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Qg(i,A,e,t,D){i.viewport.set(A,e,t,D),i.scissor.set(A,e,t,D)}function F0(i,A,e){let t=new Float32Array(Ts),D=new k(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:D}},vertexShader:ho(),fragmentShader:`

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
		`,blending:vt,depthTest:!1,depthWrite:!1})}function jM(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:vt,depthTest:!1,depthWrite:!1})}function lM(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vt,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function S0(i){let A=new WeakMap,e=null;function t(P){if(P&&P.isTexture){let w=P.mapping,B=w===xB||w===yB,g=w===os||w===Is;if(B||g){let n=A.get(P),o=n!==void 0?n.texture.pmremVersion:0;if(P.isRenderTargetTexture&&P.pmremVersion!==o)return e===null&&(e=new cC(i)),n=B?e.fromEquirectangular(P,n):e.fromCubemap(P,n),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),n.texture;if(n!==void 0)return n.texture;{let I=P.image;return B&&I&&I.height>0||g&&I&&D(I)?(e===null&&(e=new cC(i)),n=B?e.fromEquirectangular(P):e.fromCubemap(P),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),P.addEventListener("dispose",s),n.texture):null}}}return P}function D(P){let w=0,B=6;for(let g=0;g<B;g++)P[g]!==void 0&&w++;return w===B}function s(P){let w=P.target;w.removeEventListener("dispose",s);let B=A.get(w);B!==void 0&&(A.delete(w),B.dispose())}function C(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:C}}function k0(i){let A={};function e(t){if(A[t]!==void 0)return A[t];let D;switch(t){case"WEBGL_depth_texture":D=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":D=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":D=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":D=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:D=i.getExtension(t)}return A[t]=D,D}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let D=e(t);return D===null&&Ms("THREE.WebGLRenderer: "+t+" extension not supported."),D}}}function H0(i,A,e,t){let D={},s=new WeakMap;function C(n){let o=n.target;o.index!==null&&A.remove(o.index);for(let M in o.attributes)A.remove(o.attributes[M]);o.removeEventListener("dispose",C),delete D[o.id];let I=s.get(o);I&&(A.remove(I),s.delete(o)),t.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,e.memory.geometries--}function P(n,o){return D[o.id]===!0||(o.addEventListener("dispose",C),D[o.id]=!0,e.memory.geometries++),o}function w(n){let o=n.attributes;for(let I in o)A.update(o[I],i.ARRAY_BUFFER)}function B(n){let o=[],I=n.index,M=n.attributes.position,E=0;if(I!==null){let Q=I.array;E=I.version;for(let z=0,c=Q.length;z<c;z+=3){let f=Q[z+0],O=Q[z+1],j=Q[z+2];o.push(f,O,O,j,j,f)}}else if(M!==void 0){let Q=M.array;E=M.version;for(let z=0,c=Q.length/3-1;z<c;z+=3){let f=z+0,O=z+1,j=z+2;o.push(f,O,O,j,j,f)}}else return;let a=new(Po(o)?sP:iP)(o,1);a.version=E;let r=s.get(n);r&&A.remove(r),s.set(n,a)}function g(n){let o=s.get(n);if(o){let I=n.index;I!==null&&o.version<I.version&&B(n)}else B(n);return s.get(n)}return{get:P,update:w,getWireframeAttribute:g}}function V0(i,A,e){let t;function D(o){t=o}let s,C;function P(o){s=o.type,C=o.bytesPerElement}function w(o,I){i.drawElements(t,I,s,o*C),e.update(I,t,1)}function B(o,I,M){M!==0&&(i.drawElementsInstanced(t,I,s,o*C,M),e.update(I,t,M))}function g(o,I,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,I,0,s,o,0,M);let a=0;for(let r=0;r<M;r++)a+=I[r];e.update(a,t,1)}function n(o,I,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<o.length;r++)B(o[r]/C,I[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(t,I,0,s,o,0,E,0,M);let r=0;for(let Q=0;Q<M;Q++)r+=I[Q]*E[Q];e.update(r,t,1)}}this.setMode=D,this.setIndex=P,this.render=w,this.renderInstances=B,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function Z0(i){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,C,P){switch(e.calls++,C){case i.TRIANGLES:e.triangles+=P*(s/3);break;case i.LINES:e.lines+=P*(s/2);break;case i.LINE_STRIP:e.lines+=P*(s-1);break;case i.LINE_LOOP:e.lines+=P*s;break;case i.POINTS:e.points+=P*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",C);break}}function D(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:D,update:t}}function J0(i,A,e){let t=new WeakMap,D=new qe;function s(C,P,w){let B=C.morphTargetInfluences,g=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,n=g!==void 0?g.length:0,o=t.get(P);if(o===void 0||o.count!==n){let v=function(){j.dispose(),t.delete(P),P.removeEventListener("dispose",v)};o!==void 0&&o.texture.dispose();let I=P.morphAttributes.position!==void 0,M=P.morphAttributes.normal!==void 0,E=P.morphAttributes.color!==void 0,a=P.morphAttributes.position||[],r=P.morphAttributes.normal||[],Q=P.morphAttributes.color||[],z=0;I===!0&&(z=1),M===!0&&(z=2),E===!0&&(z=3);let c=P.attributes.position.count*z,f=1;c>A.maxTextureSize&&(f=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let O=new Float32Array(c*f*4*n),j=new DP(O,c,f,n);j.type=rD,j.needsUpdate=!0;let U=z*4;for(let l=0;l<n;l++){let b=a[l],AA=r[l],DA=Q[l],sA=c*f*4*l;for(let IA=0;IA<b.count;IA++){let BA=IA*U;I===!0&&(D.fromBufferAttribute(b,IA),O[sA+BA+0]=D.x,O[sA+BA+1]=D.y,O[sA+BA+2]=D.z,O[sA+BA+3]=0),M===!0&&(D.fromBufferAttribute(AA,IA),O[sA+BA+4]=D.x,O[sA+BA+5]=D.y,O[sA+BA+6]=D.z,O[sA+BA+7]=0),E===!0&&(D.fromBufferAttribute(DA,IA),O[sA+BA+8]=D.x,O[sA+BA+9]=D.y,O[sA+BA+10]=D.z,O[sA+BA+11]=DA.itemSize===4?D.w:1)}}o={count:n,texture:j,size:new OA(c,f)},t.set(P,o),P.addEventListener("dispose",v)}if(C.isInstancedMesh===!0&&C.morphTexture!==null)w.getUniforms().setValue(i,"morphTexture",C.morphTexture,e);else{let I=0;for(let E=0;E<B.length;E++)I+=B[E];let M=P.morphTargetsRelative?1:1-I;w.getUniforms().setValue(i,"morphTargetBaseInfluence",M),w.getUniforms().setValue(i,"morphTargetInfluences",B)}w.getUniforms().setValue(i,"morphTargetsTexture",o.texture,e),w.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:s}}function K0(i,A,e,t){let D=new WeakMap;function s(w){let B=t.render.frame,g=w.geometry,n=A.get(w,g);if(D.get(n)!==B&&(A.update(n),D.set(n,B)),w.isInstancedMesh&&(w.hasEventListener("dispose",P)===!1&&w.addEventListener("dispose",P),D.get(w)!==B&&(e.update(w.instanceMatrix,i.ARRAY_BUFFER),w.instanceColor!==null&&e.update(w.instanceColor,i.ARRAY_BUFFER),D.set(w,B))),w.isSkinnedMesh){let o=w.skeleton;D.get(o)!==B&&(o.update(),D.set(o,B))}return n}function C(){D=new WeakMap}function P(w){let B=w.target;B.removeEventListener("dispose",P),e.remove(B.instanceMatrix),B.instanceColor!==null&&e.remove(B.instanceColor)}return{update:s,dispose:C}}var SM=new ut,vM=new ss(1,1),kM=new DP,HM=new AB,VM=new PP,dM=[],uM=[],OM=new Float32Array(16),hM=new Float32Array(9),fM=new Float32Array(4);function EC(i,A,e){let t=i[0];if(t<=0||t>0)return i;let D=A*e,s=dM[D];if(s===void 0&&(s=new Float32Array(D),dM[D]=s),A!==0){t.toArray(s,0);for(let C=1,P=0;C!==A;++C)P+=e,i[C].toArray(s,P)}return s}function ht(i,A){if(i.length!==A.length)return!1;for(let e=0,t=i.length;e<t;e++)if(i[e]!==A[e])return!1;return!0}function ft(i,A){for(let e=0,t=A.length;e<t;e++)i[e]=A[e]}function vg(i,A){let e=uM[A];e===void 0&&(e=new Int32Array(A),uM[A]=e);for(let t=0;t!==A;++t)e[t]=i.allocateTextureUnit();return e}function X0(i,A){let e=this.cache;e[0]!==A&&(i.uniform1f(this.addr,A),e[0]=A)}function W0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2fv(this.addr,A),ft(e,A)}}function q0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(ht(e,A))return;i.uniform3fv(this.addr,A),ft(e,A)}}function _0(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4fv(this.addr,A),ft(e,A)}}function $0(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix2fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;fM.set(t),i.uniformMatrix2fv(this.addr,!1,fM),ft(e,t)}}function AT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix3fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;hM.set(t),i.uniformMatrix3fv(this.addr,!1,hM),ft(e,t)}}function eT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(ht(e,A))return;i.uniformMatrix4fv(this.addr,!1,A),ft(e,A)}else{if(ht(e,t))return;OM.set(t),i.uniformMatrix4fv(this.addr,!1,OM),ft(e,t)}}function tT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1i(this.addr,A),e[0]=A)}function DT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2iv(this.addr,A),ft(e,A)}}function iT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(ht(e,A))return;i.uniform3iv(this.addr,A),ft(e,A)}}function sT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4iv(this.addr,A),ft(e,A)}}function CT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1ui(this.addr,A),e[0]=A)}function PT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(ht(e,A))return;i.uniform2uiv(this.addr,A),ft(e,A)}}function wT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(ht(e,A))return;i.uniform3uiv(this.addr,A),ft(e,A)}}function BT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(ht(e,A))return;i.uniform4uiv(this.addr,A),ft(e,A)}}function gT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D);let s;this.type===i.SAMPLER_2D_SHADOW?(vM.compareFunction=Do,s=vM):s=SM,e.setTexture2D(A||s,D)}function nT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture3D(A||HM,D)}function oT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTextureCube(A||VM,D)}function IT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture2DArray(A||kM,D)}function rT(i){switch(i){case 5126:return X0;case 35664:return W0;case 35665:return q0;case 35666:return _0;case 35674:return $0;case 35675:return AT;case 35676:return eT;case 5124:case 35670:return tT;case 35667:case 35671:return DT;case 35668:case 35672:return iT;case 35669:case 35673:return sT;case 5125:return CT;case 36294:return PT;case 36295:return wT;case 36296:return BT;case 35678:case 36198:case 36298:case 36306:case 35682:return gT;case 35679:case 36299:case 36307:return nT;case 35680:case 36300:case 36308:case 36293:return oT;case 36289:case 36303:case 36311:case 36292:return IT}}function MT(i,A){i.uniform1fv(this.addr,A)}function aT(i,A){let e=EC(A,this.size,2);i.uniform2fv(this.addr,e)}function cT(i,A){let e=EC(A,this.size,3);i.uniform3fv(this.addr,e)}function ET(i,A){let e=EC(A,this.size,4);i.uniform4fv(this.addr,e)}function zT(i,A){let e=EC(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function TT(i,A){let e=EC(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function QT(i,A){let e=EC(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jT(i,A){i.uniform1iv(this.addr,A)}function lT(i,A){i.uniform2iv(this.addr,A)}function vT(i,A){i.uniform3iv(this.addr,A)}function dT(i,A){i.uniform4iv(this.addr,A)}function uT(i,A){i.uniform1uiv(this.addr,A)}function OT(i,A){i.uniform2uiv(this.addr,A)}function hT(i,A){i.uniform3uiv(this.addr,A)}function fT(i,A){i.uniform4uiv(this.addr,A)}function UT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture2D(A[C]||SM,s[C])}function GT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture3D(A[C]||HM,s[C])}function mT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTextureCube(A[C]||VM,s[C])}function LT(i,A,e){let t=this.cache,D=A.length,s=vg(e,D);ht(t,s)||(i.uniform1iv(this.addr,s),ft(t,s));for(let C=0;C!==D;++C)e.setTexture2DArray(A[C]||kM,s[C])}function NT(i){switch(i){case 5126:return MT;case 35664:return aT;case 35665:return cT;case 35666:return ET;case 35674:return zT;case 35675:return TT;case 35676:return QT;case 5124:case 35670:return jT;case 35667:case 35671:return lT;case 35668:case 35672:return vT;case 35669:case 35673:return dT;case 5125:return uT;case 36294:return OT;case 36295:return hT;case 36296:return fT;case 35678:case 36198:case 36298:case 36306:case 35682:return UT;case 35679:case 36299:case 36307:return GT;case 35680:case 36300:case 36308:case 36293:return mT;case 36289:case 36303:case 36311:case 36292:return LT}}var zo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=rT(e.type)}},To=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=NT(e.type)}},Qo=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let D=this.seq;for(let s=0,C=D.length;s!==C;++s){let P=D[s];P.setValue(A,e[P.id],t)}}},Eo=/(\w+)(\])?(\[|\.)?/g;function UM(i,A){i.seq.push(A),i.map[A.id]=A}function xT(i,A,e){let t=i.name,D=t.length;for(Eo.lastIndex=0;;){let s=Eo.exec(t),C=Eo.lastIndex,P=s[1],w=s[2]==="]",B=s[3];if(w&&(P=P|0),B===void 0||B==="["&&C+2===D){UM(e,B===void 0?new zo(P,i,A):new To(P,i,A));break}else{let n=e.map[P];n===void 0&&(n=new Qo(P),UM(e,n)),e=n}}}var aC=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let D=0;D<t;++D){let s=A.getActiveUniform(e,D),C=A.getUniformLocation(e,s.name);xT(s,C,this)}}setValue(A,e,t,D){let s=this.map[e];s!==void 0&&s.setValue(A,t,D)}setOptional(A,e,t){let D=e[t];D!==void 0&&this.setValue(A,t,D)}static upload(A,e,t,D){for(let s=0,C=e.length;s!==C;++s){let P=e[s],w=t[P.id];w.needsUpdate!==!1&&P.setValue(A,w.value,D)}}static seqWithValue(A,e){let t=[];for(let D=0,s=A.length;D!==s;++D){let C=A[D];C.id in e&&t.push(C)}return t}};function GM(i,A,e){let t=i.createShader(A);return i.shaderSource(t,e),i.compileShader(t),t}var yT=37297,RT=0;function bT(i,A){let e=i.split(`
`),t=[],D=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let C=D;C<s;C++){let P=C+1;t.push(`${P===A?">":" "} ${P}: ${e[C]}`)}return t.join(`
`)}var mM=new he;function YT(i){Ye._getMatrix(mM,Ye.workingColorSpace,i);let A=`mat3( ${mM.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case AP:return[A,"LinearTransferOETF"];case At:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function LM(i,A,e){let t=i.getShaderParameter(A,i.COMPILE_STATUS),D=i.getShaderInfoLog(A).trim();if(t&&D==="")return"";let s=/ERROR: 0:(\d+)/.exec(D);if(s){let C=parseInt(s[1]);return e.toUpperCase()+`

`+D+`

`+bT(i.getShaderSource(A),C)}else return D}function pT(i,A){let e=YT(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function FT(i,A){let e;switch(A){case UB:e="Linear";break;case GB:e="Reinhard";break;case mB:e="Cineon";break;case gC:e="ACESFilmic";break;case LB:e="AgX";break;case NB:e="Neutral";break;case Vr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jg=new k;function ST(){Ye.getLuminanceCoefficients(jg);let i=jg.x.toFixed(4),A=jg.y.toFixed(4),e=jg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kP).join(`
`)}function HT(i){let A=[];for(let e in i){let t=i[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function VT(i,A){let e={},t=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let D=0;D<t;D++){let s=i.getActiveAttrib(A,D),C=s.name,P=1;s.type===i.FLOAT_MAT2&&(P=2),s.type===i.FLOAT_MAT3&&(P=3),s.type===i.FLOAT_MAT4&&(P=4),e[C]={type:s.type,location:i.getAttribLocation(A,C),locationSize:P}}return e}function kP(i){return i!==""}function NM(i,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function xM(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var ZT=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(ZT,KT)}var JT=new Map;function KT(i,A){let e=be[A];if(e===void 0){let t=JT.get(A);if(t!==void 0)e=be[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return jo(e)}var XT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yM(i){return i.replace(XT,WT)}function WT(i,A,e,t){let D="";for(let s=parseInt(A);s<parseInt(e);s++)D+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return D}function RM(i){let A=`precision ${i.precision} float;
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
#define LOW_PRECISION`),A}function qT(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sn?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===QB?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===SD&&(A="SHADOWMAP_TYPE_VSM"),A}function _T(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case Is:A="ENVMAP_TYPE_CUBE";break;case yP:A="ENVMAP_TYPE_CUBE_UV";break}return A}function $T(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(A="ENVMAP_MODE_REFRACTION"),A}function AQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vn:A="ENVMAP_BLENDING_MULTIPLY";break;case kr:A="ENVMAP_BLENDING_MIX";break;case Hr:A="ENVMAP_BLENDING_ADD";break}return A}function eQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function tQ(i,A,e,t){let D=i.getContext(),s=e.defines,C=e.vertexShader,P=e.fragmentShader,w=qT(e),B=_T(e),g=$T(e),n=AQ(e),o=eQ(e),I=kT(e),M=HT(s),E=D.createProgram(),a,r,Q=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(kP).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(kP).join(`
`),r.length>0&&(r+=`
`)):(a=[RM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEM
