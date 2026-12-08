var Gr=0,Hn=1,mr=2;var kn=1,lB=2,kD=3,UD=0,Nt=1,Ze=2,ht=0,es=1,Mi=2,Vn=3,Zn=4,vB=5,CD=100,Lr=101,xr=102,Nr=103,yr=104,rs=200,Rr=201,br=202,Yr=203,qw=204,_w=205,yP=206,pr=207,RP=208,Fr=209,Sr=210,Hr=211,kr=212,Vr=213,Zr=214,dB=0,uB=1,hB=2,ts=3,OB=4,fB=5,UB=6,GB=7,Jn=0,Jr=1,Kr=2,ai=0,mB=1,LB=2,xB=3,IC=4,Xr=5,NB=6,yB=7,mn="attached",Wr="detached",Kn=300,Ms=301,as=302,RB=303,bB=304,bP=306,gt=1e3,bD=1001,AC=1002,ut=1003,YB=1004;var cs=1005;var Jt=1006,rC=1007;var LD=1008;var aD=1009,Xn=1010,Wn=1011,MC=1012,pB=1013,Ni=1014,cD=1015,Yt=1016,FB=1017,SB=1018,ci=1020,qn=35902,_n=1021,$n=1022,Xt=1023,Ao=1024,eo=1025,As=1026,Ci=1027,HB=1028,kB=1029,to=1030,VB=1031;var ZB=1033,YP=33776,pP=33777,FP=33778,SP=33779,JB=35840,KB=35841,XB=35842,WB=35843,qB=36196,_B=37492,$B=37496,Ag=37808,eg=37809,tg=37810,Dg=37811,ig=37812,sg=37813,Cg=37814,Pg=37815,wg=37816,Bg=37817,gg=37818,ng=37819,og=37820,Ig=37821,HP=36492,rg=36494,Mg=36495,Do=36283,ag=36284,cg=36285,Eg=36286,qr=2200,_r=2201,$r=2202,Ds=2300,is=2301,Ww=2302,_i=2400,$i=2401,eP=2402,zg=2500,AM=2501,io=0,kP=1,aC=2,eM=3200,tM=3201;var Tg=0,DM=1,Ei="",oe="srgb",Rt="srgb-linear",tP="linear",tt="srgb";var qi=7680;var Ln=519,iM=512,sM=513,CM=514,so=515,PM=516,wM=517,BM=518,gM=519,$w=35044;var Co="300 es",YD=2e3,DP=2001,pD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let i=t.slice(0);for(let s=0,C=i.length;s<C;s++)i[s].call(this,A);A.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],YI=1234567,qC=Math.PI/180,ss=180/Math.PI;function rD(){let D=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(St[D&255]+St[D>>8&255]+St[D>>16&255]+St[D>>24&255]+"-"+St[A&255]+St[A>>8&255]+"-"+St[A>>16&15|64]+St[A>>24&255]+"-"+St[e&63|128]+St[e>>8&255]+"-"+St[e>>16&255]+St[e>>24&255]+St[t&255]+St[t>>8&255]+St[t>>16&255]+St[t>>24&255]).toLowerCase()}function Re(D,A,e){return Math.max(A,Math.min(e,D))}function Po(D,A){return(D%A+A)%A}function Ga(D,A,e,t,i){return t+(D-A)*(i-t)/(e-A)}function ma(D,A,e){return D!==A?(e-D)/(A-D):0}function _C(D,A,e){return(1-e)*D+e*A}function La(D,A,e,t){return _C(D,A,1-Math.exp(-e*t))}function xa(D,A=1){return A-Math.abs(Po(D,A*2)-A)}function Na(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*(3-2*D))}function ya(D,A,e){return D<=A?0:D>=e?1:(D=(D-A)/(e-A),D*D*D*(D*(D*6-15)+10))}function Ra(D,A){return D+Math.floor(Math.random()*(A-D+1))}function ba(D,A){return D+Math.random()*(A-D)}function Ya(D){return D*(.5-Math.random())}function pa(D){D!==void 0&&(YI=D);let A=YI+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Fa(D){return D*qC}function Sa(D){return D*ss}function Ha(D){return(D&D-1)===0&&D!==0}function ka(D){return Math.pow(2,Math.ceil(Math.log(D)/Math.LN2))}function Va(D){return Math.pow(2,Math.floor(Math.log(D)/Math.LN2))}function Za(D,A,e,t,i){let s=Math.cos,C=Math.sin,P=s(e/2),w=C(e/2),B=s((A+t)/2),g=C((A+t)/2),n=s((A-t)/2),o=C((A-t)/2),I=s((t-A)/2),M=C((t-A)/2);switch(i){case"XYX":D.set(P*g,w*n,w*o,P*B);break;case"YZY":D.set(w*o,P*g,w*n,P*B);break;case"ZXZ":D.set(w*n,w*o,P*g,P*B);break;case"XZX":D.set(P*g,w*M,w*I,P*B);break;case"YXY":D.set(w*I,P*g,w*M,P*B);break;case"ZYZ":D.set(w*M,w*I,P*g,P*B);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fD(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return D/4294967295;case Uint16Array:return D/65535;case Uint8Array:return D/255;case Int32Array:return Math.max(D/2147483647,-1);case Int16Array:return Math.max(D/32767,-1);case Int8Array:return Math.max(D/127,-1);default:throw new Error("Invalid component type.")}}function Ct(D,A){switch(A.constructor){case Float32Array:return D;case Uint32Array:return Math.round(D*4294967295);case Uint16Array:return Math.round(D*65535);case Uint8Array:return Math.round(D*255);case Int32Array:return Math.round(D*2147483647);case Int16Array:return Math.round(D*32767);case Int8Array:return Math.round(D*127);default:throw new Error("Invalid component type.")}}var wo={DEG2RAD:qC,RAD2DEG:ss,generateUUID:rD,clamp:Re,euclideanModulo:Po,mapLinear:Ga,inverseLerp:ma,lerp:_C,damp:La,pingpong:xa,smoothstep:Na,smootherstep:ya,randInt:Ra,randFloat:ba,randFloatSpread:Ya,seededRandom:pa,degToRad:Fa,radToDeg:Sa,isPowerOfTwo:Ha,ceilPowerOfTwo:ka,floorPowerOfTwo:Va,setQuaternionFromProperEuler:Za,normalize:Ct,denormalize:fD},UA=class D{constructor(A=0,e=0){D.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,i=A.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=Re(this.x,A.x,e.x),this.y=Re(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=Re(this.x,A,e),this.y=Re(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Re(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Re(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),i=Math.sin(e),s=this.x-A.x,C=this.y-A.y;return this.x=s*t-C*i+A.x,this.y=s*i+C*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class D{constructor(A,e,t,i,s,C,P,w,B){D.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,C,P,w,B)}set(A,e,t,i,s,C,P,w,B){let g=this.elements;return g[0]=A,g[1]=i,g[2]=P,g[3]=e,g[4]=s,g[5]=w,g[6]=t,g[7]=C,g[8]=B,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,C=t[0],P=t[3],w=t[6],B=t[1],g=t[4],n=t[7],o=t[2],I=t[5],M=t[8],E=i[0],a=i[3],r=i[6],j=i[1],T=i[4],c=i[7],h=i[2],O=i[5],v=i[8];return s[0]=C*E+P*j+w*h,s[3]=C*a+P*T+w*O,s[6]=C*r+P*c+w*v,s[1]=B*E+g*j+n*h,s[4]=B*a+g*T+n*O,s[7]=B*r+g*c+n*v,s[2]=o*E+I*j+M*h,s[5]=o*a+I*T+M*O,s[8]=o*r+I*c+M*v,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8];return e*C*g-e*P*B-t*s*g+t*P*w+i*s*B-i*C*w}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8],n=g*C-P*B,o=P*w-g*s,I=B*s-C*w,M=e*n+t*o+i*I;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(i*B-g*t)*E,A[2]=(P*t-i*C)*E,A[3]=o*E,A[4]=(g*e-i*w)*E,A[5]=(i*s-P*e)*E,A[6]=I*E,A[7]=(t*w-B*e)*E,A[8]=(C*e-t*s)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,i,s,C,P){let w=Math.cos(s),B=Math.sin(s);return this.set(t*w,t*B,-t*(w*C+B*P)+C+A,-i*B,i*w,-i*(-B*C+w*P)+P+e,0,0,1),this}scale(A,e){return this.premultiply(tn.makeScale(A,e)),this}rotate(A){return this.premultiply(tn.makeRotation(-A)),this}translate(A,e){return this.premultiply(tn.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},tn=new fe;function Bo(D){for(let A=D.length-1;A>=0;--A)if(D[A]>=65535)return!0;return!1}function eC(D){return document.createElementNS("http://www.w3.org/1999/xhtml",D)}function nM(){let D=eC("canvas");return D.style.display="block",D}var pI={};function Es(D){D in pI||(pI[D]=!0,console.warn(D))}function oM(D,A,e){return new Promise(function(t,i){function s(){switch(D.clientWaitSync(A,D.SYNC_FLUSH_COMMANDS_BIT,0)){case D.WAIT_FAILED:i();break;case D.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function IM(D){let A=D.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function rM(D){let A=D.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var FI=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),SI=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ja(){let D={enabled:!0,workingColorSpace:Rt,spaces:{},convert:function(i,s,C){return this.enabled===!1||s===C||!s||!C||(this.spaces[s].transfer===tt&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[s].primaries!==this.spaces[C].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[C].fromXYZ)),this.spaces[C].transfer===tt&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?tP:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,C){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[C].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return D.define({[Rt]:{primaries:A,whitePoint:t,transfer:tP,toXYZ:FI,fromXYZ:SI,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oe},outputColorSpaceConfig:{drawingBufferColorSpace:oe}},[oe]:{primaries:A,whitePoint:t,transfer:tt,toXYZ:FI,fromXYZ:SI,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oe}}}),D}var pe=Ja();function si(D){return D<.04045?D*.0773993808:Math.pow(D*.9478672986+.0521327014,2.4)}function _s(D){return D<.0031308?D*12.92:1.055*Math.pow(D,.41666)-.055}var xs,AB=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{xs===void 0&&(xs=eC("canvas")),xs.width=A.width,xs.height=A.height;let t=xs.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=xs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=eC("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let i=t.getImageData(0,0,A.width,A.height),s=i.data;for(let C=0;C<s.length;C++)s[C]=si(s[C]/255)*255;return t.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(si(e[t]/255)*255):e[t]=si(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Ka=0,iP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ka++}),this.uuid=rD(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let C=0,P=i.length;C<P;C++)i[C].isDataTexture?s.push(Dn(i[C].image)):s.push(Dn(i[C]))}else s=Dn(i);t.url=s}return e||(A.images[this.uuid]=t),t}};function Dn(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap?AB.getDataURL(D):D.data?{data:Array.from(D.data),width:D.width,height:D.height,type:D.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xa=0,Ut=class D extends pD{constructor(A=D.DEFAULT_IMAGE,e=D.DEFAULT_MAPPING,t=bD,i=bD,s=Jt,C=LD,P=Xt,w=aD,B=D.DEFAULT_ANISOTROPY,g=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xa++}),this.uuid=rD(),this.name="",this.source=new iP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=C,this.anisotropy=B,this.format=P,this.internalFormat=null,this.type=w,this.offset=new UA(0,0),this.repeat=new UA(1,1),this.center=new UA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Kn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case gt:A.x=A.x-Math.floor(A.x);break;case bD:A.x=A.x<0?0:1;break;case AC:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case gt:A.y=A.y-Math.floor(A.y);break;case bD:A.y=A.y<0?0:1;break;case AC:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Kn;Ut.DEFAULT_ANISOTROPY=1;var $e=class D{constructor(A=0,e=0,t=0,i=1){D.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,i){return this.x=A,this.y=e,this.z=t,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=this.w,C=A.elements;return this.x=C[0]*e+C[4]*t+C[8]*i+C[12]*s,this.y=C[1]*e+C[5]*t+C[9]*i+C[13]*s,this.z=C[2]*e+C[6]*t+C[10]*i+C[14]*s,this.w=C[3]*e+C[7]*t+C[11]*i+C[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,i,s,w=A.elements,B=w[0],g=w[4],n=w[8],o=w[1],I=w[5],M=w[9],E=w[2],a=w[6],r=w[10];if(Math.abs(g-o)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+o)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(B+I+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(B+1)/2,c=(I+1)/2,h=(r+1)/2,O=(g+o)/4,v=(n+E)/4,G=(M+a)/4;return T>c&&T>h?T<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(T),i=O/t,s=v/t):c>h?c<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(c),t=O/i,s=G/i):h<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(h),t=v/s,i=G/s),this.set(t,i,s,e),this}let j=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(o-g)*(o-g));return Math.abs(j)<.001&&(j=1),this.x=(a-M)/j,this.y=(n-E)/j,this.z=(o-g)/j,this.w=Math.acos((B+I+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=Re(this.x,A.x,e.x),this.y=Re(this.y,A.y,e.y),this.z=Re(this.z,A.z,e.z),this.w=Re(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=Re(this.x,A,e),this.y=Re(this.y,A,e),this.z=Re(this.z,A,e),this.w=Re(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Re(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eB=class extends pD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new $e(0,0,A,e),this.scissorTest=!1,this.viewport=new $e(0,0,A,e);let i={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new Ut(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let C=t.count;for(let P=0;P<C;P++)this.textures[P]=s.clone(),this.textures[P].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,i=A.textures.length;t<i;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new iP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends eB{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},sP=class extends Ut{constructor(A=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=bD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var tB=class extends Ut{constructor(A=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=ut,this.minFilter=ut,this.wrapR=bD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dt=class{constructor(A=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=i}static slerpFlat(A,e,t,i,s,C,P){let w=t[i+0],B=t[i+1],g=t[i+2],n=t[i+3],o=s[C+0],I=s[C+1],M=s[C+2],E=s[C+3];if(P===0){A[e+0]=w,A[e+1]=B,A[e+2]=g,A[e+3]=n;return}if(P===1){A[e+0]=o,A[e+1]=I,A[e+2]=M,A[e+3]=E;return}if(n!==E||w!==o||B!==I||g!==M){let a=1-P,r=w*o+B*I+g*M+n*E,j=r>=0?1:-1,T=1-r*r;if(T>Number.EPSILON){let h=Math.sqrt(T),O=Math.atan2(h,r*j);a=Math.sin(a*O)/h,P=Math.sin(P*O)/h}let c=P*j;if(w=w*a+o*c,B=B*a+I*c,g=g*a+M*c,n=n*a+E*c,a===1-P){let h=1/Math.sqrt(w*w+B*B+g*g+n*n);w*=h,B*=h,g*=h,n*=h}}A[e]=w,A[e+1]=B,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,t,i,s,C){let P=t[i],w=t[i+1],B=t[i+2],g=t[i+3],n=s[C],o=s[C+1],I=s[C+2],M=s[C+3];return A[e]=P*M+g*n+w*I-B*o,A[e+1]=w*M+g*o+B*n-P*I,A[e+2]=B*M+g*I+P*o-w*n,A[e+3]=g*M-P*n-w*o-B*I,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,i){return this._x=A,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,i=A._y,s=A._z,C=A._order,P=Math.cos,w=Math.sin,B=P(t/2),g=P(i/2),n=P(s/2),o=w(t/2),I=w(i/2),M=w(s/2);switch(C){case"XYZ":this._x=o*g*n+B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n-o*I*M;break;case"YXZ":this._x=o*g*n+B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n+o*I*M;break;case"ZXY":this._x=o*g*n-B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n-o*I*M;break;case"ZYX":this._x=o*g*n-B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n+o*I*M;break;case"YZX":this._x=o*g*n+B*I*M,this._y=B*I*n+o*g*M,this._z=B*g*M-o*I*n,this._w=B*g*n-o*I*M;break;case"XZY":this._x=o*g*n-B*I*M,this._y=B*I*n-o*g*M,this._z=B*g*M+o*I*n,this._w=B*g*n+o*I*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+C)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,i=Math.sin(t);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],i=e[4],s=e[8],C=e[1],P=e[5],w=e[9],B=e[2],g=e[6],n=e[10],o=t+P+n;if(o>0){let I=.5/Math.sqrt(o+1);this._w=.25/I,this._x=(g-w)*I,this._y=(s-B)*I,this._z=(C-i)*I}else if(t>P&&t>n){let I=2*Math.sqrt(1+t-P-n);this._w=(g-w)/I,this._x=.25*I,this._y=(i+C)/I,this._z=(s+B)/I}else if(P>n){let I=2*Math.sqrt(1+P-t-n);this._w=(s-B)/I,this._x=(i+C)/I,this._y=.25*I,this._z=(w+g)/I}else{let I=2*Math.sqrt(1+n-t-P);this._w=(C-i)/I,this._x=(s+B)/I,this._y=(w+g)/I,this._z=.25*I}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(Re(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,i=A._y,s=A._z,C=A._w,P=e._x,w=e._y,B=e._z,g=e._w;return this._x=t*g+C*P+i*B-s*w,this._y=i*g+C*w+s*P-t*B,this._z=s*g+C*B+t*w-i*P,this._w=C*g-t*P-i*w-s*B,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,i=this._y,s=this._z,C=this._w,P=C*A._w+t*A._x+i*A._y+s*A._z;if(P<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,P=-P):this.copy(A),P>=1)return this._w=C,this._x=t,this._y=i,this._z=s,this;let w=1-P*P;if(w<=Number.EPSILON){let I=1-e;return this._w=I*C+e*this._w,this._x=I*t+e*this._x,this._y=I*i+e*this._y,this._z=I*s+e*this._z,this.normalize(),this}let B=Math.sqrt(w),g=Math.atan2(B,P),n=Math.sin((1-e)*g)/B,o=Math.sin(e*g)/B;return this._w=C*n+this._w*o,this._x=t*n+this._x*o,this._y=i*n+this._y*o,this._z=s*n+this._z*o,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class D{constructor(A=0,e=0,t=0){D.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(HI.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(HI.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*i,this.y=s[1]*e+s[4]*t+s[7]*i,this.z=s[2]*e+s[5]*t+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=A.elements,C=1/(s[3]*e+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*i+s[12])*C,this.y=(s[1]*e+s[5]*t+s[9]*i+s[13])*C,this.z=(s[2]*e+s[6]*t+s[10]*i+s[14])*C,this}applyQuaternion(A){let e=this.x,t=this.y,i=this.z,s=A.x,C=A.y,P=A.z,w=A.w,B=2*(C*i-P*t),g=2*(P*e-s*i),n=2*(s*t-C*e);return this.x=e+w*B+C*n-P*g,this.y=t+w*g+P*B-s*n,this.z=i+w*n+s*g-C*B,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*i,this.y=s[1]*e+s[5]*t+s[9]*i,this.z=s[2]*e+s[6]*t+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=Re(this.x,A.x,e.x),this.y=Re(this.y,A.y,e.y),this.z=Re(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=Re(this.x,A,e),this.y=Re(this.y,A,e),this.z=Re(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(Re(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,i=A.y,s=A.z,C=e.x,P=e.y,w=e.z;return this.x=i*w-s*P,this.y=s*C-t*w,this.z=t*P-i*C,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return sn.copy(this).projectOnVector(A),this.sub(sn)}reflect(A){return this.sub(sn.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(Re(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,i=this.z-A.z;return e*e+t*t+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let i=Math.sin(e)*A;return this.x=i*Math.sin(t),this.y=Math.cos(e)*A,this.z=i*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sn=new J,HI=new dt,bt=class{constructor(A=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(uD.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(uD.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=uD.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let C=0,P=s.count;C<P;C++)A.isMesh===!0?A.getVertexPosition(C,uD):uD.fromBufferAttribute(s,C),uD.applyMatrix4(A.matrixWorld),this.expandByPoint(uD);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Tw.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Tw.copy(t.boundingBox)),Tw.applyMatrix4(A.matrixWorld),this.union(Tw)}let i=A.children;for(let s=0,C=i.length;s<C;s++)this.expandByObject(i[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,uD),uD.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(pC),Qw.subVectors(this.max,pC),Ns.subVectors(A.a,pC),ys.subVectors(A.b,pC),Rs.subVectors(A.c,pC),li.subVectors(ys,Ns),vi.subVectors(Rs,ys),Ji.subVectors(Ns,Rs);let e=[0,-li.z,li.y,0,-vi.z,vi.y,0,-Ji.z,Ji.y,li.z,0,-li.x,vi.z,0,-vi.x,Ji.z,0,-Ji.x,-li.y,li.x,0,-vi.y,vi.x,0,-Ji.y,Ji.x,0];return!Cn(e,Ns,ys,Rs,Qw)||(e=[1,0,0,0,1,0,0,0,1],!Cn(e,Ns,ys,Rs,Qw))?!1:(jw.crossVectors(li,vi),e=[jw.x,jw.y,jw.z],Cn(e,Ns,ys,Rs,Qw))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,uD).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(uD).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(qD[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),qD[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),qD[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),qD[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),qD[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),qD[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),qD[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),qD[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(qD),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},qD=[new J,new J,new J,new J,new J,new J,new J,new J],uD=new J,Tw=new bt,Ns=new J,ys=new J,Rs=new J,li=new J,vi=new J,Ji=new J,pC=new J,Qw=new J,jw=new J,Ki=new J;function Cn(D,A,e,t,i){for(let s=0,C=D.length-3;s<=C;s+=3){Ki.fromArray(D,s);let P=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),w=A.dot(Ki),B=e.dot(Ki),g=t.dot(Ki);if(Math.max(-Math.max(w,B,g),Math.min(w,B,g))>P)return!1}return!0}var Wa=new bt,FC=new J,Pn=new J,eD=class{constructor(A=new J,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):Wa.setFromPoints(A).getCenter(t);let i=0;for(let s=0,C=A.length;s<C;s++)i=Math.max(i,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;FC.subVectors(A,this.center);let e=FC.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(FC,i/t),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Pn.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(FC.copy(A.center).add(Pn)),this.expandByPoint(FC.copy(A.center).sub(Pn))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},_D=new J,wn=new J,lw=new J,di=new J,Bn=new J,vw=new J,gn=new J,fi=class{constructor(A=new J,e=new J(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,_D)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=_D.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(_D.copy(this.origin).addScaledVector(this.direction,e),_D.distanceToSquared(A))}distanceSqToSegment(A,e,t,i){wn.copy(A).add(e).multiplyScalar(.5),lw.copy(e).sub(A).normalize(),di.copy(this.origin).sub(wn);let s=A.distanceTo(e)*.5,C=-this.direction.dot(lw),P=di.dot(this.direction),w=-di.dot(lw),B=di.lengthSq(),g=Math.abs(1-C*C),n,o,I,M;if(g>0)if(n=C*w-P,o=C*P-w,M=s*g,n>=0)if(o>=-M)if(o<=M){let E=1/g;n*=E,o*=E,I=n*(n+C*o+2*P)+o*(C*n+o+2*w)+B}else o=s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;else o=-s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;else o<=-M?(n=Math.max(0,-(-C*s+P)),o=n>0?-s:Math.min(Math.max(-s,-w),s),I=-n*n+o*(o+2*w)+B):o<=M?(n=0,o=Math.min(Math.max(-s,-w),s),I=o*(o+2*w)+B):(n=Math.max(0,-(C*s+P)),o=n>0?s:Math.min(Math.max(-s,-w),s),I=-n*n+o*(o+2*w)+B);else o=C>0?-s:s,n=Math.max(0,-(C*o+P)),I=-n*n+o*(o+2*w)+B;return t&&t.copy(this.origin).addScaledVector(this.direction,n),i&&i.copy(wn).addScaledVector(lw,o),I}intersectSphere(A,e){_D.subVectors(A.center,this.origin);let t=_D.dot(this.direction),i=_D.dot(_D)-t*t,s=A.radius*A.radius;if(i>s)return null;let C=Math.sqrt(s-i),P=t-C,w=t+C;return w<0?null:P<0?this.at(w,e):this.at(P,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,i,s,C,P,w,B=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,o=this.origin;return B>=0?(t=(A.min.x-o.x)*B,i=(A.max.x-o.x)*B):(t=(A.max.x-o.x)*B,i=(A.min.x-o.x)*B),g>=0?(s=(A.min.y-o.y)*g,C=(A.max.y-o.y)*g):(s=(A.max.y-o.y)*g,C=(A.min.y-o.y)*g),t>C||s>i||((s>t||isNaN(t))&&(t=s),(C<i||isNaN(i))&&(i=C),n>=0?(P=(A.min.z-o.z)*n,w=(A.max.z-o.z)*n):(P=(A.max.z-o.z)*n,w=(A.min.z-o.z)*n),t>w||P>i)||((P>t||t!==t)&&(t=P),(w<i||i!==i)&&(i=w),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(A){return this.intersectBox(A,_D)!==null}intersectTriangle(A,e,t,i,s){Bn.subVectors(e,A),vw.subVectors(t,A),gn.crossVectors(Bn,vw);let C=this.direction.dot(gn),P;if(C>0){if(i)return null;P=1}else if(C<0)P=-1,C=-C;else return null;di.subVectors(this.origin,A);let w=P*this.direction.dot(vw.crossVectors(di,vw));if(w<0)return null;let B=P*this.direction.dot(Bn.cross(di));if(B<0||w+B>C)return null;let g=-P*di.dot(gn);return g<0?null:this.at(g/C,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class D{constructor(A,e,t,i,s,C,P,w,B,g,n,o,I,M,E,a){D.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,C,P,w,B,g,n,o,I,M,E,a)}set(A,e,t,i,s,C,P,w,B,g,n,o,I,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=t,r[12]=i,r[1]=s,r[5]=C,r[9]=P,r[13]=w,r[2]=B,r[6]=g,r[10]=n,r[14]=o,r[3]=I,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new D().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,i=1/bs.setFromMatrixColumn(A,0).length(),s=1/bs.setFromMatrixColumn(A,1).length(),C=1/bs.setFromMatrixColumn(A,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*C,e[9]=t[9]*C,e[10]=t[10]*C,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,i=A.y,s=A.z,C=Math.cos(t),P=Math.sin(t),w=Math.cos(i),B=Math.sin(i),g=Math.cos(s),n=Math.sin(s);if(A.order==="XYZ"){let o=C*g,I=C*n,M=P*g,E=P*n;e[0]=w*g,e[4]=-w*n,e[8]=B,e[1]=I+M*B,e[5]=o-E*B,e[9]=-P*w,e[2]=E-o*B,e[6]=M+I*B,e[10]=C*w}else if(A.order==="YXZ"){let o=w*g,I=w*n,M=B*g,E=B*n;e[0]=o+E*P,e[4]=M*P-I,e[8]=C*B,e[1]=C*n,e[5]=C*g,e[9]=-P,e[2]=I*P-M,e[6]=E+o*P,e[10]=C*w}else if(A.order==="ZXY"){let o=w*g,I=w*n,M=B*g,E=B*n;e[0]=o-E*P,e[4]=-C*n,e[8]=M+I*P,e[1]=I+M*P,e[5]=C*g,e[9]=E-o*P,e[2]=-C*B,e[6]=P,e[10]=C*w}else if(A.order==="ZYX"){let o=C*g,I=C*n,M=P*g,E=P*n;e[0]=w*g,e[4]=M*B-I,e[8]=o*B+E,e[1]=w*n,e[5]=E*B+o,e[9]=I*B-M,e[2]=-B,e[6]=P*w,e[10]=C*w}else if(A.order==="YZX"){let o=C*w,I=C*B,M=P*w,E=P*B;e[0]=w*g,e[4]=E-o*n,e[8]=M*n+I,e[1]=n,e[5]=C*g,e[9]=-P*g,e[2]=-B*g,e[6]=I*n+M,e[10]=o-E*n}else if(A.order==="XZY"){let o=C*w,I=C*B,M=P*w,E=P*B;e[0]=w*g,e[4]=-n,e[8]=B*g,e[1]=o*n+E,e[5]=C*g,e[9]=I*n-M,e[2]=M*n-I,e[6]=P*g,e[10]=E*n+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(qa,A,_a)}lookAt(A,e,t){let i=this.elements;return iD.subVectors(A,e),iD.lengthSq()===0&&(iD.z=1),iD.normalize(),ui.crossVectors(t,iD),ui.lengthSq()===0&&(Math.abs(t.z)===1?iD.x+=1e-4:iD.z+=1e-4,iD.normalize(),ui.crossVectors(t,iD)),ui.normalize(),dw.crossVectors(iD,ui),i[0]=ui.x,i[4]=dw.x,i[8]=iD.x,i[1]=ui.y,i[5]=dw.y,i[9]=iD.y,i[2]=ui.z,i[6]=dw.z,i[10]=iD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,C=t[0],P=t[4],w=t[8],B=t[12],g=t[1],n=t[5],o=t[9],I=t[13],M=t[2],E=t[6],a=t[10],r=t[14],j=t[3],T=t[7],c=t[11],h=t[15],O=i[0],v=i[4],G=i[8],u=i[12],d=i[1],p=i[5],$=i[9],sA=i[13],PA=i[2],cA=i[6],oA=i[10],CA=i[14],tA=i[3],gA=i[7],hA=i[11],ZA=i[15];return s[0]=C*O+P*d+w*PA+B*tA,s[4]=C*v+P*p+w*cA+B*gA,s[8]=C*G+P*$+w*oA+B*hA,s[12]=C*u+P*sA+w*CA+B*ZA,s[1]=g*O+n*d+o*PA+I*tA,s[5]=g*v+n*p+o*cA+I*gA,s[9]=g*G+n*$+o*oA+I*hA,s[13]=g*u+n*sA+o*CA+I*ZA,s[2]=M*O+E*d+a*PA+r*tA,s[6]=M*v+E*p+a*cA+r*gA,s[10]=M*G+E*$+a*oA+r*hA,s[14]=M*u+E*sA+a*CA+r*ZA,s[3]=j*O+T*d+c*PA+h*tA,s[7]=j*v+T*p+c*cA+h*gA,s[11]=j*G+T*$+c*oA+h*hA,s[15]=j*u+T*sA+c*CA+h*ZA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],i=A[8],s=A[12],C=A[1],P=A[5],w=A[9],B=A[13],g=A[2],n=A[6],o=A[10],I=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+s*w*n-i*B*n-s*P*o+t*B*o+i*P*I-t*w*I)+E*(+e*w*I-e*B*o+s*C*o-i*C*I+i*B*g-s*w*g)+a*(+e*B*n-e*P*I-s*C*n+t*C*I+s*P*g-t*B*g)+r*(-i*P*g-e*w*n+e*P*o+i*C*n-t*C*o+t*w*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],C=A[4],P=A[5],w=A[6],B=A[7],g=A[8],n=A[9],o=A[10],I=A[11],M=A[12],E=A[13],a=A[14],r=A[15],j=n*a*B-E*o*B+E*w*I-P*a*I-n*w*r+P*o*r,T=M*o*B-g*a*B-M*w*I+C*a*I+g*w*r-C*o*r,c=g*E*B-M*n*B+M*P*I-C*E*I-g*P*r+C*n*r,h=M*n*w-g*E*w-M*P*o+C*E*o+g*P*a-C*n*a,O=e*j+t*T+i*c+s*h;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/O;return A[0]=j*v,A[1]=(E*o*s-n*a*s-E*i*I+t*a*I+n*i*r-t*o*r)*v,A[2]=(P*a*s-E*w*s+E*i*B-t*a*B-P*i*r+t*w*r)*v,A[3]=(n*w*s-P*o*s-n*i*B+t*o*B+P*i*I-t*w*I)*v,A[4]=T*v,A[5]=(g*a*s-M*o*s+M*i*I-e*a*I-g*i*r+e*o*r)*v,A[6]=(M*w*s-C*a*s-M*i*B+e*a*B+C*i*r-e*w*r)*v,A[7]=(C*o*s-g*w*s+g*i*B-e*o*B-C*i*I+e*w*I)*v,A[8]=c*v,A[9]=(M*n*s-g*E*s-M*t*I+e*E*I+g*t*r-e*n*r)*v,A[10]=(C*E*s-M*P*s+M*t*B-e*E*B-C*t*r+e*P*r)*v,A[11]=(g*P*s-C*n*s-g*t*B+e*n*B+C*t*I-e*P*I)*v,A[12]=h*v,A[13]=(g*E*i-M*n*i+M*t*o-e*E*o-g*t*a+e*n*a)*v,A[14]=(M*P*i-C*E*i-M*t*w+e*E*w+C*t*a-e*P*a)*v,A[15]=(C*n*i-g*P*i+g*t*w-e*n*w-C*t*o+e*P*o)*v,this}scale(A){let e=this.elements,t=A.x,i=A.y,s=A.z;return e[0]*=t,e[4]*=i,e[8]*=s,e[1]*=t,e[5]*=i,e[9]*=s,e[2]*=t,e[6]*=i,e[10]*=s,e[3]*=t,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),i=Math.sin(e),s=1-t,C=A.x,P=A.y,w=A.z,B=s*C,g=s*P;return this.set(B*C+t,B*P-i*w,B*w+i*P,0,B*P+i*w,g*P+t,g*w-i*C,0,B*w-i*P,g*w+i*C,s*w*w+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,i,s,C){return this.set(1,t,s,0,A,1,C,0,e,i,1,0,0,0,0,1),this}compose(A,e,t){let i=this.elements,s=e._x,C=e._y,P=e._z,w=e._w,B=s+s,g=C+C,n=P+P,o=s*B,I=s*g,M=s*n,E=C*g,a=C*n,r=P*n,j=w*B,T=w*g,c=w*n,h=t.x,O=t.y,v=t.z;return i[0]=(1-(E+r))*h,i[1]=(I+c)*h,i[2]=(M-T)*h,i[3]=0,i[4]=(I-c)*O,i[5]=(1-(o+r))*O,i[6]=(a+j)*O,i[7]=0,i[8]=(M+T)*v,i[9]=(a-j)*v,i[10]=(1-(o+E))*v,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,t){let i=this.elements,s=bs.set(i[0],i[1],i[2]).length(),C=bs.set(i[4],i[5],i[6]).length(),P=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],hD.copy(this);let B=1/s,g=1/C,n=1/P;return hD.elements[0]*=B,hD.elements[1]*=B,hD.elements[2]*=B,hD.elements[4]*=g,hD.elements[5]*=g,hD.elements[6]*=g,hD.elements[8]*=n,hD.elements[9]*=n,hD.elements[10]*=n,e.setFromRotationMatrix(hD),t.x=s,t.y=C,t.z=P,this}makePerspective(A,e,t,i,s,C,P=YD){let w=this.elements,B=2*s/(e-A),g=2*s/(t-i),n=(e+A)/(e-A),o=(t+i)/(t-i),I,M;if(P===YD)I=-(C+s)/(C-s),M=-2*C*s/(C-s);else if(P===DP)I=-C/(C-s),M=-C*s/(C-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+P);return w[0]=B,w[4]=0,w[8]=n,w[12]=0,w[1]=0,w[5]=g,w[9]=o,w[13]=0,w[2]=0,w[6]=0,w[10]=I,w[14]=M,w[3]=0,w[7]=0,w[11]=-1,w[15]=0,this}makeOrthographic(A,e,t,i,s,C,P=YD){let w=this.elements,B=1/(e-A),g=1/(t-i),n=1/(C-s),o=(e+A)*B,I=(t+i)*g,M,E;if(P===YD)M=(C+s)*n,E=-2*n;else if(P===DP)M=s*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+P);return w[0]=2*B,w[4]=0,w[8]=0,w[12]=-o,w[1]=0,w[5]=2*g,w[9]=0,w[13]=-I,w[2]=0,w[6]=0,w[10]=E,w[14]=-M,w[3]=0,w[7]=0,w[11]=0,w[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},bs=new J,hD=new Qe,qa=new J(0,0,0),_a=new J(1,1,1),ui=new J,dw=new J,iD=new J,kI=new Qe,VI=new dt,GD=class D{constructor(A=0,e=0,t=0,i=D.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,i=this._order){return this._x=A,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let i=A.elements,s=i[0],C=i[4],P=i[8],w=i[1],B=i[5],g=i[9],n=i[2],o=i[6],I=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(-g,I),this._z=Math.atan2(-C,s)):(this._x=Math.atan2(o,B),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(P,I),this._z=Math.atan2(w,B)):(this._y=Math.atan2(-n,s),this._z=0);break;case"ZXY":this._x=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-n,I),this._z=Math.atan2(-C,B)):(this._y=0,this._z=Math.atan2(w,s));break;case"ZYX":this._y=Math.asin(-Re(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(o,I),this._z=Math.atan2(w,s)):(this._x=0,this._z=Math.atan2(-C,B));break;case"YZX":this._z=Math.asin(Re(w,-1,1)),Math.abs(w)<.9999999?(this._x=Math.atan2(-g,B),this._y=Math.atan2(-n,s)):(this._x=0,this._y=Math.atan2(P,I));break;case"XZY":this._z=Math.asin(-Re(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(o,B),this._y=Math.atan2(P,s)):(this._x=Math.atan2(-g,I),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return kI.makeRotationFromQuaternion(A),this.setFromRotationMatrix(kI,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return VI.setFromEuler(this),this.setFromQuaternion(VI,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};GD.DEFAULT_ORDER="XYZ";var tC=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},$a=0,ZI=new J,Ys=new dt,$D=new Qe,uw=new J,SC=new J,Ac=new J,ec=new dt,JI=new J(1,0,0),KI=new J(0,1,0),XI=new J(0,0,1),WI={type:"added"},tc={type:"removed"},ps={type:"childadded",child:null},nn={type:"childremoved",child:null},it=class D extends pD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$a++}),this.uuid=rD(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=D.DEFAULT_UP.clone();let A=new J,e=new GD,t=new dt,i=new J(1,1,1);function s(){t.setFromEuler(e,!1)}function C(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(C),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new fe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=D.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=D.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return Ys.setFromAxisAngle(A,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(A,e){return Ys.setFromAxisAngle(A,e),this.quaternion.premultiply(Ys),this}rotateX(A){return this.rotateOnAxis(JI,A)}rotateY(A){return this.rotateOnAxis(KI,A)}rotateZ(A){return this.rotateOnAxis(XI,A)}translateOnAxis(A,e){return ZI.copy(A).applyQuaternion(this.quaternion),this.position.add(ZI.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(JI,A)}translateY(A){return this.translateOnAxis(KI,A)}translateZ(A){return this.translateOnAxis(XI,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4($D.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?uw.copy(A):uw.set(A,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),SC.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$D.lookAt(SC,uw,this.up):$D.lookAt(uw,SC,this.up),this.quaternion.setFromRotationMatrix($D),i&&($D.extractRotation(i.matrixWorld),Ys.setFromRotationMatrix($D),this.quaternion.premultiply(Ys.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(WI),ps.child=A,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(tc),nn.child=A,this.dispatchEvent(nn),nn.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),$D.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),$D.multiply(A.parent.matrixWorld)),A.applyMatrix4($D),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(WI),ps.child=A,this.dispatchEvent(ps),ps.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let C=this.children[t].getObjectByProperty(A,e);if(C!==void 0)return C}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let i=this.children;for(let s=0,C=i.length;s<C;s++)i[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SC,A,Ac),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(SC,ec,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,C=i.length;s<C;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(P=>({boxInitialized:P.boxInitialized,boxMin:P.box.min.toArray(),boxMax:P.box.max.toArray(),sphereInitialized:P.sphereInitialized,sphereRadius:P.sphere.radius,sphereCenter:P.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(P,w){return P[w.uuid]===void 0&&(P[w.uuid]=w.toJSON(A)),w.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let P=this.geometry.parameters;if(P!==void 0&&P.shapes!==void 0){let w=P.shapes;if(Array.isArray(w))for(let B=0,g=w.length;B<g;B++){let n=w[B];s(A.shapes,n)}else s(A.shapes,w)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let P=[];for(let w=0,B=this.material.length;w<B;w++)P.push(s(A.materials,this.material[w]));i.material=P}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let P=0;P<this.children.length;P++)i.children.push(this.children[P].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let P=0;P<this.animations.length;P++){let w=this.animations[P];i.animations.push(s(A.animations,w))}}if(e){let P=C(A.geometries),w=C(A.materials),B=C(A.textures),g=C(A.images),n=C(A.shapes),o=C(A.skeletons),I=C(A.animations),M=C(A.nodes);P.length>0&&(t.geometries=P),w.length>0&&(t.materials=w),B.length>0&&(t.textures=B),g.length>0&&(t.images=g),n.length>0&&(t.shapes=n),o.length>0&&(t.skeletons=o),I.length>0&&(t.animations=I),M.length>0&&(t.nodes=M)}return t.object=i,t;function C(P){let w=[];for(let B in P){let g=P[B];delete g.metadata,w.push(g)}return w}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let i=A.children[t];this.add(i.clone())}return this}};it.DEFAULT_UP=new J(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var OD=new J,Ai=new J,on=new J,ei=new J,Fs=new J,Ss=new J,qI=new J,In=new J,rn=new J,Mn=new J,an=new $e,cn=new $e,En=new $e,Di=class D{constructor(A=new J,e=new J,t=new J){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,i){i.subVectors(t,e),OD.subVectors(A,e),i.cross(OD);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,e,t,i,s){OD.subVectors(i,e),Ai.subVectors(t,e),on.subVectors(A,e);let C=OD.dot(OD),P=OD.dot(Ai),w=OD.dot(on),B=Ai.dot(Ai),g=Ai.dot(on),n=C*B-P*P;if(n===0)return s.set(0,0,0),null;let o=1/n,I=(B*w-P*g)*o,M=(C*g-P*w)*o;return s.set(1-I-M,M,I)}static containsPoint(A,e,t,i){return this.getBarycoord(A,e,t,i,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(A,e,t,i,s,C,P,w){return this.getBarycoord(A,e,t,i,ei)===null?(w.x=0,w.y=0,"z"in w&&(w.z=0),"w"in w&&(w.w=0),null):(w.setScalar(0),w.addScaledVector(s,ei.x),w.addScaledVector(C,ei.y),w.addScaledVector(P,ei.z),w)}static getInterpolatedAttribute(A,e,t,i,s,C){return an.setScalar(0),cn.setScalar(0),En.setScalar(0),an.fromBufferAttribute(A,e),cn.fromBufferAttribute(A,t),En.fromBufferAttribute(A,i),C.setScalar(0),C.addScaledVector(an,s.x),C.addScaledVector(cn,s.y),C.addScaledVector(En,s.z),C}static isFrontFacing(A,e,t,i){return OD.subVectors(t,e),Ai.subVectors(A,e),OD.cross(Ai).dot(i)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,i){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,t,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return OD.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),OD.cross(Ai).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return D.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return D.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,i,s){return D.getInterpolation(A,this.a,this.b,this.c,e,t,i,s)}containsPoint(A){return D.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return D.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,i=this.b,s=this.c,C,P;Fs.subVectors(i,t),Ss.subVectors(s,t),In.subVectors(A,t);let w=Fs.dot(In),B=Ss.dot(In);if(w<=0&&B<=0)return e.copy(t);rn.subVectors(A,i);let g=Fs.dot(rn),n=Ss.dot(rn);if(g>=0&&n<=g)return e.copy(i);let o=w*n-g*B;if(o<=0&&w>=0&&g<=0)return C=w/(w-g),e.copy(t).addScaledVector(Fs,C);Mn.subVectors(A,s);let I=Fs.dot(Mn),M=Ss.dot(Mn);if(M>=0&&I<=M)return e.copy(s);let E=I*B-w*M;if(E<=0&&B>=0&&M<=0)return P=B/(B-M),e.copy(t).addScaledVector(Ss,P);let a=g*M-I*n;if(a<=0&&n-g>=0&&I-M>=0)return qI.subVectors(s,i),P=(n-g)/(n-g+(I-M)),e.copy(i).addScaledVector(qI,P);let r=1/(a+E+o);return C=E*r,P=o*r,e.copy(t).addScaledVector(Fs,C).addScaledVector(Ss,P)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},MM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},hw={h:0,s:0,l:0};function zn(D,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?D+(A-D)*6*e:e<1/2?A:e<2/3?D+(A-D)*6*(2/3-e):D}var qA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=oe){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(A,e,t,i=pe.workingColorSpace){return this.r=A,this.g=e,this.b=t,pe.toWorkingColorSpace(this,i),this}setHSL(A,e,t,i=pe.workingColorSpace){if(A=Po(A,1),e=Re(e,0,1),t=Re(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,C=2*t-s;this.r=zn(C,s,A+1/3),this.g=zn(C,s,A),this.b=zn(C,s,A-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(A,e=oe){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,C=i[1],P=i[2];switch(C){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(P))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],C=s.length;if(C===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(C===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=oe){let t=MM[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=si(A.r),this.g=si(A.g),this.b=si(A.b),this}copyLinearToSRGB(A){return this.r=_s(A.r),this.g=_s(A.g),this.b=_s(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=oe){return pe.fromWorkingColorSpace(Ht.copy(this),A),Math.round(Re(Ht.r*255,0,255))*65536+Math.round(Re(Ht.g*255,0,255))*256+Math.round(Re(Ht.b*255,0,255))}getHexString(A=oe){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,s=Ht.b,C=Math.max(t,i,s),P=Math.min(t,i,s),w,B,g=(P+C)/2;if(P===C)w=0,B=0;else{let n=C-P;switch(B=g<=.5?n/(C+P):n/(2-C-P),C){case t:w=(i-s)/n+(i<s?6:0);break;case i:w=(s-t)/n+2;break;case s:w=(t-i)/n+4;break}w/=6}return A.h=w,A.s=B,A.l=g,A}getRGB(A,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Ht.copy(this),e),A.r=Ht.r,A.g=Ht.g,A.b=Ht.b,A}getStyle(A=oe){pe.fromWorkingColorSpace(Ht.copy(this),A);let e=Ht.r,t=Ht.g,i=Ht.b;return A!==oe?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(A,e,t){return this.getHSL(hi),this.setHSL(hi.h+A,hi.s+e,hi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(hi),A.getHSL(hw);let t=_C(hi.h,hw.h,e),i=_C(hi.s,hw.s,e),s=_C(hi.l,hw.l,e);return this.setHSL(t,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,i=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*i,this.g=s[1]*e+s[4]*t+s[7]*i,this.b=s[2]*e+s[5]*t+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new qA;qA.NAMES=MM;var Dc=0,kt=class extends pD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=rD(),this.name="",this.type="Material",this.blending=es,this.side=UD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qw,this.blendDst=_w,this.blendEquation=CD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qA(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ln,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(t.blending=this.blending),this.side!==UD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==qw&&(t.blendSrc=this.blendSrc),this.blendDst!==_w&&(t.blendDst=this.blendDst),this.blendEquation!==CD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ln&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(t.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let C=[];for(let P in s){let w=s[P];delete w.metadata,C.push(w)}return C}if(e){let s=i(A.textures),C=i(A.images);s.length>0&&(t.textures=s),C.length>0&&(t.images=C)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},At=class extends kt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new GD,this.combine=Jn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var lt=new J,Ow=new UA,Dt=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=$w,this.updateRanges=[],this.gpuType=cD,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=e.array[t+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)Ow.fromBufferAttribute(this,e),Ow.applyMatrix3(A),this.setXY(e,Ow.x,Ow.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)lt.fromBufferAttribute(this,e),lt.applyMatrix3(A),this.setXYZ(e,lt.x,lt.y,lt.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)lt.fromBufferAttribute(this,e),lt.applyMatrix4(A),this.setXYZ(e,lt.x,lt.y,lt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)lt.fromBufferAttribute(this,e),lt.applyNormalMatrix(A),this.setXYZ(e,lt.x,lt.y,lt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)lt.fromBufferAttribute(this,e),lt.transformDirection(A),this.setXYZ(e,lt.x,lt.y,lt.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=fD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=fD(e,this.array)),e}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=fD(e,this.array)),e}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=fD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=fD(e,this.array)),e}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,i){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A*=this.itemSize,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==$w&&(A.usage=this.usage),A}};var CP=class extends Dt{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var PP=class extends Dt{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var be=class extends Dt{constructor(A,e,t){super(new Float32Array(A),e,t)}},ic=0,ID=new Qe,Tn=new it,Hs=new J,sD=new bt,HC=new bt,Lt=new J,st=class D extends pD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=rD(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(Bo(A)?PP:CP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new fe().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return ID.makeRotationFromQuaternion(A),this.applyMatrix4(ID),this}rotateX(A){return ID.makeRotationX(A),this.applyMatrix4(ID),this}rotateY(A){return ID.makeRotationY(A),this.applyMatrix4(ID),this}rotateZ(A){return ID.makeRotationZ(A),this.applyMatrix4(ID),this}translate(A,e,t){return ID.makeTranslation(A,e,t),this.applyMatrix4(ID),this}scale(A,e,t){return ID.makeScale(A,e,t),this.applyMatrix4(ID),this}lookAt(A){return Tn.lookAt(A),Tn.updateMatrix(),this.applyMatrix4(Tn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,s=A.length;i<s;i++){let C=A[i];t.push(C.x,C.y,C.z||0)}this.setAttribute("position",new be(t,3))}else{let t=Math.min(A.length,e.count);for(let i=0;i<t;i++){let s=A[i];e.setXYZ(i,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,i=e.length;t<i;t++){let s=e[t];sD.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,sD.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,sD.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(sD.min),this.boundingBox.expandByPoint(sD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(A){let t=this.boundingSphere.center;if(sD.setFromBufferAttribute(A),e)for(let s=0,C=e.length;s<C;s++){let P=e[s];HC.setFromBufferAttribute(P),this.morphTargetsRelative?(Lt.addVectors(sD.min,HC.min),sD.expandByPoint(Lt),Lt.addVectors(sD.max,HC.max),sD.expandByPoint(Lt)):(sD.expandByPoint(HC.min),sD.expandByPoint(HC.max))}sD.getCenter(t);let i=0;for(let s=0,C=A.count;s<C;s++)Lt.fromBufferAttribute(A,s),i=Math.max(i,t.distanceToSquared(Lt));if(e)for(let s=0,C=e.length;s<C;s++){let P=e[s],w=this.morphTargetsRelative;for(let B=0,g=P.count;B<g;B++)Lt.fromBufferAttribute(P,B),w&&(Hs.fromBufferAttribute(A,B),Lt.add(Hs)),i=Math.max(i,t.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*t.count),4));let C=this.getAttribute("tangent"),P=[],w=[];for(let G=0;G<t.count;G++)P[G]=new J,w[G]=new J;let B=new J,g=new J,n=new J,o=new UA,I=new UA,M=new UA,E=new J,a=new J;function r(G,u,d){B.fromBufferAttribute(t,G),g.fromBufferAttribute(t,u),n.fromBufferAttribute(t,d),o.fromBufferAttribute(s,G),I.fromBufferAttribute(s,u),M.fromBufferAttribute(s,d),g.sub(B),n.sub(B),I.sub(o),M.sub(o);let p=1/(I.x*M.y-M.x*I.y);isFinite(p)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-I.y).multiplyScalar(p),a.copy(n).multiplyScalar(I.x).addScaledVector(g,-M.x).multiplyScalar(p),P[G].add(E),P[u].add(E),P[d].add(E),w[G].add(a),w[u].add(a),w[d].add(a))}let j=this.groups;j.length===0&&(j=[{start:0,count:A.count}]);for(let G=0,u=j.length;G<u;++G){let d=j[G],p=d.start,$=d.count;for(let sA=p,PA=p+$;sA<PA;sA+=3)r(A.getX(sA+0),A.getX(sA+1),A.getX(sA+2))}let T=new J,c=new J,h=new J,O=new J;function v(G){h.fromBufferAttribute(i,G),O.copy(h);let u=P[G];T.copy(u),T.sub(h.multiplyScalar(h.dot(u))).normalize(),c.crossVectors(O,u);let p=c.dot(w[G])<0?-1:1;C.setXYZW(G,T.x,T.y,T.z,p)}for(let G=0,u=j.length;G<u;++G){let d=j[G],p=d.start,$=d.count;for(let sA=p,PA=p+$;sA<PA;sA+=3)v(A.getX(sA+0)),v(A.getX(sA+1)),v(A.getX(sA+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new Dt(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let o=0,I=t.count;o<I;o++)t.setXYZ(o,0,0,0);let i=new J,s=new J,C=new J,P=new J,w=new J,B=new J,g=new J,n=new J;if(A)for(let o=0,I=A.count;o<I;o+=3){let M=A.getX(o+0),E=A.getX(o+1),a=A.getX(o+2);i.fromBufferAttribute(e,M),s.fromBufferAttribute(e,E),C.fromBufferAttribute(e,a),g.subVectors(C,s),n.subVectors(i,s),g.cross(n),P.fromBufferAttribute(t,M),w.fromBufferAttribute(t,E),B.fromBufferAttribute(t,a),P.add(g),w.add(g),B.add(g),t.setXYZ(M,P.x,P.y,P.z),t.setXYZ(E,w.x,w.y,w.z),t.setXYZ(a,B.x,B.y,B.z)}else for(let o=0,I=e.count;o<I;o+=3)i.fromBufferAttribute(e,o+0),s.fromBufferAttribute(e,o+1),C.fromBufferAttribute(e,o+2),g.subVectors(C,s),n.subVectors(i,s),g.cross(n),t.setXYZ(o+0,g.x,g.y,g.z),t.setXYZ(o+1,g.x,g.y,g.z),t.setXYZ(o+2,g.x,g.y,g.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Lt.fromBufferAttribute(A,e),Lt.normalize(),A.setXYZ(e,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function A(P,w){let B=P.array,g=P.itemSize,n=P.normalized,o=new B.constructor(w.length*g),I=0,M=0;for(let E=0,a=w.length;E<a;E++){P.isInterleavedBufferAttribute?I=w[E]*P.data.stride+P.offset:I=w[E]*g;for(let r=0;r<g;r++)o[M++]=B[I++]}return new Dt(o,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new D,t=this.index.array,i=this.attributes;for(let P in i){let w=i[P],B=A(w,t);e.setAttribute(P,B)}let s=this.morphAttributes;for(let P in s){let w=[],B=s[P];for(let g=0,n=B.length;g<n;g++){let o=B[g],I=A(o,t);w.push(I)}e.morphAttributes[P]=w}e.morphTargetsRelative=this.morphTargetsRelative;let C=this.groups;for(let P=0,w=C.length;P<w;P++){let B=C[P];e.addGroup(B.start,B.count,B.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let w=this.parameters;for(let B in w)w[B]!==void 0&&(A[B]=w[B]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let w in t){let B=t[w];A.data.attributes[w]=B.toJSON(A.data)}let i={},s=!1;for(let w in this.morphAttributes){let B=this.morphAttributes[w],g=[];for(let n=0,o=B.length;n<o;n++){let I=B[n];g.push(I.toJSON(A.data))}g.length>0&&(i[w]=g,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let C=this.groups;C.length>0&&(A.data.groups=JSON.parse(JSON.stringify(C)));let P=this.boundingSphere;return P!==null&&(A.data.boundingSphere={center:P.center.toArray(),radius:P.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let i=A.attributes;for(let B in i){let g=i[B];this.setAttribute(B,g.clone(e))}let s=A.morphAttributes;for(let B in s){let g=[],n=s[B];for(let o=0,I=n.length;o<I;o++)g.push(n[o].clone(e));this.morphAttributes[B]=g}this.morphTargetsRelative=A.morphTargetsRelative;let C=A.groups;for(let B=0,g=C.length;B<g;B++){let n=C[B];this.addGroup(n.start,n.count,n.materialIndex)}let P=A.boundingBox;P!==null&&(this.boundingBox=P.clone());let w=A.boundingSphere;return w!==null&&(this.boundingSphere=w.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_I=new Qe,Xi=new fi,fw=new eD,$I=new J,Uw=new J,Gw=new J,mw=new J,Qn=new J,Lw=new J,Ar=new J,xw=new J,z=class extends it{constructor(A=new st,e=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=i.length;s<C;s++){let P=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}getVertexPosition(A,e){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,C=t.morphTargetsRelative;e.fromBufferAttribute(i,A);let P=this.morphTargetInfluences;if(s&&P){Lw.set(0,0,0);for(let w=0,B=s.length;w<B;w++){let g=P[w],n=s[w];g!==0&&(Qn.fromBufferAttribute(n,A),C?Lw.addScaledVector(Qn,g):Lw.addScaledVector(Qn.sub(e),g))}e.add(Lw)}return e}raycast(A,e){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),fw.copy(t.boundingSphere),fw.applyMatrix4(s),Xi.copy(A.ray).recast(A.near),!(fw.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(fw,$I)===null||Xi.origin.distanceToSquared($I)>(A.far-A.near)**2))&&(_I.copy(s).invert(),Xi.copy(A.ray).applyMatrix4(_I),!(t.boundingBox!==null&&Xi.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,Xi)))}_computeIntersections(A,e,t){let i,s=this.geometry,C=this.material,P=s.index,w=s.attributes.position,B=s.attributes.uv,g=s.attributes.uv1,n=s.attributes.normal,o=s.groups,I=s.drawRange;if(P!==null)if(Array.isArray(C))for(let M=0,E=o.length;M<E;M++){let a=o[M],r=C[a.materialIndex],j=Math.max(a.start,I.start),T=Math.min(P.count,Math.min(a.start+a.count,I.start+I.count));for(let c=j,h=T;c<h;c+=3){let O=P.getX(c),v=P.getX(c+1),G=P.getX(c+2);i=Nw(this,r,A,t,B,g,n,O,v,G),i&&(i.faceIndex=Math.floor(c/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{let M=Math.max(0,I.start),E=Math.min(P.count,I.start+I.count);for(let a=M,r=E;a<r;a+=3){let j=P.getX(a),T=P.getX(a+1),c=P.getX(a+2);i=Nw(this,C,A,t,B,g,n,j,T,c),i&&(i.faceIndex=Math.floor(a/3),e.push(i))}}else if(w!==void 0)if(Array.isArray(C))for(let M=0,E=o.length;M<E;M++){let a=o[M],r=C[a.materialIndex],j=Math.max(a.start,I.start),T=Math.min(w.count,Math.min(a.start+a.count,I.start+I.count));for(let c=j,h=T;c<h;c+=3){let O=c,v=c+1,G=c+2;i=Nw(this,r,A,t,B,g,n,O,v,G),i&&(i.faceIndex=Math.floor(c/3),i.face.materialIndex=a.materialIndex,e.push(i))}}else{let M=Math.max(0,I.start),E=Math.min(w.count,I.start+I.count);for(let a=M,r=E;a<r;a+=3){let j=a,T=a+1,c=a+2;i=Nw(this,C,A,t,B,g,n,j,T,c),i&&(i.faceIndex=Math.floor(a/3),e.push(i))}}}};function sc(D,A,e,t,i,s,C,P){let w;if(A.side===Nt?w=t.intersectTriangle(C,s,i,!0,P):w=t.intersectTriangle(i,s,C,A.side===UD,P),w===null)return null;xw.copy(P),xw.applyMatrix4(D.matrixWorld);let B=e.ray.origin.distanceTo(xw);return B<e.near||B>e.far?null:{distance:B,point:xw.clone(),object:D}}function Nw(D,A,e,t,i,s,C,P,w,B){D.getVertexPosition(P,Uw),D.getVertexPosition(w,Gw),D.getVertexPosition(B,mw);let g=sc(D,A,e,t,Uw,Gw,mw,Ar);if(g){let n=new J;Di.getBarycoord(Ar,Uw,Gw,mw,n),i&&(g.uv=Di.getInterpolatedAttribute(i,P,w,B,n,new UA)),s&&(g.uv1=Di.getInterpolatedAttribute(s,P,w,B,n,new UA)),C&&(g.normal=Di.getInterpolatedAttribute(C,P,w,B,n,new J),g.normal.dot(t.direction)>0&&g.normal.multiplyScalar(-1));let o={a:P,b:w,c:B,normal:new J,materialIndex:0};Di.getNormal(Uw,Gw,mw,o.normal),g.face=o,g.barycoord=n}return g}var YA=class D extends st{constructor(A=1,e=1,t=1,i=1,s=1,C=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:i,heightSegments:s,depthSegments:C};let P=this;i=Math.floor(i),s=Math.floor(s),C=Math.floor(C);let w=[],B=[],g=[],n=[],o=0,I=0;M("z","y","x",-1,-1,t,e,A,C,s,0),M("z","y","x",1,-1,t,e,-A,C,s,1),M("x","z","y",1,1,A,t,e,i,C,2),M("x","z","y",1,-1,A,t,-e,i,C,3),M("x","y","z",1,-1,A,e,t,i,s,4),M("x","y","z",-1,-1,A,e,-t,i,s,5),this.setIndex(w),this.setAttribute("position",new be(B,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(n,2));function M(E,a,r,j,T,c,h,O,v,G,u){let d=c/v,p=h/G,$=c/2,sA=h/2,PA=O/2,cA=v+1,oA=G+1,CA=0,tA=0,gA=new J;for(let hA=0;hA<oA;hA++){let ZA=hA*p-sA;for(let se=0;se<cA;se++){let Ie=se*d-$;gA[E]=Ie*j,gA[a]=ZA*T,gA[r]=PA,B.push(gA.x,gA.y,gA.z),gA[E]=0,gA[a]=0,gA[r]=O>0?1:-1,g.push(gA.x,gA.y,gA.z),n.push(se/v),n.push(1-hA/G),CA+=1}}for(let hA=0;hA<G;hA++)for(let ZA=0;ZA<v;ZA++){let se=o+ZA+cA*hA,Ie=o+ZA+cA*(hA+1),dA=o+(ZA+1)+cA*(hA+1),zA=o+(ZA+1)+cA*hA;w.push(se,Ie,zA),w.push(Ie,dA,zA),tA+=6}P.addGroup(I,tA,u),I+=tA,o+=CA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function zs(D){let A={};for(let e in D){A[e]={};for(let t in D[e]){let i=D[e][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=i.clone():Array.isArray(i)?A[e][t]=i.slice():A[e][t]=i}}return A}function Vt(D){let A={};for(let e=0;e<D.length;e++){let t=zs(D[e]);for(let i in t)A[i]=t[i]}return A}function Cc(D){let A=[];for(let e=0;e<D.length;e++)A.push(D[e].clone());return A}function go(D){let A=D.getRenderTarget();return A===null?D.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:pe.workingColorSpace}var Wt={clone:zs,merge:Vt},Pc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wt=class extends kt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pc,this.fragmentShader=wc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=zs(A.uniforms),this.uniformsGroups=Cc(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let C=this.uniforms[i].value;C&&C.isTexture?e.uniforms[i]={type:"t",value:C.toJSON(A).uuid}:C&&C.isColor?e.uniforms[i]={type:"c",value:C.getHex()}:C&&C.isVector2?e.uniforms[i]={type:"v2",value:C.toArray()}:C&&C.isVector3?e.uniforms[i]={type:"v3",value:C.toArray()}:C&&C.isVector4?e.uniforms[i]={type:"v4",value:C.toArray()}:C&&C.isMatrix3?e.uniforms[i]={type:"m3",value:C.toArray()}:C&&C.isMatrix4?e.uniforms[i]={type:"m4",value:C.toArray()}:e.uniforms[i]={value:C}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},wP=class extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=YD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new J,er=new UA,tr=new UA,vt=class extends wP{constructor(A=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(qC*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(qC*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-A/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-A/Oi.z)}getViewSize(A,e){return this.getViewBounds(A,er,tr),e.subVectors(tr,er)}setViewOffset(A,e,t,i,s,C){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(qC*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,s=-.5*i,C=this.view;if(this.view!==null&&this.view.enabled){let w=C.fullWidth,B=C.fullHeight;s+=C.offsetX*i/w,e-=C.offsetY*t/B,i*=C.width/w,t*=C.height/B}let P=this.filmOffset;P!==0&&(s+=A*P/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Vs=1,DB=class extends it{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new vt(ks,Vs,A,e);i.layers=this.layers,this.add(i);let s=new vt(ks,Vs,A,e);s.layers=this.layers,this.add(s);let C=new vt(ks,Vs,A,e);C.layers=this.layers,this.add(C);let P=new vt(ks,Vs,A,e);P.layers=this.layers,this.add(P);let w=new vt(ks,Vs,A,e);w.layers=this.layers,this.add(w);let B=new vt(ks,Vs,A,e);B.layers=this.layers,this.add(B)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,i,s,C,P,w]=e;for(let B of e)this.remove(B);if(A===YD)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),C.up.set(0,0,1),C.lookAt(0,-1,0),P.up.set(0,1,0),P.lookAt(0,0,1),w.up.set(0,1,0),w.lookAt(0,0,-1);else if(A===DP)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),C.up.set(0,0,-1),C.lookAt(0,-1,0),P.up.set(0,-1,0),P.lookAt(0,0,1),w.up.set(0,-1,0),w.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let B of e)this.add(B),B.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,C,P,w,B,g]=this.children,n=A.getRenderTarget(),o=A.getActiveCubeFace(),I=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,i),A.render(e,s),A.setRenderTarget(t,1,i),A.render(e,C),A.setRenderTarget(t,2,i),A.render(e,P),A.setRenderTarget(t,3,i),A.render(e,w),A.setRenderTarget(t,4,i),A.render(e,B),t.texture.generateMipmaps=E,A.setRenderTarget(t,5,i),A.render(e,g),A.setRenderTarget(n,o,I),A.xr.enabled=M,t.texture.needsPMREMUpdate=!0}},BP=class extends Ut{constructor(A,e,t,i,s,C,P,w,B,g){A=A!==void 0?A:[],e=e!==void 0?e:Ms,super(A,e,t,i,s,C,P,w,B,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},iB=class extends Qt{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},i=[t,t,t,t,t,t];this.texture=new BP(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jt}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new YA(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:zs(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Nt,blending:ht});s.uniforms.tEquirect.value=e;let C=new z(i,s),P=e.minFilter;return e.minFilter===LD&&(e.minFilter=Jt),new DB(1,10,this).update(A,C),e.minFilter=P,C.geometry.dispose(),C.material.dispose(),this}clear(A,e,t,i){let s=A.getRenderTarget();for(let C=0;C<6;C++)A.setRenderTarget(this,C),A.clear(e,t,i);A.setRenderTarget(s)}};var gP=class D{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new qA(A),this.near=e,this.far=t}clone(){return new D(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},DC=class extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new GD,this.environmentIntensity=1,this.environmentRotation=new GD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cs=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=$w,this.updateRanges=[],this.version=0,this.uuid=rD()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=e.array[t+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new J,Ui=class D{constructor(A,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(A),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(A),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(A),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=fD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=Ct(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=fD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=fD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=fD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=fD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,i){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ct(e,this.array),t=Ct(t,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Dt(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new D(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ps=class extends kt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Zs,kC=new J,Js=new J,Ks=new J,Xs=new UA,VC=new UA,aM=new Qe,yw=new J,ZC=new J,Rw=new J,Dr=new UA,jn=new UA,ir=new UA,nP=class extends it{constructor(A=new Ps){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new st;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new Cs(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Ui(t,3,0,!1)),Zs.setAttribute("uv",new Ui(t,2,3,!1))}this.geometry=Zs,this.material=A,this.center=new UA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),aM.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let t=this.material.rotation,i,s;t!==0&&(s=Math.cos(t),i=Math.sin(t));let C=this.center;bw(yw.set(-.5,-.5,0),Ks,C,Js,i,s),bw(ZC.set(.5,-.5,0),Ks,C,Js,i,s),bw(Rw.set(.5,.5,0),Ks,C,Js,i,s),Dr.set(0,0),jn.set(1,0),ir.set(1,1);let P=A.ray.intersectTriangle(yw,ZC,Rw,!1,kC);if(P===null&&(bw(ZC.set(-.5,.5,0),Ks,C,Js,i,s),jn.set(0,1),P=A.ray.intersectTriangle(yw,Rw,ZC,!1,kC),P===null))return;let w=A.ray.origin.distanceTo(kC);w<A.near||w>A.far||e.push({distance:w,point:kC.clone(),uv:Di.getInterpolation(kC,yw,ZC,Rw,Dr,jn,ir,new UA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function bw(D,A,e,t,i,s){Xs.subVectors(D,e).addScalar(.5).multiply(t),i!==void 0?(VC.x=s*Xs.x-i*Xs.y,VC.y=i*Xs.x+s*Xs.y):VC.copy(Xs),D.copy(A),D.x+=VC.x,D.y+=VC.y,D.applyMatrix4(aM)}var sr=new J,Cr=new $e,Pr=new $e,Bc=new J,wr=new Qe,Yw=new J,ln=new eD,Br=new Qe,vn=new fi,Gi=class extends z{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=mn,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new bt),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Yw),this.boundingBox.expandByPoint(Yw)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new eD),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Yw),this.boundingSphere.expandByPoint(Yw)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ln.copy(this.boundingSphere),ln.applyMatrix4(i),A.ray.intersectsSphere(ln)!==!1&&(Br.copy(i).invert(),vn.copy(A.ray).applyMatrix4(Br),!(this.boundingBox!==null&&vn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,vn)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new $e,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===mn?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,i=this.geometry;Cr.fromBufferAttribute(i.attributes.skinIndex,A),Pr.fromBufferAttribute(i.attributes.skinWeight,A),sr.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let C=Pr.getComponent(s);if(C!==0){let P=Cr.getComponent(s);wr.multiplyMatrices(t.bones[P].matrixWorld,t.boneInverses[P]),e.addScaledVector(Bc.copy(sr).applyMatrix4(wr),C)}}return e.applyMatrix4(this.bindMatrixInverse)}},iC=class extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}},Pi=class extends Ut{constructor(A=null,e=1,t=1,i,s,C,P,w,B=ut,g=ut,n,o){super(null,C,P,w,B,g,i,s,n,o),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gr=new Qe,gc=new Qe,oP=class D{constructor(A=[],e=[]){this.uuid=rD(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new Qe;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,C=A.length;s<C;s++){let P=A[s]?A[s].matrixWorld:gc;gr.multiplyMatrices(P,e[s]),gr.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new D(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new Pi(e,A,A,Xt,cD);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===A)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,i=A.bones.length;t<i;t++){let s=A.bones[t],C=e[s];C===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),C=new iC),this.bones.push(C),this.boneInverses.push(new Qe().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let C=e[i];A.bones.push(C.uuid);let P=t[i];A.boneInverses.push(P.toArray())}return A}},mi=class extends Dt{constructor(A,e,t,i=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Ws=new Qe,nr=new Qe,pw=[],or=new bt,nc=new Qe,JC=new z,KC=new eD,Kt=class extends z{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new mi(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,nc)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bt),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Ws),or.copy(A.boundingBox).applyMatrix4(Ws),this.boundingBox.union(or)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new eD),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Ws),KC.copy(A.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(KC)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,C=A*s+1;for(let P=0;P<t.length;P++)t[P]=i[C+P]}raycast(A,e){let t=this.matrixWorld,i=this.count;if(JC.geometry=this.geometry,JC.material=this.material,JC.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),KC.copy(this.boundingSphere),KC.applyMatrix4(t),A.ray.intersectsSphere(KC)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ws),nr.multiplyMatrices(t,Ws),JC.matrixWorld=nr,JC.raycast(A,pw);for(let C=0,P=pw.length;C<P;C++){let w=pw[C];w.instanceId=s,w.object=this,e.push(w)}pw.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(i*this.count),i,this.count,HB,cD));let s=this.morphTexture.source.data.data,C=0;for(let B=0;B<t.length;B++)C+=t[B];let P=this.geometry.morphTargetsRelative?1:1-C,w=i*A;s[w]=P,s.set(t,w+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},dn=new J,oc=new J,Ic=new fe,RD=class{constructor(A=new J(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,i){return this.normal.set(A,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let i=dn.subVectors(t,e).cross(oc.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(dn),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Ic.getNormalMatrix(A),i=this.coplanarPoint(dn).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new eD,Fw=new J,sC=class{constructor(A=new RD,e=new RD,t=new RD,i=new RD,s=new RD,C=new RD){this.planes=[A,e,t,i,s,C]}set(A,e,t,i,s,C){let P=this.planes;return P[0].copy(A),P[1].copy(e),P[2].copy(t),P[3].copy(i),P[4].copy(s),P[5].copy(C),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=YD){let t=this.planes,i=A.elements,s=i[0],C=i[1],P=i[2],w=i[3],B=i[4],g=i[5],n=i[6],o=i[7],I=i[8],M=i[9],E=i[10],a=i[11],r=i[12],j=i[13],T=i[14],c=i[15];if(t[0].setComponents(w-s,o-B,a-I,c-r).normalize(),t[1].setComponents(w+s,o+B,a+I,c+r).normalize(),t[2].setComponents(w+C,o+g,a+M,c+j).normalize(),t[3].setComponents(w-C,o-g,a-M,c-j).normalize(),t[4].setComponents(w-P,o-n,a-E,c-T).normalize(),e===YD)t[5].setComponents(w+P,o+n,a+E,c+T).normalize();else if(e===DP)t[5].setComponents(P,n,E,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Wi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(A){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(A.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(A){let e=this.planes,t=A.center,i=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(Fw.x=i.normal.x>0?A.max.x:A.min.x,Fw.y=i.normal.y>0?A.max.y:A.min.y,Fw.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(Fw)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var CC=class extends kt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},sB=new J,CB=new J,Ir=new Qe,XC=new fi,Sw=new eD,un=new J,rr=new J,ws=class extends it{constructor(A=new st,e=new CC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let i=1,s=e.count;i<s;i++)sB.fromBufferAttribute(e,i-1),CB.fromBufferAttribute(e,i),t[i]=t[i-1],t[i]+=sB.distanceTo(CB);A.setAttribute("lineDistance",new be(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Line.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),Sw.copy(t.boundingSphere),Sw.applyMatrix4(i),Sw.radius+=s,A.ray.intersectsSphere(Sw)===!1)return;Ir.copy(i).invert(),XC.copy(A.ray).applyMatrix4(Ir);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),w=P*P,B=this.isLineSegments?2:1,g=t.index,o=t.attributes.position;if(g!==null){let I=Math.max(0,C.start),M=Math.min(g.count,C.start+C.count);for(let E=I,a=M-1;E<a;E+=B){let r=g.getX(E),j=g.getX(E+1),T=Hw(this,A,XC,w,r,j);T&&e.push(T)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(I),r=Hw(this,A,XC,w,E,a);r&&e.push(r)}}else{let I=Math.max(0,C.start),M=Math.min(o.count,C.start+C.count);for(let E=I,a=M-1;E<a;E+=B){let r=Hw(this,A,XC,w,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=Hw(this,A,XC,w,M-1,I);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=i.length;s<C;s++){let P=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function Hw(D,A,e,t,i,s){let C=D.geometry.attributes.position;if(sB.fromBufferAttribute(C,i),CB.fromBufferAttribute(C,s),e.distanceSqToSegment(sB,CB,un,rr)>t)return;un.applyMatrix4(D.matrixWorld);let w=A.ray.origin.distanceTo(un);if(!(w<A.near||w>A.far))return{distance:w,point:rr.clone().applyMatrix4(D.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:D}}var Mr=new J,ar=new J,IP=class extends ws{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let i=0,s=e.count;i<s;i+=2)Mr.fromBufferAttribute(e,i),ar.fromBufferAttribute(e,i+1),t[i]=i===0?0:t[i-1],t[i+1]=t[i]+Mr.distanceTo(ar);A.setAttribute("lineDistance",new be(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rP=class extends ws{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},wi=class extends kt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},cr=new Qe,xn=new fi,kw=new eD,Vw=new J,Li=class extends it{constructor(A=new st,e=new wi){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,C=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),kw.copy(t.boundingSphere),kw.applyMatrix4(i),kw.radius+=s,A.ray.intersectsSphere(kw)===!1)return;cr.copy(i).invert(),xn.copy(A.ray).applyMatrix4(cr);let P=s/((this.scale.x+this.scale.y+this.scale.z)/3),w=P*P,B=t.index,n=t.attributes.position;if(B!==null){let o=Math.max(0,C.start),I=Math.min(B.count,C.start+C.count);for(let M=o,E=I;M<E;M++){let a=B.getX(M);Vw.fromBufferAttribute(n,a),Er(Vw,a,w,i,A,e,this)}}else{let o=Math.max(0,C.start),I=Math.min(n.count,C.start+C.count);for(let M=o,E=I;M<E;M++)Vw.fromBufferAttribute(n,M),Er(Vw,M,w,i,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,C=i.length;s<C;s++){let P=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[P]=s}}}}};function Er(D,A,e,t,i,s,C){let P=xn.distanceSqToPoint(D);if(P<e){let w=new J;xn.closestPointToPoint(D,w),w.applyMatrix4(t);let B=i.ray.origin.distanceTo(w);if(B<i.near||B>i.far)return;s.push({distance:B,distanceToRay:Math.sqrt(P),point:w,index:A,face:null,faceIndex:null,barycoord:null,object:C})}}var ie=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}};var le=class extends Ut{constructor(A,e,t,i,s,C,P,w,B){super(A,e,t,i,s,C,P,w,B),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends Ut{constructor(A,e,t,i,s,C,P,w,B,g=As){if(g!==As&&g!==Ci)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&g===As&&(t=Ni),t===void 0&&g===Ci&&(t=ci),super(null,i,s,C,P,w,g,t,B),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=P!==void 0?P:ut,this.minFilter=w!==void 0?w:ut,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},PD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,i=this.getPoint(0),s=0;e.push(0);for(let C=1;C<=A;C++)t=this.getPoint(C/A),s+=t.distanceTo(i),e.push(s),i=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),i=0,s=t.length,C;e?C=e:C=A*t[s-1];let P=0,w=s-1,B;for(;P<=w;)if(i=Math.floor(P+(w-P)/2),B=t[i]-C,B<0)P=i+1;else if(B>0)w=i-1;else{w=i;break}if(i=w,t[i]===C)return i/(s-1);let g=t[i],o=t[i+1]-g,I=(C-g)/o;return(i+I)/(s-1)}getTangent(A,e){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let C=this.getPoint(i),P=this.getPoint(s),w=e||(C.isVector2?new UA:new J);return w.copy(P).sub(C).normalize(),w}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new J,i=[],s=[],C=[],P=new J,w=new Qe;for(let I=0;I<=A;I++){let M=I/A;i[I]=this.getTangentAt(M,new J)}s[0]=new J,C[0]=new J;let B=Number.MAX_VALUE,g=Math.abs(i[0].x),n=Math.abs(i[0].y),o=Math.abs(i[0].z);g<=B&&(B=g,t.set(1,0,0)),n<=B&&(B=n,t.set(0,1,0)),o<=B&&t.set(0,0,1),P.crossVectors(i[0],t).normalize(),s[0].crossVectors(i[0],P),C[0].crossVectors(i[0],s[0]);for(let I=1;I<=A;I++){if(s[I]=s[I-1].clone(),C[I]=C[I-1].clone(),P.crossVectors(i[I-1],i[I]),P.length()>Number.EPSILON){P.normalize();let M=Math.acos(Re(i[I-1].dot(i[I]),-1,1));s[I].applyMatrix4(w.makeRotationAxis(P,M))}C[I].crossVectors(i[I],s[I])}if(e===!0){let I=Math.acos(Re(s[0].dot(s[A]),-1,1));I/=A,i[0].dot(P.crossVectors(s[0],s[A]))>0&&(I=-I);for(let M=1;M<=A;M++)s[M].applyMatrix4(w.makeRotationAxis(i[M],I*M)),C[M].crossVectors(i[M],s[M])}return{tangents:i,normals:s,binormals:C}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},PC=class extends PD{constructor(A=0,e=0,t=1,i=1,s=0,C=Math.PI*2,P=!1,w=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=C,this.aClockwise=P,this.aRotation=w}getPoint(A,e=new UA){let t=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,C=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(C?s=0:s=i),this.aClockwise===!0&&!C&&(s===i?s=-i:s=s-i);let P=this.aStartAngle+A*s,w=this.aX+this.xRadius*Math.cos(P),B=this.aY+this.yRadius*Math.sin(P);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),o=w-this.aX,I=B-this.aY;w=o*g-I*n+this.aX,B=o*n+I*g+this.aY}return t.set(w,B)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},PB=class extends PC{constructor(A,e,t,i,s,C){super(A,e,t,t,i,s,C),this.isArcCurve=!0,this.type="ArcCurve"}};function no(){let D=0,A=0,e=0,t=0;function i(s,C,P,w){D=s,A=P,e=-3*s+3*C-2*P-w,t=2*s-2*C+P+w}return{initCatmullRom:function(s,C,P,w,B){i(C,P,B*(P-s),B*(w-C))},initNonuniformCatmullRom:function(s,C,P,w,B,g,n){let o=(C-s)/B-(P-s)/(B+g)+(P-C)/g,I=(P-C)/g-(w-C)/(g+n)+(w-P)/n;o*=g,I*=g,i(C,P,o,I)},calc:function(s){let C=s*s,P=C*s;return D+A*s+e*C+t*P}}}var Zw=new J,hn=new no,On=new no,fn=new no,wB=class extends PD{constructor(A=[],e=!1,t="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=i}getPoint(A,e=new J){let t=e,i=this.points,s=i.length,C=(s-(this.closed?0:1))*A,P=Math.floor(C),w=C-P;this.closed?P+=P>0?0:(Math.floor(Math.abs(P)/s)+1)*s:w===0&&P===s-1&&(P=s-2,w=1);let B,g;this.closed||P>0?B=i[(P-1)%s]:(Zw.subVectors(i[0],i[1]).add(i[0]),B=Zw);let n=i[P%s],o=i[(P+1)%s];if(this.closed||P+2<s?g=i[(P+2)%s]:(Zw.subVectors(i[s-1],i[s-2]).add(i[s-1]),g=Zw),this.curveType==="centripetal"||this.curveType==="chordal"){let I=this.curveType==="chordal"?.5:.25,M=Math.pow(B.distanceToSquared(n),I),E=Math.pow(n.distanceToSquared(o),I),a=Math.pow(o.distanceToSquared(g),I);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),hn.initNonuniformCatmullRom(B.x,n.x,o.x,g.x,M,E,a),On.initNonuniformCatmullRom(B.y,n.y,o.y,g.y,M,E,a),fn.initNonuniformCatmullRom(B.z,n.z,o.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(hn.initCatmullRom(B.x,n.x,o.x,g.x,this.tension),On.initCatmullRom(B.y,n.y,o.y,g.y,this.tension),fn.initCatmullRom(B.z,n.z,o.z,g.z,this.tension));return t.set(hn.calc(w),On.calc(w),fn.calc(w)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new J().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function zr(D,A,e,t,i){let s=(t-A)*.5,C=(i-e)*.5,P=D*D,w=D*P;return(2*e-2*t+s+C)*w+(-3*e+3*t-2*s-C)*P+s*D+e}function rc(D,A){let e=1-D;return e*e*A}function Mc(D,A){return 2*(1-D)*D*A}function ac(D,A){return D*D*A}function $C(D,A,e,t){return rc(D,A)+Mc(D,e)+ac(D,t)}function cc(D,A){let e=1-D;return e*e*e*A}function Ec(D,A){let e=1-D;return 3*e*e*D*A}function zc(D,A){return 3*(1-D)*D*D*A}function Tc(D,A){return D*D*D*A}function AP(D,A,e,t,i){return cc(D,A)+Ec(D,e)+zc(D,t)+Tc(D,i)}var MP=class extends PD{constructor(A=new UA,e=new UA,t=new UA,i=new UA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new UA){let t=e,i=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(AP(A,i.x,s.x,C.x,P.x),AP(A,i.y,s.y,C.y,P.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},BB=class extends PD{constructor(A=new J,e=new J,t=new J,i=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=i}getPoint(A,e=new J){let t=e,i=this.v0,s=this.v1,C=this.v2,P=this.v3;return t.set(AP(A,i.x,s.x,C.x,P.x),AP(A,i.y,s.y,C.y,P.y),AP(A,i.z,s.z,C.z,P.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},aP=class extends PD{constructor(A=new UA,e=new UA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new UA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new UA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},gB=class extends PD{constructor(A=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new J){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},cP=class extends PD{constructor(A=new UA,e=new UA,t=new UA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new UA){let t=e,i=this.v0,s=this.v1,C=this.v2;return t.set($C(A,i.x,s.x,C.x),$C(A,i.y,s.y,C.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},nB=class extends PD{constructor(A=new J,e=new J,t=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new J){let t=e,i=this.v0,s=this.v1,C=this.v2;return t.set($C(A,i.x,s.x,C.x),$C(A,i.y,s.y,C.y),$C(A,i.z,s.z,C.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},EP=class extends PD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new UA){let t=e,i=this.points,s=(i.length-1)*A,C=Math.floor(s),P=s-C,w=i[C===0?C:C-1],B=i[C],g=i[C>i.length-2?i.length-1:C+1],n=i[C>i.length-3?i.length-1:C+2];return t.set(zr(P,w.x,B.x,g.x,n.x),zr(P,w.y,B.y,g.y,n.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let i=this.points[e];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let i=A.points[e];this.points.push(new UA().fromArray(i))}return this}},Tr=Object.freeze({__proto__:null,ArcCurve:PB,CatmullRomCurve3:wB,CubicBezierCurve:MP,CubicBezierCurve3:BB,EllipseCurve:PC,LineCurve:aP,LineCurve3:gB,QuadraticBezierCurve:cP,QuadraticBezierCurve3:nB,SplineCurve:EP}),oB=class extends PD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tr[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=t){let C=i[s]-t,P=this.curves[s],w=P.getLength(),B=w===0?0:1-C/w;return P.getPointAt(B,e)}s++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,i=this.curves.length;t<i;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let i=0,s=this.curves;i<s.length;i++){let C=s[i],P=C.isEllipseCurve?A*2:C.isLineCurve||C.isLineCurve3?1:C.isSplineCurve?A*C.points.length:A,w=C.getPoints(P);for(let B=0;B<w.length;B++){let g=w[B];t&&t.equals(g)||(e.push(g),t=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let i=this.curves[e];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let i=A.curves[e];this.curves.push(new Tr[i.type]().fromJSON(i))}return this}},wC=class extends oB{constructor(A){super(),this.type="Path",this.currentPoint=new UA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new aP(this.currentPoint.clone(),new UA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,i){let s=new cP(this.currentPoint.clone(),new UA(A,e),new UA(t,i));return this.curves.push(s),this.currentPoint.set(t,i),this}bezierCurveTo(A,e,t,i,s,C){let P=new MP(this.currentPoint.clone(),new UA(A,e),new UA(t,i),new UA(s,C));return this.curves.push(P),this.currentPoint.set(s,C),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new EP(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,i,s,C){let P=this.currentPoint.x,w=this.currentPoint.y;return this.absarc(A+P,e+w,t,i,s,C),this}absarc(A,e,t,i,s,C){return this.absellipse(A,e,t,t,i,s,C),this}ellipse(A,e,t,i,s,C,P,w){let B=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+B,e+g,t,i,s,C,P,w),this}absellipse(A,e,t,i,s,C,P,w){let B=new PC(A,e,t,i,s,C,P,w);if(this.curves.length>0){let n=B.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(B);let g=B.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},BC=class D extends st{constructor(A=[new UA(0,-.5),new UA(.5,0),new UA(0,.5)],e=12,t=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:i},e=Math.floor(e),i=Re(i,0,Math.PI*2);let s=[],C=[],P=[],w=[],B=[],g=1/e,n=new J,o=new UA,I=new J,M=new J,E=new J,a=0,r=0;for(let j=0;j<=A.length-1;j++)switch(j){case 0:a=A[j+1].x-A[j].x,r=A[j+1].y-A[j].y,I.x=r*1,I.y=-a,I.z=r*0,E.copy(I),I.normalize(),w.push(I.x,I.y,I.z);break;case A.length-1:w.push(E.x,E.y,E.z);break;default:a=A[j+1].x-A[j].x,r=A[j+1].y-A[j].y,I.x=r*1,I.y=-a,I.z=r*0,M.copy(I),I.x+=E.x,I.y+=E.y,I.z+=E.z,I.normalize(),w.push(I.x,I.y,I.z),E.copy(M)}for(let j=0;j<=e;j++){let T=t+j*g*i,c=Math.sin(T),h=Math.cos(T);for(let O=0;O<=A.length-1;O++){n.x=A[O].x*c,n.y=A[O].y,n.z=A[O].x*h,C.push(n.x,n.y,n.z),o.x=j/e,o.y=O/(A.length-1),P.push(o.x,o.y);let v=w[3*O+0]*c,G=w[3*O+1],u=w[3*O+0]*h;B.push(v,G,u)}}for(let j=0;j<e;j++)for(let T=0;T<A.length-1;T++){let c=T+j*A.length,h=c,O=c+A.length,v=c+A.length+1,G=c+1;s.push(h,O,G),s.push(v,G,O)}this.setIndex(s),this.setAttribute("position",new be(C,3)),this.setAttribute("uv",new be(P,2)),this.setAttribute("normal",new be(B,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.points,A.segments,A.phiStart,A.phiLength)}},zP=class D extends BC{constructor(A=1,e=1,t=4,i=8){let s=new wC;s.absarc(0,-e/2,A,Math.PI*1.5,0),s.absarc(0,e/2,A,0,Math.PI*.5),super(s.getPoints(t),i),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:i}}static fromJSON(A){return new D(A.radius,A.length,A.capSegments,A.radialSegments)}},rt=class D extends st{constructor(A=1,e=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:i},e=Math.max(3,e);let s=[],C=[],P=[],w=[],B=new J,g=new UA;C.push(0,0,0),P.push(0,0,1),w.push(.5,.5);for(let n=0,o=3;n<=e;n++,o+=3){let I=t+n/e*i;B.x=A*Math.cos(I),B.y=A*Math.sin(I),C.push(B.x,B.y,B.z),P.push(0,0,1),g.x=(C[o]/A+1)/2,g.y=(C[o+1]/A+1)/2,w.push(g.x,g.y)}for(let n=1;n<=e;n++)s.push(n,n+1,0);this.setIndex(s),this.setAttribute("position",new be(C,3)),this.setAttribute("normal",new be(P,3)),this.setAttribute("uv",new be(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.segments,A.thetaStart,A.thetaLength)}},nA=class D extends st{constructor(A=1,e=1,t=1,i=32,s=1,C=!1,P=0,w=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:i,heightSegments:s,openEnded:C,thetaStart:P,thetaLength:w};let B=this;i=Math.floor(i),s=Math.floor(s);let g=[],n=[],o=[],I=[],M=0,E=[],a=t/2,r=0;j(),C===!1&&(A>0&&T(!0),e>0&&T(!1)),this.setIndex(g),this.setAttribute("position",new be(n,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(I,2));function j(){let c=new J,h=new J,O=0,v=(e-A)/t;for(let G=0;G<=s;G++){let u=[],d=G/s,p=d*(e-A)+A;for(let $=0;$<=i;$++){let sA=$/i,PA=sA*w+P,cA=Math.sin(PA),oA=Math.cos(PA);h.x=p*cA,h.y=-d*t+a,h.z=p*oA,n.push(h.x,h.y,h.z),c.set(cA,v,oA).normalize(),o.push(c.x,c.y,c.z),I.push(sA,1-d),u.push(M++)}E.push(u)}for(let G=0;G<i;G++)for(let u=0;u<s;u++){let d=E[u][G],p=E[u+1][G],$=E[u+1][G+1],sA=E[u][G+1];(A>0||u!==0)&&(g.push(d,p,sA),O+=3),(e>0||u!==s-1)&&(g.push(p,$,sA),O+=3)}B.addGroup(r,O,0),r+=O}function T(c){let h=M,O=new UA,v=new J,G=0,u=c===!0?A:e,d=c===!0?1:-1;for(let $=1;$<=i;$++)n.push(0,a*d,0),o.push(0,d,0),I.push(.5,.5),M++;let p=M;for(let $=0;$<=i;$++){let PA=$/i*w+P,cA=Math.cos(PA),oA=Math.sin(PA);v.x=u*oA,v.y=a*d,v.z=u*cA,n.push(v.x,v.y,v.z),o.push(0,d,0),O.x=cA*.5+.5,O.y=oA*.5*d+.5,I.push(O.x,O.y),M++}for(let $=0;$<i;$++){let sA=h+$,PA=p+$;c===!0?g.push(PA,PA+1,sA):g.push(PA+1,PA,sA),G+=3}B.addGroup(r,G,c===!0?1:2),r+=G}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},at=class D extends nA{constructor(A=1,e=1,t=32,i=1,s=!1,C=0,P=Math.PI*2){super(0,A,e,t,i,s,C,P),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:i,openEnded:s,thetaStart:C,thetaLength:P}}static fromJSON(A){return new D(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},gC=class D extends st{constructor(A=[],e=[],t=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:i};let s=[],C=[];P(i),B(t),g(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(C,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function P(j){let T=new J,c=new J,h=new J;for(let O=0;O<e.length;O+=3)I(e[O+0],T),I(e[O+1],c),I(e[O+2],h),w(T,c,h,j)}function w(j,T,c,h){let O=h+1,v=[];for(let G=0;G<=O;G++){v[G]=[];let u=j.clone().lerp(c,G/O),d=T.clone().lerp(c,G/O),p=O-G;for(let $=0;$<=p;$++)$===0&&G===O?v[G][$]=u:v[G][$]=u.clone().lerp(d,$/p)}for(let G=0;G<O;G++)for(let u=0;u<2*(O-G)-1;u++){let d=Math.floor(u/2);u%2===0?(o(v[G][d+1]),o(v[G+1][d]),o(v[G][d])):(o(v[G][d+1]),o(v[G+1][d+1]),o(v[G+1][d]))}}function B(j){let T=new J;for(let c=0;c<s.length;c+=3)T.x=s[c+0],T.y=s[c+1],T.z=s[c+2],T.normalize().multiplyScalar(j),s[c+0]=T.x,s[c+1]=T.y,s[c+2]=T.z}function g(){let j=new J;for(let T=0;T<s.length;T+=3){j.x=s[T+0],j.y=s[T+1],j.z=s[T+2];let c=a(j)/2/Math.PI+.5,h=r(j)/Math.PI+.5;C.push(c,1-h)}M(),n()}function n(){for(let j=0;j<C.length;j+=6){let T=C[j+0],c=C[j+2],h=C[j+4],O=Math.max(T,c,h),v=Math.min(T,c,h);O>.9&&v<.1&&(T<.2&&(C[j+0]+=1),c<.2&&(C[j+2]+=1),h<.2&&(C[j+4]+=1))}}function o(j){s.push(j.x,j.y,j.z)}function I(j,T){let c=j*3;T.x=A[c+0],T.y=A[c+1],T.z=A[c+2]}function M(){let j=new J,T=new J,c=new J,h=new J,O=new UA,v=new UA,G=new UA;for(let u=0,d=0;u<s.length;u+=9,d+=6){j.set(s[u+0],s[u+1],s[u+2]),T.set(s[u+3],s[u+4],s[u+5]),c.set(s[u+6],s[u+7],s[u+8]),O.set(C[d+0],C[d+1]),v.set(C[d+2],C[d+3]),G.set(C[d+4],C[d+5]),h.copy(j).add(T).add(c).divideScalar(3);let p=a(h);E(O,d+0,j,p),E(v,d+2,T,p),E(G,d+4,c,p)}}function E(j,T,c,h){h<0&&j.x===1&&(C[T]=j.x-1),c.x===0&&c.z===0&&(C[T]=h/2/Math.PI+.5)}function a(j){return Math.atan2(j.z,-j.x)}function r(j){return Math.atan2(-j.y,Math.sqrt(j.x*j.x+j.z*j.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.vertices,A.indices,A.radius,A.details)}},TP=class D extends gC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=1/t,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-t,0,-i,t,0,i,-t,0,i,t,-i,-t,0,-i,t,0,i,-t,0,i,t,0,-t,0,-i,t,0,-i,-t,0,i,t,0,i],C=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,C,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}};var nC=class extends wC{constructor(A){super(A),this.uuid=rD(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let t=0,i=this.holes.length;t<i;t++)e[t]=this.holes[t].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,t=this.holes.length;e<t;e++){let i=this.holes[e];A.holes.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,t=A.holes.length;e<t;e++){let i=A.holes[e];this.holes.push(new wC().fromJSON(i))}return this}},Qc={triangulate:function(D,A,e=2){let t=A&&A.length,i=t?A[0]*e:D.length,s=cM(D,0,i,e,!0),C=[];if(!s||s.next===s.prev)return C;let P,w,B,g,n,o,I;if(t&&(s=uc(D,A,s,e)),D.length>80*e){P=B=D[0],w=g=D[1];for(let M=e;M<i;M+=e)n=D[M],o=D[M+1],n<P&&(P=n),o<w&&(w=o),n>B&&(B=n),o>g&&(g=o);I=Math.max(B-P,g-w),I=I!==0?32767/I:0}return QP(s,C,e,P,w,I,0),C}};function cM(D,A,e,t,i){let s,C;if(i===Rc(D,A,e,t)>0)for(s=A;s<e;s+=t)C=Qr(s,D[s],D[s+1],C);else for(s=e-t;s>=A;s-=t)C=Qr(s,D[s],D[s+1],C);return C&&Qg(C,C.next)&&(lP(C),C=C.next),C}function gs(D,A){if(!D)return D;A||(A=D);let e=D,t;do if(t=!1,!e.steiner&&(Qg(e,e.next)||Mt(e.prev,e,e.next)===0)){if(lP(e),e=A=e.prev,e===e.next)break;t=!0}else e=e.next;while(t||e!==A);return A}function QP(D,A,e,t,i,s,C){if(!D)return;!C&&s&&Gc(D,t,i,s);let P=D,w,B;for(;D.prev!==D.next;){if(w=D.prev,B=D.next,s?lc(D,t,i,s):jc(D)){A.push(w.i/e|0),A.push(D.i/e|0),A.push(B.i/e|0),lP(D),D=B.next,P=B.next;continue}if(D=B,D===P){C?C===1?(D=vc(gs(D),A,e),QP(D,A,e,t,i,s,2)):C===2&&dc(D,A,e,t,i,s):QP(gs(D),A,e,t,i,s,1);break}}}function jc(D){let A=D.prev,e=D,t=D.next;if(Mt(A,e,t)>=0)return!1;let i=A.x,s=e.x,C=t.x,P=A.y,w=e.y,B=t.y,g=i<s?i<C?i:C:s<C?s:C,n=P<w?P<B?P:B:w<B?w:B,o=i>s?i>C?i:C:s>C?s:C,I=P>w?P>B?P:B:w>B?w:B,M=t.next;for(;M!==A;){if(M.x>=g&&M.x<=o&&M.y>=n&&M.y<=I&&qs(i,P,s,w,C,B,M.x,M.y)&&Mt(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function lc(D,A,e,t){let i=D.prev,s=D,C=D.next;if(Mt(i,s,C)>=0)return!1;let P=i.x,w=s.x,B=C.x,g=i.y,n=s.y,o=C.y,I=P<w?P<B?P:B:w<B?w:B,M=g<n?g<o?g:o:n<o?n:o,E=P>w?P>B?P:B:w>B?w:B,a=g>n?g>o?g:o:n>o?n:o,r=Nn(I,M,A,e,t),j=Nn(E,a,A,e,t),T=D.prevZ,c=D.nextZ;for(;T&&T.z>=r&&c&&c.z<=j;){if(T.x>=I&&T.x<=E&&T.y>=M&&T.y<=a&&T!==i&&T!==C&&qs(P,g,w,n,B,o,T.x,T.y)&&Mt(T.prev,T,T.next)>=0||(T=T.prevZ,c.x>=I&&c.x<=E&&c.y>=M&&c.y<=a&&c!==i&&c!==C&&qs(P,g,w,n,B,o,c.x,c.y)&&Mt(c.prev,c,c.next)>=0))return!1;c=c.nextZ}for(;T&&T.z>=r;){if(T.x>=I&&T.x<=E&&T.y>=M&&T.y<=a&&T!==i&&T!==C&&qs(P,g,w,n,B,o,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;c&&c.z<=j;){if(c.x>=I&&c.x<=E&&c.y>=M&&c.y<=a&&c!==i&&c!==C&&qs(P,g,w,n,B,o,c.x,c.y)&&Mt(c.prev,c,c.next)>=0)return!1;c=c.nextZ}return!0}function vc(D,A,e){let t=D;do{let i=t.prev,s=t.next.next;!Qg(i,s)&&EM(i,t,t.next,s)&&jP(i,s)&&jP(s,i)&&(A.push(i.i/e|0),A.push(t.i/e|0),A.push(s.i/e|0),lP(t),lP(t.next),t=D=s),t=t.next}while(t!==D);return gs(t)}function dc(D,A,e,t,i,s){let C=D;do{let P=C.next.next;for(;P!==C.prev;){if(C.i!==P.i&&xc(C,P)){let w=zM(C,P);C=gs(C,C.next),w=gs(w,w.next),QP(C,A,e,t,i,s,0),QP(w,A,e,t,i,s,0);return}P=P.next}C=C.next}while(C!==D)}function uc(D,A,e,t){let i=[],s,C,P,w,B;for(s=0,C=A.length;s<C;s++)P=A[s]*t,w=s<C-1?A[s+1]*t:D.length,B=cM(D,P,w,t,!1),B===B.next&&(B.steiner=!0),i.push(Lc(B));for(i.sort(hc),s=0;s<i.length;s++)e=Oc(i[s],e);return e}function hc(D,A){return D.x-A.x}function Oc(D,A){let e=fc(D,A);if(!e)return A;let t=zM(e,D);return gs(t,t.next),gs(e,e.next)}function fc(D,A){let e=A,t=-1/0,i,s=D.x,C=D.y;do{if(C<=e.y&&C>=e.next.y&&e.next.y!==e.y){let o=e.x+(C-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(o<=s&&o>t&&(t=o,i=e.x<e.next.x?e:e.next,o===s))return i}e=e.next}while(e!==A);if(!i)return null;let P=i,w=i.x,B=i.y,g=1/0,n;e=i;do s>=e.x&&e.x>=w&&s!==e.x&&qs(C<B?s:t,C,w,B,C<B?t:s,C,e.x,e.y)&&(n=Math.abs(C-e.y)/(s-e.x),jP(e,D)&&(n<g||n===g&&(e.x>i.x||e.x===i.x&&Uc(i,e)))&&(i=e,g=n)),e=e.next;while(e!==P);return i}function Uc(D,A){return Mt(D.prev,D,A.prev)<0&&Mt(A.next,D,D.next)<0}function Gc(D,A,e,t){let i=D;do i.z===0&&(i.z=Nn(i.x,i.y,A,e,t)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==D);i.prevZ.nextZ=null,i.prevZ=null,mc(i)}function mc(D){let A,e,t,i,s,C,P,w,B=1;do{for(e=D,D=null,s=null,C=0;e;){for(C++,t=e,P=0,A=0;A<B&&(P++,t=t.nextZ,!!t);A++);for(w=B;P>0||w>0&&t;)P!==0&&(w===0||!t||e.z<=t.z)?(i=e,e=e.nextZ,P--):(i=t,t=t.nextZ,w--),s?s.nextZ=i:D=i,i.prevZ=s,s=i;e=t}s.nextZ=null,B*=2}while(C>1);return D}function Nn(D,A,e,t,i){return D=(D-e)*i|0,A=(A-t)*i|0,D=(D|D<<8)&16711935,D=(D|D<<4)&252645135,D=(D|D<<2)&858993459,D=(D|D<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,D|A<<1}function Lc(D){let A=D,e=D;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==D);return e}function qs(D,A,e,t,i,s,C,P){return(i-C)*(A-P)>=(D-C)*(s-P)&&(D-C)*(t-P)>=(e-C)*(A-P)&&(e-C)*(s-P)>=(i-C)*(t-P)}function xc(D,A){return D.next.i!==A.i&&D.prev.i!==A.i&&!Nc(D,A)&&(jP(D,A)&&jP(A,D)&&yc(D,A)&&(Mt(D.prev,D,A.prev)||Mt(D,A.prev,A))||Qg(D,A)&&Mt(D.prev,D,D.next)>0&&Mt(A.prev,A,A.next)>0)}function Mt(D,A,e){return(A.y-D.y)*(e.x-A.x)-(A.x-D.x)*(e.y-A.y)}function Qg(D,A){return D.x===A.x&&D.y===A.y}function EM(D,A,e,t){let i=Kw(Mt(D,A,e)),s=Kw(Mt(D,A,t)),C=Kw(Mt(e,t,D)),P=Kw(Mt(e,t,A));return!!(i!==s&&C!==P||i===0&&Jw(D,e,A)||s===0&&Jw(D,t,A)||C===0&&Jw(e,D,t)||P===0&&Jw(e,A,t))}function Jw(D,A,e){return A.x<=Math.max(D.x,e.x)&&A.x>=Math.min(D.x,e.x)&&A.y<=Math.max(D.y,e.y)&&A.y>=Math.min(D.y,e.y)}function Kw(D){return D>0?1:D<0?-1:0}function Nc(D,A){let e=D;do{if(e.i!==D.i&&e.next.i!==D.i&&e.i!==A.i&&e.next.i!==A.i&&EM(e,e.next,D,A))return!0;e=e.next}while(e!==D);return!1}function jP(D,A){return Mt(D.prev,D,D.next)<0?Mt(D,A,D.next)>=0&&Mt(D,D.prev,A)>=0:Mt(D,A,D.prev)<0||Mt(D,D.next,A)<0}function yc(D,A){let e=D,t=!1,i=(D.x+A.x)/2,s=(D.y+A.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(t=!t),e=e.next;while(e!==D);return t}function zM(D,A){let e=new yn(D.i,D.x,D.y),t=new yn(A.i,A.x,A.y),i=D.next,s=A.prev;return D.next=A,A.prev=D,e.next=i,i.prev=e,t.next=e,e.prev=t,s.next=t,t.prev=s,t}function Qr(D,A,e,t){let i=new yn(D,A,e);return t?(i.next=t.next,i.prev=t,t.next.prev=i,t.next=i):(i.prev=i,i.next=i),i}function lP(D){D.next.prev=D.prev,D.prev.next=D.next,D.prevZ&&(D.prevZ.nextZ=D.nextZ),D.nextZ&&(D.nextZ.prevZ=D.prevZ)}function yn(D,A,e){this.i=D,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rc(D,A,e,t){let i=0;for(let s=A,C=e-t;s<e;s+=t)i+=(D[C]-D[s])*(D[s+1]+D[C+1]),C=s;return i}var $s=class D{static area(A){let e=A.length,t=0;for(let i=e-1,s=0;s<e;i=s++)t+=A[i].x*A[s].y-A[s].x*A[i].y;return t*.5}static isClockWise(A){return D.area(A)<0}static triangulateShape(A,e){let t=[],i=[],s=[];jr(A),lr(t,A);let C=A.length;e.forEach(jr);for(let w=0;w<e.length;w++)i.push(C),C+=e[w].length,lr(t,e[w]);let P=Qc.triangulate(t,i);for(let w=0;w<P.length;w+=3)s.push(P.slice(w,w+3));return s}};function jr(D){let A=D.length;A>2&&D[A-1].equals(D[0])&&D.pop()}function lr(D,A){for(let e=0;e<A.length;e++)D.push(A[e].x),D.push(A[e].y)}var MD=class D extends gC{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,i=[-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,A,e),this.type="IcosahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},vP=class D extends gC{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,i,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new D(A.radius,A.detail)}},kA=class D extends st{constructor(A=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:i};let s=A/2,C=e/2,P=Math.floor(t),w=Math.floor(i),B=P+1,g=w+1,n=A/P,o=e/w,I=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let j=r*o-C;for(let T=0;T<B;T++){let c=T*n-s;M.push(c,-j,0),E.push(0,0,1),a.push(T/P),a.push(1-r/w)}}for(let r=0;r<w;r++)for(let j=0;j<P;j++){let T=j+B*r,c=j+B*(r+1),h=j+1+B*(r+1),O=j+1+B*r;I.push(T,c,O),I.push(c,h,O)}this.setIndex(I),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(E,3)),this.setAttribute("uv",new be(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.width,A.height,A.widthSegments,A.heightSegments)}},Bi=class D extends st{constructor(A=.5,e=1,t=32,i=1,s=0,C=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:i,thetaStart:s,thetaLength:C},t=Math.max(3,t),i=Math.max(1,i);let P=[],w=[],B=[],g=[],n=A,o=(e-A)/i,I=new J,M=new UA;for(let E=0;E<=i;E++){for(let a=0;a<=t;a++){let r=s+a/t*C;I.x=n*Math.cos(r),I.y=n*Math.sin(r),w.push(I.x,I.y,I.z),B.push(0,0,1),M.x=(I.x/e+1)/2,M.y=(I.y/e+1)/2,g.push(M.x,M.y)}n+=o}for(let E=0;E<i;E++){let a=E*(t+1);for(let r=0;r<t;r++){let j=r+a,T=j,c=j+t+1,h=j+t+2,O=j+1;P.push(T,c,O),P.push(c,h,O)}}this.setIndex(P),this.setAttribute("position",new be(w,3)),this.setAttribute("normal",new be(B,3)),this.setAttribute("uv",new be(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}},dP=class D extends st{constructor(A=new nC([new UA(0,.5),new UA(-.5,-.5),new UA(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let t=[],i=[],s=[],C=[],P=0,w=0;if(Array.isArray(A)===!1)B(A);else for(let g=0;g<A.length;g++)B(A[g]),this.addGroup(P,w,g),P+=w,w=0;this.setIndex(t),this.setAttribute("position",new be(i,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(C,2));function B(g){let n=i.length/3,o=g.extractPoints(e),I=o.shape,M=o.holes;$s.isClockWise(I)===!1&&(I=I.reverse());for(let a=0,r=M.length;a<r;a++){let j=M[a];$s.isClockWise(j)===!0&&(M[a]=j.reverse())}let E=$s.triangulateShape(I,M);for(let a=0,r=M.length;a<r;a++){let j=M[a];I=I.concat(j)}for(let a=0,r=I.length;a<r;a++){let j=I[a];i.push(j.x,j.y,0),s.push(0,0,1),C.push(j.x,j.y)}for(let a=0,r=E.length;a<r;a++){let j=E[a],T=j[0]+n,c=j[1]+n,h=j[2]+n;t.push(T,c,h),w+=3}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){let A=super.toJSON(),e=this.parameters.shapes;return bc(e,A)}static fromJSON(A,e){let t=[];for(let i=0,s=A.shapes.length;i<s;i++){let C=e[A.shapes[i]];t.push(C)}return new D(t,A.curveSegments)}};function bc(D,A){if(A.shapes=[],Array.isArray(D))for(let e=0,t=D.length;e<t;e++){let i=D[e];A.shapes.push(i.uuid)}else A.shapes.push(D.uuid);return A}var KA=class D extends st{constructor(A=1,e=32,t=16,i=0,s=Math.PI*2,C=0,P=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:i,phiLength:s,thetaStart:C,thetaLength:P},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let w=Math.min(C+P,Math.PI),B=0,g=[],n=new J,o=new J,I=[],M=[],E=[],a=[];for(let r=0;r<=t;r++){let j=[],T=r/t,c=0;r===0&&C===0?c=.5/e:r===t&&w===Math.PI&&(c=-.5/e);for(let h=0;h<=e;h++){let O=h/e;n.x=-A*Math.cos(i+O*s)*Math.sin(C+T*P),n.y=A*Math.cos(C+T*P),n.z=A*Math.sin(i+O*s)*Math.sin(C+T*P),M.push(n.x,n.y,n.z),o.copy(n).normalize(),E.push(o.x,o.y,o.z),a.push(O+c,1-T),j.push(B++)}g.push(j)}for(let r=0;r<t;r++)for(let j=0;j<e;j++){let T=g[r][j+1],c=g[r][j],h=g[r+1][j],O=g[r+1][j+1];(r!==0||C>0)&&I.push(T,c,O),(r!==t-1||w<Math.PI)&&I.push(c,h,O)}this.setIndex(I),this.setAttribute("position",new be(M,3)),this.setAttribute("normal",new be(E,3)),this.setAttribute("uv",new be(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var xt=class D extends st{constructor(A=1,e=.4,t=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:i,arc:s},t=Math.floor(t),i=Math.floor(i);let C=[],P=[],w=[],B=[],g=new J,n=new J,o=new J;for(let I=0;I<=t;I++)for(let M=0;M<=i;M++){let E=M/i*s,a=I/t*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),P.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),o.subVectors(n,g).normalize(),w.push(o.x,o.y,o.z),B.push(M/i),B.push(I/t)}for(let I=1;I<=t;I++)for(let M=1;M<=i;M++){let E=(i+1)*I+M-1,a=(i+1)*(I-1)+M-1,r=(i+1)*(I-1)+M,j=(i+1)*I+M;C.push(E,a,j),C.push(a,r,j)}this.setIndex(C),this.setAttribute("position",new be(P,3)),this.setAttribute("normal",new be(w,3)),this.setAttribute("uv",new be(B,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new D(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var uP=class extends wt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},l=class extends kt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tg,this.normalScale=new UA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new GD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},nt=class extends l{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new UA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var hP=class extends kt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tg,this.normalScale=new UA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var IB=class extends kt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},rB=class extends kt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Xw(D,A,e){return!D||!e&&D.constructor===A?D:typeof A.BYTES_PER_ELEMENT=="number"?new A(D):Array.prototype.slice.call(D)}function Yc(D){return ArrayBuffer.isView(D)&&!(D instanceof DataView)}function pc(D){function A(i,s){return D[i]-D[s]}let e=D.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(A),t}function vr(D,A,e){let t=D.length,i=new D.constructor(t);for(let s=0,C=0;C!==t;++s){let P=e[s]*A;for(let w=0;w!==A;++w)i[C++]=D[P+w]}return i}function TM(D,A,e,t){let i=1,s=D[0];for(;s!==void 0&&s[t]===void 0;)s=D[i++];if(s===void 0)return;let C=s[t];if(C!==void 0)if(Array.isArray(C))do C=s[t],C!==void 0&&(A.push(s.time),e.push.apply(e,C)),s=D[i++];while(s!==void 0);else if(C.toArray!==void 0)do C=s[t],C!==void 0&&(A.push(s.time),C.toArray(e,e.length)),s=D[i++];while(s!==void 0);else do C=s[t],C!==void 0&&(A.push(s.time),e.push(C)),s=D[i++];while(s!==void 0)}var gi=class{constructor(A,e,t,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],s=e[t-1];A:{e:{let C;t:{D:if(!(A<i)){for(let P=t+2;;){if(i===void 0){if(A<s)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===P)break;if(s=i,i=e[++t],A<i)break e}C=e.length;break t}if(!(A>=s)){let P=e[1];A<P&&(t=2,s=P);for(let w=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===w)break;if(i=s,s=e[--t-1],A>=s)break e}C=t,t=0;break t}break A}for(;t<C;){let P=t+C>>>1;A<e[P]?C=P:t=P+1}if(i=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=A*i;for(let C=0;C!==i;++C)e[C]=t[s+C];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},MB=class extends gi{constructor(A,e,t,i){super(A,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_i,endingEnd:_i}}intervalChanged_(A,e,t){let i=this.parameterPositions,s=A-2,C=A+1,P=i[s],w=i[C];if(P===void 0)switch(this.getSettings_().endingStart){case $i:s=A,P=2*e-t;break;case eP:s=i.length-2,P=e+i[s]-i[s+1];break;default:s=A,P=t}if(w===void 0)switch(this.getSettings_().endingEnd){case $i:C=A,w=2*t-e;break;case eP:C=1,w=t+i[1]-i[0];break;default:C=A-1,w=e}let B=(t-e)*.5,g=this.valueSize;this._weightPrev=B/(e-P),this._weightNext=B/(w-t),this._offsetPrev=s*g,this._offsetNext=C*g}interpolate_(A,e,t,i){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=A*P,B=w-P,g=this._offsetPrev,n=this._offsetNext,o=this._weightPrev,I=this._weightNext,M=(t-e)/(i-e),E=M*M,a=E*M,r=-o*a+2*o*E-o*M,j=(1+o)*a+(-1.5-2*o)*E+(-.5+o)*M+1,T=(-1-I)*a+(1.5+I)*E+.5*M,c=I*a-I*E;for(let h=0;h!==P;++h)s[h]=r*C[g+h]+j*C[B+h]+T*C[w+h]+c*C[n+h];return s}},OP=class extends gi{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=A*P,B=w-P,g=(t-e)/(i-e),n=1-g;for(let o=0;o!==P;++o)s[o]=C[B+o]*n+C[w+o]*g;return s}},aB=class extends gi{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A){return this.copySampleValue_(A-1)}},wD=class{constructor(A,e,t,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Xw(e,this.TimeBufferType),this.values=Xw(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:Xw(A.times,Array),values:Xw(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(t.interpolation=i)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new aB(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new OP(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new MB(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case is:e=this.InterpolantFactoryMethodLinear;break;case Ww:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return is;case this.InterpolantFactoryMethodSmooth:return Ww}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=A}return this}trim(A,e){let t=this.times,i=t.length,s=0,C=i-1;for(;s!==i&&t[s]<A;)++s;for(;C!==-1&&t[C]>e;)--C;if(++C,s!==0||C!==i){s>=C&&(C=Math.max(C,1),s=C-1);let P=this.getValueSize();this.times=t.slice(s,C),this.values=this.values.slice(s*P,C*P)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let C=null;for(let P=0;P!==s;P++){let w=t[P];if(typeof w=="number"&&isNaN(w)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,P,w),A=!1;break}if(C!==null&&C>w){console.error("THREE.KeyframeTrack: Out of order keys.",this,P,w,C),A=!1;break}C=w}if(i!==void 0&&Yc(i))for(let P=0,w=i.length;P!==w;++P){let B=i[P];if(isNaN(B)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,P,B),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Ww,s=A.length-1,C=1;for(let P=1;P<s;++P){let w=!1,B=A[P],g=A[P+1];if(B!==g&&(P!==1||B!==A[0]))if(i)w=!0;else{let n=P*t,o=n-t,I=n+t;for(let M=0;M!==t;++M){let E=e[n+M];if(E!==e[o+M]||E!==e[I+M]){w=!0;break}}}if(w){if(P!==C){A[C]=A[P];let n=P*t,o=C*t;for(let I=0;I!==t;++I)e[o+I]=e[n+I]}++C}}if(s>0){A[C]=A[s];for(let P=s*t,w=C*t,B=0;B!==t;++B)e[w+B]=e[P+B];++C}return C!==A.length?(this.times=A.slice(0,C),this.values=e.slice(0,C*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};wD.prototype.TimeBufferType=Float32Array;wD.prototype.ValueBufferType=Float32Array;wD.prototype.DefaultInterpolation=is;var ni=class extends wD{constructor(A,e,t){super(A,e,t)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Ds;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var fP=class extends wD{};fP.prototype.ValueTypeName="color";var FD=class extends wD{};FD.prototype.ValueTypeName="number";var cB=class extends gi{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,C=this.sampleValues,P=this.valueSize,w=(t-e)/(i-e),B=A*P;for(let g=B+P;B!==g;B+=4)dt.slerpFlat(s,0,C,B-P,C,B,w);return s}},BD=class extends wD{InterpolantFactoryMethodLinear(A){return new cB(this.times,this.values,this.getValueSize(),A)}};BD.prototype.ValueTypeName="quaternion";BD.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends wD{constructor(A,e,t){super(A,e,t)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ds;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var mD=class extends wD{};mD.prototype.ValueTypeName="vector";var SD=class{constructor(A="",e=-1,t=[],i=zg){this.name=A,this.tracks=t,this.duration=e,this.blendMode=i,this.uuid=rD(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,i=1/(A.fps||1);for(let C=0,P=t.length;C!==P;++C)e.push(Sc(t[C]).scale(i));let s=new this(A.name,A.duration,e,A.blendMode);return s.uuid=A.uuid,s}static toJSON(A){let e=[],t=A.tracks,i={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let s=0,C=t.length;s!==C;++s)e.push(wD.toJSON(t[s]));return i}static CreateFromMorphTargetSequence(A,e,t,i){let s=e.length,C=[];for(let P=0;P<s;P++){let w=[],B=[];w.push((P+s-1)%s,P,(P+1)%s),B.push(0,1,0);let g=pc(w);w=vr(w,1,g),B=vr(B,1,g),!i&&w[0]===0&&(w.push(s),B.push(B[0])),C.push(new FD(".morphTargetInfluences["+e[P].name+"]",w,B).scale(1/t))}return new this(A,-1,C)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let i=A;t=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<t.length;i++)if(t[i].name===e)return t[i];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let i={},s=/^([\w-]*?)([\d]+)$/;for(let P=0,w=A.length;P<w;P++){let B=A[P],g=B.name.match(s);if(g&&g.length>1){let n=g[1],o=i[n];o||(i[n]=o=[]),o.push(B)}}let C=[];for(let P in i)C.push(this.CreateFromMorphTargetSequence(P,i[P],e,t));return C}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(n,o,I,M,E){if(I.length!==0){let a=[],r=[];TM(I,a,r,M),a.length!==0&&E.push(new n(o,a,r))}},i=[],s=A.name||"default",C=A.fps||30,P=A.blendMode,w=A.length||-1,B=A.hierarchy||[];for(let n=0;n<B.length;n++){let o=B[n].keys;if(!(!o||o.length===0))if(o[0].morphTargets){let I={},M;for(M=0;M<o.length;M++)if(o[M].morphTargets)for(let E=0;E<o[M].morphTargets.length;E++)I[o[M].morphTargets[E]]=-1;for(let E in I){let a=[],r=[];for(let j=0;j!==o[M].morphTargets.length;++j){let T=o[M];a.push(T.time),r.push(T.morphTarget===E?1:0)}i.push(new FD(".morphTargetInfluence["+E+"]",a,r))}w=I.length*C}else{let I=".bones["+e[n].name+"]";t(mD,I+".position",o,"pos",i),t(BD,I+".quaternion",o,"rot",i),t(mD,I+".scale",o,"scl",i)}}return i.length===0?null:new this(s,w,i,P)}resetDuration(){let A=this.tracks,e=0;for(let t=0,i=A.length;t!==i;++t){let s=this.tracks[t];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Fc(D){switch(D.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return FD;case"vector":case"vector2":case"vector3":case"vector4":return mD;case"color":return fP;case"quaternion":return BD;case"bool":case"boolean":return ni;case"string":return oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+D)}function Sc(D){if(D.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Fc(D.type);if(D.times===void 0){let e=[],t=[];TM(D.keys,e,t,"value"),D.times=e,D.values=t}return A.parse!==void 0?A.parse(D):new A(D.name,D.times,D.values,D.interpolation)}var ii={enabled:!1,files:{},add:function(D,A){this.enabled!==!1&&(this.files[D]=A)},get:function(D){if(this.enabled!==!1)return this.files[D]},remove:function(D){delete this.files[D]},clear:function(){this.files={}}},EB=class{constructor(A,e,t){let i=this,s=!1,C=0,P=0,w,B=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(g){P++,s===!1&&i.onStart!==void 0&&i.onStart(g,C,P),s=!0},this.itemEnd=function(g){C++,i.onProgress!==void 0&&i.onProgress(g,C,P),C===P&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(g){i.onError!==void 0&&i.onError(g)},this.resolveURL=function(g){return w?w(g):g},this.setURLModifier=function(g){return w=g,this},this.addHandler=function(g,n){return B.push(g,n),this},this.removeHandler=function(g){let n=B.indexOf(g);return n!==-1&&B.splice(n,2),this},this.getHandler=function(g){for(let n=0,o=B.length;n<o;n+=2){let I=B[n],M=B[n+1];if(I.global&&(I.lastIndex=0),I.test(g))return M}return null}}},QM=new EB,HD=class{constructor(A){this.manager=A!==void 0?A:QM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(i,s){t.load(A,i,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};HD.DEFAULT_MATERIAL_NAME="__DEFAULT";var ti={},Rn=class extends Error{constructor(A,e){super(A),this.response=e}},oC=class extends HD{constructor(A){super(A)}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=ii.get(A);if(s!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(s),this.manager.itemEnd(A)},0),s;if(ti[A]!==void 0){ti[A].push({onLoad:e,onProgress:t,onError:i});return}ti[A]=[],ti[A].push({onLoad:e,onProgress:t,onError:i});let C=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),P=this.mimeType,w=this.responseType;fetch(C).then(B=>{if(B.status===200||B.status===0){if(B.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||B.body===void 0||B.body.getReader===void 0)return B;let g=ti[A],n=B.body.getReader(),o=B.headers.get("X-File-Size")||B.headers.get("Content-Length"),I=o?parseInt(o):0,M=I!==0,E=0,a=new ReadableStream({start(r){j();function j(){n.read().then(({done:T,value:c})=>{if(T)r.close();else{E+=c.byteLength;let h=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:I});for(let O=0,v=g.length;O<v;O++){let G=g[O];G.onProgress&&G.onProgress(h)}r.enqueue(c),j()}},T=>{r.error(T)})}}});return new Response(a)}else throw new Rn(`fetch for "${B.url}" responded with ${B.status}: ${B.statusText}`,B)}).then(B=>{switch(w){case"arraybuffer":return B.arrayBuffer();case"blob":return B.blob();case"document":return B.text().then(g=>new DOMParser().parseFromString(g,P));case"json":return B.json();default:if(P===void 0)return B.text();{let n=/charset="?([^;"\s]*)"?/i.exec(P),o=n&&n[1]?n[1].toLowerCase():void 0,I=new TextDecoder(o);return B.arrayBuffer().then(M=>I.decode(M))}}}).then(B=>{ii.add(A,B);let g=ti[A];delete ti[A];for(let n=0,o=g.length;n<o;n++){let I=g[n];I.onLoad&&I.onLoad(B)}}).catch(B=>{let g=ti[A];if(g===void 0)throw this.manager.itemError(A),B;delete ti[A];for(let n=0,o=g.length;n<o;n++){let I=g[n];I.onError&&I.onError(B)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var zB=class extends HD{constructor(A){super(A)}load(A,e,t,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=ii.get(A);if(C!==void 0)return s.manager.itemStart(A),setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C;let P=eC("img");function w(){g(),ii.add(A,this),e&&e(this),s.manager.itemEnd(A)}function B(n){g(),i&&i(n),s.manager.itemError(A),s.manager.itemEnd(A)}function g(){P.removeEventListener("load",w,!1),P.removeEventListener("error",B,!1)}return P.addEventListener("load",w,!1),P.addEventListener("error",B,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(P.crossOrigin=this.crossOrigin),s.manager.itemStart(A),P.src=A,P}};var UP=class extends HD{constructor(A){super(A)}load(A,e,t,i){let s=new Ut,C=new zB(this.manager);return C.setCrossOrigin(this.crossOrigin),C.setPath(this.path),C.load(A,function(P){s.image=P,s.needsUpdate=!0,e!==void 0&&e(s)},t,i),s}},ns=class extends it{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},GP=class extends ns{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},Un=new Qe,dr=new J,ur=new J,mP=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new UA(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sC,this._frameExtents=new UA(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;dr.setFromMatrixPosition(A.matrixWorld),e.position.copy(dr),ur.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(ur),e.updateMatrixWorld(),Un.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Un),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(Un)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},bn=class extends mP{constructor(){super(new vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=ss*2*A.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=A.distance||e.far;(t!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=t,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},LP=class extends ns{constructor(A,e,t=0,i=Math.PI/3,s=0,C=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=t,this.angle=i,this.penumbra=s,this.decay=C,this.map=null,this.shadow=new bn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},hr=new Qe,WC=new J,Gn=new J,Yn=class extends mP{constructor(){super(new vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new UA(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,i=this.matrix,s=A.distance||t.far;s!==t.far&&(t.far=s,t.updateProjectionMatrix()),WC.setFromMatrixPosition(A.matrixWorld),t.position.copy(WC),Gn.copy(t.position),Gn.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(Gn),t.updateMatrixWorld(),i.makeTranslation(-WC.x,-WC.y,-WC.z),hr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hr)}},Tt=class extends ns{constructor(A,e,t=0,i=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=i,this.shadow=new Yn}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},Ii=class extends wP{constructor(A=-1,e=1,t=1,i=-1,s=.1,C=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=i,this.near=s,this.far=C,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,i,s,C){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-A,C=t+A,P=i+e,w=i-e;if(this.view!==null&&this.view.enabled){let B=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=B*this.view.offsetX,C=s+B*this.view.width,P-=g*this.view.offsetY,w=P-g*this.view.height}this.projectionMatrix.makeOrthographic(s,C,P,w,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pn=class extends mP{constructor(){super(new Ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends ns{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new pn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var ri=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,i=A.length;t<i;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var xP=class extends HD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,C=ii.get(A);if(C!==void 0){if(s.manager.itemStart(A),C.then){C.then(B=>{e&&e(B),s.manager.itemEnd(A)}).catch(B=>{i&&i(B)});return}return setTimeout(function(){e&&e(C),s.manager.itemEnd(A)},0),C}let P={};P.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",P.headers=this.requestHeader;let w=fetch(A,P).then(function(B){return B.blob()}).then(function(B){return createImageBitmap(B,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(B){return ii.add(A,B),e&&e(B),s.manager.itemEnd(A),B}).catch(function(B){i&&i(B),ii.remove(A),s.manager.itemError(A),s.manager.itemEnd(A)});ii.add(A,w),s.manager.itemStart(A)}};var TB=class extends vt{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},Is=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Or(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Or();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function Or(){return performance.now()}var QB=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let i,s,C;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,C=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,C=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:i=this._lerp,s=this._lerpAdditive,C=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=C,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,i=this.valueSize,s=A*i+i,C=this.cumulativeWeight;if(C===0){for(let P=0;P!==i;++P)t[s+P]=t[P];C=e}else{C+=e;let P=e/C;this._mixBufferRegion(t,s,0,P,i)}this.cumulativeWeight=C}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,i=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,i=A*e+e,s=this.cumulativeWeight,C=this.cumulativeWeightAdditive,P=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let w=e*this._origIndex;this._mixBufferRegion(t,i,w,1-s,e)}C>0&&this._mixBufferRegionAdditive(t,i,this._addIndex*e,1,e);for(let w=e,B=e+e;w!==B;++w)if(t[w]!==t[w+e]){P.setValue(t,i);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,i=t*this._origIndex;A.getValue(e,i);for(let s=t,C=i;s!==C;++s)e[s]=e[i+s%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,i,s){if(i>=.5)for(let C=0;C!==s;++C)A[e+C]=A[t+C]}_slerp(A,e,t,i){dt.slerpFlat(A,e,A,e,A,t,i)}_slerpAdditive(A,e,t,i,s){let C=this._workIndex*s;dt.multiplyQuaternionsFlat(A,C,A,e,A,t),dt.slerpFlat(A,e,A,e,A,C,i)}_lerp(A,e,t,i,s){let C=1-i;for(let P=0;P!==s;++P){let w=e+P;A[w]=A[w]*C+A[t+P]*i}}_lerpAdditive(A,e,t,i,s){for(let C=0;C!==s;++C){let P=e+C;A[P]=A[P]+A[t+C]*i}}},oo="\\[\\]\\.:\\/",Hc=new RegExp("["+oo+"]","g"),Io="[^"+oo+"]",kc="[^"+oo.replace("\\.","")+"]",Vc=/((?:WC+[\/:])*)/.source.replace("WC",Io),Zc=/(WCOD+)?/.source.replace("WCOD",kc),Jc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Io),Kc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Io),Xc=new RegExp("^"+Vc+Zc+Jc+Kc+"$"),Wc=["material","materials","bones","map"],Fn=class{constructor(A,e,t){let i=t||Pt.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},Pt=class D{constructor(A,e,t){this.path=e,this.parsedPath=t||D.parseTrackName(e),this.node=D.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new D.Composite(A,e,t):new D(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Hc,"")}static parseTrackName(A){let e=Xc.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Wc.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let C=0;C<s.length;C++){let P=s[C];if(P.name===e||P.uuid===e)return P;let w=t(P.children);if(w)return w}return null},i=t(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)A[e++]=t[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,s=e.propertyIndex;if(A||(A=D.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let B=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===B){B=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(B!==void 0){if(A[B]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[B]}}let C=A[i];if(C===void 0){let B=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+B+"."+i+" but it wasn't found.",A);return}let P=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?P=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(P=this.Versioning.MatrixWorldNeedsUpdate);let w=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}w=this.BindingType.ArrayElement,this.resolvedProperty=C,this.propertyIndex=s}else C.fromArray!==void 0&&C.toArray!==void 0?(w=this.BindingType.HasFromToArray,this.resolvedProperty=C):Array.isArray(C)?(w=this.BindingType.EntireArray,this.resolvedProperty=C):this.propertyName=i;this.getValue=this.GetterByBindingType[w],this.setValue=this.SetterByBindingTypeAndVersioning[w][P]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Fn;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jB=class{constructor(A,e,t=null,i=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=i;let s=e.tracks,C=s.length,P=new Array(C),w={endingStart:_i,endingEnd:_i};for(let B=0;B!==C;++B){let g=s[B].createInterpolant(null);P[B]=g,g.settings=w}this._interpolantSettings=w,this._interpolants=P,this._propertyBindings=new Array(C),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=_r,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let i=this._clip.duration,s=A._clip.duration,C=s/i,P=i/s;A.warp(1,C,e),this.warp(P,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let i=this._mixer,s=i.time,C=this.timeScale,P=this._timeScaleInterpolant;P===null&&(P=i._lendControlInterpolant(),this._timeScaleInterpolant=P);let w=P.parameterPositions,B=P.sampleValues;return w[0]=s,w[1]=s+t,B[0]=A/C,B[1]=e/C,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,i){if(!this.enabled){this._updateWeight(A);return}let s=this._startTime;if(s!==null){let w=(A-s)*t;w<0||t===0?e=0:(this._startTime=null,e=t*w)}e*=this._updateTimeScale(A);let C=this._updateTime(e),P=this._updateWeight(A);if(P>0){let w=this._interpolants,B=this._propertyBindings;switch(this.blendMode){case AM:for(let g=0,n=w.length;g!==n;++g)w[g].evaluate(C),B[g].accumulateAdditive(P);break;case zg:default:for(let g=0,n=w.length;g!==n;++g)w[g].evaluate(C),B[g].accumulate(i,P)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let i=t.evaluate(A)[0];e*=i,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,i=this.time+A,s=this._loopCount,C=t===$r;if(A===0)return s===-1?i:C&&(s&1)===1?e-i:i;if(t===qr){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(s===-1&&(A>=0?(s=0,this._setEndings(!0,this.repetitions===0,C)):this._setEndings(this.repetitions===0,!0,C)),i>=e||i<0){let P=Math.floor(i/e);i-=e*P,s+=Math.abs(P);let w=this.repetitions-s;if(w<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=A>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(w===1){let B=A<0;this._setEndings(B,!B,C)}else this._setEndings(!1,!1,C);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:P})}}else this.time=i;if(C&&(s&1)===1)return e-i}return i}_setEndings(A,e,t){let i=this._interpolantSettings;t?(i.endingStart=$i,i.endingEnd=$i):(A?i.endingStart=this.zeroSlopeAtStart?$i:_i:i.endingStart=eP,e?i.endingEnd=this.zeroSlopeAtEnd?$i:_i:i.endingEnd=eP)}_scheduleFading(A,e,t){let i=this._mixer,s=i.time,C=this._weightInterpolant;C===null&&(C=i._lendControlInterpolant(),this._weightInterpolant=C);let P=C.parameterPositions,w=C.sampleValues;return P[0]=s,w[0]=e,P[1]=s+A,w[1]=t,this}},qc=new Float32Array(1),xi=class extends pD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,i=A._clip.tracks,s=i.length,C=A._propertyBindings,P=A._interpolants,w=t.uuid,B=this._bindingsByRootAndName,g=B[w];g===void 0&&(g={},B[w]=g);for(let n=0;n!==s;++n){let o=i[n],I=o.name,M=g[I];if(M!==void 0)++M.referenceCount,C[n]=M;else{if(M=C[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,w,I));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new QB(Pt.create(t,I,E),o.ValueTypeName,o.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,w,I),C[n]=M}P[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,i=A._clip.uuid,s=this._actionsByClip[i];this._bindAction(A,s&&s.knownActions[0]),this._addInactiveAction(A,i,t)}let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let i=this._actions,s=this._actionsByClip,C=s[e];if(C===void 0)C={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,s[e]=C;else{let P=C.knownActions;A._byClipCacheIndex=P.length,P.push(A)}A._cacheIndex=i.length,i.push(A),C.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],i=A._cacheIndex;t._cacheIndex=i,e[i]=t,e.pop(),A._cacheIndex=null;let s=A._clip.uuid,C=this._actionsByClip,P=C[s],w=P.knownActions,B=w[w.length-1],g=A._byClipCacheIndex;B._byClipCacheIndex=g,w[g]=B,w.pop(),A._byClipCacheIndex=null;let n=P.actionByRoot,o=(A._localRoot||this._root).uuid;delete n[o],w.length===0&&delete C[s],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,i=e.length;t!==i;++t){let s=e[t];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,i=this._nActiveActions++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,i=--this._nActiveActions,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_addInactiveBinding(A,e,t){let i=this._bindingsByRootAndName,s=this._bindings,C=i[e];C===void 0&&(C={},i[e]=C),C[t]=A,A._cacheIndex=s.length,s.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,i=t.rootNode.uuid,s=t.path,C=this._bindingsByRootAndName,P=C[i],w=e[e.length-1],B=A._cacheIndex;w._cacheIndex=B,e[B]=w,e.pop(),delete P[s],Object.keys(P).length===0&&delete C[i]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,i=this._nActiveBindings++,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,i=--this._nActiveBindings,s=e[i];A._cacheIndex=i,e[i]=A,s._cacheIndex=t,e[t]=s}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new OP(new Float32Array(2),new Float32Array(2),1,qc),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];A.__cacheIndex=i,e[i]=A,s.__cacheIndex=t,e[t]=s}clipAction(A,e,t){let i=e||this._root,s=i.uuid,C=typeof A=="string"?SD.findByName(i,A):A,P=C!==null?C.uuid:A,w=this._actionsByClip[P],B=null;if(t===void 0&&(C!==null?t=C.blendMode:t=zg),w!==void 0){let n=w.actionByRoot[s];if(n!==void 0&&n.blendMode===t)return n;B=w.knownActions[0],C===null&&(C=B._clip)}if(C===null)return null;let g=new jB(this,C,e,t);return this._bindAction(g,B),this._addInactiveAction(g,P,s),g}existingAction(A,e){let t=e||this._root,i=t.uuid,s=typeof A=="string"?SD.findByName(t,A):A,C=s?s.uuid:A,P=this._actionsByClip[C];return P!==void 0&&P.actionByRoot[i]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,i=this.time+=A,s=Math.sign(A),C=this._accuIndex^=1;for(let B=0;B!==t;++B)e[B]._update(i,A,s,C);let P=this._bindings,w=this._nActiveBindings;for(let B=0;B!==w;++B)P[B].apply(C);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,i=this._actionsByClip,s=i[t];if(s!==void 0){let C=s.knownActions;for(let P=0,w=C.length;P!==w;++P){let B=C[P];this._deactivateAction(B);let g=B._cacheIndex,n=e[e.length-1];B._cacheIndex=null,B._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(B)}delete i[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let C in t){let P=t[C].actionByRoot,w=P[e];w!==void 0&&(this._deactivateAction(w),this._removeInactiveAction(w))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let C in s){let P=s[C];P.restoreOriginalState(),this._removeInactiveBinding(P)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var fr=new Qe,NP=class{constructor(A,e,t=0,i=1/0){this.ray=new fi(A,e),this.near=t,this.far=i,this.camera=null,this.layers=new tC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return fr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fr),this}intersectObject(A,e=!0,t=[]){return Sn(A,this,t,e),t.sort(Ur),t}intersectObjects(A,e=!0,t=[]){for(let i=0,s=A.length;i<s;i++)Sn(A[i],this,t,e);return t.sort(Ur),t}};function Ur(D,A){return D.distance-A.distance}function Sn(D,A,e,t){let i=!0;if(D.layers.test(A.layers)&&D.raycast(A,e)===!1&&(i=!1),i===!0&&t===!0){let s=D.children;for(let C=0,P=s.length;C<P;C++)Sn(s[C],A,e,!0)}}function ro(D,A,e,t){let i=_c(t);switch(e){case _n:return D*A;case Ao:return D*A;case eo:return D*A*2;case HB:return D*A/i.components*i.byteLength;case kB:return D*A/i.components*i.byteLength;case to:return D*A*2/i.components*i.byteLength;case VB:return D*A*2/i.components*i.byteLength;case $n:return D*A*3/i.components*i.byteLength;case Xt:return D*A*4/i.components*i.byteLength;case ZB:return D*A*4/i.components*i.byteLength;case YP:case pP:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case FP:case SP:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case KB:case WB:return Math.max(D,16)*Math.max(A,8)/4;case JB:case XB:return Math.max(D,8)*Math.max(A,8)/2;case qB:case _B:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*8;case $B:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case Ag:return Math.floor((D+3)/4)*Math.floor((A+3)/4)*16;case eg:return Math.floor((D+4)/5)*Math.floor((A+3)/4)*16;case tg:return Math.floor((D+4)/5)*Math.floor((A+4)/5)*16;case Dg:return Math.floor((D+5)/6)*Math.floor((A+4)/5)*16;case ig:return Math.floor((D+5)/6)*Math.floor((A+5)/6)*16;case sg:return Math.floor((D+7)/8)*Math.floor((A+4)/5)*16;case Cg:return Math.floor((D+7)/8)*Math.floor((A+5)/6)*16;case Pg:return Math.floor((D+7)/8)*Math.floor((A+7)/8)*16;case wg:return Math.floor((D+9)/10)*Math.floor((A+4)/5)*16;case Bg:return Math.floor((D+9)/10)*Math.floor((A+5)/6)*16;case gg:return Math.floor((D+9)/10)*Math.floor((A+7)/8)*16;case ng:return Math.floor((D+9)/10)*Math.floor((A+9)/10)*16;case og:return Math.floor((D+11)/12)*Math.floor((A+9)/10)*16;case Ig:return Math.floor((D+11)/12)*Math.floor((A+11)/12)*16;case HP:case rg:case Mg:return Math.ceil(D/4)*Math.ceil(A/4)*16;case Do:case ag:return Math.ceil(D/4)*Math.ceil(A/4)*8;case cg:case Eg:return Math.ceil(D/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _c(D){switch(D){case aD:case Xn:return{byteLength:1,components:1};case MC:case Wn:case Yt:return{byteLength:2,components:1};case FB:case SB:return{byteLength:2,components:4};case Ni:case pB:case cD:return{byteLength:4,components:1};case qn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${D}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function VM(){let D=null,A=!1,e=null,t=null;function i(s,C){e(s,C),t=D.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(t=D.requestAnimationFrame(i),A=!0)},stop:function(){D.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){D=s}}}function eE(D){let A=new WeakMap;function e(P,w){let B=P.array,g=P.usage,n=B.byteLength,o=D.createBuffer();D.bindBuffer(w,o),D.bufferData(w,B,g),P.onUploadCallback();let I;if(B instanceof Float32Array)I=D.FLOAT;else if(B instanceof Uint16Array)P.isFloat16BufferAttribute?I=D.HALF_FLOAT:I=D.UNSIGNED_SHORT;else if(B instanceof Int16Array)I=D.SHORT;else if(B instanceof Uint32Array)I=D.UNSIGNED_INT;else if(B instanceof Int32Array)I=D.INT;else if(B instanceof Int8Array)I=D.BYTE;else if(B instanceof Uint8Array)I=D.UNSIGNED_BYTE;else if(B instanceof Uint8ClampedArray)I=D.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+B);return{buffer:o,type:I,bytesPerElement:B.BYTES_PER_ELEMENT,version:P.version,size:n}}function t(P,w,B){let g=w.array,n=w.updateRanges;if(D.bindBuffer(B,P),n.length===0)D.bufferSubData(B,0,g);else{n.sort((I,M)=>I.start-M.start);let o=0;for(let I=1;I<n.length;I++){let M=n[o],E=n[I];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++o,n[o]=E)}n.length=o+1;for(let I=0,M=n.length;I<M;I++){let E=n[I];D.bufferSubData(B,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}w.clearUpdateRanges()}w.onUploadCallback()}function i(P){return P.isInterleavedBufferAttribute&&(P=P.data),A.get(P)}function s(P){P.isInterleavedBufferAttribute&&(P=P.data);let w=A.get(P);w&&(D.deleteBuffer(w.buffer),A.delete(P))}function C(P,w){if(P.isInterleavedBufferAttribute&&(P=P.data),P.isGLBufferAttribute){let g=A.get(P);(!g||g.version<P.version)&&A.set(P,{buffer:P.buffer,type:P.type,bytesPerElement:P.elementSize,version:P.version});return}let B=A.get(P);if(B===void 0)A.set(P,e(P,w));else if(B.version<P.version){if(B.size!==P.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(B.buffer,P,w),B.version=P.version}}return{get:i,remove:s,update:C}}var tE=`#ifdef USE_ALPHAHASH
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
#endif`,CE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,PE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wE=`#ifdef USE_AOMAP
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
#endif`,BE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gE=`#ifdef USE_BATCHING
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
#endif`,nE=`#ifdef USE_BATCHING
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
} // validated`,ME=`#ifdef USE_IRIDESCENCE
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
#endif`,aE=`#ifdef USE_BUMPMAP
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
#endif`,jE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dE=`#define PI 3.141592653589793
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
#endif`,UE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mE="gl_FragColor = linearToOutputTexel( gl_FragColor );",LE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xE=`#ifdef USE_ENVMAP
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
#endif`,NE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yE=`#ifdef USE_ENVMAP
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
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,Az=`struct PhysicalMaterial {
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
}`,ez=`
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
#endif`,tz=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dz=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iz=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sz=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cz=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pz=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wz=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bz=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gz=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nz=`#if defined( USE_POINTS_UV )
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
#endif`,oz=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iz=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rz=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mz=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,az=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cz=`#ifdef USE_MORPHTARGETS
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
#endif`,Ez=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zz=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tz=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jz=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lz=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vz=`#ifdef USE_NORMALMAP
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
#endif`,dz=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uz=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hz=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oz=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fz=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uz=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gz=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mz=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lz=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xz=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nz=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yz=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rz=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bz=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pz=`float getShadowMask() {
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
}`,Fz=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sz=`#ifdef USE_SKINNING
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
#endif`,Hz=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kz=`#ifdef USE_SKINNING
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
#endif`,Vz=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zz=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jz=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kz=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xz=`#ifdef USE_TRANSMISSION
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
#endif`,Wz=`#ifdef USE_TRANSMISSION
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
#endif`,qz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_z=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$z=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`#include <common>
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
}`,w0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,z0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,v0=`#define PHONG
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
}`,d0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,O0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,U0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:tE,alphahash_pars_fragment:DE,alphamap_fragment:iE,alphamap_pars_fragment:sE,alphatest_fragment:CE,alphatest_pars_fragment:PE,aomap_fragment:wE,aomap_pars_fragment:BE,batching_pars_vertex:gE,batching_vertex:nE,begin_vertex:oE,beginnormal_vertex:IE,bsdfs:rE,iridescence_fragment:ME,bumpmap_pars_fragment:aE,clipping_planes_fragment:cE,clipping_planes_pars_fragment:EE,clipping_planes_pars_vertex:zE,clipping_planes_vertex:TE,color_fragment:QE,color_pars_fragment:jE,color_pars_vertex:lE,color_vertex:vE,common:dE,cube_uv_reflection_fragment:uE,defaultnormal_vertex:hE,displacementmap_pars_vertex:OE,displacementmap_vertex:fE,emissivemap_fragment:UE,emissivemap_pars_fragment:GE,colorspace_fragment:mE,colorspace_pars_fragment:LE,envmap_fragment:xE,envmap_common_pars_fragment:NE,envmap_pars_fragment:yE,envmap_pars_vertex:RE,envmap_physical_pars_fragment:KE,envmap_vertex:bE,fog_vertex:YE,fog_pars_vertex:pE,fog_fragment:FE,fog_pars_fragment:SE,gradientmap_pars_fragment:HE,lightmap_pars_fragment:kE,lights_lambert_fragment:VE,lights_lambert_pars_fragment:ZE,lights_pars_begin:JE,lights_toon_fragment:XE,lights_toon_pars_fragment:WE,lights_phong_fragment:qE,lights_phong_pars_fragment:_E,lights_physical_fragment:$E,lights_physical_pars_fragment:Az,lights_fragment_begin:ez,lights_fragment_maps:tz,lights_fragment_end:Dz,logdepthbuf_fragment:iz,logdepthbuf_pars_fragment:sz,logdepthbuf_pars_vertex:Cz,logdepthbuf_vertex:Pz,map_fragment:wz,map_pars_fragment:Bz,map_particle_fragment:gz,map_particle_pars_fragment:nz,metalnessmap_fragment:oz,metalnessmap_pars_fragment:Iz,morphinstance_vertex:rz,morphcolor_vertex:Mz,morphnormal_vertex:az,morphtarget_pars_vertex:cz,morphtarget_vertex:Ez,normal_fragment_begin:zz,normal_fragment_maps:Tz,normal_pars_fragment:Qz,normal_pars_vertex:jz,normal_vertex:lz,normalmap_pars_fragment:vz,clearcoat_normal_fragment_begin:dz,clearcoat_normal_fragment_maps:uz,clearcoat_pars_fragment:hz,iridescence_pars_fragment:Oz,opaque_fragment:fz,packing:Uz,premultiplied_alpha_fragment:Gz,project_vertex:mz,dithering_fragment:Lz,dithering_pars_fragment:xz,roughnessmap_fragment:Nz,roughnessmap_pars_fragment:yz,shadowmap_pars_fragment:Rz,shadowmap_pars_vertex:bz,shadowmap_vertex:Yz,shadowmask_pars_fragment:pz,skinbase_vertex:Fz,skinning_pars_vertex:Sz,skinning_vertex:Hz,skinnormal_vertex:kz,specularmap_fragment:Vz,specularmap_pars_fragment:Zz,tonemapping_fragment:Jz,tonemapping_pars_fragment:Kz,transmission_fragment:Xz,transmission_pars_fragment:Wz,uv_pars_fragment:qz,uv_pars_vertex:_z,uv_vertex:$z,worldpos_vertex:A0,background_vert:e0,background_frag:t0,backgroundCube_vert:D0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:C0,depth_vert:P0,depth_frag:w0,distanceRGBA_vert:B0,distanceRGBA_frag:g0,equirect_vert:n0,equirect_frag:o0,linedashed_vert:I0,linedashed_frag:r0,meshbasic_vert:M0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:E0,meshmatcap_vert:z0,meshmatcap_frag:T0,meshnormal_vert:Q0,meshnormal_frag:j0,meshphong_vert:l0,meshphong_frag:v0,meshphysical_vert:d0,meshphysical_frag:u0,meshtoon_vert:h0,meshtoon_frag:O0,points_vert:f0,points_frag:U0,shadow_vert:G0,shadow_frag:m0,sprite_vert:L0,sprite_frag:x0},ee={common:{diffuse:{value:new qA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new UA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new qA(16777215)},opacity:{value:1},center:{value:new UA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},VD={basic:{uniforms:Vt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Vt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new qA(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Vt([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new qA(0)},specular:{value:new qA(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Vt([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new qA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Vt([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new qA(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Vt([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Vt([ee.points,ee.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Vt([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Vt([ee.common,ee.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Vt([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Vt([ee.sprite,ee.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Vt([ee.common,ee.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Vt([ee.lights,ee.fog,{color:{value:new qA(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};VD.physical={uniforms:Vt([VD.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new UA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new qA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new UA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new qA(0)},specularColor:{value:new qA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new UA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var jg={r:0,b:0,g:0},Ts=new GD,N0=new Qe;function y0(D,A,e,t,i,s,C){let P=new qA(0),w=s===!0?0:1,B,g,n=null,o=0,I=null;function M(T){let c=T.isScene===!0?T.background:null;return c&&c.isTexture&&(c=(T.backgroundBlurriness>0?e:A).get(c)),c}function E(T){let c=!1,h=M(T);h===null?r(P,w):h&&h.isColor&&(r(h,1),c=!0);let O=D.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,C):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,C),(D.autoClear||c)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),D.clear(D.autoClearColor,D.autoClearDepth,D.autoClearStencil))}function a(T,c){let h=M(c);h&&(h.isCubeTexture||h.mapping===bP)?(g===void 0&&(g=new z(new YA(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:zs(VD.backgroundCube.uniforms),vertexShader:VD.backgroundCube.vertexShader,fragmentShader:VD.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,v,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),Ts.copy(c.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.material.uniforms.envMap.value=h,g.material.uniforms.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(Ts)),g.material.toneMapped=pe.getTransfer(h.colorSpace)!==tt,(n!==h||o!==h.version||I!==D.toneMapping)&&(g.material.needsUpdate=!0,n=h,o=h.version,I=D.toneMapping),g.layers.enableAll(),T.unshift(g,g.geometry,g.material,0,0,null)):h&&h.isTexture&&(B===void 0&&(B=new z(new kA(2,2),new wt({name:"BackgroundMaterial",uniforms:zs(VD.background.uniforms),vertexShader:VD.background.vertexShader,fragmentShader:VD.background.fragmentShader,side:UD,depthTest:!1,depthWrite:!1,fog:!1})),B.geometry.deleteAttribute("normal"),Object.defineProperty(B.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(B)),B.material.uniforms.t2D.value=h,B.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,B.material.toneMapped=pe.getTransfer(h.colorSpace)!==tt,h.matrixAutoUpdate===!0&&h.updateMatrix(),B.material.uniforms.uvTransform.value.copy(h.matrix),(n!==h||o!==h.version||I!==D.toneMapping)&&(B.material.needsUpdate=!0,n=h,o=h.version,I=D.toneMapping),B.layers.enableAll(),T.unshift(B,B.geometry,B.material,0,0,null))}function r(T,c){T.getRGB(jg,go(D)),t.buffers.color.setClear(jg.r,jg.g,jg.b,c,C)}function j(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),B!==void 0&&(B.geometry.dispose(),B.material.dispose())}return{getClearColor:function(){return P},setClearColor:function(T,c=1){P.set(T),w=c,r(P,w)},getClearAlpha:function(){return w},setClearAlpha:function(T){w=T,r(P,w)},render:E,addToRenderList:a,dispose:j}}function R0(D,A){let e=D.getParameter(D.MAX_VERTEX_ATTRIBS),t={},i=o(null),s=i,C=!1;function P(d,p,$,sA,PA){let cA=!1,oA=n(sA,$,p);s!==oA&&(s=oA,B(s.object)),cA=I(d,sA,$,PA),cA&&M(d,sA,$,PA),PA!==null&&A.update(PA,D.ELEMENT_ARRAY_BUFFER),(cA||C)&&(C=!1,c(d,p,$,sA),PA!==null&&D.bindBuffer(D.ELEMENT_ARRAY_BUFFER,A.get(PA).buffer))}function w(){return D.createVertexArray()}function B(d){return D.bindVertexArray(d)}function g(d){return D.deleteVertexArray(d)}function n(d,p,$){let sA=$.wireframe===!0,PA=t[d.id];PA===void 0&&(PA={},t[d.id]=PA);let cA=PA[p.id];cA===void 0&&(cA={},PA[p.id]=cA);let oA=cA[sA];return oA===void 0&&(oA=o(w()),cA[sA]=oA),oA}function o(d){let p=[],$=[],sA=[];for(let PA=0;PA<e;PA++)p[PA]=0,$[PA]=0,sA[PA]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:p,enabledAttributes:$,attributeDivisors:sA,object:d,attributes:{},index:null}}function I(d,p,$,sA){let PA=s.attributes,cA=p.attributes,oA=0,CA=$.getAttributes();for(let tA in CA)if(CA[tA].location>=0){let hA=PA[tA],ZA=cA[tA];if(ZA===void 0&&(tA==="instanceMatrix"&&d.instanceMatrix&&(ZA=d.instanceMatrix),tA==="instanceColor"&&d.instanceColor&&(ZA=d.instanceColor)),hA===void 0||hA.attribute!==ZA||ZA&&hA.data!==ZA.data)return!0;oA++}return s.attributesNum!==oA||s.index!==sA}function M(d,p,$,sA){let PA={},cA=p.attributes,oA=0,CA=$.getAttributes();for(let tA in CA)if(CA[tA].location>=0){let hA=cA[tA];hA===void 0&&(tA==="instanceMatrix"&&d.instanceMatrix&&(hA=d.instanceMatrix),tA==="instanceColor"&&d.instanceColor&&(hA=d.instanceColor));let ZA={};ZA.attribute=hA,hA&&hA.data&&(ZA.data=hA.data),PA[tA]=ZA,oA++}s.attributes=PA,s.attributesNum=oA,s.index=sA}function E(){let d=s.newAttributes;for(let p=0,$=d.length;p<$;p++)d[p]=0}function a(d){r(d,0)}function r(d,p){let $=s.newAttributes,sA=s.enabledAttributes,PA=s.attributeDivisors;$[d]=1,sA[d]===0&&(D.enableVertexAttribArray(d),sA[d]=1),PA[d]!==p&&(D.vertexAttribDivisor(d,p),PA[d]=p)}function j(){let d=s.newAttributes,p=s.enabledAttributes;for(let $=0,sA=p.length;$<sA;$++)p[$]!==d[$]&&(D.disableVertexAttribArray($),p[$]=0)}function T(d,p,$,sA,PA,cA,oA){oA===!0?D.vertexAttribIPointer(d,p,$,PA,cA):D.vertexAttribPointer(d,p,$,sA,PA,cA)}function c(d,p,$,sA){E();let PA=sA.attributes,cA=$.getAttributes(),oA=p.defaultAttributeValues;for(let CA in cA){let tA=cA[CA];if(tA.location>=0){let gA=PA[CA];if(gA===void 0&&(CA==="instanceMatrix"&&d.instanceMatrix&&(gA=d.instanceMatrix),CA==="instanceColor"&&d.instanceColor&&(gA=d.instanceColor)),gA!==void 0){let hA=gA.normalized,ZA=gA.itemSize,se=A.get(gA);if(se===void 0)continue;let Ie=se.buffer,dA=se.type,zA=se.bytesPerElement,RA=dA===D.INT||dA===D.UNSIGNED_INT||gA.gpuType===pB;if(gA.isInterleavedBufferAttribute){let mA=gA.data,VA=mA.stride,Me=gA.offset;if(mA.isInstancedInterleavedBuffer){for(let _A=0;_A<tA.locationSize;_A++)r(tA.location+_A,mA.meshPerAttribute);d.isInstancedMesh!==!0&&sA._maxInstanceCount===void 0&&(sA._maxInstanceCount=mA.meshPerAttribute*mA.count)}else for(let _A=0;_A<tA.locationSize;_A++)a(tA.location+_A);D.bindBuffer(D.ARRAY_BUFFER,Ie);for(let _A=0;_A<tA.locationSize;_A++)T(tA.location+_A,ZA/tA.locationSize,dA,hA,VA*zA,(Me+ZA/tA.locationSize*_A)*zA,RA)}else{if(gA.isInstancedBufferAttribute){for(let mA=0;mA<tA.locationSize;mA++)r(tA.location+mA,gA.meshPerAttribute);d.isInstancedMesh!==!0&&sA._maxInstanceCount===void 0&&(sA._maxInstanceCount=gA.meshPerAttribute*gA.count)}else for(let mA=0;mA<tA.locationSize;mA++)a(tA.location+mA);D.bindBuffer(D.ARRAY_BUFFER,Ie);for(let mA=0;mA<tA.locationSize;mA++)T(tA.location+mA,ZA/tA.locationSize,dA,hA,ZA*zA,ZA/tA.locationSize*mA*zA,RA)}}else if(oA!==void 0){let hA=oA[CA];if(hA!==void 0)switch(hA.length){case 2:D.vertexAttrib2fv(tA.location,hA);break;case 3:D.vertexAttrib3fv(tA.location,hA);break;case 4:D.vertexAttrib4fv(tA.location,hA);break;default:D.vertexAttrib1fv(tA.location,hA)}}}}j()}function h(){G();for(let d in t){let p=t[d];for(let $ in p){let sA=p[$];for(let PA in sA)g(sA[PA].object),delete sA[PA];delete p[$]}delete t[d]}}function O(d){if(t[d.id]===void 0)return;let p=t[d.id];for(let $ in p){let sA=p[$];for(let PA in sA)g(sA[PA].object),delete sA[PA];delete p[$]}delete t[d.id]}function v(d){for(let p in t){let $=t[p];if($[d.id]===void 0)continue;let sA=$[d.id];for(let PA in sA)g(sA[PA].object),delete sA[PA];delete $[d.id]}}function G(){u(),C=!0,s!==i&&(s=i,B(s.object))}function u(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:P,reset:G,resetDefaultState:u,dispose:h,releaseStatesOfGeometry:O,releaseStatesOfProgram:v,initAttributes:E,enableAttribute:a,disableUnusedAttributes:j}}function b0(D,A,e){let t;function i(B){t=B}function s(B,g){D.drawArrays(t,B,g),e.update(g,t,1)}function C(B,g,n){n!==0&&(D.drawArraysInstanced(t,B,g,n),e.update(g,t,n))}function P(B,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,B,0,g,0,n);let I=0;for(let M=0;M<n;M++)I+=g[M];e.update(I,t,1)}function w(B,g,n,o){if(n===0)return;let I=A.get("WEBGL_multi_draw");if(I===null)for(let M=0;M<B.length;M++)C(B[M],g[M],o[M]);else{I.multiDrawArraysInstancedWEBGL(t,B,0,g,0,o,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*o[E];e.update(M,t,1)}}this.setMode=i,this.render=s,this.renderInstances=C,this.renderMultiDraw=P,this.renderMultiDrawInstances=w}function Y0(D,A,e,t){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let v=A.get("EXT_texture_filter_anisotropic");i=D.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function C(v){return!(v!==Xt&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT))}function P(v){let G=v===Yt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(v!==aD&&t.convert(v)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==cD&&!G)}function w(v){if(v==="highp"){if(D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.HIGH_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&D.getShaderPrecisionFormat(D.VERTEX_SHADER,D.MEDIUM_FLOAT).precision>0&&D.getShaderPrecisionFormat(D.FRAGMENT_SHADER,D.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let B=e.precision!==void 0?e.precision:"highp",g=w(B);g!==B&&(console.warn("THREE.WebGLRenderer:",B,"not supported, using",g,"instead."),B=g);let n=e.logarithmicDepthBuffer===!0,o=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),I=D.getParameter(D.MAX_TEXTURE_IMAGE_UNITS),M=D.getParameter(D.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=D.getParameter(D.MAX_TEXTURE_SIZE),a=D.getParameter(D.MAX_CUBE_MAP_TEXTURE_SIZE),r=D.getParameter(D.MAX_VERTEX_ATTRIBS),j=D.getParameter(D.MAX_VERTEX_UNIFORM_VECTORS),T=D.getParameter(D.MAX_VARYING_VECTORS),c=D.getParameter(D.MAX_FRAGMENT_UNIFORM_VECTORS),h=M>0,O=D.getParameter(D.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:w,textureFormatReadable:C,textureTypeReadable:P,precision:B,logarithmicDepthBuffer:n,reverseDepthBuffer:o,maxTextures:I,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:j,maxVaryings:T,maxFragmentUniforms:c,vertexTextures:h,maxSamples:O}}function p0(D){let A=this,e=null,t=0,i=!1,s=!1,C=new RD,P=new fe,w={value:null,needsUpdate:!1};this.uniform=w,this.numPlanes=0,this.numIntersection=0,this.init=function(n,o){let I=n.length!==0||o||t!==0||i;return i=o,t=n.length,I},this.beginShadows=function(){s=!0,g(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(n,o){e=g(n,o,0)},this.setState=function(n,o,I){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=D.get(n);if(!i||M===null||M.length===0||s&&!a)s?g(null):B();else{let j=s?0:t,T=j*4,c=r.clippingState||null;w.value=c,c=g(M,o,T,I);for(let h=0;h!==T;++h)c[h]=e[h];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=j}};function B(){w.value!==e&&(w.value=e,w.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function g(n,o,I,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=w.value,M!==!0||a===null){let r=I+E*4,j=o.matrixWorldInverse;P.getNormalMatrix(j),(a===null||a.length<r)&&(a=new Float32Array(r));for(let T=0,c=I;T!==E;++T,c+=4)C.copy(n[T]).applyMatrix4(j,P),C.normal.toArray(a,c),a[c+3]=C.constant}w.value=a,w.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function F0(D){let A=new WeakMap;function e(C,P){return P===RB?C.mapping=Ms:P===bB&&(C.mapping=as),C}function t(C){if(C&&C.isTexture){let P=C.mapping;if(P===RB||P===bB)if(A.has(C)){let w=A.get(C).texture;return e(w,C.mapping)}else{let w=C.image;if(w&&w.height>0){let B=new iB(w.height);return B.fromEquirectangularTexture(D,C),A.set(C,B),C.addEventListener("dispose",i),e(B.texture,C.mapping)}else return null}}return C}function i(C){let P=C.target;P.removeEventListener("dispose",i);let w=A.get(P);w!==void 0&&(A.delete(P),w.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var EC=4,jM=[.125,.215,.35,.446,.526,.582],ls=20,Mo=new Ii,lM=new qA,ao=null,co=0,Eo=0,zo=!1,js=(1+Math.sqrt(5))/2,cC=1/js,vM=[new J(-js,cC,0),new J(js,cC,0),new J(-cC,0,js),new J(cC,0,js),new J(0,js,-cC),new J(0,js,cC),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],TC=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,i=100){ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(ao,co,Eo),this._renderer.xr.enabled=zo,A.scissorTest=!1,lg(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Ms||A.mapping===as?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),Eo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Yt,format:Xt,colorSpace:Rt,depthBuffer:!1},i=dM(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dM(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S0(s)),this._blurMaterial=H0(s,A,e)}return i}_compileMaterial(A){let e=new z(this._lodPlanes[0],A);this._renderer.compile(e,Mo)}_sceneToCubeUV(A,e,t,i){let P=new vt(90,1,e,t),w=[1,-1,1,1,1,1],B=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,o=g.toneMapping;g.getClearColor(lM),g.toneMapping=ai,g.autoClear=!1;let I=new At({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),M=new z(new YA,I),E=!1,a=A.background;a?a.isColor&&(I.color.copy(a),A.background=null,E=!0):(I.color.copy(lM),E=!0);for(let r=0;r<6;r++){let j=r%3;j===0?(P.up.set(0,w[r],0),P.lookAt(B[r],0,0)):j===1?(P.up.set(0,0,w[r]),P.lookAt(0,B[r],0)):(P.up.set(0,w[r],0),P.lookAt(0,0,B[r]));let T=this._cubeSize;lg(i,j*T,r>2?T:0,T,T),g.setRenderTarget(i),E&&g.render(M,P),g.render(A,P)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=o,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let t=this._renderer,i=A.mapping===Ms||A.mapping===as;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=hM()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uM());let s=i?this._cubemapMaterial:this._equirectMaterial,C=new z(this._lodPlanes[0],s),P=s.uniforms;P.envMap.value=A;let w=this._cubeSize;lg(e,0,0,3*w,2*w),t.setRenderTarget(e),t.render(C,Mo)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let C=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),P=vM[(i-s-1)%vM.length];this._blur(A,s-1,s,C,P)}e.autoClear=t}_blur(A,e,t,i,s){let C=this._pingPongRenderTarget;this._halfBlur(A,C,e,t,i,"latitudinal",s),this._halfBlur(C,A,t,t,i,"longitudinal",s)}_halfBlur(A,e,t,i,s,C,P){let w=this._renderer,B=this._blurMaterial;C!=="latitudinal"&&C!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new z(this._lodPlanes[i],B),o=B.uniforms,I=this._sizeLods[t]-1,M=isFinite(s)?Math.PI/(2*I):2*Math.PI/(2*ls-1),E=s/M,a=isFinite(s)?1+Math.floor(g*E):ls;a>ls&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${ls}`);let r=[],j=0;for(let v=0;v<ls;++v){let G=v/E,u=Math.exp(-G*G/2);r.push(u),v===0?j+=u:v<a&&(j+=2*u)}for(let v=0;v<r.length;v++)r[v]=r[v]/j;o.envMap.value=A.texture,o.samples.value=a,o.weights.value=r,o.latitudinal.value=C==="latitudinal",P&&(o.poleAxis.value=P);let{_lodMax:T}=this;o.dTheta.value=M,o.mipInt.value=T-t;let c=this._sizeLods[i],h=3*c*(i>T-EC?i-T+EC:0),O=4*(this._cubeSize-c);lg(e,h,O,3*c,2*c),w.setRenderTarget(e),w.render(n,Mo)}};function S0(D){let A=[],e=[],t=[],i=D,s=D-EC+1+jM.length;for(let C=0;C<s;C++){let P=Math.pow(2,i);e.push(P);let w=1/P;C>D-EC?w=jM[C-D+EC-1]:C===0&&(w=0),t.push(w);let B=1/(P-2),g=-B,n=1+B,o=[g,g,n,g,n,n,g,g,n,n,g,n],I=6,M=6,E=3,a=2,r=1,j=new Float32Array(E*M*I),T=new Float32Array(a*M*I),c=new Float32Array(r*M*I);for(let O=0;O<I;O++){let v=O%3*2/3-1,G=O>2?0:-1,u=[v,G,0,v+2/3,G,0,v+2/3,G+1,0,v,G,0,v+2/3,G+1,0,v,G+1,0];j.set(u,E*M*O),T.set(o,a*M*O);let d=[O,O,O,O,O,O];c.set(d,r*M*O)}let h=new st;h.setAttribute("position",new Dt(j,E)),h.setAttribute("uv",new Dt(T,a)),h.setAttribute("faceIndex",new Dt(c,r)),A.push(h),i>EC&&i--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function dM(D,A,e){let t=new Qt(D,A,e);return t.texture.mapping=bP,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function lg(D,A,e,t,i){D.viewport.set(A,e,t,i),D.scissor.set(A,e,t,i)}function H0(D,A,e){let t=new Float32Array(ls),i=new J(0,1,0);return new wt({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${D}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:ht,depthTest:!1,depthWrite:!1})}function uM(){return new wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uo(),fragmentShader:`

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
		`,blending:ht,depthTest:!1,depthWrite:!1})}function hM(){return new wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ht,depthTest:!1,depthWrite:!1})}function Uo(){return`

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
	`}function k0(D){let A=new WeakMap,e=null;function t(P){if(P&&P.isTexture){let w=P.mapping,B=w===RB||w===bB,g=w===Ms||w===as;if(B||g){let n=A.get(P),o=n!==void 0?n.texture.pmremVersion:0;if(P.isRenderTargetTexture&&P.pmremVersion!==o)return e===null&&(e=new TC(D)),n=B?e.fromEquirectangular(P,n):e.fromCubemap(P,n),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),n.texture;if(n!==void 0)return n.texture;{let I=P.image;return B&&I&&I.height>0||g&&I&&i(I)?(e===null&&(e=new TC(D)),n=B?e.fromEquirectangular(P):e.fromCubemap(P),n.texture.pmremVersion=P.pmremVersion,A.set(P,n),P.addEventListener("dispose",s),n.texture):null}}}return P}function i(P){let w=0,B=6;for(let g=0;g<B;g++)P[g]!==void 0&&w++;return w===B}function s(P){let w=P.target;w.removeEventListener("dispose",s);let B=A.get(w);B!==void 0&&(A.delete(w),B.dispose())}function C(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:C}}function V0(D){let A={};function e(t){if(A[t]!==void 0)return A[t];let i;switch(t){case"WEBGL_depth_texture":i=D.getExtension("WEBGL_depth_texture")||D.getExtension("MOZ_WEBGL_depth_texture")||D.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=D.getExtension("EXT_texture_filter_anisotropic")||D.getExtension("MOZ_EXT_texture_filter_anisotropic")||D.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=D.getExtension("WEBGL_compressed_texture_s3tc")||D.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=D.getExtension("WEBGL_compressed_texture_pvrtc")||D.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=D.getExtension(t)}return A[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&Es("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function Z0(D,A,e,t){let i={},s=new WeakMap;function C(n){let o=n.target;o.index!==null&&A.remove(o.index);for(let M in o.attributes)A.remove(o.attributes[M]);o.removeEventListener("dispose",C),delete i[o.id];let I=s.get(o);I&&(A.remove(I),s.delete(o)),t.releaseStatesOfGeometry(o),o.isInstancedBufferGeometry===!0&&delete o._maxInstanceCount,e.memory.geometries--}function P(n,o){return i[o.id]===!0||(o.addEventListener("dispose",C),i[o.id]=!0,e.memory.geometries++),o}function w(n){let o=n.attributes;for(let I in o)A.update(o[I],D.ARRAY_BUFFER)}function B(n){let o=[],I=n.index,M=n.attributes.position,E=0;if(I!==null){let j=I.array;E=I.version;for(let T=0,c=j.length;T<c;T+=3){let h=j[T+0],O=j[T+1],v=j[T+2];o.push(h,O,O,v,v,h)}}else if(M!==void 0){let j=M.array;E=M.version;for(let T=0,c=j.length/3-1;T<c;T+=3){let h=T+0,O=T+1,v=T+2;o.push(h,O,O,v,v,h)}}else return;let a=new(Bo(o)?PP:CP)(o,1);a.version=E;let r=s.get(n);r&&A.remove(r),s.set(n,a)}function g(n){let o=s.get(n);if(o){let I=n.index;I!==null&&o.version<I.version&&B(n)}else B(n);return s.get(n)}return{get:P,update:w,getWireframeAttribute:g}}function J0(D,A,e){let t;function i(o){t=o}let s,C;function P(o){s=o.type,C=o.bytesPerElement}function w(o,I){D.drawElements(t,I,s,o*C),e.update(I,t,1)}function B(o,I,M){M!==0&&(D.drawElementsInstanced(t,I,s,o*C,M),e.update(I,t,M))}function g(o,I,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,I,0,s,o,0,M);let a=0;for(let r=0;r<M;r++)a+=I[r];e.update(a,t,1)}function n(o,I,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<o.length;r++)B(o[r]/C,I[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(t,I,0,s,o,0,E,0,M);let r=0;for(let j=0;j<M;j++)r+=I[j]*E[j];e.update(r,t,1)}}this.setMode=i,this.setIndex=P,this.render=w,this.renderInstances=B,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function K0(D){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,C,P){switch(e.calls++,C){case D.TRIANGLES:e.triangles+=P*(s/3);break;case D.LINES:e.lines+=P*(s/2);break;case D.LINE_STRIP:e.lines+=P*(s-1);break;case D.LINE_LOOP:e.lines+=P*s;break;case D.POINTS:e.points+=P*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",C);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:t}}function X0(D,A,e){let t=new WeakMap,i=new $e;function s(C,P,w){let B=C.morphTargetInfluences,g=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,n=g!==void 0?g.length:0,o=t.get(P);if(o===void 0||o.count!==n){let u=function(){v.dispose(),t.delete(P),P.removeEventListener("dispose",u)};o!==void 0&&o.texture.dispose();let I=P.morphAttributes.position!==void 0,M=P.morphAttributes.normal!==void 0,E=P.morphAttributes.color!==void 0,a=P.morphAttributes.position||[],r=P.morphAttributes.normal||[],j=P.morphAttributes.color||[],T=0;I===!0&&(T=1),M===!0&&(T=2),E===!0&&(T=3);let c=P.attributes.position.count*T,h=1;c>A.maxTextureSize&&(h=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let O=new Float32Array(c*h*4*n),v=new sP(O,c,h,n);v.type=cD,v.needsUpdate=!0;let G=T*4;for(let d=0;d<n;d++){let p=a[d],$=r[d],sA=j[d],PA=c*h*4*d;for(let cA=0;cA<p.count;cA++){let oA=cA*G;I===!0&&(i.fromBufferAttribute(p,cA),O[PA+oA+0]=i.x,O[PA+oA+1]=i.y,O[PA+oA+2]=i.z,O[PA+oA+3]=0),M===!0&&(i.fromBufferAttribute($,cA),O[PA+oA+4]=i.x,O[PA+oA+5]=i.y,O[PA+oA+6]=i.z,O[PA+oA+7]=0),E===!0&&(i.fromBufferAttribute(sA,cA),O[PA+oA+8]=i.x,O[PA+oA+9]=i.y,O[PA+oA+10]=i.z,O[PA+oA+11]=sA.itemSize===4?i.w:1)}}o={count:n,texture:v,size:new UA(c,h)},t.set(P,o),P.addEventListener("dispose",u)}if(C.isInstancedMesh===!0&&C.morphTexture!==null)w.getUniforms().setValue(D,"morphTexture",C.morphTexture,e);else{let I=0;for(let E=0;E<B.length;E++)I+=B[E];let M=P.morphTargetsRelative?1:1-I;w.getUniforms().setValue(D,"morphTargetBaseInfluence",M),w.getUniforms().setValue(D,"morphTargetInfluences",B)}w.getUniforms().setValue(D,"morphTargetsTexture",o.texture,e),w.getUniforms().setValue(D,"morphTargetsTextureSize",o.size)}return{update:s}}function W0(D,A,e,t){let i=new WeakMap;function s(w){let B=t.render.frame,g=w.geometry,n=A.get(w,g);if(i.get(n)!==B&&(A.update(n),i.set(n,B)),w.isInstancedMesh&&(w.hasEventListener("dispose",P)===!1&&w.addEventListener("dispose",P),i.get(w)!==B&&(e.update(w.instanceMatrix,D.ARRAY_BUFFER),w.instanceColor!==null&&e.update(w.instanceColor,D.ARRAY_BUFFER),i.set(w,B))),w.isSkinnedMesh){let o=w.skeleton;i.get(o)!==B&&(o.update(),i.set(o,B))}return n}function C(){i=new WeakMap}function P(w){let B=w.target;B.removeEventListener("dispose",P),e.remove(B.instanceMatrix),B.instanceColor!==null&&e.remove(B.instanceColor)}return{update:s,dispose:C}}var ZM=new Ut,OM=new Bs(1,1),JM=new sP,KM=new tB,XM=new BP,fM=[],UM=[],GM=new Float32Array(16),mM=new Float32Array(9),LM=new Float32Array(4);function QC(D,A,e){let t=D[0];if(t<=0||t>0)return D;let i=A*e,s=fM[i];if(s===void 0&&(s=new Float32Array(i),fM[i]=s),A!==0){t.toArray(s,0);for(let C=1,P=0;C!==A;++C)P+=e,D[C].toArray(s,P)}return s}function Gt(D,A){if(D.length!==A.length)return!1;for(let e=0,t=D.length;e<t;e++)if(D[e]!==A[e])return!1;return!0}function mt(D,A){for(let e=0,t=A.length;e<t;e++)D[e]=A[e]}function ug(D,A){let e=UM[A];e===void 0&&(e=new Int32Array(A),UM[A]=e);for(let t=0;t!==A;++t)e[t]=D.allocateTextureUnit();return e}function q0(D,A){let e=this.cache;e[0]!==A&&(D.uniform1f(this.addr,A),e[0]=A)}function _0(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Gt(e,A))return;D.uniform2fv(this.addr,A),mt(e,A)}}function $0(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(D.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(Gt(e,A))return;D.uniform3fv(this.addr,A),mt(e,A)}}function AT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Gt(e,A))return;D.uniform4fv(this.addr,A),mt(e,A)}}function eT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(Gt(e,A))return;D.uniformMatrix2fv(this.addr,!1,A),mt(e,A)}else{if(Gt(e,t))return;LM.set(t),D.uniformMatrix2fv(this.addr,!1,LM),mt(e,t)}}function tT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(Gt(e,A))return;D.uniformMatrix3fv(this.addr,!1,A),mt(e,A)}else{if(Gt(e,t))return;mM.set(t),D.uniformMatrix3fv(this.addr,!1,mM),mt(e,t)}}function DT(D,A){let e=this.cache,t=A.elements;if(t===void 0){if(Gt(e,A))return;D.uniformMatrix4fv(this.addr,!1,A),mt(e,A)}else{if(Gt(e,t))return;GM.set(t),D.uniformMatrix4fv(this.addr,!1,GM),mt(e,t)}}function iT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1i(this.addr,A),e[0]=A)}function sT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Gt(e,A))return;D.uniform2iv(this.addr,A),mt(e,A)}}function CT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Gt(e,A))return;D.uniform3iv(this.addr,A),mt(e,A)}}function PT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Gt(e,A))return;D.uniform4iv(this.addr,A),mt(e,A)}}function wT(D,A){let e=this.cache;e[0]!==A&&(D.uniform1ui(this.addr,A),e[0]=A)}function BT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(D.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Gt(e,A))return;D.uniform2uiv(this.addr,A),mt(e,A)}}function gT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(D.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Gt(e,A))return;D.uniform3uiv(this.addr,A),mt(e,A)}}function nT(D,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(D.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Gt(e,A))return;D.uniform4uiv(this.addr,A),mt(e,A)}}function oT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i);let s;this.type===D.SAMPLER_2D_SHADOW?(OM.compareFunction=so,s=OM):s=ZM,e.setTexture2D(A||s,i)}function IT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(A||KM,i)}function rT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(A||XM,i)}function MT(D,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(D.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(A||JM,i)}function aT(D){switch(D){case 5126:return q0;case 35664:return _0;case 35665:return $0;case 35666:return AT;case 35674:return eT;case 35675:return tT;case 35676:return DT;case 5124:case 35670:return iT;case 35667:case 35671:return sT;case 35668:case 35672:return CT;case 35669:case 35673:return PT;case 5125:return wT;case 36294:return BT;case 36295:return gT;case 36296:return nT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return MT}}function cT(D,A){D.uniform1fv(this.addr,A)}function ET(D,A){let e=QC(A,this.size,2);D.uniform2fv(this.addr,e)}function zT(D,A){let e=QC(A,this.size,3);D.uniform3fv(this.addr,e)}function TT(D,A){let e=QC(A,this.size,4);D.uniform4fv(this.addr,e)}function QT(D,A){let e=QC(A,this.size,4);D.uniformMatrix2fv(this.addr,!1,e)}function jT(D,A){let e=QC(A,this.size,9);D.uniformMatrix3fv(this.addr,!1,e)}function lT(D,A){let e=QC(A,this.size,16);D.uniformMatrix4fv(this.addr,!1,e)}function vT(D,A){D.uniform1iv(this.addr,A)}function dT(D,A){D.uniform2iv(this.addr,A)}function uT(D,A){D.uniform3iv(this.addr,A)}function hT(D,A){D.uniform4iv(this.addr,A)}function OT(D,A){D.uniform1uiv(this.addr,A)}function fT(D,A){D.uniform2uiv(this.addr,A)}function UT(D,A){D.uniform3uiv(this.addr,A)}function GT(D,A){D.uniform4uiv(this.addr,A)}function mT(D,A,e){let t=this.cache,i=A.length,s=ug(e,i);Gt(t,s)||(D.uniform1iv(this.addr,s),mt(t,s));for(let C=0;C!==i;++C)e.setTexture2D(A[C]||ZM,s[C])}function LT(D,A,e){let t=this.cache,i=A.length,s=ug(e,i);Gt(t,s)||(D.uniform1iv(this.addr,s),mt(t,s));for(let C=0;C!==i;++C)e.setTexture3D(A[C]||KM,s[C])}function xT(D,A,e){let t=this.cache,i=A.length,s=ug(e,i);Gt(t,s)||(D.uniform1iv(this.addr,s),mt(t,s));for(let C=0;C!==i;++C)e.setTextureCube(A[C]||XM,s[C])}function NT(D,A,e){let t=this.cache,i=A.length,s=ug(e,i);Gt(t,s)||(D.uniform1iv(this.addr,s),mt(t,s));for(let C=0;C!==i;++C)e.setTexture2DArray(A[C]||JM,s[C])}function yT(D){switch(D){case 5126:return cT;case 35664:return ET;case 35665:return zT;case 35666:return TT;case 35674:return QT;case 35675:return jT;case 35676:return lT;case 5124:case 35670:return vT;case 35667:case 35671:return dT;case 35668:case 35672:return uT;case 35669:case 35673:return hT;case 5125:return OT;case 36294:return fT;case 36295:return UT;case 36296:return GT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return LT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return NT}}var Qo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=aT(e.type)}},jo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yT(e.type)}},lo=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let i=this.seq;for(let s=0,C=i.length;s!==C;++s){let P=i[s];P.setValue(A,e[P.id],t)}}},To=/(\w+)(\])?(\[|\.)?/g;function xM(D,A){D.seq.push(A),D.map[A.id]=A}function RT(D,A,e){let t=D.name,i=t.length;for(To.lastIndex=0;;){let s=To.exec(t),C=To.lastIndex,P=s[1],w=s[2]==="]",B=s[3];if(w&&(P=P|0),B===void 0||B==="["&&C+2===i){xM(e,B===void 0?new Qo(P,D,A):new jo(P,D,A));break}else{let n=e.map[P];n===void 0&&(n=new lo(P),xM(e,n)),e=n}}}var zC=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=A.getActiveUniform(e,i),C=A.getUniformLocation(e,s.name);RT(s,C,this)}}setValue(A,e,t,i){let s=this.map[e];s!==void 0&&s.setValue(A,t,i)}setOptional(A,e,t){let i=e[t];i!==void 0&&this.setValue(A,t,i)}static upload(A,e,t,i){for(let s=0,C=e.length;s!==C;++s){let P=e[s],w=t[P.id];w.needsUpdate!==!1&&P.setValue(A,w.value,i)}}static seqWithValue(A,e){let t=[];for(let i=0,s=A.length;i!==s;++i){let C=A[i];C.id in e&&t.push(C)}return t}};function NM(D,A,e){let t=D.createShader(A);return D.shaderSource(t,e),D.compileShader(t),t}var bT=37297,YT=0;function pT(D,A){let e=D.split(`
`),t=[],i=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let C=i;C<s;C++){let P=C+1;t.push(`${P===A?">":" "} ${P}: ${e[C]}`)}return t.join(`
`)}var yM=new fe;function FT(D){pe._getMatrix(yM,pe.workingColorSpace,D);let A=`mat3( ${yM.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(D)){case tP:return[A,"LinearTransferOETF"];case tt:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",D),[A,"LinearTransferOETF"]}}function RM(D,A,e){let t=D.getShaderParameter(A,D.COMPILE_STATUS),i=D.getShaderInfoLog(A).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let C=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+pT(D.getShaderSource(A),C)}else return i}function ST(D,A){let e=FT(A);return[`vec4 ${D}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function HT(D,A){let e;switch(A){case mB:e="Linear";break;case LB:e="Reinhard";break;case xB:e="Cineon";break;case IC:e="ACESFilmic";break;case NB:e="AgX";break;case yB:e="Neutral";break;case Xr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+D+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vg=new J;function kT(){pe.getLuminanceCoefficients(vg);let D=vg.x.toFixed(4),A=vg.y.toFixed(4),e=vg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${D}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(D){return[D.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",D.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(VP).join(`
`)}function ZT(D){let A=[];for(let e in D){let t=D[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function JT(D,A){let e={},t=D.getProgramParameter(A,D.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=D.getActiveAttrib(A,i),C=s.name,P=1;s.type===D.FLOAT_MAT2&&(P=2),s.type===D.FLOAT_MAT3&&(P=3),s.type===D.FLOAT_MAT4&&(P=4),e[C]={type:s.type,location:D.getAttribLocation(A,C),locationSize:P}}return e}function VP(D){return D!==""}function bM(D,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return D.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function YM(D,A){return D.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var KT=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(D){return D.replace(KT,WT)}var XT=new Map;function WT(D,A){let e=Ye[A];if(e===void 0){let t=XT.get(A);if(t!==void 0)e=Ye[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return vo(e)}var qT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pM(D){return D.replace(qT,_T)}function _T(D,A,e,t){let i="";for(let s=parseInt(A);s<parseInt(e);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function FM(D){let A=`precision ${D.precision} float;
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
#define LOW_PRECISION`),A}function $T(D){let A="SHADOWMAP_TYPE_BASIC";return D.shadowMapType===kn?A="SHADOWMAP_TYPE_PCF":D.shadowMapType===lB?A="SHADOWMAP_TYPE_PCF_SOFT":D.shadowMapType===kD&&(A="SHADOWMAP_TYPE_VSM"),A}function AQ(D){let A="ENVMAP_TYPE_CUBE";if(D.envMap)switch(D.envMapMode){case Ms:case as:A="ENVMAP_TYPE_CUBE";break;case bP:A="ENVMAP_TYPE_CUBE_UV";break}return A}function eQ(D){let A="ENVMAP_MODE_REFLECTION";return D.envMap&&D.envMapMode===as&&(A="ENVMAP_MODE_REFRACTION"),A}function tQ(D){let A="ENVMAP_BLENDING_NONE";if(D.envMap)switch(D.combine){case Jn:A="ENVMAP_BLENDING_MULTIPLY";break;case Jr:A="ENVMAP_BLENDING_MIX";break;case Kr:A="ENVMAP_BLENDING_ADD";break}return A}function DQ(D){let A=D.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function iQ(D,A,e,t){let i=D.getContext(),s=e.defines,C=e.vertexShader,P=e.fragmentShader,w=$T(e),B=AQ(e),g=eQ(e),n=tQ(e),o=DQ(e),I=VT(e),M=ZT(s),E=i.createProgram(),a,r,j=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(VP).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(VP).join(`
`),r.length>0&&(r+=`
`)):(a=[FM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.
