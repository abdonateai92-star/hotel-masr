var sr=0,vn=1,Br=2;var dn=1,sw=2,YD=3,lD=0,ht=1,it=2,jt=0,Ki=1,Oi=2,un=3,On=4,Bw=5,AD=100,wr=101,gr=102,nr=103,Ir=104,sC=200,or=201,rr=202,Mr=203,NB=204,xB=205,Qs=206,ar=207,js=208,cr=209,Er=210,zr=211,Tr=212,Qr=213,jr=214,ww=0,gw=1,nw=2,Xi=3,Iw=4,ow=5,rw=6,Mw=7,hn=0,lr=1,vr=2,si=0,aw=1,cw=2,Ew=3,AP=4,dr=5,zw=6,Tw=7,Mn="attached",ur="detached",fn=300,BC=301,wC=302,Qw=303,jw=304,ls=306,Bt=1e3,GD=1001,HC=1002,Qt=1003,lw=1004;var gC=1005;var pt=1006,eP=1007;var uD=1008;var BD=1009,Un=1010,Gn=1011,tP=1012,vw=1013,hi=1014,wD=1015,mt=1016,dw=1017,uw=1018,Bi=1020,mn=35902,Ln=1021,Nn=1022,kt=1023,xn=1024,yn=1025,Ji=1026,_D=1027,Ow=1028,hw=1029,Yn=1030,fw=1031;var Uw=1033,vs=33776,ds=33777,us=33778,Os=33779,Gw=35840,mw=35841,Lw=35842,Nw=35843,xw=36196,yw=37492,Yw=37496,bw=37808,Rw=37809,pw=37810,Fw=37811,Sw=37812,kw=37813,Hw=37814,Vw=37815,Zw=37816,Jw=37817,Kw=37818,Xw=37819,Ww=37820,qw=37821,hs=36492,_w=36494,$w=36495,bn=36283,Ag=36284,eg=36285,tg=36286,Or=2200,hr=2201,fr=2202,Wi=2300,qi=2301,LB=2302,Vi=2400,Zi=2401,kP=2402,Dg=2500,Ur=2501,Rn=0,fs=1,DP=2,Gr=3200,mr=3201;var ig=0,Lr=1,wi="",oe="srgb",Ut="srgb-linear",HP="linear",We="srgb";var Hi=7680;var an=519,Nr=512,xr=513,yr=514,pn=515,Yr=516,br=517,Rr=518,pr=519,yB=35044;var Fn="300 es",mD=2e3,VP=2001,LD=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let D=this._listeners[A];if(D!==void 0){let C=D.indexOf(e);C!==-1&&D.splice(C,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let D=t.slice(0);for(let C=0,P=D.length;C<P;C++)D[C].call(this,A);A.target=null}}},xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],co=1234567,RP=Math.PI/180,_i=180/Math.PI;function jD(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(xt[i&255]+xt[i>>8&255]+xt[i>>16&255]+xt[i>>24&255]+"-"+xt[A&255]+xt[A>>8&255]+"-"+xt[A>>16&15|64]+xt[A>>24&255]+"-"+xt[e&63|128]+xt[e>>8&255]+"-"+xt[e>>16&255]+xt[e>>24&255]+xt[t&255]+xt[t>>8&255]+xt[t>>16&255]+xt[t>>24&255]).toLowerCase()}function me(i,A,e){return Math.max(A,Math.min(e,i))}function Sn(i,A){return(i%A+A)%A}function Ca(i,A,e,t,D){return t+(i-A)*(D-t)/(e-A)}function Pa(i,A,e){return i!==A?(e-i)/(A-i):0}function pP(i,A,e){return(1-e)*i+e*A}function sa(i,A,e,t){return pP(i,A,1-Math.exp(-e*t))}function Ba(i,A=1){return A-Math.abs(Sn(i,A*2)-A)}function wa(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*(3-2*i))}function ga(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*i*(i*(i*6-15)+10))}function na(i,A){return i+Math.floor(Math.random()*(A-i+1))}function Ia(i,A){return i+Math.random()*(A-i)}function oa(i){return i*(.5-Math.random())}function ra(i){i!==void 0&&(co=i);let A=co+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ma(i){return i*RP}function aa(i){return i*_i}function ca(i){return(i&i-1)===0&&i!==0}function Ea(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function za(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ta(i,A,e,t,D){let C=Math.cos,P=Math.sin,s=C(e/2),B=P(e/2),w=C((A+t)/2),g=P((A+t)/2),n=C((A-t)/2),I=P((A-t)/2),o=C((t-A)/2),M=P((t-A)/2);switch(D){case"XYX":i.set(s*g,B*n,B*I,s*w);break;case"YZY":i.set(B*I,s*g,B*n,s*w);break;case"ZXZ":i.set(B*n,B*I,s*g,s*w);break;case"XZX":i.set(s*g,B*M,B*o,s*w);break;case"YXY":i.set(B*o,s*g,B*M,s*w);break;case"ZYZ":i.set(B*M,B*o,s*g,s*w);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+D)}}function QD(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kn={DEG2RAD:RP,RAD2DEG:_i,generateUUID:jD,clamp:me,euclideanModulo:Sn,mapLinear:Ca,inverseLerp:Pa,lerp:pP,damp:sa,pingpong:Ba,smoothstep:wa,smootherstep:ga,randInt:na,randFloat:Ia,randFloatSpread:oa,seededRandom:ra,degToRad:Ma,radToDeg:aa,isPowerOfTwo:ca,ceilPowerOfTwo:Ea,floorPowerOfTwo:za,setQuaternionFromProperEuler:Ta,normalize:At,denormalize:QD},TA=class i{constructor(A=0,e=0){i.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,D=A.elements;return this.x=D[0]*e+D[3]*t+D[6],this.y=D[1]*e+D[4]*t+D[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=me(this.x,A.x,e.x),this.y=me(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=me(this.x,A,e),this.y=me(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(me(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(me(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),D=Math.sin(e),C=this.x-A.x,P=this.y-A.y;return this.x=C*t-P*D+A.x,this.y=C*D+P*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class i{constructor(A,e,t,D,C,P,s,B,w){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,D,C,P,s,B,w)}set(A,e,t,D,C,P,s,B,w){let g=this.elements;return g[0]=A,g[1]=D,g[2]=s,g[3]=e,g[4]=C,g[5]=B,g[6]=t,g[7]=P,g[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,C=this.elements,P=t[0],s=t[3],B=t[6],w=t[1],g=t[4],n=t[7],I=t[2],o=t[5],M=t[8],E=D[0],a=D[3],r=D[6],l=D[1],z=D[4],c=D[7],h=D[2],u=D[5],Q=D[8];return C[0]=P*E+s*l+B*h,C[3]=P*a+s*z+B*u,C[6]=P*r+s*c+B*Q,C[1]=w*E+g*l+n*h,C[4]=w*a+g*z+n*u,C[7]=w*r+g*c+n*Q,C[2]=I*E+o*l+M*h,C[5]=I*a+o*z+M*u,C[8]=I*r+o*c+M*Q,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],D=A[2],C=A[3],P=A[4],s=A[5],B=A[6],w=A[7],g=A[8];return e*P*g-e*s*w-t*C*g+t*s*B+D*C*w-D*P*B}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],C=A[3],P=A[4],s=A[5],B=A[6],w=A[7],g=A[8],n=g*P-s*w,I=s*B-g*C,o=w*C-P*B,M=e*n+t*I+D*o;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(D*w-g*t)*E,A[2]=(s*t-D*P)*E,A[3]=I*E,A[4]=(g*e-D*B)*E,A[5]=(D*C-s*e)*E,A[6]=o*E,A[7]=(t*B-w*e)*E,A[8]=(P*e-t*C)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,D,C,P,s){let B=Math.cos(C),w=Math.sin(C);return this.set(t*B,t*w,-t*(B*P+w*s)+P+A,-D*w,D*B,-D*(-w*P+B*s)+s+e,0,0,1),this}scale(A,e){return this.premultiply(Rg.makeScale(A,e)),this}rotate(A){return this.premultiply(Rg.makeRotation(-A)),this}translate(A,e){return this.premultiply(Rg.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<9;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Rg=new ve;function Hn(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function VC(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fr(){let i=VC("canvas");return i.style.display="block",i}var Eo={};function nC(i){i in Eo||(Eo[i]=!0,console.warn(i))}function Sr(i,A,e){return new Promise(function(t,D){function C(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:D();break;case i.TIMEOUT_EXPIRED:setTimeout(C,e);break;default:t()}}setTimeout(C,e)})}function kr(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function Hr(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var zo=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),To=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qa(){let i={enabled:!0,workingColorSpace:Ut,spaces:{},convert:function(D,C,P){return this.enabled===!1||C===P||!C||!P||(this.spaces[C].transfer===We&&(D.r=qD(D.r),D.g=qD(D.g),D.b=qD(D.b)),this.spaces[C].primaries!==this.spaces[P].primaries&&(D.applyMatrix3(this.spaces[C].toXYZ),D.applyMatrix3(this.spaces[P].fromXYZ)),this.spaces[P].transfer===We&&(D.r=kC(D.r),D.g=kC(D.g),D.b=kC(D.b))),D},fromWorkingColorSpace:function(D,C){return this.convert(D,this.workingColorSpace,C)},toWorkingColorSpace:function(D,C){return this.convert(D,C,this.workingColorSpace)},getPrimaries:function(D){return this.spaces[D].primaries},getTransfer:function(D){return D===wi?HP:this.spaces[D].transfer},getLuminanceCoefficients:function(D,C=this.workingColorSpace){return D.fromArray(this.spaces[C].luminanceCoefficients)},define:function(D){Object.assign(this.spaces,D)},_getMatrix:function(D,C,P){return D.copy(this.spaces[C].toXYZ).multiply(this.spaces[P].fromXYZ)},_getDrawingBufferColorSpace:function(D){return this.spaces[D].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(D=this.workingColorSpace){return this.spaces[D].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return i.define({[Ut]:{primaries:A,whitePoint:t,transfer:HP,toXYZ:zo,fromXYZ:To,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oe},outputColorSpaceConfig:{drawingBufferColorSpace:oe}},[oe]:{primaries:A,whitePoint:t,transfer:We,toXYZ:zo,fromXYZ:To,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oe}}}),i}var Ne=Qa();function qD(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kC(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uC,YB=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{uC===void 0&&(uC=VC("canvas")),uC.width=A.width,uC.height=A.height;let t=uC.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=uC}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=VC("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let D=t.getImageData(0,0,A.width,A.height),C=D.data;for(let P=0;P<C.length;P++)C[P]=qD(C[P]/255)*255;return t.putImageData(D,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(qD(e[t]/255)*255):e[t]=qD(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ja=0,ZP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ja++}),this.uuid=jD(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},D=this.data;if(D!==null){let C;if(Array.isArray(D)){C=[];for(let P=0,s=D.length;P<s;P++)D[P].isDataTexture?C.push(pg(D[P].image)):C.push(pg(D[P]))}else C=pg(D);t.url=C}return e||(A.images[this.uuid]=t),t}};function pg(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?YB.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var la=0,vt=class i extends LD{constructor(A=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,t=GD,D=GD,C=pt,P=uD,s=kt,B=BD,w=i.DEFAULT_ANISOTROPY,g=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=jD(),this.name="",this.source=new ZP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=D,this.magFilter=C,this.minFilter=P,this.anisotropy=w,this.format=s,this.internalFormat=null,this.type=B,this.offset=new TA(0,0),this.repeat=new TA(1,1),this.center=new TA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==fn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Bt:A.x=A.x-Math.floor(A.x);break;case GD:A.x=A.x<0?0:1;break;case HC:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Bt:A.y=A.y-Math.floor(A.y);break;case GD:A.y=A.y<0?0:1;break;case HC:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null;vt.DEFAULT_MAPPING=fn;vt.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(A=0,e=0,t=0,D=1){i.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=D}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,D){return this.x=A,this.y=e,this.z=t,this.w=D,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,C=this.w,P=A.elements;return this.x=P[0]*e+P[4]*t+P[8]*D+P[12]*C,this.y=P[1]*e+P[5]*t+P[9]*D+P[13]*C,this.z=P[2]*e+P[6]*t+P[10]*D+P[14]*C,this.w=P[3]*e+P[7]*t+P[11]*D+P[15]*C,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,D,C,B=A.elements,w=B[0],g=B[4],n=B[8],I=B[1],o=B[5],M=B[9],E=B[2],a=B[6],r=B[10];if(Math.abs(g-I)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+I)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(w+o+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(w+1)/2,c=(o+1)/2,h=(r+1)/2,u=(g+I)/4,Q=(n+E)/4,O=(M+a)/4;return z>c&&z>h?z<.01?(t=0,D=.707106781,C=.707106781):(t=Math.sqrt(z),D=u/t,C=Q/t):c>h?c<.01?(t=.707106781,D=0,C=.707106781):(D=Math.sqrt(c),t=u/D,C=O/D):h<.01?(t=.707106781,D=.707106781,C=0):(C=Math.sqrt(h),t=Q/C,D=O/C),this.set(t,D,C,e),this}let l=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(I-g)*(I-g));return Math.abs(l)<.001&&(l=1),this.x=(a-M)/l,this.y=(n-E)/l,this.z=(I-g)/l,this.w=Math.acos((w+o+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=me(this.x,A.x,e.x),this.y=me(this.y,A.y,e.y),this.z=me(this.z,A.z,e.z),this.w=me(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=me(this.x,A,e),this.y=me(this.y,A,e),this.z=me(this.z,A,e),this.w=me(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(me(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bB=class extends LD{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new Ke(0,0,A,e),this.scissorTest=!1,this.viewport=new Ke(0,0,A,e);let D={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let C=new vt(D,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);C.flipY=!1,C.generateMipmaps=t.generateMipmaps,C.internalFormat=t.internalFormat,this.textures=[];let P=t.count;for(let s=0;s<P;s++)this.textures[s]=C.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let D=0,C=this.textures.length;D<C;D++)this.textures[D].image.width=A,this.textures[D].image.height=e,this.textures[D].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,D=A.textures.length;t<D;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new ZP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},at=class extends bB{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},JP=class extends vt{constructor(A=null,e=1,t=1,D=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=GD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var RB=class extends vt{constructor(A=null,e=1,t=1,D=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:D},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=GD,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(A=0,e=0,t=0,D=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=D}static slerpFlat(A,e,t,D,C,P,s){let B=t[D+0],w=t[D+1],g=t[D+2],n=t[D+3],I=C[P+0],o=C[P+1],M=C[P+2],E=C[P+3];if(s===0){A[e+0]=B,A[e+1]=w,A[e+2]=g,A[e+3]=n;return}if(s===1){A[e+0]=I,A[e+1]=o,A[e+2]=M,A[e+3]=E;return}if(n!==E||B!==I||w!==o||g!==M){let a=1-s,r=B*I+w*o+g*M+n*E,l=r>=0?1:-1,z=1-r*r;if(z>Number.EPSILON){let h=Math.sqrt(z),u=Math.atan2(h,r*l);a=Math.sin(a*u)/h,s=Math.sin(s*u)/h}let c=s*l;if(B=B*a+I*c,w=w*a+o*c,g=g*a+M*c,n=n*a+E*c,a===1-s){let h=1/Math.sqrt(B*B+w*w+g*g+n*n);B*=h,w*=h,g*=h,n*=h}}A[e]=B,A[e+1]=w,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,t,D,C,P){let s=t[D],B=t[D+1],w=t[D+2],g=t[D+3],n=C[P],I=C[P+1],o=C[P+2],M=C[P+3];return A[e]=s*M+g*n+B*o-w*I,A[e+1]=B*M+g*I+w*n-s*o,A[e+2]=w*M+g*o+s*I-B*n,A[e+3]=g*M-s*n-B*I-w*o,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,D){return this._x=A,this._y=e,this._z=t,this._w=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,D=A._y,C=A._z,P=A._order,s=Math.cos,B=Math.sin,w=s(t/2),g=s(D/2),n=s(C/2),I=B(t/2),o=B(D/2),M=B(C/2);switch(P){case"XYZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"YXZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"ZXY":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"ZYX":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"YZX":this._x=I*g*n+w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n-I*o*M;break;case"XZY":this._x=I*g*n-w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n+I*o*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+P)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,D=Math.sin(t);return this._x=A.x*D,this._y=A.y*D,this._z=A.z*D,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],D=e[4],C=e[8],P=e[1],s=e[5],B=e[9],w=e[2],g=e[6],n=e[10],I=t+s+n;if(I>0){let o=.5/Math.sqrt(I+1);this._w=.25/o,this._x=(g-B)*o,this._y=(C-w)*o,this._z=(P-D)*o}else if(t>s&&t>n){let o=2*Math.sqrt(1+t-s-n);this._w=(g-B)/o,this._x=.25*o,this._y=(D+P)/o,this._z=(C+w)/o}else if(s>n){let o=2*Math.sqrt(1+s-t-n);this._w=(C-w)/o,this._x=(D+P)/o,this._y=.25*o,this._z=(B+g)/o}else{let o=2*Math.sqrt(1+n-t-s);this._w=(P-D)/o,this._x=(C+w)/o,this._y=(B+g)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(me(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let D=Math.min(1,e/t);return this.slerp(A,D),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,D=A._y,C=A._z,P=A._w,s=e._x,B=e._y,w=e._z,g=e._w;return this._x=t*g+P*s+D*w-C*B,this._y=D*g+P*B+C*s-t*w,this._z=C*g+P*w+t*B-D*s,this._w=P*g-t*s-D*B-C*w,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,D=this._y,C=this._z,P=this._w,s=P*A._w+t*A._x+D*A._y+C*A._z;if(s<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,s=-s):this.copy(A),s>=1)return this._w=P,this._x=t,this._y=D,this._z=C,this;let B=1-s*s;if(B<=Number.EPSILON){let o=1-e;return this._w=o*P+e*this._w,this._x=o*t+e*this._x,this._y=o*D+e*this._y,this._z=o*C+e*this._z,this.normalize(),this}let w=Math.sqrt(B),g=Math.atan2(w,s),n=Math.sin((1-e)*g)/w,I=Math.sin(e*g)/w;return this._w=P*n+this._w*I,this._x=t*n+this._x*I,this._y=D*n+this._y*I,this._z=C*n+this._z*I,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),D=Math.sqrt(1-t),C=Math.sqrt(t);return this.set(D*Math.sin(A),D*Math.cos(A),C*Math.sin(e),C*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(A=0,e=0,t=0){i.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(Qo.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(Qo.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,D=this.z,C=A.elements;return this.x=C[0]*e+C[3]*t+C[6]*D,this.y=C[1]*e+C[4]*t+C[7]*D,this.z=C[2]*e+C[5]*t+C[8]*D,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,D=this.z,C=A.elements,P=1/(C[3]*e+C[7]*t+C[11]*D+C[15]);return this.x=(C[0]*e+C[4]*t+C[8]*D+C[12])*P,this.y=(C[1]*e+C[5]*t+C[9]*D+C[13])*P,this.z=(C[2]*e+C[6]*t+C[10]*D+C[14])*P,this}applyQuaternion(A){let e=this.x,t=this.y,D=this.z,C=A.x,P=A.y,s=A.z,B=A.w,w=2*(P*D-s*t),g=2*(s*e-C*D),n=2*(C*t-P*e);return this.x=e+B*w+P*n-s*g,this.y=t+B*g+s*w-C*n,this.z=D+B*n+C*g-P*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,D=this.z,C=A.elements;return this.x=C[0]*e+C[4]*t+C[8]*D,this.y=C[1]*e+C[5]*t+C[9]*D,this.z=C[2]*e+C[6]*t+C[10]*D,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=me(this.x,A.x,e.x),this.y=me(this.y,A.y,e.y),this.z=me(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=me(this.x,A,e),this.y=me(this.y,A,e),this.z=me(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(me(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,D=A.y,C=A.z,P=e.x,s=e.y,B=e.z;return this.x=D*B-C*s,this.y=C*P-t*B,this.z=t*s-D*P,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return Fg.copy(this).projectOnVector(A),this.sub(Fg)}reflect(A){return this.sub(Fg.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(me(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,D=this.z-A.z;return e*e+t*t+D*D}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let D=Math.sin(e)*A;return this.x=D*Math.sin(t),this.y=Math.cos(e)*A,this.z=D*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),D=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=D,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fg=new G,Qo=new Tt,Gt=class{constructor(A=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(ED.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(ED.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=ED.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let C=t.getAttribute("position");if(e===!0&&C!==void 0&&A.isInstancedMesh!==!0)for(let P=0,s=C.count;P<s;P++)A.isMesh===!0?A.getVertexPosition(P,ED):ED.fromBufferAttribute(C,P),ED.applyMatrix4(A.matrixWorld),this.expandByPoint(ED);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),CB.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),CB.copy(t.boundingBox)),CB.applyMatrix4(A.matrixWorld),this.union(CB)}let D=A.children;for(let C=0,P=D.length;C<P;C++)this.expandByObject(D[C],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,ED),ED.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(hP),PB.subVectors(this.max,hP),OC.subVectors(A.a,hP),hC.subVectors(A.b,hP),fC.subVectors(A.c,hP),Mi.subVectors(hC,OC),ai.subVectors(fC,hC),pi.subVectors(OC,fC);let e=[0,-Mi.z,Mi.y,0,-ai.z,ai.y,0,-pi.z,pi.y,Mi.z,0,-Mi.x,ai.z,0,-ai.x,pi.z,0,-pi.x,-Mi.y,Mi.x,0,-ai.y,ai.x,0,-pi.y,pi.x,0];return!Sg(e,OC,hC,fC,PB)||(e=[1,0,0,0,1,0,0,0,1],!Sg(e,OC,hC,fC,PB))?!1:(sB.crossVectors(Mi,ai),e=[sB.x,sB.y,sB.z],Sg(e,OC,hC,fC,PB))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,ED).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(ED).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(kD[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),kD[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),kD[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),kD[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),kD[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),kD[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),kD[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),kD[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(kD),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},kD=[new G,new G,new G,new G,new G,new G,new G,new G],ED=new G,CB=new Gt,OC=new G,hC=new G,fC=new G,Mi=new G,ai=new G,pi=new G,hP=new G,PB=new G,sB=new G,Fi=new G;function Sg(i,A,e,t,D){for(let C=0,P=i.length-3;C<=P;C+=3){Fi.fromArray(i,C);let s=D.x*Math.abs(Fi.x)+D.y*Math.abs(Fi.y)+D.z*Math.abs(Fi.z),B=A.dot(Fi),w=e.dot(Fi),g=t.dot(Fi);if(Math.max(-Math.max(B,w,g),Math.min(B,w,g))>s)return!1}return!0}var va=new Gt,fP=new G,kg=new G,Xt=class{constructor(A=new G,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):va.setFromPoints(A).getCenter(t);let D=0;for(let C=0,P=A.length;C<P;C++)D=Math.max(D,t.distanceToSquared(A[C]));return this.radius=Math.sqrt(D),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;fP.subVectors(A,this.center);let e=fP.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),D=(t-this.radius)*.5;this.center.addScaledVector(fP,D/t),this.radius+=D}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(kg.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(fP.copy(A.center).add(kg)),this.expandByPoint(fP.copy(A.center).sub(kg))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},HD=new G,Hg=new G,BB=new G,ci=new G,Vg=new G,wB=new G,Zg=new G,Qi=class{constructor(A=new G,e=new G(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,HD)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=HD.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(HD.copy(this.origin).addScaledVector(this.direction,e),HD.distanceToSquared(A))}distanceSqToSegment(A,e,t,D){Hg.copy(A).add(e).multiplyScalar(.5),BB.copy(e).sub(A).normalize(),ci.copy(this.origin).sub(Hg);let C=A.distanceTo(e)*.5,P=-this.direction.dot(BB),s=ci.dot(this.direction),B=-ci.dot(BB),w=ci.lengthSq(),g=Math.abs(1-P*P),n,I,o,M;if(g>0)if(n=P*B-s,I=P*s-B,M=C*g,n>=0)if(I>=-M)if(I<=M){let E=1/g;n*=E,I*=E,o=n*(n+P*I+2*s)+I*(P*n+I+2*B)+w}else I=C,n=Math.max(0,-(P*I+s)),o=-n*n+I*(I+2*B)+w;else I=-C,n=Math.max(0,-(P*I+s)),o=-n*n+I*(I+2*B)+w;else I<=-M?(n=Math.max(0,-(-P*C+s)),I=n>0?-C:Math.min(Math.max(-C,-B),C),o=-n*n+I*(I+2*B)+w):I<=M?(n=0,I=Math.min(Math.max(-C,-B),C),o=I*(I+2*B)+w):(n=Math.max(0,-(P*C+s)),I=n>0?C:Math.min(Math.max(-C,-B),C),o=-n*n+I*(I+2*B)+w);else I=P>0?-C:C,n=Math.max(0,-(P*I+s)),o=-n*n+I*(I+2*B)+w;return t&&t.copy(this.origin).addScaledVector(this.direction,n),D&&D.copy(Hg).addScaledVector(BB,I),o}intersectSphere(A,e){HD.subVectors(A.center,this.origin);let t=HD.dot(this.direction),D=HD.dot(HD)-t*t,C=A.radius*A.radius;if(D>C)return null;let P=Math.sqrt(C-D),s=t-P,B=t+P;return B<0?null:s<0?this.at(B,e):this.at(s,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,D,C,P,s,B,w=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,I=this.origin;return w>=0?(t=(A.min.x-I.x)*w,D=(A.max.x-I.x)*w):(t=(A.max.x-I.x)*w,D=(A.min.x-I.x)*w),g>=0?(C=(A.min.y-I.y)*g,P=(A.max.y-I.y)*g):(C=(A.max.y-I.y)*g,P=(A.min.y-I.y)*g),t>P||C>D||((C>t||isNaN(t))&&(t=C),(P<D||isNaN(D))&&(D=P),n>=0?(s=(A.min.z-I.z)*n,B=(A.max.z-I.z)*n):(s=(A.max.z-I.z)*n,B=(A.min.z-I.z)*n),t>B||s>D)||((s>t||t!==t)&&(t=s),(B<D||D!==D)&&(D=B),D<0)?null:this.at(t>=0?t:D,e)}intersectsBox(A){return this.intersectBox(A,HD)!==null}intersectTriangle(A,e,t,D,C){Vg.subVectors(e,A),wB.subVectors(t,A),Zg.crossVectors(Vg,wB);let P=this.direction.dot(Zg),s;if(P>0){if(D)return null;s=1}else if(P<0)s=-1,P=-P;else return null;ci.subVectors(this.origin,A);let B=s*this.direction.dot(wB.crossVectors(ci,wB));if(B<0)return null;let w=s*this.direction.dot(Vg.cross(ci));if(w<0||B+w>P)return null;let g=-s*ci.dot(Zg);return g<0?null:this.at(g/P,C)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(A,e,t,D,C,P,s,B,w,g,n,I,o,M,E,a){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,D,C,P,s,B,w,g,n,I,o,M,E,a)}set(A,e,t,D,C,P,s,B,w,g,n,I,o,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=t,r[12]=D,r[1]=C,r[5]=P,r[9]=s,r[13]=B,r[2]=w,r[6]=g,r[10]=n,r[14]=I,r[3]=o,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,D=1/UC.setFromMatrixColumn(A,0).length(),C=1/UC.setFromMatrixColumn(A,1).length(),P=1/UC.setFromMatrixColumn(A,2).length();return e[0]=t[0]*D,e[1]=t[1]*D,e[2]=t[2]*D,e[3]=0,e[4]=t[4]*C,e[5]=t[5]*C,e[6]=t[6]*C,e[7]=0,e[8]=t[8]*P,e[9]=t[9]*P,e[10]=t[10]*P,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,D=A.y,C=A.z,P=Math.cos(t),s=Math.sin(t),B=Math.cos(D),w=Math.sin(D),g=Math.cos(C),n=Math.sin(C);if(A.order==="XYZ"){let I=P*g,o=P*n,M=s*g,E=s*n;e[0]=B*g,e[4]=-B*n,e[8]=w,e[1]=o+M*w,e[5]=I-E*w,e[9]=-s*B,e[2]=E-I*w,e[6]=M+o*w,e[10]=P*B}else if(A.order==="YXZ"){let I=B*g,o=B*n,M=w*g,E=w*n;e[0]=I+E*s,e[4]=M*s-o,e[8]=P*w,e[1]=P*n,e[5]=P*g,e[9]=-s,e[2]=o*s-M,e[6]=E+I*s,e[10]=P*B}else if(A.order==="ZXY"){let I=B*g,o=B*n,M=w*g,E=w*n;e[0]=I-E*s,e[4]=-P*n,e[8]=M+o*s,e[1]=o+M*s,e[5]=P*g,e[9]=E-I*s,e[2]=-P*w,e[6]=s,e[10]=P*B}else if(A.order==="ZYX"){let I=P*g,o=P*n,M=s*g,E=s*n;e[0]=B*g,e[4]=M*w-o,e[8]=I*w+E,e[1]=B*n,e[5]=E*w+I,e[9]=o*w-M,e[2]=-w,e[6]=s*B,e[10]=P*B}else if(A.order==="YZX"){let I=P*B,o=P*w,M=s*B,E=s*w;e[0]=B*g,e[4]=E-I*n,e[8]=M*n+o,e[1]=n,e[5]=P*g,e[9]=-s*g,e[2]=-w*g,e[6]=o*n+M,e[10]=I-E*n}else if(A.order==="XZY"){let I=P*B,o=P*w,M=s*B,E=s*w;e[0]=B*g,e[4]=-n,e[8]=w*g,e[1]=I*n+E,e[5]=P*g,e[9]=o*n-M,e[2]=M*n-o,e[6]=s*g,e[10]=E*n+I}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(da,A,ua)}lookAt(A,e,t){let D=this.elements;return _t.subVectors(A,e),_t.lengthSq()===0&&(_t.z=1),_t.normalize(),Ei.crossVectors(t,_t),Ei.lengthSq()===0&&(Math.abs(t.z)===1?_t.x+=1e-4:_t.z+=1e-4,_t.normalize(),Ei.crossVectors(t,_t)),Ei.normalize(),gB.crossVectors(_t,Ei),D[0]=Ei.x,D[4]=gB.x,D[8]=_t.x,D[1]=Ei.y,D[5]=gB.y,D[9]=_t.y,D[2]=Ei.z,D[6]=gB.z,D[10]=_t.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,D=e.elements,C=this.elements,P=t[0],s=t[4],B=t[8],w=t[12],g=t[1],n=t[5],I=t[9],o=t[13],M=t[2],E=t[6],a=t[10],r=t[14],l=t[3],z=t[7],c=t[11],h=t[15],u=D[0],Q=D[4],O=D[8],j=D[12],T=D[1],U=D[5],H=D[9],X=D[13],_=D[2],CA=D[6],eA=D[10],nA=D[14],DA=D[3],cA=D[7],NA=D[11],_A=D[15];return C[0]=P*u+s*T+B*_+w*DA,C[4]=P*Q+s*U+B*CA+w*cA,C[8]=P*O+s*H+B*eA+w*NA,C[12]=P*j+s*X+B*nA+w*_A,C[1]=g*u+n*T+I*_+o*DA,C[5]=g*Q+n*U+I*CA+o*cA,C[9]=g*O+n*H+I*eA+o*NA,C[13]=g*j+n*X+I*nA+o*_A,C[2]=M*u+E*T+a*_+r*DA,C[6]=M*Q+E*U+a*CA+r*cA,C[10]=M*O+E*H+a*eA+r*NA,C[14]=M*j+E*X+a*nA+r*_A,C[3]=l*u+z*T+c*_+h*DA,C[7]=l*Q+z*U+c*CA+h*cA,C[11]=l*O+z*H+c*eA+h*NA,C[15]=l*j+z*X+c*nA+h*_A,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],D=A[8],C=A[12],P=A[1],s=A[5],B=A[9],w=A[13],g=A[2],n=A[6],I=A[10],o=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+C*B*n-D*w*n-C*s*I+t*w*I+D*s*o-t*B*o)+E*(+e*B*o-e*w*I+C*P*I-D*P*o+D*w*g-C*B*g)+a*(+e*w*n-e*s*o-C*P*n+t*P*o+C*s*g-t*w*g)+r*(-D*s*g-e*B*n+e*s*I+D*P*n-t*P*I+t*B*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let D=this.elements;return A.isVector3?(D[12]=A.x,D[13]=A.y,D[14]=A.z):(D[12]=A,D[13]=e,D[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],D=A[2],C=A[3],P=A[4],s=A[5],B=A[6],w=A[7],g=A[8],n=A[9],I=A[10],o=A[11],M=A[12],E=A[13],a=A[14],r=A[15],l=n*a*w-E*I*w+E*B*o-s*a*o-n*B*r+s*I*r,z=M*I*w-g*a*w-M*B*o+P*a*o+g*B*r-P*I*r,c=g*E*w-M*n*w+M*s*o-P*E*o-g*s*r+P*n*r,h=M*n*B-g*E*B-M*s*I+P*E*I+g*s*a-P*n*a,u=e*l+t*z+D*c+C*h;if(u===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/u;return A[0]=l*Q,A[1]=(E*I*C-n*a*C-E*D*o+t*a*o+n*D*r-t*I*r)*Q,A[2]=(s*a*C-E*B*C+E*D*w-t*a*w-s*D*r+t*B*r)*Q,A[3]=(n*B*C-s*I*C-n*D*w+t*I*w+s*D*o-t*B*o)*Q,A[4]=z*Q,A[5]=(g*a*C-M*I*C+M*D*o-e*a*o-g*D*r+e*I*r)*Q,A[6]=(M*B*C-P*a*C-M*D*w+e*a*w+P*D*r-e*B*r)*Q,A[7]=(P*I*C-g*B*C+g*D*w-e*I*w-P*D*o+e*B*o)*Q,A[8]=c*Q,A[9]=(M*n*C-g*E*C-M*t*o+e*E*o+g*t*r-e*n*r)*Q,A[10]=(P*E*C-M*s*C+M*t*w-e*E*w-P*t*r+e*s*r)*Q,A[11]=(g*s*C-P*n*C-g*t*w+e*n*w+P*t*o-e*s*o)*Q,A[12]=h*Q,A[13]=(g*E*D-M*n*D+M*t*I-e*E*I-g*t*a+e*n*a)*Q,A[14]=(M*s*D-P*E*D-M*t*B+e*E*B+P*t*a-e*s*a)*Q,A[15]=(P*n*D-g*s*D+g*t*B-e*n*B-P*t*I+e*s*I)*Q,this}scale(A){let e=this.elements,t=A.x,D=A.y,C=A.z;return e[0]*=t,e[4]*=D,e[8]*=C,e[1]*=t,e[5]*=D,e[9]*=C,e[2]*=t,e[6]*=D,e[10]*=C,e[3]*=t,e[7]*=D,e[11]*=C,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],D=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,D))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),D=Math.sin(e),C=1-t,P=A.x,s=A.y,B=A.z,w=C*P,g=C*s;return this.set(w*P+t,w*s-D*B,w*B+D*s,0,w*s+D*B,g*s+t,g*B-D*P,0,w*B-D*s,g*B+D*P,C*B*B+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,D,C,P){return this.set(1,t,C,0,A,1,P,0,e,D,1,0,0,0,0,1),this}compose(A,e,t){let D=this.elements,C=e._x,P=e._y,s=e._z,B=e._w,w=C+C,g=P+P,n=s+s,I=C*w,o=C*g,M=C*n,E=P*g,a=P*n,r=s*n,l=B*w,z=B*g,c=B*n,h=t.x,u=t.y,Q=t.z;return D[0]=(1-(E+r))*h,D[1]=(o+c)*h,D[2]=(M-z)*h,D[3]=0,D[4]=(o-c)*u,D[5]=(1-(I+r))*u,D[6]=(a+l)*u,D[7]=0,D[8]=(M+z)*Q,D[9]=(a-l)*Q,D[10]=(1-(I+E))*Q,D[11]=0,D[12]=A.x,D[13]=A.y,D[14]=A.z,D[15]=1,this}decompose(A,e,t){let D=this.elements,C=UC.set(D[0],D[1],D[2]).length(),P=UC.set(D[4],D[5],D[6]).length(),s=UC.set(D[8],D[9],D[10]).length();this.determinant()<0&&(C=-C),A.x=D[12],A.y=D[13],A.z=D[14],zD.copy(this);let w=1/C,g=1/P,n=1/s;return zD.elements[0]*=w,zD.elements[1]*=w,zD.elements[2]*=w,zD.elements[4]*=g,zD.elements[5]*=g,zD.elements[6]*=g,zD.elements[8]*=n,zD.elements[9]*=n,zD.elements[10]*=n,e.setFromRotationMatrix(zD),t.x=C,t.y=P,t.z=s,this}makePerspective(A,e,t,D,C,P,s=mD){let B=this.elements,w=2*C/(e-A),g=2*C/(t-D),n=(e+A)/(e-A),I=(t+D)/(t-D),o,M;if(s===mD)o=-(P+C)/(P-C),M=-2*P*C/(P-C);else if(s===VP)o=-P/(P-C),M=-P*C/(P-C);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return B[0]=w,B[4]=0,B[8]=n,B[12]=0,B[1]=0,B[5]=g,B[9]=I,B[13]=0,B[2]=0,B[6]=0,B[10]=o,B[14]=M,B[3]=0,B[7]=0,B[11]=-1,B[15]=0,this}makeOrthographic(A,e,t,D,C,P,s=mD){let B=this.elements,w=1/(e-A),g=1/(t-D),n=1/(P-C),I=(e+A)*w,o=(t+D)*g,M,E;if(s===mD)M=(P+C)*n,E=-2*n;else if(s===VP)M=C*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return B[0]=2*w,B[4]=0,B[8]=0,B[12]=-I,B[1]=0,B[5]=2*g,B[9]=0,B[13]=-o,B[2]=0,B[6]=0,B[10]=E,B[14]=-M,B[3]=0,B[7]=0,B[11]=0,B[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let D=0;D<16;D++)if(e[D]!==t[D])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},UC=new G,zD=new ce,da=new G(0,0,0),ua=new G(1,1,1),Ei=new G,gB=new G,_t=new G,jo=new ce,lo=new Tt,vD=class i{constructor(A=0,e=0,t=0,D=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=D}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,D=this._order){return this._x=A,this._y=e,this._z=t,this._order=D,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let D=A.elements,C=D[0],P=D[4],s=D[8],B=D[1],w=D[5],g=D[9],n=D[2],I=D[6],o=D[10];switch(e){case"XYZ":this._y=Math.asin(me(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-g,o),this._z=Math.atan2(-P,C)):(this._x=Math.atan2(I,w),this._z=0);break;case"YXZ":this._x=Math.asin(-me(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(s,o),this._z=Math.atan2(B,w)):(this._y=Math.atan2(-n,C),this._z=0);break;case"ZXY":this._x=Math.asin(me(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-n,o),this._z=Math.atan2(-P,w)):(this._y=0,this._z=Math.atan2(B,C));break;case"ZYX":this._y=Math.asin(-me(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(I,o),this._z=Math.atan2(B,C)):(this._x=0,this._z=Math.atan2(-P,w));break;case"YZX":this._z=Math.asin(me(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-g,w),this._y=Math.atan2(-n,C)):(this._x=0,this._y=Math.atan2(s,o));break;case"XZY":this._z=Math.asin(-me(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(I,w),this._y=Math.atan2(s,C)):(this._x=Math.atan2(-g,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return jo.makeRotationFromQuaternion(A),this.setFromRotationMatrix(jo,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return lo.setFromEuler(this),this.setFromQuaternion(lo,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vD.DEFAULT_ORDER="XYZ";var ZC=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Oa=0,vo=new G,GC=new Tt,VD=new ce,nB=new G,UP=new G,ha=new G,fa=new Tt,uo=new G(1,0,0),Oo=new G(0,1,0),ho=new G(0,0,1),fo={type:"added"},Ua={type:"removed"},mC={type:"childadded",child:null},Jg={type:"childremoved",child:null},_e=class i extends LD{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=jD(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new G,e=new vD,t=new Tt,D=new G(1,1,1);function C(){t.setFromEuler(e,!1)}function P(){e.setFromQuaternion(t,void 0,!1)}e._onChange(C),t._onChange(P),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:D},modelViewMatrix:{value:new ce},normalMatrix:{value:new ve}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ZC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return GC.setFromAxisAngle(A,e),this.quaternion.multiply(GC),this}rotateOnWorldAxis(A,e){return GC.setFromAxisAngle(A,e),this.quaternion.premultiply(GC),this}rotateX(A){return this.rotateOnAxis(uo,A)}rotateY(A){return this.rotateOnAxis(Oo,A)}rotateZ(A){return this.rotateOnAxis(ho,A)}translateOnAxis(A,e){return vo.copy(A).applyQuaternion(this.quaternion),this.position.add(vo.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(uo,A)}translateY(A){return this.translateOnAxis(Oo,A)}translateZ(A){return this.translateOnAxis(ho,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(VD.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?nB.copy(A):nB.set(A,e,t);let D=this.parent;this.updateWorldMatrix(!0,!1),UP.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?VD.lookAt(UP,nB,this.up):VD.lookAt(nB,UP,this.up),this.quaternion.setFromRotationMatrix(VD),D&&(VD.extractRotation(D.matrixWorld),GC.setFromRotationMatrix(VD),this.quaternion.premultiply(GC.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(fo),mC.child=A,this.dispatchEvent(mC),mC.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(Ua),Jg.child=A,this.dispatchEvent(Jg),Jg.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),VD.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),VD.multiply(A.parent.matrixWorld)),A.applyMatrix4(VD),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(fo),mC.child=A,this.dispatchEvent(mC),mC.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,D=this.children.length;t<D;t++){let P=this.children[t].getObjectByProperty(A,e);if(P!==void 0)return P}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let D=this.children;for(let C=0,P=D.length;C<P;C++)D[C].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(UP,A,ha),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(UP,fa,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,D=e.length;t<D;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let D=this.children;for(let C=0,P=D.length;C<P;C++)D[C].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let D={};D.uuid=this.uuid,D.type=this.type,this.name!==""&&(D.name=this.name),this.castShadow===!0&&(D.castShadow=!0),this.receiveShadow===!0&&(D.receiveShadow=!0),this.visible===!1&&(D.visible=!1),this.frustumCulled===!1&&(D.frustumCulled=!1),this.renderOrder!==0&&(D.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(D.userData=this.userData),D.layers=this.layers.mask,D.matrix=this.matrix.toArray(),D.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(D.matrixAutoUpdate=!1),this.isInstancedMesh&&(D.type="InstancedMesh",D.count=this.count,D.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(D.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(D.type="BatchedMesh",D.perObjectFrustumCulled=this.perObjectFrustumCulled,D.sortObjects=this.sortObjects,D.drawRanges=this._drawRanges,D.reservedRanges=this._reservedRanges,D.visibility=this._visibility,D.active=this._active,D.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),D.maxInstanceCount=this._maxInstanceCount,D.maxVertexCount=this._maxVertexCount,D.maxIndexCount=this._maxIndexCount,D.geometryInitialized=this._geometryInitialized,D.geometryCount=this._geometryCount,D.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(D.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(D.boundingSphere={center:D.boundingSphere.center.toArray(),radius:D.boundingSphere.radius}),this.boundingBox!==null&&(D.boundingBox={min:D.boundingBox.min.toArray(),max:D.boundingBox.max.toArray()}));function C(s,B){return s[B.uuid]===void 0&&(s[B.uuid]=B.toJSON(A)),B.uuid}if(this.isScene)this.background&&(this.background.isColor?D.background=this.background.toJSON():this.background.isTexture&&(D.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(D.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){D.geometry=C(A.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let B=s.shapes;if(Array.isArray(B))for(let w=0,g=B.length;w<g;w++){let n=B[w];C(A.shapes,n)}else C(A.shapes,B)}}if(this.isSkinnedMesh&&(D.bindMode=this.bindMode,D.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(C(A.skeletons,this.skeleton),D.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let B=0,w=this.material.length;B<w;B++)s.push(C(A.materials,this.material[B]));D.material=s}else D.material=C(A.materials,this.material);if(this.children.length>0){D.children=[];for(let s=0;s<this.children.length;s++)D.children.push(this.children[s].toJSON(A).object)}if(this.animations.length>0){D.animations=[];for(let s=0;s<this.animations.length;s++){let B=this.animations[s];D.animations.push(C(A.animations,B))}}if(e){let s=P(A.geometries),B=P(A.materials),w=P(A.textures),g=P(A.images),n=P(A.shapes),I=P(A.skeletons),o=P(A.animations),M=P(A.nodes);s.length>0&&(t.geometries=s),B.length>0&&(t.materials=B),w.length>0&&(t.textures=w),g.length>0&&(t.images=g),n.length>0&&(t.shapes=n),I.length>0&&(t.skeletons=I),o.length>0&&(t.animations=o),M.length>0&&(t.nodes=M)}return t.object=D,t;function P(s){let B=[];for(let w in s){let g=s[w];delete g.metadata,B.push(g)}return B}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let D=A.children[t];this.add(D.clone())}return this}};_e.DEFAULT_UP=new G(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var TD=new G,ZD=new G,Kg=new G,JD=new G,LC=new G,NC=new G,Uo=new G,Xg=new G,Wg=new G,qg=new G,_g=new Ke,$g=new Ke,An=new Ke,XD=class i{constructor(A=new G,e=new G,t=new G){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,D){D.subVectors(t,e),TD.subVectors(A,e),D.cross(TD);let C=D.lengthSq();return C>0?D.multiplyScalar(1/Math.sqrt(C)):D.set(0,0,0)}static getBarycoord(A,e,t,D,C){TD.subVectors(D,e),ZD.subVectors(t,e),Kg.subVectors(A,e);let P=TD.dot(TD),s=TD.dot(ZD),B=TD.dot(Kg),w=ZD.dot(ZD),g=ZD.dot(Kg),n=P*w-s*s;if(n===0)return C.set(0,0,0),null;let I=1/n,o=(w*B-s*g)*I,M=(P*g-s*B)*I;return C.set(1-o-M,M,o)}static containsPoint(A,e,t,D){return this.getBarycoord(A,e,t,D,JD)===null?!1:JD.x>=0&&JD.y>=0&&JD.x+JD.y<=1}static getInterpolation(A,e,t,D,C,P,s,B){return this.getBarycoord(A,e,t,D,JD)===null?(B.x=0,B.y=0,"z"in B&&(B.z=0),"w"in B&&(B.w=0),null):(B.setScalar(0),B.addScaledVector(C,JD.x),B.addScaledVector(P,JD.y),B.addScaledVector(s,JD.z),B)}static getInterpolatedAttribute(A,e,t,D,C,P){return _g.setScalar(0),$g.setScalar(0),An.setScalar(0),_g.fromBufferAttribute(A,e),$g.fromBufferAttribute(A,t),An.fromBufferAttribute(A,D),P.setScalar(0),P.addScaledVector(_g,C.x),P.addScaledVector($g,C.y),P.addScaledVector(An,C.z),P}static isFrontFacing(A,e,t,D){return TD.subVectors(t,e),ZD.subVectors(A,e),TD.cross(ZD).dot(D)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,D){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[D]),this}setFromAttributeAndIndices(A,e,t,D){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,D),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return TD.subVectors(this.c,this.b),ZD.subVectors(this.a,this.b),TD.cross(ZD).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return i.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,D,C){return i.getInterpolation(A,this.a,this.b,this.c,e,t,D,C)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,D=this.b,C=this.c,P,s;LC.subVectors(D,t),NC.subVectors(C,t),Xg.subVectors(A,t);let B=LC.dot(Xg),w=NC.dot(Xg);if(B<=0&&w<=0)return e.copy(t);Wg.subVectors(A,D);let g=LC.dot(Wg),n=NC.dot(Wg);if(g>=0&&n<=g)return e.copy(D);let I=B*n-g*w;if(I<=0&&B>=0&&g<=0)return P=B/(B-g),e.copy(t).addScaledVector(LC,P);qg.subVectors(A,C);let o=LC.dot(qg),M=NC.dot(qg);if(M>=0&&o<=M)return e.copy(C);let E=o*w-B*M;if(E<=0&&w>=0&&M<=0)return s=w/(w-M),e.copy(t).addScaledVector(NC,s);let a=g*M-o*n;if(a<=0&&n-g>=0&&o-M>=0)return Uo.subVectors(C,D),s=(n-g)/(n-g+(o-M)),e.copy(D).addScaledVector(Uo,s);let r=1/(a+E+I);return P=E*r,s=I*r,e.copy(t).addScaledVector(LC,P).addScaledVector(NC,s)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Vr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},IB={h:0,s:0,l:0};function en(i,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(A-i)*6*e:e<1/2?A:e<2/3?i+(A-i)*6*(2/3-e):i}var pA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let D=A;D&&D.isColor?this.copy(D):typeof D=="number"?this.setHex(D):typeof D=="string"&&this.setStyle(D)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=oe){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,Ne.toWorkingColorSpace(this,e),this}setRGB(A,e,t,D=Ne.workingColorSpace){return this.r=A,this.g=e,this.b=t,Ne.toWorkingColorSpace(this,D),this}setHSL(A,e,t,D=Ne.workingColorSpace){if(A=Sn(A,1),e=me(e,0,1),t=me(t,0,1),e===0)this.r=this.g=this.b=t;else{let C=t<=.5?t*(1+e):t+e-t*e,P=2*t-C;this.r=en(P,C,A+1/3),this.g=en(P,C,A),this.b=en(P,C,A-1/3)}return Ne.toWorkingColorSpace(this,D),this}setStyle(A,e=oe){function t(C){C!==void 0&&parseFloat(C)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let D;if(D=/^(\w+)\(([^\)]*)\)/.exec(A)){let C,P=D[1],s=D[2];switch(P){case"rgb":case"rgba":if(C=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return t(C[4]),this.setRGB(Math.min(255,parseInt(C[1],10))/255,Math.min(255,parseInt(C[2],10))/255,Math.min(255,parseInt(C[3],10))/255,e);if(C=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return t(C[4]),this.setRGB(Math.min(100,parseInt(C[1],10))/100,Math.min(100,parseInt(C[2],10))/100,Math.min(100,parseInt(C[3],10))/100,e);break;case"hsl":case"hsla":if(C=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return t(C[4]),this.setHSL(parseFloat(C[1])/360,parseFloat(C[2])/100,parseFloat(C[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(D=/^\#([A-Fa-f\d]+)$/.exec(A)){let C=D[1],P=C.length;if(P===3)return this.setRGB(parseInt(C.charAt(0),16)/15,parseInt(C.charAt(1),16)/15,parseInt(C.charAt(2),16)/15,e);if(P===6)return this.setHex(parseInt(C,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=oe){let t=Vr[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=qD(A.r),this.g=qD(A.g),this.b=qD(A.b),this}copyLinearToSRGB(A){return this.r=kC(A.r),this.g=kC(A.g),this.b=kC(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=oe){return Ne.fromWorkingColorSpace(yt.copy(this),A),Math.round(me(yt.r*255,0,255))*65536+Math.round(me(yt.g*255,0,255))*256+Math.round(me(yt.b*255,0,255))}getHexString(A=oe){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=Ne.workingColorSpace){Ne.fromWorkingColorSpace(yt.copy(this),e);let t=yt.r,D=yt.g,C=yt.b,P=Math.max(t,D,C),s=Math.min(t,D,C),B,w,g=(s+P)/2;if(s===P)B=0,w=0;else{let n=P-s;switch(w=g<=.5?n/(P+s):n/(2-P-s),P){case t:B=(D-C)/n+(D<C?6:0);break;case D:B=(C-t)/n+2;break;case C:B=(t-D)/n+4;break}B/=6}return A.h=B,A.s=w,A.l=g,A}getRGB(A,e=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(yt.copy(this),e),A.r=yt.r,A.g=yt.g,A.b=yt.b,A}getStyle(A=oe){Ne.fromWorkingColorSpace(yt.copy(this),A);let e=yt.r,t=yt.g,D=yt.b;return A!==oe?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${D.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(D*255)})`}offsetHSL(A,e,t){return this.getHSL(zi),this.setHSL(zi.h+A,zi.s+e,zi.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(zi),A.getHSL(IB);let t=pP(zi.h,IB.h,e),D=pP(zi.s,IB.s,e),C=pP(zi.l,IB.l,e);return this.setHSL(t,D,C),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,D=this.b,C=A.elements;return this.r=C[0]*e+C[3]*t+C[6]*D,this.g=C[1]*e+C[4]*t+C[7]*D,this.b=C[2]*e+C[5]*t+C[8]*D,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new pA;pA.NAMES=Vr;var Ga=0,Yt=class extends LD{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ga++}),this.uuid=jD(),this.name="",this.type="Material",this.blending=Ki,this.side=lD,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=NB,this.blendDst=xB,this.blendEquation=AD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pA(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=an,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let D=this[e];if(D===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}D&&D.isColor?D.set(t):D&&D.isVector3&&t&&t.isVector3?D.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(t.blending=this.blending),this.side!==lD&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==NB&&(t.blendSrc=this.blendSrc),this.blendDst!==xB&&(t.blendDst=this.blendDst),this.blendEquation!==AD&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==an&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(t.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function D(C){let P=[];for(let s in C){let B=C[s];delete B.metadata,P.push(B)}return P}if(e){let C=D(A.textures),P=D(A.images);C.length>0&&(t.textures=C),P.length>0&&(t.images=P)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let D=e.length;t=new Array(D);for(let C=0;C!==D;++C)t[C]=e[C].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pt=class extends Yt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vD,this.combine=hn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var Et=new G,oB=new TA,qe=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=yB,this.updateRanges=[],this.gpuType=wD,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let D=0,C=this.itemSize;D<C;D++)this.array[A+D]=e.array[t+D];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)oB.fromBufferAttribute(this,e),oB.applyMatrix3(A),this.setXY(e,oB.x,oB.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)Et.fromBufferAttribute(this,e),Et.applyMatrix3(A),this.setXYZ(e,Et.x,Et.y,Et.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)Et.fromBufferAttribute(this,e),Et.applyMatrix4(A),this.setXYZ(e,Et.x,Et.y,Et.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Et.fromBufferAttribute(this,e),Et.applyNormalMatrix(A),this.setXYZ(e,Et.x,Et.y,Et.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Et.fromBufferAttribute(this,e),Et.transformDirection(A),this.setXYZ(e,Et.x,Et.y,Et.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=QD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=At(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=QD(e,this.array)),e}setX(A,e){return this.normalized&&(e=At(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=QD(e,this.array)),e}setY(A,e){return this.normalized&&(e=At(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=QD(e,this.array)),e}setZ(A,e){return this.normalized&&(e=At(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=QD(e,this.array)),e}setW(A,e){return this.normalized&&(e=At(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=At(e,this.array),t=At(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,D){return A*=this.itemSize,this.normalized&&(e=At(e,this.array),t=At(t,this.array),D=At(D,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this}setXYZW(A,e,t,D,C){return A*=this.itemSize,this.normalized&&(e=At(e,this.array),t=At(t,this.array),D=At(D,this.array),C=At(C,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=D,this.array[A+3]=C,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==yB&&(A.usage=this.usage),A}};var KP=class extends qe{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var XP=class extends qe{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var ke=class extends qe{constructor(A,e,t){super(new Float32Array(A),e,t)}},ma=0,sD=new ce,tn=new _e,xC=new G,$t=new Gt,GP=new Gt,Ot=new G,tt=class i extends LD{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ma++}),this.uuid=jD(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(Hn(A)?XP:KP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let C=new ve().getNormalMatrix(A);t.applyNormalMatrix(C),t.needsUpdate=!0}let D=this.attributes.tangent;return D!==void 0&&(D.transformDirection(A),D.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return sD.makeRotationFromQuaternion(A),this.applyMatrix4(sD),this}rotateX(A){return sD.makeRotationX(A),this.applyMatrix4(sD),this}rotateY(A){return sD.makeRotationY(A),this.applyMatrix4(sD),this}rotateZ(A){return sD.makeRotationZ(A),this.applyMatrix4(sD),this}translate(A,e,t){return sD.makeTranslation(A,e,t),this.applyMatrix4(sD),this}scale(A,e,t){return sD.makeScale(A,e,t),this.applyMatrix4(sD),this}lookAt(A){return tn.lookAt(A),tn.updateMatrix(),this.applyMatrix4(tn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xC).negate(),this.translate(xC.x,xC.y,xC.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let D=0,C=A.length;D<C;D++){let P=A[D];t.push(P.x,P.y,P.z||0)}this.setAttribute("position",new ke(t,3))}else{let t=Math.min(A.length,e.count);for(let D=0;D<t;D++){let C=A[D];e.setXYZ(D,C.x,C.y,C.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,D=e.length;t<D;t++){let C=e[t];$t.setFromBufferAttribute(C),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xt);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(A){let t=this.boundingSphere.center;if($t.setFromBufferAttribute(A),e)for(let C=0,P=e.length;C<P;C++){let s=e[C];GP.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors($t.min,GP.min),$t.expandByPoint(Ot),Ot.addVectors($t.max,GP.max),$t.expandByPoint(Ot)):($t.expandByPoint(GP.min),$t.expandByPoint(GP.max))}$t.getCenter(t);let D=0;for(let C=0,P=A.count;C<P;C++)Ot.fromBufferAttribute(A,C),D=Math.max(D,t.distanceToSquared(Ot));if(e)for(let C=0,P=e.length;C<P;C++){let s=e[C],B=this.morphTargetsRelative;for(let w=0,g=s.count;w<g;w++)Ot.fromBufferAttribute(s,w),B&&(xC.fromBufferAttribute(A,w),Ot.add(xC)),D=Math.max(D,t.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(D),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,D=e.normal,C=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*t.count),4));let P=this.getAttribute("tangent"),s=[],B=[];for(let O=0;O<t.count;O++)s[O]=new G,B[O]=new G;let w=new G,g=new G,n=new G,I=new TA,o=new TA,M=new TA,E=new G,a=new G;function r(O,j,T){w.fromBufferAttribute(t,O),g.fromBufferAttribute(t,j),n.fromBufferAttribute(t,T),I.fromBufferAttribute(C,O),o.fromBufferAttribute(C,j),M.fromBufferAttribute(C,T),g.sub(w),n.sub(w),o.sub(I),M.sub(I);let U=1/(o.x*M.y-M.x*o.y);isFinite(U)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-o.y).multiplyScalar(U),a.copy(n).multiplyScalar(o.x).addScaledVector(g,-M.x).multiplyScalar(U),s[O].add(E),s[j].add(E),s[T].add(E),B[O].add(a),B[j].add(a),B[T].add(a))}let l=this.groups;l.length===0&&(l=[{start:0,count:A.count}]);for(let O=0,j=l.length;O<j;++O){let T=l[O],U=T.start,H=T.count;for(let X=U,_=U+H;X<_;X+=3)r(A.getX(X+0),A.getX(X+1),A.getX(X+2))}let z=new G,c=new G,h=new G,u=new G;function Q(O){h.fromBufferAttribute(D,O),u.copy(h);let j=s[O];z.copy(j),z.sub(h.multiplyScalar(h.dot(j))).normalize(),c.crossVectors(u,j);let U=c.dot(B[O])<0?-1:1;P.setXYZW(O,z.x,z.y,z.z,U)}for(let O=0,j=l.length;O<j;++O){let T=l[O],U=T.start,H=T.count;for(let X=U,_=U+H;X<_;X+=3)Q(A.getX(X+0)),Q(A.getX(X+1)),Q(A.getX(X+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let I=0,o=t.count;I<o;I++)t.setXYZ(I,0,0,0);let D=new G,C=new G,P=new G,s=new G,B=new G,w=new G,g=new G,n=new G;if(A)for(let I=0,o=A.count;I<o;I+=3){let M=A.getX(I+0),E=A.getX(I+1),a=A.getX(I+2);D.fromBufferAttribute(e,M),C.fromBufferAttribute(e,E),P.fromBufferAttribute(e,a),g.subVectors(P,C),n.subVectors(D,C),g.cross(n),s.fromBufferAttribute(t,M),B.fromBufferAttribute(t,E),w.fromBufferAttribute(t,a),s.add(g),B.add(g),w.add(g),t.setXYZ(M,s.x,s.y,s.z),t.setXYZ(E,B.x,B.y,B.z),t.setXYZ(a,w.x,w.y,w.z)}else for(let I=0,o=e.count;I<o;I+=3)D.fromBufferAttribute(e,I+0),C.fromBufferAttribute(e,I+1),P.fromBufferAttribute(e,I+2),g.subVectors(P,C),n.subVectors(D,C),g.cross(n),t.setXYZ(I+0,g.x,g.y,g.z),t.setXYZ(I+1,g.x,g.y,g.z),t.setXYZ(I+2,g.x,g.y,g.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Ot.fromBufferAttribute(A,e),Ot.normalize(),A.setXYZ(e,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function A(s,B){let w=s.array,g=s.itemSize,n=s.normalized,I=new w.constructor(B.length*g),o=0,M=0;for(let E=0,a=B.length;E<a;E++){s.isInterleavedBufferAttribute?o=B[E]*s.data.stride+s.offset:o=B[E]*g;for(let r=0;r<g;r++)I[M++]=w[o++]}return new qe(I,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,t=this.index.array,D=this.attributes;for(let s in D){let B=D[s],w=A(B,t);e.setAttribute(s,w)}let C=this.morphAttributes;for(let s in C){let B=[],w=C[s];for(let g=0,n=w.length;g<n;g++){let I=w[g],o=A(I,t);B.push(o)}e.morphAttributes[s]=B}e.morphTargetsRelative=this.morphTargetsRelative;let P=this.groups;for(let s=0,B=P.length;s<B;s++){let w=P[s];e.addGroup(w.start,w.count,w.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let B=this.parameters;for(let w in B)B[w]!==void 0&&(A[w]=B[w]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let B in t){let w=t[B];A.data.attributes[B]=w.toJSON(A.data)}let D={},C=!1;for(let B in this.morphAttributes){let w=this.morphAttributes[B],g=[];for(let n=0,I=w.length;n<I;n++){let o=w[n];g.push(o.toJSON(A.data))}g.length>0&&(D[B]=g,C=!0)}C&&(A.data.morphAttributes=D,A.data.morphTargetsRelative=this.morphTargetsRelative);let P=this.groups;P.length>0&&(A.data.groups=JSON.parse(JSON.stringify(P)));let s=this.boundingSphere;return s!==null&&(A.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let D=A.attributes;for(let w in D){let g=D[w];this.setAttribute(w,g.clone(e))}let C=A.morphAttributes;for(let w in C){let g=[],n=C[w];for(let I=0,o=n.length;I<o;I++)g.push(n[I].clone(e));this.morphAttributes[w]=g}this.morphTargetsRelative=A.morphTargetsRelative;let P=A.groups;for(let w=0,g=P.length;w<g;w++){let n=P[w];this.addGroup(n.start,n.count,n.materialIndex)}let s=A.boundingBox;s!==null&&(this.boundingBox=s.clone());let B=A.boundingSphere;return B!==null&&(this.boundingSphere=B.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=new ce,Si=new Qi,rB=new Xt,mo=new G,MB=new G,aB=new G,cB=new G,Dn=new G,EB=new G,Lo=new G,zB=new G,L=class extends _e{constructor(A=new tt,e=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=D.length;C<P;C++){let s=D[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=C}}}}getVertexPosition(A,e){let t=this.geometry,D=t.attributes.position,C=t.morphAttributes.position,P=t.morphTargetsRelative;e.fromBufferAttribute(D,A);let s=this.morphTargetInfluences;if(C&&s){EB.set(0,0,0);for(let B=0,w=C.length;B<w;B++){let g=s[B],n=C[B];g!==0&&(Dn.fromBufferAttribute(n,A),P?EB.addScaledVector(Dn,g):EB.addScaledVector(Dn.sub(e),g))}e.add(EB)}return e}raycast(A,e){let t=this.geometry,D=this.material,C=this.matrixWorld;D!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),rB.copy(t.boundingSphere),rB.applyMatrix4(C),Si.copy(A.ray).recast(A.near),!(rB.containsPoint(Si.origin)===!1&&(Si.intersectSphere(rB,mo)===null||Si.origin.distanceToSquared(mo)>(A.far-A.near)**2))&&(Go.copy(C).invert(),Si.copy(A.ray).applyMatrix4(Go),!(t.boundingBox!==null&&Si.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,Si)))}_computeIntersections(A,e,t){let D,C=this.geometry,P=this.material,s=C.index,B=C.attributes.position,w=C.attributes.uv,g=C.attributes.uv1,n=C.attributes.normal,I=C.groups,o=C.drawRange;if(s!==null)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],l=Math.max(a.start,o.start),z=Math.min(s.count,Math.min(a.start+a.count,o.start+o.count));for(let c=l,h=z;c<h;c+=3){let u=s.getX(c),Q=s.getX(c+1),O=s.getX(c+2);D=TB(this,r,A,t,w,g,n,u,Q,O),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,o.start),E=Math.min(s.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let l=s.getX(a),z=s.getX(a+1),c=s.getX(a+2);D=TB(this,P,A,t,w,g,n,l,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}else if(B!==void 0)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],l=Math.max(a.start,o.start),z=Math.min(B.count,Math.min(a.start+a.count,o.start+o.count));for(let c=l,h=z;c<h;c+=3){let u=c,Q=c+1,O=c+2;D=TB(this,r,A,t,w,g,n,u,Q,O),D&&(D.faceIndex=Math.floor(c/3),D.face.materialIndex=a.materialIndex,e.push(D))}}else{let M=Math.max(0,o.start),E=Math.min(B.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let l=a,z=a+1,c=a+2;D=TB(this,P,A,t,w,g,n,l,z,c),D&&(D.faceIndex=Math.floor(a/3),e.push(D))}}}};function La(i,A,e,t,D,C,P,s){let B;if(A.side===ht?B=t.intersectTriangle(P,C,D,!0,s):B=t.intersectTriangle(D,C,P,A.side===lD,s),B===null)return null;zB.copy(s),zB.applyMatrix4(i.matrixWorld);let w=e.ray.origin.distanceTo(zB);return w<e.near||w>e.far?null:{distance:w,point:zB.clone(),object:i}}function TB(i,A,e,t,D,C,P,s,B,w){i.getVertexPosition(s,MB),i.getVertexPosition(B,aB),i.getVertexPosition(w,cB);let g=La(i,A,e,t,MB,aB,cB,Lo);if(g){let n=new G;XD.getBarycoord(Lo,MB,aB,cB,n),D&&(g.uv=XD.getInterpolatedAttribute(D,s,B,w,n,new TA)),C&&(g.uv1=XD.getInterpolatedAttribute(C,s,B,w,n,new TA)),P&&(g.normal=XD.getInterpolatedAttribute(P,s,B,w,n,new G),g.normal.dot(t.direction)>0&&g.normal.multiplyScalar(-1));let I={a:s,b:B,c:w,normal:new G,materialIndex:0};XD.getNormal(MB,aB,cB,I.normal),g.face=I,g.barycoord=n}return g}var ne=class i extends tt{constructor(A=1,e=1,t=1,D=1,C=1,P=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:D,heightSegments:C,depthSegments:P};let s=this;D=Math.floor(D),C=Math.floor(C),P=Math.floor(P);let B=[],w=[],g=[],n=[],I=0,o=0;M("z","y","x",-1,-1,t,e,A,P,C,0),M("z","y","x",1,-1,t,e,-A,P,C,1),M("x","z","y",1,1,A,t,e,D,P,2),M("x","z","y",1,-1,A,t,-e,D,P,3),M("x","y","z",1,-1,A,e,t,D,C,4),M("x","y","z",-1,-1,A,e,-t,D,C,5),this.setIndex(B),this.setAttribute("position",new ke(w,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(n,2));function M(E,a,r,l,z,c,h,u,Q,O,j){let T=c/Q,U=h/O,H=c/2,X=h/2,_=u/2,CA=Q+1,eA=O+1,nA=0,DA=0,cA=new G;for(let NA=0;NA<eA;NA++){let _A=NA*U-X;for(let re=0;re<CA;re++){let Ce=re*T-H;cA[E]=Ce*l,cA[a]=_A*z,cA[r]=_,w.push(cA.x,cA.y,cA.z),cA[E]=0,cA[a]=0,cA[r]=u>0?1:-1,g.push(cA.x,cA.y,cA.z),n.push(re/Q),n.push(1-NA/O),nA+=1}}for(let NA=0;NA<O;NA++)for(let _A=0;_A<Q;_A++){let re=I+_A+CA*NA,Ce=I+_A+CA*(NA+1),MA=I+(_A+1)+CA*(NA+1),gA=I+(_A+1)+CA*NA;B.push(re,Ce,gA),B.push(Ce,MA,gA),DA+=6}s.addGroup(o,DA,j),o+=DA,I+=nA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function IC(i){let A={};for(let e in i){A[e]={};for(let t in i[e]){let D=i[e][t];D&&(D.isColor||D.isMatrix3||D.isMatrix4||D.isVector2||D.isVector3||D.isVector4||D.isTexture||D.isQuaternion)?D.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=D.clone():Array.isArray(D)?A[e][t]=D.slice():A[e][t]=D}}return A}function bt(i){let A={};for(let e=0;e<i.length;e++){let t=IC(i[e]);for(let D in t)A[D]=t[D]}return A}function Na(i){let A=[];for(let e=0;e<i.length;e++)A.push(i[e].clone());return A}function Vn(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ne.workingColorSpace}var Ht={clone:IC,merge:bt},xa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ya=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Yt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xa,this.fragmentShader=ya,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=IC(A.uniforms),this.uniformsGroups=Na(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let D in this.uniforms){let P=this.uniforms[D].value;P&&P.isTexture?e.uniforms[D]={type:"t",value:P.toJSON(A).uuid}:P&&P.isColor?e.uniforms[D]={type:"c",value:P.getHex()}:P&&P.isVector2?e.uniforms[D]={type:"v2",value:P.toArray()}:P&&P.isVector3?e.uniforms[D]={type:"v3",value:P.toArray()}:P&&P.isVector4?e.uniforms[D]={type:"v4",value:P.toArray()}:P&&P.isMatrix3?e.uniforms[D]={type:"m3",value:P.toArray()}:P&&P.isMatrix4?e.uniforms[D]={type:"m4",value:P.toArray()}:e.uniforms[D]={value:P}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let D in this.extensions)this.extensions[D]===!0&&(t[D]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},WP=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=mD}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new G,No=new TA,xo=new TA,zt=class extends WP{constructor(A=50,e=1,t=.1,D=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=D,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=_i*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(RP*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return _i*2*Math.atan(Math.tan(RP*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-A/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-A/Ti.z)}getViewSize(A,e){return this.getViewBounds(A,No,xo),e.subVectors(xo,No)}setViewOffset(A,e,t,D,C,P){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(RP*.5*this.fov)/this.zoom,t=2*e,D=this.aspect*t,C=-.5*D,P=this.view;if(this.view!==null&&this.view.enabled){let B=P.fullWidth,w=P.fullHeight;C+=P.offsetX*D/B,e-=P.offsetY*t/w,D*=P.width/B,t*=P.height/w}let s=this.filmOffset;s!==0&&(C+=A*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(C,C+D,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yC=-90,YC=1,pB=class extends _e{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let D=new zt(yC,YC,A,e);D.layers=this.layers,this.add(D);let C=new zt(yC,YC,A,e);C.layers=this.layers,this.add(C);let P=new zt(yC,YC,A,e);P.layers=this.layers,this.add(P);let s=new zt(yC,YC,A,e);s.layers=this.layers,this.add(s);let B=new zt(yC,YC,A,e);B.layers=this.layers,this.add(B);let w=new zt(yC,YC,A,e);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,D,C,P,s,B]=e;for(let w of e)this.remove(w);if(A===mD)t.up.set(0,1,0),t.lookAt(1,0,0),D.up.set(0,1,0),D.lookAt(-1,0,0),C.up.set(0,0,-1),C.lookAt(0,1,0),P.up.set(0,0,1),P.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),B.up.set(0,1,0),B.lookAt(0,0,-1);else if(A===VP)t.up.set(0,-1,0),t.lookAt(-1,0,0),D.up.set(0,-1,0),D.lookAt(1,0,0),C.up.set(0,0,1),C.lookAt(0,1,0),P.up.set(0,0,-1),P.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),B.up.set(0,-1,0),B.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let w of e)this.add(w),w.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:D}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[C,P,s,B,w,g]=this.children,n=A.getRenderTarget(),I=A.getActiveCubeFace(),o=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,D),A.render(e,C),A.setRenderTarget(t,1,D),A.render(e,P),A.setRenderTarget(t,2,D),A.render(e,s),A.setRenderTarget(t,3,D),A.render(e,B),A.setRenderTarget(t,4,D),A.render(e,w),t.texture.generateMipmaps=E,A.setRenderTarget(t,5,D),A.render(e,g),A.setRenderTarget(n,I,o),A.xr.enabled=M,t.texture.needsPMREMUpdate=!0}},qP=class extends vt{constructor(A,e,t,D,C,P,s,B,w,g){A=A!==void 0?A:[],e=e!==void 0?e:BC,super(A,e,t,D,C,P,s,B,w,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},FB=class extends at{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},D=[t,t,t,t,t,t];this.texture=new qP(D,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pt}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},D=new ne(5,5,5),C=new Dt({name:"CubemapFromEquirect",uniforms:IC(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ht,blending:jt});C.uniforms.tEquirect.value=e;let P=new L(D,C),s=e.minFilter;return e.minFilter===uD&&(e.minFilter=pt),new pB(1,10,this).update(A,P),e.minFilter=s,P.geometry.dispose(),P.material.dispose(),this}clear(A,e,t,D){let C=A.getRenderTarget();for(let P=0;P<6;P++)A.setRenderTarget(this,P),A.clear(e,t,D);A.setRenderTarget(C)}};var _P=class i{constructor(A,e=1,t=1e3){this.isFog=!0,this.name="",this.color=new pA(A),this.near=e,this.far=t}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},JC=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vD,this.environmentIntensity=1,this.environmentRotation=new vD,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=yB,this.updateRanges=[],this.version=0,this.uuid=jD()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let D=0,C=this.stride;D<C;D++)this.array[A+D]=e.array[t+D];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jD()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rt=new G,ji=class i{constructor(A,e,t,D=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=D}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Rt.fromBufferAttribute(this,e),Rt.applyMatrix4(A),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Rt.fromBufferAttribute(this,e),Rt.applyNormalMatrix(A),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Rt.fromBufferAttribute(this,e),Rt.transformDirection(A),this.setXYZ(e,Rt.x,Rt.y,Rt.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=QD(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=At(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=At(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=At(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=At(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=QD(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=QD(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=QD(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=QD(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),t=At(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,D){return A=A*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),t=At(t,this.array),D=At(D,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this}setXYZW(A,e,t,D,C){return A=A*this.data.stride+this.offset,this.normalized&&(e=At(e,this.array),t=At(t,this.array),D=At(D,this.array),C=At(C,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=D,this.data.array[A+3]=C,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[D+C])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let D=t*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[D+C])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},AC=class extends Yt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},bC,mP=new G,RC=new G,pC=new G,FC=new TA,LP=new TA,Zr=new ce,QB=new G,NP=new G,jB=new G,yo=new TA,Cn=new TA,Yo=new TA,$P=class extends _e{constructor(A=new AC){if(super(),this.isSprite=!0,this.type="Sprite",bC===void 0){bC=new tt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new $i(e,5);bC.setIndex([0,1,2,0,2,3]),bC.setAttribute("position",new ji(t,3,0,!1)),bC.setAttribute("uv",new ji(t,2,3,!1))}this.geometry=bC,this.material=A,this.center=new TA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),RC.setFromMatrixScale(this.matrixWorld),Zr.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),pC.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&RC.multiplyScalar(-pC.z);let t=this.material.rotation,D,C;t!==0&&(C=Math.cos(t),D=Math.sin(t));let P=this.center;lB(QB.set(-.5,-.5,0),pC,P,RC,D,C),lB(NP.set(.5,-.5,0),pC,P,RC,D,C),lB(jB.set(.5,.5,0),pC,P,RC,D,C),yo.set(0,0),Cn.set(1,0),Yo.set(1,1);let s=A.ray.intersectTriangle(QB,NP,jB,!1,mP);if(s===null&&(lB(NP.set(-.5,.5,0),pC,P,RC,D,C),Cn.set(0,1),s=A.ray.intersectTriangle(QB,jB,NP,!1,mP),s===null))return;let B=A.ray.origin.distanceTo(mP);B<A.near||B>A.far||e.push({distance:B,point:mP.clone(),uv:XD.getInterpolation(mP,QB,NP,jB,yo,Cn,Yo,new TA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function lB(i,A,e,t,D,C){FC.subVectors(i,e).addScalar(.5).multiply(t),D!==void 0?(LP.x=C*FC.x-D*FC.y,LP.y=D*FC.x+C*FC.y):LP.copy(FC),i.copy(A),i.x+=LP.x,i.y+=LP.y,i.applyMatrix4(Zr)}var bo=new G,Ro=new Ke,po=new Ke,Ya=new G,Fo=new ce,vB=new G,Pn=new Xt,So=new ce,sn=new Qi,li=class extends L{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mn,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,vB),this.boundingBox.expandByPoint(vB)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xt),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,vB),this.boundingSphere.expandByPoint(vB)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,D=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pn.copy(this.boundingSphere),Pn.applyMatrix4(D),A.ray.intersectsSphere(Pn)!==!1&&(So.copy(D).invert(),sn.copy(A.ray).applyMatrix4(So),!(this.boundingBox!==null&&sn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,sn)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new Ke,e=this.geometry.attributes.skinWeight;for(let t=0,D=e.count;t<D;t++){A.fromBufferAttribute(e,t);let C=1/A.manhattanLength();C!==1/0?A.multiplyScalar(C):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Mn?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ur?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,D=this.geometry;Ro.fromBufferAttribute(D.attributes.skinIndex,A),po.fromBufferAttribute(D.attributes.skinWeight,A),bo.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let C=0;C<4;C++){let P=po.getComponent(C);if(P!==0){let s=Ro.getComponent(C);Fo.multiplyMatrices(t.bones[s].matrixWorld,t.boneInverses[s]),e.addScaledVector(Ya.copy(bo).applyMatrix4(Fo),P)}}return e.applyMatrix4(this.bindMatrixInverse)}},KC=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},$D=class extends vt{constructor(A=null,e=1,t=1,D,C,P,s,B,w=Qt,g=Qt,n,I){super(null,P,s,B,w,g,D,C,n,I),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ko=new ce,ba=new ce,As=class i{constructor(A=[],e=[]){this.uuid=jD(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,D=this.bones.length;t<D;t++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new ce;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,D=this.boneTexture;for(let C=0,P=A.length;C<P;C++){let s=A[C]?A[C].matrixWorld:ba;ko.multiplyMatrices(s,e[C]),ko.toArray(t,C*16)}D!==null&&(D.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new $D(e,A,A,kt,wD);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let D=this.bones[e];if(D.name===A)return D}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,D=A.bones.length;t<D;t++){let C=A.bones[t],P=e[C];P===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",C),P=new KC),this.bones.push(P),this.boneInverses.push(new ce().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let D=0,C=e.length;D<C;D++){let P=e[D];A.bones.push(P.uuid);let s=t[D];A.boneInverses.push(s.toArray())}return A}},vi=class extends qe{constructor(A,e,t,D=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=D}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},SC=new ce,Ho=new ce,dB=[],Vo=new Gt,Ra=new ce,xP=new L,yP=new Xt,Ft=class extends L{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let D=0;D<t;D++)this.setMatrixAt(D,Ra)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,SC),Vo.copy(A.boundingBox).applyMatrix4(SC),this.boundingBox.union(Vo)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xt),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,SC),yP.copy(A.boundingSphere).applyMatrix4(SC),this.boundingSphere.union(yP)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,D=this.morphTexture.source.data.data,C=t.length+1,P=A*C+1;for(let s=0;s<t.length;s++)t[s]=D[P+s]}raycast(A,e){let t=this.matrixWorld,D=this.count;if(xP.geometry=this.geometry,xP.material=this.material,xP.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yP.copy(this.boundingSphere),yP.applyMatrix4(t),A.ray.intersectsSphere(yP)!==!1))for(let C=0;C<D;C++){this.getMatrixAt(C,SC),Ho.multiplyMatrices(t,SC),xP.matrixWorld=Ho,xP.raycast(A,dB);for(let P=0,s=dB.length;P<s;P++){let B=dB[P];B.instanceId=C,B.object=this,e.push(B)}dB.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,D=t.length+1;this.morphTexture===null&&(this.morphTexture=new $D(new Float32Array(D*this.count),D,this.count,Ow,wD));let C=this.morphTexture.source.data.data,P=0;for(let w=0;w<t.length;w++)P+=t[w];let s=this.geometry.morphTargetsRelative?1:1-P,B=D*A;C[B]=s,C.set(t,B+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Bn=new G,pa=new G,Fa=new ve,UD=class{constructor(A=new G(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,D){return this.normal.set(A,e,t),this.constant=D,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let D=Bn.subVectors(t,e).cross(pa.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(D,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(Bn),D=this.normal.dot(t);if(D===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let C=-(A.start.dot(this.normal)+this.constant)/D;return C<0||C>1?null:e.copy(A.start).addScaledVector(t,C)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||Fa.getNormalMatrix(A),D=this.coplanarPoint(Bn).applyMatrix4(A),C=this.normal.applyMatrix3(t).normalize();return this.constant=-D.dot(C),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Xt,uB=new G,XC=class{constructor(A=new UD,e=new UD,t=new UD,D=new UD,C=new UD,P=new UD){this.planes=[A,e,t,D,C,P]}set(A,e,t,D,C,P){let s=this.planes;return s[0].copy(A),s[1].copy(e),s[2].copy(t),s[3].copy(D),s[4].copy(C),s[5].copy(P),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=mD){let t=this.planes,D=A.elements,C=D[0],P=D[1],s=D[2],B=D[3],w=D[4],g=D[5],n=D[6],I=D[7],o=D[8],M=D[9],E=D[10],a=D[11],r=D[12],l=D[13],z=D[14],c=D[15];if(t[0].setComponents(B-C,I-w,a-o,c-r).normalize(),t[1].setComponents(B+C,I+w,a+o,c+r).normalize(),t[2].setComponents(B+P,I+g,a+M,c+l).normalize(),t[3].setComponents(B-P,I-g,a-M,c-l).normalize(),t[4].setComponents(B-s,I-n,a-E,c-z).normalize(),e===mD)t[5].setComponents(B+s,I+n,a+E,c+z).normalize();else if(e===VP)t[5].setComponents(s,n,E,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),ki.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(A){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(A.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(A){let e=this.planes,t=A.center,D=-A.radius;for(let C=0;C<6;C++)if(e[C].distanceToPoint(t)<D)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let D=e[t];if(uB.x=D.normal.x>0?A.max.x:A.min.x,uB.y=D.normal.y>0?A.max.y:A.min.y,uB.z=D.normal.z>0?A.max.z:A.min.z,D.distanceToPoint(uB)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var WC=class extends Yt{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},SB=new G,kB=new G,Zo=new ce,YP=new Qi,OB=new Xt,wn=new G,Jo=new G,eC=class extends _e{constructor(A=new tt,e=new WC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[0];for(let D=1,C=e.count;D<C;D++)SB.fromBufferAttribute(e,D-1),kB.fromBufferAttribute(e,D),t[D]=t[D-1],t[D]+=SB.distanceTo(kB);A.setAttribute("lineDistance",new ke(t,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,C=A.params.Line.threshold,P=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),OB.copy(t.boundingSphere),OB.applyMatrix4(D),OB.radius+=C,A.ray.intersectsSphere(OB)===!1)return;Zo.copy(D).invert(),YP.copy(A.ray).applyMatrix4(Zo);let s=C/((this.scale.x+this.scale.y+this.scale.z)/3),B=s*s,w=this.isLineSegments?2:1,g=t.index,I=t.attributes.position;if(g!==null){let o=Math.max(0,P.start),M=Math.min(g.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=g.getX(E),l=g.getX(E+1),z=hB(this,A,YP,B,r,l);z&&e.push(z)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(o),r=hB(this,A,YP,B,E,a);r&&e.push(r)}}else{let o=Math.max(0,P.start),M=Math.min(I.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=hB(this,A,YP,B,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=hB(this,A,YP,B,M-1,o);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=D.length;C<P;C++){let s=D[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=C}}}}};function hB(i,A,e,t,D,C){let P=i.geometry.attributes.position;if(SB.fromBufferAttribute(P,D),kB.fromBufferAttribute(P,C),e.distanceSqToSegment(SB,kB,wn,Jo)>t)return;wn.applyMatrix4(i.matrixWorld);let B=A.ray.origin.distanceTo(wn);if(!(B<A.near||B>A.far))return{distance:B,point:Jo.clone().applyMatrix4(i.matrixWorld),index:D,face:null,faceIndex:null,barycoord:null,object:i}}var Ko=new G,Xo=new G,es=class extends eC{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,t=[];for(let D=0,C=e.count;D<C;D+=2)Ko.fromBufferAttribute(e,D),Xo.fromBufferAttribute(e,D+1),t[D]=D===0?0:t[D-1],t[D+1]=t[D]+Ko.distanceTo(Xo);A.setAttribute("lineDistance",new ke(t,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ts=class extends eC{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},Ai=class extends Yt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Wo=new ce,cn=new Qi,fB=new Xt,UB=new G,di=class extends _e{constructor(A=new tt,e=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,D=this.matrixWorld,C=A.params.Points.threshold,P=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),fB.copy(t.boundingSphere),fB.applyMatrix4(D),fB.radius+=C,A.ray.intersectsSphere(fB)===!1)return;Wo.copy(D).invert(),cn.copy(A.ray).applyMatrix4(Wo);let s=C/((this.scale.x+this.scale.y+this.scale.z)/3),B=s*s,w=t.index,n=t.attributes.position;if(w!==null){let I=Math.max(0,P.start),o=Math.min(w.count,P.start+P.count);for(let M=I,E=o;M<E;M++){let a=w.getX(M);UB.fromBufferAttribute(n,a),qo(UB,a,B,D,A,e,this)}}else{let I=Math.max(0,P.start),o=Math.min(n.count,P.start+P.count);for(let M=I,E=o;M<E;M++)UB.fromBufferAttribute(n,M),qo(UB,M,B,D,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let D=e[t[0]];if(D!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=D.length;C<P;C++){let s=D[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=C}}}}};function qo(i,A,e,t,D,C,P){let s=cn.distanceSqToPoint(i);if(s<e){let B=new G;cn.closestPointToPoint(i,B),B.applyMatrix4(t);let w=D.ray.origin.distanceTo(B);if(w<D.near||w>D.far)return;C.push({distance:w,distanceToRay:Math.sqrt(s),point:B,index:A,face:null,faceIndex:null,barycoord:null,object:P})}}var Oe=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}};var he=class extends vt{constructor(A,e,t,D,C,P,s,B,w){super(A,e,t,D,C,P,s,B,w),this.isCanvasTexture=!0,this.needsUpdate=!0}},tC=class extends vt{constructor(A,e,t,D,C,P,s,B,w,g=Ji){if(g!==Ji&&g!==_D)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&g===Ji&&(t=hi),t===void 0&&g===_D&&(t=Bi),super(null,D,C,P,s,B,g,t,w),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=s!==void 0?s:Qt,this.minFilter=B!==void 0?B:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},eD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let t=this.getUtoTmapping(A);return this.getPoint(t,e)}getPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return e}getSpacedPoints(A=5){let e=[];for(let t=0;t<=A;t++)e.push(this.getPointAt(t/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],t,D=this.getPoint(0),C=0;e.push(0);for(let P=1;P<=A;P++)t=this.getPoint(P/A),C+=t.distanceTo(D),e.push(C),D=t;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let t=this.getLengths(),D=0,C=t.length,P;e?P=e:P=A*t[C-1];let s=0,B=C-1,w;for(;s<=B;)if(D=Math.floor(s+(B-s)/2),w=t[D]-P,w<0)s=D+1;else if(w>0)B=D-1;else{B=D;break}if(D=B,t[D]===P)return D/(C-1);let g=t[D],I=t[D+1]-g,o=(P-g)/I;return(D+o)/(C-1)}getTangent(A,e){let D=A-1e-4,C=A+1e-4;D<0&&(D=0),C>1&&(C=1);let P=this.getPoint(D),s=this.getPoint(C),B=e||(P.isVector2?new TA:new G);return B.copy(s).sub(P).normalize(),B}getTangentAt(A,e){let t=this.getUtoTmapping(A);return this.getTangent(t,e)}computeFrenetFrames(A,e){let t=new G,D=[],C=[],P=[],s=new G,B=new ce;for(let o=0;o<=A;o++){let M=o/A;D[o]=this.getTangentAt(M,new G)}C[0]=new G,P[0]=new G;let w=Number.MAX_VALUE,g=Math.abs(D[0].x),n=Math.abs(D[0].y),I=Math.abs(D[0].z);g<=w&&(w=g,t.set(1,0,0)),n<=w&&(w=n,t.set(0,1,0)),I<=w&&t.set(0,0,1),s.crossVectors(D[0],t).normalize(),C[0].crossVectors(D[0],s),P[0].crossVectors(D[0],C[0]);for(let o=1;o<=A;o++){if(C[o]=C[o-1].clone(),P[o]=P[o-1].clone(),s.crossVectors(D[o-1],D[o]),s.length()>Number.EPSILON){s.normalize();let M=Math.acos(me(D[o-1].dot(D[o]),-1,1));C[o].applyMatrix4(B.makeRotationAxis(s,M))}P[o].crossVectors(D[o],C[o])}if(e===!0){let o=Math.acos(me(C[0].dot(C[A]),-1,1));o/=A,D[0].dot(s.crossVectors(C[0],C[A]))>0&&(o=-o);for(let M=1;M<=A;M++)C[M].applyMatrix4(B.makeRotationAxis(D[M],o*M)),P[M].crossVectors(D[M],C[M])}return{tangents:D,normals:C,binormals:P}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},qC=class extends eD{constructor(A=0,e=0,t=1,D=1,C=0,P=Math.PI*2,s=!1,B=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=t,this.yRadius=D,this.aStartAngle=C,this.aEndAngle=P,this.aClockwise=s,this.aRotation=B}getPoint(A,e=new TA){let t=e,D=Math.PI*2,C=this.aEndAngle-this.aStartAngle,P=Math.abs(C)<Number.EPSILON;for(;C<0;)C+=D;for(;C>D;)C-=D;C<Number.EPSILON&&(P?C=0:C=D),this.aClockwise===!0&&!P&&(C===D?C=-D:C=C-D);let s=this.aStartAngle+A*C,B=this.aX+this.xRadius*Math.cos(s),w=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),I=B-this.aX,o=w-this.aY;B=I*g-o*n+this.aX,w=I*n+o*g+this.aY}return t.set(B,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},HB=class extends qC{constructor(A,e,t,D,C,P){super(A,e,t,t,D,C,P),this.isArcCurve=!0,this.type="ArcCurve"}};function Zn(){let i=0,A=0,e=0,t=0;function D(C,P,s,B){i=C,A=s,e=-3*C+3*P-2*s-B,t=2*C-2*P+s+B}return{initCatmullRom:function(C,P,s,B,w){D(P,s,w*(s-C),w*(B-P))},initNonuniformCatmullRom:function(C,P,s,B,w,g,n){let I=(P-C)/w-(s-C)/(w+g)+(s-P)/g,o=(s-P)/g-(B-P)/(g+n)+(B-s)/n;I*=g,o*=g,D(P,s,I,o)},calc:function(C){let P=C*C,s=P*C;return i+A*C+e*P+t*s}}}var GB=new G,gn=new Zn,nn=new Zn,In=new Zn,VB=class extends eD{constructor(A=[],e=!1,t="centripetal",D=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=t,this.tension=D}getPoint(A,e=new G){let t=e,D=this.points,C=D.length,P=(C-(this.closed?0:1))*A,s=Math.floor(P),B=P-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/C)+1)*C:B===0&&s===C-1&&(s=C-2,B=1);let w,g;this.closed||s>0?w=D[(s-1)%C]:(GB.subVectors(D[0],D[1]).add(D[0]),w=GB);let n=D[s%C],I=D[(s+1)%C];if(this.closed||s+2<C?g=D[(s+2)%C]:(GB.subVectors(D[C-1],D[C-2]).add(D[C-1]),g=GB),this.curveType==="centripetal"||this.curveType==="chordal"){let o=this.curveType==="chordal"?.5:.25,M=Math.pow(w.distanceToSquared(n),o),E=Math.pow(n.distanceToSquared(I),o),a=Math.pow(I.distanceToSquared(g),o);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),gn.initNonuniformCatmullRom(w.x,n.x,I.x,g.x,M,E,a),nn.initNonuniformCatmullRom(w.y,n.y,I.y,g.y,M,E,a),In.initNonuniformCatmullRom(w.z,n.z,I.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(gn.initCatmullRom(w.x,n.x,I.x,g.x,this.tension),nn.initCatmullRom(w.y,n.y,I.y,g.y,this.tension),In.initCatmullRom(w.z,n.z,I.z,g.z,this.tension));return t.set(gn.calc(B),nn.calc(B),In.calc(B)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new G().fromArray(D))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function _o(i,A,e,t,D){let C=(t-A)*.5,P=(D-e)*.5,s=i*i,B=i*s;return(2*e-2*t+C+P)*B+(-3*e+3*t-2*C-P)*s+C*i+e}function Sa(i,A){let e=1-i;return e*e*A}function ka(i,A){return 2*(1-i)*i*A}function Ha(i,A){return i*i*A}function FP(i,A,e,t){return Sa(i,A)+ka(i,e)+Ha(i,t)}function Va(i,A){let e=1-i;return e*e*e*A}function Za(i,A){let e=1-i;return 3*e*e*i*A}function Ja(i,A){return 3*(1-i)*i*i*A}function Ka(i,A){return i*i*i*A}function SP(i,A,e,t,D){return Va(i,A)+Za(i,e)+Ja(i,t)+Ka(i,D)}var Ds=class extends eD{constructor(A=new TA,e=new TA,t=new TA,D=new TA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new TA){let t=e,D=this.v0,C=this.v1,P=this.v2,s=this.v3;return t.set(SP(A,D.x,C.x,P.x,s.x),SP(A,D.y,C.y,P.y,s.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},ZB=class extends eD{constructor(A=new G,e=new G,t=new G,D=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=t,this.v3=D}getPoint(A,e=new G){let t=e,D=this.v0,C=this.v1,P=this.v2,s=this.v3;return t.set(SP(A,D.x,C.x,P.x,s.x),SP(A,D.y,C.y,P.y,s.y),SP(A,D.z,C.z,P.z,s.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},is=class extends eD{constructor(A=new TA,e=new TA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new TA){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new TA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},JB=class extends eD{constructor(A=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new G){let t=e;return A===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(A).add(this.v1)),t}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Cs=class extends eD{constructor(A=new TA,e=new TA,t=new TA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new TA){let t=e,D=this.v0,C=this.v1,P=this.v2;return t.set(FP(A,D.x,C.x,P.x),FP(A,D.y,C.y,P.y)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},KB=class extends eD{constructor(A=new G,e=new G,t=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=t}getPoint(A,e=new G){let t=e,D=this.v0,C=this.v1,P=this.v2;return t.set(FP(A,D.x,C.x,P.x),FP(A,D.y,C.y,P.y),FP(A,D.z,C.z,P.z)),t}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Ps=class extends eD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new TA){let t=e,D=this.points,C=(D.length-1)*A,P=Math.floor(C),s=C-P,B=D[P===0?P:P-1],w=D[P],g=D[P>D.length-2?D.length-1:P+1],n=D[P>D.length-3?D.length-1:P+2];return t.set(_o(s,B.x,w.x,g.x,n.x),_o(s,B.y,w.y,g.y,n.y)),t}copy(A){super.copy(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(D.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,t=this.points.length;e<t;e++){let D=this.points[e];A.points.push(D.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,t=A.points.length;e<t;e++){let D=A.points[e];this.points.push(new TA().fromArray(D))}return this}},$o=Object.freeze({__proto__:null,ArcCurve:HB,CatmullRomCurve3:VB,CubicBezierCurve:Ds,CubicBezierCurve3:ZB,EllipseCurve:qC,LineCurve:is,LineCurve3:JB,QuadraticBezierCurve:Cs,QuadraticBezierCurve3:KB,SplineCurve:Ps}),XB=class extends eD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let t=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $o[t](e,A))}return this}getPoint(A,e){let t=A*this.getLength(),D=this.getCurveLengths(),C=0;for(;C<D.length;){if(D[C]>=t){let P=D[C]-t,s=this.curves[C],B=s.getLength(),w=B===0?0:1-P/B;return s.getPointAt(w,e)}C++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let t=0,D=this.curves.length;t<D;t++)e+=this.curves[t].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let t=0;t<=A;t++)e.push(this.getPoint(t/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],t;for(let D=0,C=this.curves;D<C.length;D++){let P=C[D],s=P.isEllipseCurve?A*2:P.isLineCurve||P.isLineCurve3?1:P.isSplineCurve?A*P.points.length:A,B=P.getPoints(s);for(let w=0;w<B.length;w++){let g=B[w];t&&t.equals(g)||(e.push(g),t=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(D.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,t=this.curves.length;e<t;e++){let D=this.curves[e];A.curves.push(D.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,t=A.curves.length;e<t;e++){let D=A.curves[e];this.curves.push(new $o[D.type]().fromJSON(D))}return this}},WB=class extends XB{constructor(A){super(),this.type="Path",this.currentPoint=new TA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,t=A.length;e<t;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let t=new is(this.currentPoint.clone(),new TA(A,e));return this.curves.push(t),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,t,D){let C=new Cs(this.currentPoint.clone(),new TA(A,e),new TA(t,D));return this.curves.push(C),this.currentPoint.set(t,D),this}bezierCurveTo(A,e,t,D,C,P){let s=new Ds(this.currentPoint.clone(),new TA(A,e),new TA(t,D),new TA(C,P));return this.curves.push(s),this.currentPoint.set(C,P),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),t=new Ps(e);return this.curves.push(t),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,t,D,C,P){let s=this.currentPoint.x,B=this.currentPoint.y;return this.absarc(A+s,e+B,t,D,C,P),this}absarc(A,e,t,D,C,P){return this.absellipse(A,e,t,t,D,C,P),this}ellipse(A,e,t,D,C,P,s,B){let w=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+w,e+g,t,D,C,P,s,B),this}absellipse(A,e,t,D,C,P,s,B){let w=new qC(A,e,t,D,C,P,s,B);if(this.curves.length>0){let n=w.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(w);let g=w.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},_C=class i extends tt{constructor(A=[new TA(0,-.5),new TA(.5,0),new TA(0,.5)],e=12,t=0,D=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:t,phiLength:D},e=Math.floor(e),D=me(D,0,Math.PI*2);let C=[],P=[],s=[],B=[],w=[],g=1/e,n=new G,I=new TA,o=new G,M=new G,E=new G,a=0,r=0;for(let l=0;l<=A.length-1;l++)switch(l){case 0:a=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,o.x=r*1,o.y=-a,o.z=r*0,E.copy(o),o.normalize(),B.push(o.x,o.y,o.z);break;case A.length-1:B.push(E.x,E.y,E.z);break;default:a=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,o.x=r*1,o.y=-a,o.z=r*0,M.copy(o),o.x+=E.x,o.y+=E.y,o.z+=E.z,o.normalize(),B.push(o.x,o.y,o.z),E.copy(M)}for(let l=0;l<=e;l++){let z=t+l*g*D,c=Math.sin(z),h=Math.cos(z);for(let u=0;u<=A.length-1;u++){n.x=A[u].x*c,n.y=A[u].y,n.z=A[u].x*h,P.push(n.x,n.y,n.z),I.x=l/e,I.y=u/(A.length-1),s.push(I.x,I.y);let Q=B[3*u+0]*c,O=B[3*u+1],j=B[3*u+0]*h;w.push(Q,O,j)}}for(let l=0;l<e;l++)for(let z=0;z<A.length-1;z++){let c=z+l*A.length,h=c,u=c+A.length,Q=c+A.length+1,O=c+1;C.push(h,u,O),C.push(Q,O,u)}this.setIndex(C),this.setAttribute("position",new ke(P,3)),this.setAttribute("uv",new ke(s,2)),this.setAttribute("normal",new ke(w,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},ss=class i extends _C{constructor(A=1,e=1,t=4,D=8){let C=new WB;C.absarc(0,-e/2,A,Math.PI*1.5,0),C.absarc(0,e/2,A,0,Math.PI*.5),super(C.getPoints(t),D),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:t,radialSegments:D}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},St=class i extends tt{constructor(A=1,e=32,t=0,D=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:D},e=Math.max(3,e);let C=[],P=[],s=[],B=[],w=new G,g=new TA;P.push(0,0,0),s.push(0,0,1),B.push(.5,.5);for(let n=0,I=3;n<=e;n++,I+=3){let o=t+n/e*D;w.x=A*Math.cos(o),w.y=A*Math.sin(o),P.push(w.x,w.y,w.z),s.push(0,0,1),g.x=(P[I]/A+1)/2,g.y=(P[I+1]/A+1)/2,B.push(g.x,g.y)}for(let n=1;n<=e;n++)C.push(n,n+1,0);this.setIndex(C),this.setAttribute("position",new ke(P,3)),this.setAttribute("normal",new ke(s,3)),this.setAttribute("uv",new ke(B,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},ee=class i extends tt{constructor(A=1,e=1,t=1,D=32,C=1,P=!1,s=0,B=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:D,heightSegments:C,openEnded:P,thetaStart:s,thetaLength:B};let w=this;D=Math.floor(D),C=Math.floor(C);let g=[],n=[],I=[],o=[],M=0,E=[],a=t/2,r=0;l(),P===!1&&(A>0&&z(!0),e>0&&z(!1)),this.setIndex(g),this.setAttribute("position",new ke(n,3)),this.setAttribute("normal",new ke(I,3)),this.setAttribute("uv",new ke(o,2));function l(){let c=new G,h=new G,u=0,Q=(e-A)/t;for(let O=0;O<=C;O++){let j=[],T=O/C,U=T*(e-A)+A;for(let H=0;H<=D;H++){let X=H/D,_=X*B+s,CA=Math.sin(_),eA=Math.cos(_);h.x=U*CA,h.y=-T*t+a,h.z=U*eA,n.push(h.x,h.y,h.z),c.set(CA,Q,eA).normalize(),I.push(c.x,c.y,c.z),o.push(X,1-T),j.push(M++)}E.push(j)}for(let O=0;O<D;O++)for(let j=0;j<C;j++){let T=E[j][O],U=E[j+1][O],H=E[j+1][O+1],X=E[j][O+1];(A>0||j!==0)&&(g.push(T,U,X),u+=3),(e>0||j!==C-1)&&(g.push(U,H,X),u+=3)}w.addGroup(r,u,0),r+=u}function z(c){let h=M,u=new TA,Q=new G,O=0,j=c===!0?A:e,T=c===!0?1:-1;for(let H=1;H<=D;H++)n.push(0,a*T,0),I.push(0,T,0),o.push(.5,.5),M++;let U=M;for(let H=0;H<=D;H++){let _=H/D*B+s,CA=Math.cos(_),eA=Math.sin(_);Q.x=j*eA,Q.y=a*T,Q.z=j*CA,n.push(Q.x,Q.y,Q.z),I.push(0,T,0),u.x=CA*.5+.5,u.y=eA*.5*T+.5,o.push(u.x,u.y),M++}for(let H=0;H<D;H++){let X=h+H,_=U+H;c===!0?g.push(_,_+1,X):g.push(_+1,_,X),O+=3}w.addGroup(r,O,c===!0?1:2),r+=O}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},ei=class i extends ee{constructor(A=1,e=1,t=32,D=1,C=!1,P=0,s=Math.PI*2){super(0,A,e,t,D,C,P,s),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:t,heightSegments:D,openEnded:C,thetaStart:P,thetaLength:s}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Bs=class i extends tt{constructor(A=[],e=[],t=1,D=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:t,detail:D};let C=[],P=[];s(D),w(t),g(),this.setAttribute("position",new ke(C,3)),this.setAttribute("normal",new ke(C.slice(),3)),this.setAttribute("uv",new ke(P,2)),D===0?this.computeVertexNormals():this.normalizeNormals();function s(l){let z=new G,c=new G,h=new G;for(let u=0;u<e.length;u+=3)o(e[u+0],z),o(e[u+1],c),o(e[u+2],h),B(z,c,h,l)}function B(l,z,c,h){let u=h+1,Q=[];for(let O=0;O<=u;O++){Q[O]=[];let j=l.clone().lerp(c,O/u),T=z.clone().lerp(c,O/u),U=u-O;for(let H=0;H<=U;H++)H===0&&O===u?Q[O][H]=j:Q[O][H]=j.clone().lerp(T,H/U)}for(let O=0;O<u;O++)for(let j=0;j<2*(u-O)-1;j++){let T=Math.floor(j/2);j%2===0?(I(Q[O][T+1]),I(Q[O+1][T]),I(Q[O][T])):(I(Q[O][T+1]),I(Q[O+1][T+1]),I(Q[O+1][T]))}}function w(l){let z=new G;for(let c=0;c<C.length;c+=3)z.x=C[c+0],z.y=C[c+1],z.z=C[c+2],z.normalize().multiplyScalar(l),C[c+0]=z.x,C[c+1]=z.y,C[c+2]=z.z}function g(){let l=new G;for(let z=0;z<C.length;z+=3){l.x=C[z+0],l.y=C[z+1],l.z=C[z+2];let c=a(l)/2/Math.PI+.5,h=r(l)/Math.PI+.5;P.push(c,1-h)}M(),n()}function n(){for(let l=0;l<P.length;l+=6){let z=P[l+0],c=P[l+2],h=P[l+4],u=Math.max(z,c,h),Q=Math.min(z,c,h);u>.9&&Q<.1&&(z<.2&&(P[l+0]+=1),c<.2&&(P[l+2]+=1),h<.2&&(P[l+4]+=1))}}function I(l){C.push(l.x,l.y,l.z)}function o(l,z){let c=l*3;z.x=A[c+0],z.y=A[c+1],z.z=A[c+2]}function M(){let l=new G,z=new G,c=new G,h=new G,u=new TA,Q=new TA,O=new TA;for(let j=0,T=0;j<C.length;j+=9,T+=6){l.set(C[j+0],C[j+1],C[j+2]),z.set(C[j+3],C[j+4],C[j+5]),c.set(C[j+6],C[j+7],C[j+8]),u.set(P[T+0],P[T+1]),Q.set(P[T+2],P[T+3]),O.set(P[T+4],P[T+5]),h.copy(l).add(z).add(c).divideScalar(3);let U=a(h);E(u,T+0,l,U),E(Q,T+2,z,U),E(O,T+4,c,U)}}function E(l,z,c,h){h<0&&l.x===1&&(P[z]=l.x-1),c.x===0&&c.z===0&&(P[z]=h/2/Math.PI+.5)}function a(l){return Math.atan2(l.z,-l.x)}function r(l){return Math.atan2(-l.y,Math.sqrt(l.x*l.x+l.z*l.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.vertices,A.indices,A.radius,A.details)}},ws=class i extends Bs{constructor(A=1,e=0){let t=(1+Math.sqrt(5))/2,D=1/t,C=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-D,-t,0,-D,t,0,D,-t,0,D,t,-D,-t,0,-D,t,0,D,-t,0,D,t,0,-t,0,-D,t,0,-D,-t,0,D,t,0,D],P=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(C,P,A,e),this.type="DodecahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}};var gs=class i extends Bs{constructor(A=1,e=0){let t=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],D=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(t,D,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},JA=class i extends tt{constructor(A=1,e=1,t=1,D=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:D};let C=A/2,P=e/2,s=Math.floor(t),B=Math.floor(D),w=s+1,g=B+1,n=A/s,I=e/B,o=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let l=r*I-P;for(let z=0;z<w;z++){let c=z*n-C;M.push(c,-l,0),E.push(0,0,1),a.push(z/s),a.push(1-r/B)}}for(let r=0;r<B;r++)for(let l=0;l<s;l++){let z=l+w*r,c=l+w*(r+1),h=l+1+w*(r+1),u=l+1+w*r;o.push(z,c,u),o.push(c,h,u)}this.setIndex(o),this.setAttribute("position",new ke(M,3)),this.setAttribute("normal",new ke(E,3)),this.setAttribute("uv",new ke(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}};var ye=class i extends tt{constructor(A=1,e=32,t=16,D=0,C=Math.PI*2,P=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:D,phiLength:C,thetaStart:P,thetaLength:s},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let B=Math.min(P+s,Math.PI),w=0,g=[],n=new G,I=new G,o=[],M=[],E=[],a=[];for(let r=0;r<=t;r++){let l=[],z=r/t,c=0;r===0&&P===0?c=.5/e:r===t&&B===Math.PI&&(c=-.5/e);for(let h=0;h<=e;h++){let u=h/e;n.x=-A*Math.cos(D+u*C)*Math.sin(P+z*s),n.y=A*Math.cos(P+z*s),n.z=A*Math.sin(D+u*C)*Math.sin(P+z*s),M.push(n.x,n.y,n.z),I.copy(n).normalize(),E.push(I.x,I.y,I.z),a.push(u+c,1-z),l.push(w++)}g.push(l)}for(let r=0;r<t;r++)for(let l=0;l<e;l++){let z=g[r][l+1],c=g[r][l],h=g[r+1][l],u=g[r+1][l+1];(r!==0||P>0)&&o.push(z,c,u),(r!==t-1||B<Math.PI)&&o.push(c,h,u)}this.setIndex(o),this.setAttribute("position",new ke(M,3)),this.setAttribute("normal",new ke(E,3)),this.setAttribute("uv",new ke(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var DC=class i extends tt{constructor(A=1,e=.4,t=12,D=48,C=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:t,tubularSegments:D,arc:C},t=Math.floor(t),D=Math.floor(D);let P=[],s=[],B=[],w=[],g=new G,n=new G,I=new G;for(let o=0;o<=t;o++)for(let M=0;M<=D;M++){let E=M/D*C,a=o/t*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),s.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),I.subVectors(n,g).normalize(),B.push(I.x,I.y,I.z),w.push(M/D),w.push(o/t)}for(let o=1;o<=t;o++)for(let M=1;M<=D;M++){let E=(D+1)*o+M-1,a=(D+1)*(o-1)+M-1,r=(D+1)*(o-1)+M,l=(D+1)*o+M;P.push(E,a,l),P.push(a,r,l)}this.setIndex(P),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(B,3)),this.setAttribute("uv",new ke(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var ns=class extends Dt{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},x=class extends Yt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ig,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vD,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},st=class extends x{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new TA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var Is=class extends Yt{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ig,this.normalScale=new TA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var qB=class extends Yt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},_B=class extends Yt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function mB(i,A,e){return!i||!e&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Xa(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wa(i){function A(D,C){return i[D]-i[C]}let e=i.length,t=new Array(e);for(let D=0;D!==e;++D)t[D]=D;return t.sort(A),t}function Ar(i,A,e){let t=i.length,D=new i.constructor(t);for(let C=0,P=0;P!==t;++C){let s=e[C]*A;for(let B=0;B!==A;++B)D[P++]=i[s+B]}return D}function Jr(i,A,e,t){let D=1,C=i[0];for(;C!==void 0&&C[t]===void 0;)C=i[D++];if(C===void 0)return;let P=C[t];if(P!==void 0)if(Array.isArray(P))do P=C[t],P!==void 0&&(A.push(C.time),e.push.apply(e,P)),C=i[D++];while(C!==void 0);else if(P.toArray!==void 0)do P=C[t],P!==void 0&&(A.push(C.time),P.toArray(e,e.length)),C=i[D++];while(C!==void 0);else do P=C[t],P!==void 0&&(A.push(C.time),e.push(P)),C=i[D++];while(C!==void 0)}var ti=class{constructor(A,e,t,D){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=D!==void 0?D:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,D=e[t],C=e[t-1];A:{e:{let P;t:{D:if(!(A<D)){for(let s=t+2;;){if(D===void 0){if(A<C)break D;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===s)break;if(C=D,D=e[++t],A<D)break e}P=e.length;break t}if(!(A>=C)){let s=e[1];A<s&&(t=2,C=s);for(let B=t-2;;){if(C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===B)break;if(D=C,C=e[--t-1],A>=C)break e}P=t,t=0;break t}break A}for(;t<P;){let s=t+P>>>1;A<e[s]?P=s:t=s+1}if(D=e[t],C=e[t-1],C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(D===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,C,D)}return this.interpolate_(t,C,A,D)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,D=this.valueSize,C=A*D;for(let P=0;P!==D;++P)e[P]=t[C+P];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$B=class extends ti{constructor(A,e,t,D){super(A,e,t,D),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vi,endingEnd:Vi}}intervalChanged_(A,e,t){let D=this.parameterPositions,C=A-2,P=A+1,s=D[C],B=D[P];if(s===void 0)switch(this.getSettings_().endingStart){case Zi:C=A,s=2*e-t;break;case kP:C=D.length-2,s=e+D[C]-D[C+1];break;default:C=A,s=t}if(B===void 0)switch(this.getSettings_().endingEnd){case Zi:P=A,B=2*t-e;break;case kP:P=1,B=t+D[1]-D[0];break;default:P=A-1,B=e}let w=(t-e)*.5,g=this.valueSize;this._weightPrev=w/(e-s),this._weightNext=w/(B-t),this._offsetPrev=C*g,this._offsetNext=P*g}interpolate_(A,e,t,D){let C=this.resultBuffer,P=this.sampleValues,s=this.valueSize,B=A*s,w=B-s,g=this._offsetPrev,n=this._offsetNext,I=this._weightPrev,o=this._weightNext,M=(t-e)/(D-e),E=M*M,a=E*M,r=-I*a+2*I*E-I*M,l=(1+I)*a+(-1.5-2*I)*E+(-.5+I)*M+1,z=(-1-o)*a+(1.5+o)*E+.5*M,c=o*a-o*E;for(let h=0;h!==s;++h)C[h]=r*P[g+h]+l*P[w+h]+z*P[B+h]+c*P[n+h];return C}},os=class extends ti{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let C=this.resultBuffer,P=this.sampleValues,s=this.valueSize,B=A*s,w=B-s,g=(t-e)/(D-e),n=1-g;for(let I=0;I!==s;++I)C[I]=P[w+I]*n+P[B+I]*g;return C}},Aw=class extends ti{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A){return this.copySampleValue_(A-1)}},tD=class{constructor(A,e,t,D){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=mB(e,this.TimeBufferType),this.values=mB(t,this.ValueBufferType),this.setInterpolation(D||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:mB(A.times,Array),values:mB(A.values,Array)};let D=A.getInterpolation();D!==A.DefaultInterpolation&&(t.interpolation=D)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new Aw(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new os(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new $B(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case Wi:e=this.InterpolantFactoryMethodDiscrete;break;case qi:e=this.InterpolantFactoryMethodLinear;break;case LB:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wi;case this.InterpolantFactoryMethodLinear:return qi;case this.InterpolantFactoryMethodSmooth:return LB}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,D=e.length;t!==D;++t)e[t]*=A}return this}trim(A,e){let t=this.times,D=t.length,C=0,P=D-1;for(;C!==D&&t[C]<A;)++C;for(;P!==-1&&t[P]>e;)--P;if(++P,C!==0||P!==D){C>=P&&(P=Math.max(P,1),C=P-1);let s=this.getValueSize();this.times=t.slice(C,P),this.values=this.values.slice(C*s,P*s)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,D=this.values,C=t.length;C===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let P=null;for(let s=0;s!==C;s++){let B=t[s];if(typeof B=="number"&&isNaN(B)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,B),A=!1;break}if(P!==null&&P>B){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,B,P),A=!1;break}P=B}if(D!==void 0&&Xa(D))for(let s=0,B=D.length;s!==B;++s){let w=D[s];if(isNaN(w)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,w),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),D=this.getInterpolation()===LB,C=A.length-1,P=1;for(let s=1;s<C;++s){let B=!1,w=A[s],g=A[s+1];if(w!==g&&(s!==1||w!==A[0]))if(D)B=!0;else{let n=s*t,I=n-t,o=n+t;for(let M=0;M!==t;++M){let E=e[n+M];if(E!==e[I+M]||E!==e[o+M]){B=!0;break}}}if(B){if(s!==P){A[P]=A[s];let n=s*t,I=P*t;for(let o=0;o!==t;++o)e[I+o]=e[n+o]}++P}}if(C>0){A[P]=A[C];for(let s=C*t,B=P*t,w=0;w!==t;++w)e[B+w]=e[s+w];++P}return P!==A.length?(this.times=A.slice(0,P),this.values=e.slice(0,P*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,D=new t(this.name,A,e);return D.createInterpolant=this.createInterpolant,D}};tD.prototype.TimeBufferType=Float32Array;tD.prototype.ValueBufferType=Float32Array;tD.prototype.DefaultInterpolation=qi;var Di=class extends tD{constructor(A,e,t){super(A,e,t)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Wi;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends tD{};rs.prototype.ValueTypeName="color";var ND=class extends tD{};ND.prototype.ValueTypeName="number";var ew=class extends ti{constructor(A,e,t,D){super(A,e,t,D)}interpolate_(A,e,t,D){let C=this.resultBuffer,P=this.sampleValues,s=this.valueSize,B=(t-e)/(D-e),w=A*s;for(let g=w+s;w!==g;w+=4)Tt.slerpFlat(C,0,P,w-s,P,w,B);return C}},DD=class extends tD{InterpolantFactoryMethodLinear(A){return new ew(this.times,this.values,this.getValueSize(),A)}};DD.prototype.ValueTypeName="quaternion";DD.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends tD{constructor(A,e,t){super(A,e,t)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Wi;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var dD=class extends tD{};dD.prototype.ValueTypeName="vector";var xD=class{constructor(A="",e=-1,t=[],D=Dg){this.name=A,this.tracks=t,this.duration=e,this.blendMode=D,this.uuid=jD(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],t=A.tracks,D=1/(A.fps||1);for(let P=0,s=t.length;P!==s;++P)e.push(_a(t[P]).scale(D));let C=new this(A.name,A.duration,e,A.blendMode);return C.uuid=A.uuid,C}static toJSON(A){let e=[],t=A.tracks,D={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let C=0,P=t.length;C!==P;++C)e.push(tD.toJSON(t[C]));return D}static CreateFromMorphTargetSequence(A,e,t,D){let C=e.length,P=[];for(let s=0;s<C;s++){let B=[],w=[];B.push((s+C-1)%C,s,(s+1)%C),w.push(0,1,0);let g=Wa(B);B=Ar(B,1,g),w=Ar(w,1,g),!D&&B[0]===0&&(B.push(C),w.push(w[0])),P.push(new ND(".morphTargetInfluences["+e[s].name+"]",B,w).scale(1/t))}return new this(A,-1,P)}static findByName(A,e){let t=A;if(!Array.isArray(A)){let D=A;t=D.geometry&&D.geometry.animations||D.animations}for(let D=0;D<t.length;D++)if(t[D].name===e)return t[D];return null}static CreateClipsFromMorphTargetSequences(A,e,t){let D={},C=/^([\w-]*?)([\d]+)$/;for(let s=0,B=A.length;s<B;s++){let w=A[s],g=w.name.match(C);if(g&&g.length>1){let n=g[1],I=D[n];I||(D[n]=I=[]),I.push(w)}}let P=[];for(let s in D)P.push(this.CreateFromMorphTargetSequence(s,D[s],e,t));return P}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let t=function(n,I,o,M,E){if(o.length!==0){let a=[],r=[];Jr(o,a,r,M),a.length!==0&&E.push(new n(I,a,r))}},D=[],C=A.name||"default",P=A.fps||30,s=A.blendMode,B=A.length||-1,w=A.hierarchy||[];for(let n=0;n<w.length;n++){let I=w[n].keys;if(!(!I||I.length===0))if(I[0].morphTargets){let o={},M;for(M=0;M<I.length;M++)if(I[M].morphTargets)for(let E=0;E<I[M].morphTargets.length;E++)o[I[M].morphTargets[E]]=-1;for(let E in o){let a=[],r=[];for(let l=0;l!==I[M].morphTargets.length;++l){let z=I[M];a.push(z.time),r.push(z.morphTarget===E?1:0)}D.push(new ND(".morphTargetInfluence["+E+"]",a,r))}B=o.length*P}else{let o=".bones["+e[n].name+"]";t(dD,o+".position",I,"pos",D),t(DD,o+".quaternion",I,"rot",D),t(dD,o+".scale",I,"scl",D)}}return D.length===0?null:new this(C,B,D,s)}resetDuration(){let A=this.tracks,e=0;for(let t=0,D=A.length;t!==D;++t){let C=this.tracks[t];e=Math.max(e,C.times[C.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function qa(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ND;case"vector":case"vector2":case"vector3":case"vector4":return dD;case"color":return rs;case"quaternion":return DD;case"bool":case"boolean":return Di;case"string":return ii}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _a(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=qa(i.type);if(i.times===void 0){let e=[],t=[];Jr(i.keys,e,t,"value"),i.times=e,i.values=t}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var WD={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tw=class{constructor(A,e,t){let D=this,C=!1,P=0,s=0,B,w=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(g){s++,C===!1&&D.onStart!==void 0&&D.onStart(g,P,s),C=!0},this.itemEnd=function(g){P++,D.onProgress!==void 0&&D.onProgress(g,P,s),P===s&&(C=!1,D.onLoad!==void 0&&D.onLoad())},this.itemError=function(g){D.onError!==void 0&&D.onError(g)},this.resolveURL=function(g){return B?B(g):g},this.setURLModifier=function(g){return B=g,this},this.addHandler=function(g,n){return w.push(g,n),this},this.removeHandler=function(g){let n=w.indexOf(g);return n!==-1&&w.splice(n,2),this},this.getHandler=function(g){for(let n=0,I=w.length;n<I;n+=2){let o=w[n],M=w[n+1];if(o.global&&(o.lastIndex=0),o.test(g))return M}return null}}},Kr=new tw,yD=class{constructor(A){this.manager=A!==void 0?A:Kr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(D,C){t.load(A,D,e,C)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};yD.DEFAULT_MATERIAL_NAME="__DEFAULT";var KD={},En=class extends Error{constructor(A,e){super(A),this.response=e}},$C=class extends yD{constructor(A){super(A)}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=WD.get(A);if(C!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(C),this.manager.itemEnd(A)},0),C;if(KD[A]!==void 0){KD[A].push({onLoad:e,onProgress:t,onError:D});return}KD[A]=[],KD[A].push({onLoad:e,onProgress:t,onError:D});let P=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,B=this.responseType;fetch(P).then(w=>{if(w.status===200||w.status===0){if(w.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||w.body===void 0||w.body.getReader===void 0)return w;let g=KD[A],n=w.body.getReader(),I=w.headers.get("X-File-Size")||w.headers.get("Content-Length"),o=I?parseInt(I):0,M=o!==0,E=0,a=new ReadableStream({start(r){l();function l(){n.read().then(({done:z,value:c})=>{if(z)r.close();else{E+=c.byteLength;let h=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:o});for(let u=0,Q=g.length;u<Q;u++){let O=g[u];O.onProgress&&O.onProgress(h)}r.enqueue(c),l()}},z=>{r.error(z)})}}});return new Response(a)}else throw new En(`fetch for "${w.url}" responded with ${w.status}: ${w.statusText}`,w)}).then(w=>{switch(B){case"arraybuffer":return w.arrayBuffer();case"blob":return w.blob();case"document":return w.text().then(g=>new DOMParser().parseFromString(g,s));case"json":return w.json();default:if(s===void 0)return w.text();{let n=/charset="?([^;"\s]*)"?/i.exec(s),I=n&&n[1]?n[1].toLowerCase():void 0,o=new TextDecoder(I);return w.arrayBuffer().then(M=>o.decode(M))}}}).then(w=>{WD.add(A,w);let g=KD[A];delete KD[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onLoad&&o.onLoad(w)}}).catch(w=>{let g=KD[A];if(g===void 0)throw this.manager.itemError(A),w;delete KD[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onError&&o.onError(w)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var Dw=class extends yD{constructor(A){super(A)}load(A,e,t,D){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=WD.get(A);if(P!==void 0)return C.manager.itemStart(A),setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P;let s=VC("img");function B(){g(),WD.add(A,this),e&&e(this),C.manager.itemEnd(A)}function w(n){g(),D&&D(n),C.manager.itemError(A),C.manager.itemEnd(A)}function g(){s.removeEventListener("load",B,!1),s.removeEventListener("error",w,!1)}return s.addEventListener("load",B,!1),s.addEventListener("error",w,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),C.manager.itemStart(A),s.src=A,s}};var Ms=class extends yD{constructor(A){super(A)}load(A,e,t,D){let C=new vt,P=new Dw(this.manager);return P.setCrossOrigin(this.crossOrigin),P.setPath(this.path),P.load(A,function(s){C.image=s,C.needsUpdate=!0,e!==void 0&&e(C)},t,D),C}},iC=class extends _e{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},as=class extends iC{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},on=new ce,er=new G,tr=new G,cs=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new TA(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new XC,this._frameExtents=new TA(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;er.setFromMatrixPosition(A.matrixWorld),e.position.copy(er),tr.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(tr),e.updateMatrixWorld(),on.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(on),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(on)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},zn=class extends cs{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,t=_i*2*A.angle*this.focus,D=this.mapSize.width/this.mapSize.height,C=A.distance||e.far;(t!==e.fov||D!==e.aspect||C!==e.far)&&(e.fov=t,e.aspect=D,e.far=C,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},Es=class extends iC{constructor(A,e,t=0,D=Math.PI/3,C=0,P=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=t,this.angle=D,this.penumbra=C,this.decay=P,this.map=null,this.shadow=new zn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},Dr=new ce,bP=new G,rn=new G,Tn=class extends cs{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new TA(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(A,e=0){let t=this.camera,D=this.matrix,C=A.distance||t.far;C!==t.far&&(t.far=C,t.updateProjectionMatrix()),bP.setFromMatrixPosition(A.matrixWorld),t.position.copy(bP),rn.copy(t.position),rn.add(this._cubeDirections[e]),t.up.copy(this._cubeUps[e]),t.lookAt(rn),t.updateMatrixWorld(),D.makeTranslation(-bP.x,-bP.y,-bP.z),Dr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dr)}},Mt=class extends iC{constructor(A,e,t=0,D=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=t,this.decay=D,this.shadow=new Tn}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},Ci=class extends WP{constructor(A=-1,e=1,t=1,D=-1,C=.1,P=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=D,this.near=C,this.far=P,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,D,C,P){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=D,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,D=(this.top+this.bottom)/2,C=t-A,P=t+A,s=D+e,B=D-e;if(this.view!==null&&this.view.enabled){let w=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;C+=w*this.view.offsetX,P=C+w*this.view.width,s-=g*this.view.offsetY,B=s-g*this.view.height}this.projectionMatrix.makeOrthographic(C,P,s,B,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qn=class extends cs{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},CC=class extends iC{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Qn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Pi=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let t=0,D=A.length;t<D;t++)e+=String.fromCharCode(A[t]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var zs=class extends yD{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,t,D){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=WD.get(A);if(P!==void 0){if(C.manager.itemStart(A),P.then){P.then(w=>{e&&e(w),C.manager.itemEnd(A)}).catch(w=>{D&&D(w)});return}return setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let B=fetch(A,s).then(function(w){return w.blob()}).then(function(w){return createImageBitmap(w,Object.assign(C.options,{colorSpaceConversion:"none"}))}).then(function(w){return WD.add(A,w),e&&e(w),C.manager.itemEnd(A),w}).catch(function(w){D&&D(w),WD.remove(A),C.manager.itemError(A),C.manager.itemEnd(A)});WD.add(A,B),C.manager.itemStart(A)}};var iw=class extends zt{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},PC=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ir(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ir();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function ir(){return performance.now()}var Cw=class{constructor(A,e,t){this.binding=A,this.valueSize=t;let D,C,P;switch(e){case"quaternion":D=this._slerp,C=this._slerpAdditive,P=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(t*6),this._workIndex=5;break;case"string":case"bool":D=this._select,C=this._select,P=this._setAdditiveIdentityOther,this.buffer=new Array(t*5);break;default:D=this._lerp,C=this._lerpAdditive,P=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(t*5)}this._mixBufferRegion=D,this._mixBufferRegionAdditive=C,this._setIdentity=P,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let t=this.buffer,D=this.valueSize,C=A*D+D,P=this.cumulativeWeight;if(P===0){for(let s=0;s!==D;++s)t[C+s]=t[s];P=e}else{P+=e;let s=e/P;this._mixBufferRegion(t,C,0,s,D)}this.cumulativeWeight=P}accumulateAdditive(A){let e=this.buffer,t=this.valueSize,D=t*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,D,0,A,t),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,t=this.buffer,D=A*e+e,C=this.cumulativeWeight,P=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,C<1){let B=e*this._origIndex;this._mixBufferRegion(t,D,B,1-C,e)}P>0&&this._mixBufferRegionAdditive(t,D,this._addIndex*e,1,e);for(let B=e,w=e+e;B!==w;++B)if(t[B]!==t[B+e]){s.setValue(t,D);break}}saveOriginalState(){let A=this.binding,e=this.buffer,t=this.valueSize,D=t*this._origIndex;A.getValue(e,D);for(let C=t,P=D;C!==P;++C)e[C]=e[D+C%t];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let t=A;t<e;t++)this.buffer[t]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let t=0;t<this.valueSize;t++)this.buffer[e+t]=this.buffer[A+t]}_select(A,e,t,D,C){if(D>=.5)for(let P=0;P!==C;++P)A[e+P]=A[t+P]}_slerp(A,e,t,D){Tt.slerpFlat(A,e,A,e,A,t,D)}_slerpAdditive(A,e,t,D,C){let P=this._workIndex*C;Tt.multiplyQuaternionsFlat(A,P,A,e,A,t),Tt.slerpFlat(A,e,A,e,A,P,D)}_lerp(A,e,t,D,C){let P=1-D;for(let s=0;s!==C;++s){let B=e+s;A[B]=A[B]*P+A[t+s]*D}}_lerpAdditive(A,e,t,D,C){for(let P=0;P!==C;++P){let s=e+P;A[s]=A[s]+A[t+P]*D}}},Jn="\\[\\]\\.:\\/",$a=new RegExp("["+Jn+"]","g"),Kn="[^"+Jn+"]",Ac="[^"+Jn.replace("\\.","")+"]",ec=/((?:WC+[\/:])*)/.source.replace("WC",Kn),tc=/(WCOD+)?/.source.replace("WCOD",Ac),Dc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kn),ic=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kn),Cc=new RegExp("^"+ec+tc+Dc+ic+"$"),Pc=["material","materials","bones","map"],jn=class{constructor(A,e,t){let D=t||et.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,D)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,D=this._bindings[t];D!==void 0&&D.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let D=this._targetGroup.nCachedObjects_,C=t.length;D!==C;++D)t[D].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},et=class i{constructor(A,e,t){this.path=e,this.parsedPath=t||i.parseTrackName(e),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new i.Composite(A,e,t):new i(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace($a,"")}static parseTrackName(A){let e=Cc.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},D=t.nodeName&&t.nodeName.lastIndexOf(".");if(D!==void 0&&D!==-1){let C=t.nodeName.substring(D+1);Pc.indexOf(C)!==-1&&(t.nodeName=t.nodeName.substring(0,D),t.objectName=C)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(C){for(let P=0;P<C.length;P++){let s=C[P];if(s.name===e||s.uuid===e)return s;let B=t(s.children);if(B)return B}return null},D=t(A.children);if(D)return D}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let D=0,C=t.length;D!==C;++D)A[e++]=t[D]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let D=0,C=t.length;D!==C;++D)t[D]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,C=t.length;D!==C;++D)t[D]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let D=0,C=t.length;D!==C;++D)t[D]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,D=e.propertyName,C=e.propertyIndex;if(A||(A=i.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let w=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===w){w=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(w!==void 0){if(A[w]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[w]}}let P=A[D];if(P===void 0){let w=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+w+"."+D+" but it wasn't found.",A);return}let s=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let B=this.BindingType.Direct;if(C!==void 0){if(D==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[C]!==void 0&&(C=A.morphTargetDictionary[C])}B=this.BindingType.ArrayElement,this.resolvedProperty=P,this.propertyIndex=C}else P.fromArray!==void 0&&P.toArray!==void 0?(B=this.BindingType.HasFromToArray,this.resolvedProperty=P):Array.isArray(P)?(B=this.BindingType.EntireArray,this.resolvedProperty=P):this.propertyName=D;this.getValue=this.GetterByBindingType[B],this.setValue=this.SetterByBindingTypeAndVersioning[B][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=jn;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pw=class{constructor(A,e,t=null,D=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=t,this.blendMode=D;let C=e.tracks,P=C.length,s=new Array(P),B={endingStart:Vi,endingEnd:Vi};for(let w=0;w!==P;++w){let g=C[w].createInterpolant(null);s[w]=g,g.settings=B}this._interpolantSettings=B,this._interpolants=s,this._propertyBindings=new Array(P),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=hr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,t){if(A.fadeOut(e),this.fadeIn(e),t){let D=this._clip.duration,C=A._clip.duration,P=C/D,s=D/C;A.warp(1,P,e),this.warp(s,1,e)}return this}crossFadeTo(A,e,t){return A.crossFadeFrom(this,e,t)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,t){let D=this._mixer,C=D.time,P=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=D._lendControlInterpolant(),this._timeScaleInterpolant=s);let B=s.parameterPositions,w=s.sampleValues;return B[0]=C,B[1]=C+t,w[0]=A/P,w[1]=e/P,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,t,D){if(!this.enabled){this._updateWeight(A);return}let C=this._startTime;if(C!==null){let B=(A-C)*t;B<0||t===0?e=0:(this._startTime=null,e=t*B)}e*=this._updateTimeScale(A);let P=this._updateTime(e),s=this._updateWeight(A);if(s>0){let B=this._interpolants,w=this._propertyBindings;switch(this.blendMode){case Ur:for(let g=0,n=B.length;g!==n;++g)B[g].evaluate(P),w[g].accumulateAdditive(s);break;case Dg:default:for(let g=0,n=B.length;g!==n;++g)B[g].evaluate(P),w[g].accumulate(D,s)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let t=this._weightInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopFading(),D===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let t=this._timeScaleInterpolant;if(t!==null){let D=t.evaluate(A)[0];e*=D,A>t.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,t=this.loop,D=this.time+A,C=this._loopCount,P=t===fr;if(A===0)return C===-1?D:P&&(C&1)===1?e-D:D;if(t===Or){C===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(D>=e)D=e;else if(D<0)D=0;else{this.time=D;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(C===-1&&(A>=0?(C=0,this._setEndings(!0,this.repetitions===0,P)):this._setEndings(this.repetitions===0,!0,P)),D>=e||D<0){let s=Math.floor(D/e);D-=e*s,C+=Math.abs(s);let B=this.repetitions-C;if(B<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,D=A>0?e:0,this.time=D,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(B===1){let w=A<0;this._setEndings(w,!w,P)}else this._setEndings(!1,!1,P);this._loopCount=C,this.time=D,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=D;if(P&&(C&1)===1)return e-D}return D}_setEndings(A,e,t){let D=this._interpolantSettings;t?(D.endingStart=Zi,D.endingEnd=Zi):(A?D.endingStart=this.zeroSlopeAtStart?Zi:Vi:D.endingStart=kP,e?D.endingEnd=this.zeroSlopeAtEnd?Zi:Vi:D.endingEnd=kP)}_scheduleFading(A,e,t){let D=this._mixer,C=D.time,P=this._weightInterpolant;P===null&&(P=D._lendControlInterpolant(),this._weightInterpolant=P);let s=P.parameterPositions,B=P.sampleValues;return s[0]=C,B[0]=e,s[1]=C+A,B[1]=t,this}},sc=new Float32Array(1),ui=class extends LD{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let t=A._localRoot||this._root,D=A._clip.tracks,C=D.length,P=A._propertyBindings,s=A._interpolants,B=t.uuid,w=this._bindingsByRootAndName,g=w[B];g===void 0&&(g={},w[B]=g);for(let n=0;n!==C;++n){let I=D[n],o=I.name,M=g[o];if(M!==void 0)++M.referenceCount,P[n]=M;else{if(M=P[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,B,o));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new Cw(et.create(t,o,E),I.ValueTypeName,I.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,B,o),P[n]=M}s[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let t=(A._localRoot||this._root).uuid,D=A._clip.uuid,C=this._actionsByClip[D];this._bindAction(A,C&&C.knownActions[0]),this._addInactiveAction(A,D,t)}let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let C=e[t];C.useCount++===0&&(this._lendBinding(C),C.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let C=e[t];--C.useCount===0&&(C.restoreOriginalState(),this._takeBackBinding(C))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,t){let D=this._actions,C=this._actionsByClip,P=C[e];if(P===void 0)P={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,C[e]=P;else{let s=P.knownActions;A._byClipCacheIndex=s.length,s.push(A)}A._cacheIndex=D.length,D.push(A),P.actionByRoot[t]=A}_removeInactiveAction(A){let e=this._actions,t=e[e.length-1],D=A._cacheIndex;t._cacheIndex=D,e[D]=t,e.pop(),A._cacheIndex=null;let C=A._clip.uuid,P=this._actionsByClip,s=P[C],B=s.knownActions,w=B[B.length-1],g=A._byClipCacheIndex;w._byClipCacheIndex=g,B[g]=w,B.pop(),A._byClipCacheIndex=null;let n=s.actionByRoot,I=(A._localRoot||this._root).uuid;delete n[I],B.length===0&&delete P[C],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let t=0,D=e.length;t!==D;++t){let C=e[t];--C.referenceCount===0&&this._removeInactiveBinding(C)}}_lendAction(A){let e=this._actions,t=A._cacheIndex,D=this._nActiveActions++,C=e[D];A._cacheIndex=D,e[D]=A,C._cacheIndex=t,e[t]=C}_takeBackAction(A){let e=this._actions,t=A._cacheIndex,D=--this._nActiveActions,C=e[D];A._cacheIndex=D,e[D]=A,C._cacheIndex=t,e[t]=C}_addInactiveBinding(A,e,t){let D=this._bindingsByRootAndName,C=this._bindings,P=D[e];P===void 0&&(P={},D[e]=P),P[t]=A,A._cacheIndex=C.length,C.push(A)}_removeInactiveBinding(A){let e=this._bindings,t=A.binding,D=t.rootNode.uuid,C=t.path,P=this._bindingsByRootAndName,s=P[D],B=e[e.length-1],w=A._cacheIndex;B._cacheIndex=w,e[w]=B,e.pop(),delete s[C],Object.keys(s).length===0&&delete P[D]}_lendBinding(A){let e=this._bindings,t=A._cacheIndex,D=this._nActiveBindings++,C=e[D];A._cacheIndex=D,e[D]=A,C._cacheIndex=t,e[t]=C}_takeBackBinding(A){let e=this._bindings,t=A._cacheIndex,D=--this._nActiveBindings,C=e[D];A._cacheIndex=D,e[D]=A,C._cacheIndex=t,e[t]=C}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,t=A[e];return t===void 0&&(t=new os(new Float32Array(2),new Float32Array(2),1,sc),t.__cacheIndex=e,A[e]=t),t}_takeBackControlInterpolant(A){let e=this._controlInterpolants,t=A.__cacheIndex,D=--this._nActiveControlInterpolants,C=e[D];A.__cacheIndex=D,e[D]=A,C.__cacheIndex=t,e[t]=C}clipAction(A,e,t){let D=e||this._root,C=D.uuid,P=typeof A=="string"?xD.findByName(D,A):A,s=P!==null?P.uuid:A,B=this._actionsByClip[s],w=null;if(t===void 0&&(P!==null?t=P.blendMode:t=Dg),B!==void 0){let n=B.actionByRoot[C];if(n!==void 0&&n.blendMode===t)return n;w=B.knownActions[0],P===null&&(P=w._clip)}if(P===null)return null;let g=new Pw(this,P,e,t);return this._bindAction(g,w),this._addInactiveAction(g,s,C),g}existingAction(A,e){let t=e||this._root,D=t.uuid,C=typeof A=="string"?xD.findByName(t,A):A,P=C?C.uuid:A,s=this._actionsByClip[P];return s!==void 0&&s.actionByRoot[D]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let t=e-1;t>=0;--t)A[t].stop();return this}update(A){A*=this.timeScale;let e=this._actions,t=this._nActiveActions,D=this.time+=A,C=Math.sign(A),P=this._accuIndex^=1;for(let w=0;w!==t;++w)e[w]._update(D,A,C,P);let s=this._bindings,B=this._nActiveBindings;for(let w=0;w!==B;++w)s[w].apply(P);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,t=A.uuid,D=this._actionsByClip,C=D[t];if(C!==void 0){let P=C.knownActions;for(let s=0,B=P.length;s!==B;++s){let w=P[s];this._deactivateAction(w);let g=w._cacheIndex,n=e[e.length-1];w._cacheIndex=null,w._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(w)}delete D[t]}}uncacheRoot(A){let e=A.uuid,t=this._actionsByClip;for(let P in t){let s=t[P].actionByRoot,B=s[e];B!==void 0&&(this._deactivateAction(B),this._removeInactiveAction(B))}let D=this._bindingsByRootAndName,C=D[e];if(C!==void 0)for(let P in C){let s=C[P];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(A,e){let t=this.existingAction(A,e);t!==null&&(this._deactivateAction(t),this._removeInactiveAction(t))}};var Cr=new ce,Ts=class{constructor(A,e,t=0,D=1/0){this.ray=new Qi(A,e),this.near=t,this.far=D,this.camera=null,this.layers=new ZC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return Cr.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cr),this}intersectObject(A,e=!0,t=[]){return ln(A,this,t,e),t.sort(Pr),t}intersectObjects(A,e=!0,t=[]){for(let D=0,C=A.length;D<C;D++)ln(A[D],this,t,e);return t.sort(Pr),t}};function Pr(i,A){return i.distance-A.distance}function ln(i,A,e,t){let D=!0;if(i.layers.test(A.layers)&&i.raycast(A,e)===!1&&(D=!1),D===!0&&t===!0){let C=i.children;for(let P=0,s=C.length;P<s;P++)ln(C[P],A,e,!0)}}function Xn(i,A,e,t){let D=Bc(t);switch(e){case Ln:return i*A;case xn:return i*A;case yn:return i*A*2;case Ow:return i*A/D.components*D.byteLength;case hw:return i*A/D.components*D.byteLength;case Yn:return i*A*2/D.components*D.byteLength;case fw:return i*A*2/D.components*D.byteLength;case Nn:return i*A*3/D.components*D.byteLength;case kt:return i*A*4/D.components*D.byteLength;case Uw:return i*A*4/D.components*D.byteLength;case vs:case ds:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case us:case Os:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case mw:case Nw:return Math.max(i,16)*Math.max(A,8)/4;case Gw:case Lw:return Math.max(i,8)*Math.max(A,8)/2;case xw:case yw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case Yw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case bw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Rw:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case pw:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case Fw:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case Sw:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case kw:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case Hw:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case Vw:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case Zw:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case Jw:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case Kw:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case Xw:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case Ww:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case qw:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case hs:case _w:case $w:return Math.ceil(i/4)*Math.ceil(A/4)*16;case bn:case Ag:return Math.ceil(i/4)*Math.ceil(A/4)*8;case eg:case tg:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bc(i){switch(i){case BD:case Un:return{byteLength:1,components:1};case tP:case Gn:case mt:return{byteLength:2,components:1};case dw:case uw:return{byteLength:2,components:4};case hi:case vw:case wD:return{byteLength:4,components:1};case mn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function EM(){let i=null,A=!1,e=null,t=null;function D(C,P){e(C,P),t=i.requestAnimationFrame(D)}return{start:function(){A!==!0&&e!==null&&(t=i.requestAnimationFrame(D),A=!0)},stop:function(){i.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(C){e=C},setContext:function(C){i=C}}}function nc(i){let A=new WeakMap;function e(s,B){let w=s.array,g=s.usage,n=w.byteLength,I=i.createBuffer();i.bindBuffer(B,I),i.bufferData(B,w,g),s.onUploadCallback();let o;if(w instanceof Float32Array)o=i.FLOAT;else if(w instanceof Uint16Array)s.isFloat16BufferAttribute?o=i.HALF_FLOAT:o=i.UNSIGNED_SHORT;else if(w instanceof Int16Array)o=i.SHORT;else if(w instanceof Uint32Array)o=i.UNSIGNED_INT;else if(w instanceof Int32Array)o=i.INT;else if(w instanceof Int8Array)o=i.BYTE;else if(w instanceof Uint8Array)o=i.UNSIGNED_BYTE;else if(w instanceof Uint8ClampedArray)o=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+w);return{buffer:I,type:o,bytesPerElement:w.BYTES_PER_ELEMENT,version:s.version,size:n}}function t(s,B,w){let g=B.array,n=B.updateRanges;if(i.bindBuffer(w,s),n.length===0)i.bufferSubData(w,0,g);else{n.sort((o,M)=>o.start-M.start);let I=0;for(let o=1;o<n.length;o++){let M=n[I],E=n[o];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++I,n[I]=E)}n.length=I+1;for(let o=0,M=n.length;o<M;o++){let E=n[o];i.bufferSubData(w,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}B.clearUpdateRanges()}B.onUploadCallback()}function D(s){return s.isInterleavedBufferAttribute&&(s=s.data),A.get(s)}function C(s){s.isInterleavedBufferAttribute&&(s=s.data);let B=A.get(s);B&&(i.deleteBuffer(B.buffer),A.delete(s))}function P(s,B){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let g=A.get(s);(!g||g.version<s.version)&&A.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let w=A.get(s);if(w===void 0)A.set(s,e(s,B));else if(w.version<s.version){if(w.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(w.buffer,s,B),w.version=s.version}}return{get:D,remove:C,update:P}}var Ic=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oc=`#ifdef USE_ALPHAHASH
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
#endif`,rc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ac=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ec=`#ifdef USE_AOMAP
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
#endif`,zc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tc=`#ifdef USE_BATCHING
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
#endif`,Qc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dc=`#ifdef USE_IRIDESCENCE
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
#endif`,uc=`#ifdef USE_BUMPMAP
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
#endif`,Oc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xc=`#define PI 3.141592653589793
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
} // validated`,yc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yc=`vec3 transformedNormal = objectNormal;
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
#endif`,bc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sc="gl_FragColor = linearToOutputTexel( gl_FragColor );",kc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hc=`#ifdef USE_ENVMAP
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
#endif`,Vc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kc=`#ifdef USE_ENVMAP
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
#endif`,Xc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_c=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$c=`#ifdef USE_GRADIENTMAP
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
}`,AE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,DE=`uniform bool receiveShadow;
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
#endif`,iE=`#ifdef USE_ENVMAP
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
#endif`,CE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wE=`PhysicalMaterial material;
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
#endif`,gE=`struct PhysicalMaterial {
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
}`,nE=`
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
#endif`,IE=`#if defined( RE_IndirectDiffuse )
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
#endif`,oE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ME=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,QE=`#if defined( USE_POINTS_UV )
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
#endif`,jE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,OE=`#ifdef USE_MORPHTARGETS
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
#endif`,hE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,UE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,NE=`#ifdef USE_NORMALMAP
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
#endif`,xE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,FE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WE=`float getShadowMask() {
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
}`,qE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_E=`#ifdef USE_SKINNING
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
#endif`,$E=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Az=`#ifdef USE_SKINNING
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
#endif`,ez=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tz=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dz=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iz=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cz=`#ifdef USE_TRANSMISSION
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
#endif`,Pz=`#ifdef USE_TRANSMISSION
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
#endif`,sz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gz=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,Iz=`uniform sampler2D t2D;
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
}`,oz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rz=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,az=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cz=`#include <common>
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
}`,Ez=`#if DEPTH_PACKING == 3200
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
}`,zz=`#define DISTANCE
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
}`,Tz=`#define DISTANCE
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
}`,Qz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jz=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lz=`uniform float scale;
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
}`,vz=`uniform vec3 diffuse;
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
}`,dz=`#include <common>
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
}`,uz=`uniform vec3 diffuse;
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
}`,Oz=`#define LAMBERT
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
}`,hz=`#define LAMBERT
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
}`,fz=`#define MATCAP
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
}`,Uz=`#define MATCAP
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
}`,Gz=`#define NORMAL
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
}`,mz=`#define NORMAL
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
}`,Lz=`#define PHONG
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
}`,Nz=`#define PHONG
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
}`,xz=`#define STANDARD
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
}`,yz=`#define STANDARD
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
}`,Yz=`#define TOON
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
}`,bz=`#define TOON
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
}`,Rz=`uniform float size;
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
}`,pz=`uniform vec3 diffuse;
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
}`,Fz=`#include <common>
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
}`,Sz=`uniform vec3 color;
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
}`,kz=`uniform float rotation;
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
}`,Hz=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Ic,alphahash_pars_fragment:oc,alphamap_fragment:rc,alphamap_pars_fragment:Mc,alphatest_fragment:ac,alphatest_pars_fragment:cc,aomap_fragment:Ec,aomap_pars_fragment:zc,batching_pars_vertex:Tc,batching_vertex:Qc,begin_vertex:jc,beginnormal_vertex:lc,bsdfs:vc,iridescence_fragment:dc,bumpmap_pars_fragment:uc,clipping_planes_fragment:Oc,clipping_planes_pars_fragment:hc,clipping_planes_pars_vertex:fc,clipping_planes_vertex:Uc,color_fragment:Gc,color_pars_fragment:mc,color_pars_vertex:Lc,color_vertex:Nc,common:xc,cube_uv_reflection_fragment:yc,defaultnormal_vertex:Yc,displacementmap_pars_vertex:bc,displacementmap_vertex:Rc,emissivemap_fragment:pc,emissivemap_pars_fragment:Fc,colorspace_fragment:Sc,colorspace_pars_fragment:kc,envmap_fragment:Hc,envmap_common_pars_fragment:Vc,envmap_pars_fragment:Zc,envmap_pars_vertex:Jc,envmap_physical_pars_fragment:iE,envmap_vertex:Kc,fog_vertex:Xc,fog_pars_vertex:Wc,fog_fragment:qc,fog_pars_fragment:_c,gradientmap_pars_fragment:$c,lightmap_pars_fragment:AE,lights_lambert_fragment:eE,lights_lambert_pars_fragment:tE,lights_pars_begin:DE,lights_toon_fragment:CE,lights_toon_pars_fragment:PE,lights_phong_fragment:sE,lights_phong_pars_fragment:BE,lights_physical_fragment:wE,lights_physical_pars_fragment:gE,lights_fragment_begin:nE,lights_fragment_maps:IE,lights_fragment_end:oE,logdepthbuf_fragment:rE,logdepthbuf_pars_fragment:ME,logdepthbuf_pars_vertex:aE,logdepthbuf_vertex:cE,map_fragment:EE,map_pars_fragment:zE,map_particle_fragment:TE,map_particle_pars_fragment:QE,metalnessmap_fragment:jE,metalnessmap_pars_fragment:lE,morphinstance_vertex:vE,morphcolor_vertex:dE,morphnormal_vertex:uE,morphtarget_pars_vertex:OE,morphtarget_vertex:hE,normal_fragment_begin:fE,normal_fragment_maps:UE,normal_pars_fragment:GE,normal_pars_vertex:mE,normal_vertex:LE,normalmap_pars_fragment:NE,clearcoat_normal_fragment_begin:xE,clearcoat_normal_fragment_maps:yE,clearcoat_pars_fragment:YE,iridescence_pars_fragment:bE,opaque_fragment:RE,packing:pE,premultiplied_alpha_fragment:FE,project_vertex:SE,dithering_fragment:kE,dithering_pars_fragment:HE,roughnessmap_fragment:VE,roughnessmap_pars_fragment:ZE,shadowmap_pars_fragment:JE,shadowmap_pars_vertex:KE,shadowmap_vertex:XE,shadowmask_pars_fragment:WE,skinbase_vertex:qE,skinning_pars_vertex:_E,skinning_vertex:$E,skinnormal_vertex:Az,specularmap_fragment:ez,specularmap_pars_fragment:tz,tonemapping_fragment:Dz,tonemapping_pars_fragment:iz,transmission_fragment:Cz,transmission_pars_fragment:Pz,uv_pars_fragment:sz,uv_pars_vertex:Bz,uv_vertex:wz,worldpos_vertex:gz,background_vert:nz,background_frag:Iz,backgroundCube_vert:oz,backgroundCube_frag:rz,cube_vert:Mz,cube_frag:az,depth_vert:cz,depth_frag:Ez,distanceRGBA_vert:zz,distanceRGBA_frag:Tz,equirect_vert:Qz,equirect_frag:jz,linedashed_vert:lz,linedashed_frag:vz,meshbasic_vert:dz,meshbasic_frag:uz,meshlambert_vert:Oz,meshlambert_frag:hz,meshmatcap_vert:fz,meshmatcap_frag:Uz,meshnormal_vert:Gz,meshnormal_frag:mz,meshphong_vert:Lz,meshphong_frag:Nz,meshphysical_vert:xz,meshphysical_frag:yz,meshtoon_vert:Yz,meshtoon_frag:bz,points_vert:Rz,points_frag:pz,shadow_vert:Fz,shadow_frag:Sz,sprite_vert:kz,sprite_frag:Hz},kA={common:{diffuse:{value:new pA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new TA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new pA(16777215)},opacity:{value:1},center:{value:new TA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},bD={basic:{uniforms:bt([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:bt([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,kA.lights,{emissive:{value:new pA(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:bt([kA.common,kA.specularmap,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,kA.lights,{emissive:{value:new pA(0)},specular:{value:new pA(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:bt([kA.common,kA.envmap,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.roughnessmap,kA.metalnessmap,kA.fog,kA.lights,{emissive:{value:new pA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:bt([kA.common,kA.aomap,kA.lightmap,kA.emissivemap,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.gradientmap,kA.fog,kA.lights,{emissive:{value:new pA(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:bt([kA.common,kA.bumpmap,kA.normalmap,kA.displacementmap,kA.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:bt([kA.points,kA.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:bt([kA.common,kA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:bt([kA.common,kA.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:bt([kA.common,kA.bumpmap,kA.normalmap,kA.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:bt([kA.sprite,kA.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:bt([kA.common,kA.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:bt([kA.lights,kA.fog,{color:{value:new pA(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};bD.physical={uniforms:bt([bD.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new TA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new pA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new TA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new pA(0)},specularColor:{value:new pA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new TA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var Cg={r:0,b:0,g:0},oC=new vD,Vz=new ce;function Zz(i,A,e,t,D,C,P){let s=new pA(0),B=C===!0?0:1,w,g,n=null,I=0,o=null;function M(z){let c=z.isScene===!0?z.background:null;return c&&c.isTexture&&(c=(z.backgroundBlurriness>0?e:A).get(c)),c}function E(z){let c=!1,h=M(z);h===null?r(s,B):h&&h.isColor&&(r(h,1),c=!0);let u=i.xr.getEnvironmentBlendMode();u==="additive"?t.buffers.color.setClear(0,0,0,1,P):u==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,P),(i.autoClear||c)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function a(z,c){let h=M(c);h&&(h.isCubeTexture||h.mapping===ls)?(g===void 0&&(g=new L(new ne(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:IC(bD.backgroundCube.uniforms),vertexShader:bD.backgroundCube.vertexShader,fragmentShader:bD.backgroundCube.fragmentShader,side:ht,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(u,Q,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),D.update(g)),oC.copy(c.backgroundRotation),oC.x*=-1,oC.y*=-1,oC.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(oC.y*=-1,oC.z*=-1),g.material.uniforms.envMap.value=h,g.material.uniforms.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Vz.makeRotationFromEuler(oC)),g.material.toneMapped=Ne.getTransfer(h.colorSpace)!==We,(n!==h||I!==h.version||o!==i.toneMapping)&&(g.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):h&&h.isTexture&&(w===void 0&&(w=new L(new JA(2,2),new Dt({name:"BackgroundMaterial",uniforms:IC(bD.background.uniforms),vertexShader:bD.background.vertexShader,fragmentShader:bD.background.fragmentShader,side:lD,depthTest:!1,depthWrite:!1,fog:!1})),w.geometry.deleteAttribute("normal"),Object.defineProperty(w.material,"map",{get:function(){return this.uniforms.t2D.value}}),D.update(w)),w.material.uniforms.t2D.value=h,w.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,w.material.toneMapped=Ne.getTransfer(h.colorSpace)!==We,h.matrixAutoUpdate===!0&&h.updateMatrix(),w.material.uniforms.uvTransform.value.copy(h.matrix),(n!==h||I!==h.version||o!==i.toneMapping)&&(w.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),w.layers.enableAll(),z.unshift(w,w.geometry,w.material,0,0,null))}function r(z,c){z.getRGB(Cg,Vn(i)),t.buffers.color.setClear(Cg.r,Cg.g,Cg.b,c,P)}function l(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),w!==void 0&&(w.geometry.dispose(),w.material.dispose())}return{getClearColor:function(){return s},setClearColor:function(z,c=1){s.set(z),B=c,r(s,B)},getClearAlpha:function(){return B},setClearAlpha:function(z){B=z,r(s,B)},render:E,addToRenderList:a,dispose:l}}function Jz(i,A){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),t={},D=I(null),C=D,P=!1;function s(T,U,H,X,_){let CA=!1,eA=n(X,H,U);C!==eA&&(C=eA,w(C.object)),CA=o(T,X,H,_),CA&&M(T,X,H,_),_!==null&&A.update(_,i.ELEMENT_ARRAY_BUFFER),(CA||P)&&(P=!1,c(T,U,H,X),_!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(_).buffer))}function B(){return i.createVertexArray()}function w(T){return i.bindVertexArray(T)}function g(T){return i.deleteVertexArray(T)}function n(T,U,H){let X=H.wireframe===!0,_=t[T.id];_===void 0&&(_={},t[T.id]=_);let CA=_[U.id];CA===void 0&&(CA={},_[U.id]=CA);let eA=CA[X];return eA===void 0&&(eA=I(B()),CA[X]=eA),eA}function I(T){let U=[],H=[],X=[];for(let _=0;_<e;_++)U[_]=0,H[_]=0,X[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:X,object:T,attributes:{},index:null}}function o(T,U,H,X){let _=C.attributes,CA=U.attributes,eA=0,nA=H.getAttributes();for(let DA in nA)if(nA[DA].location>=0){let NA=_[DA],_A=CA[DA];if(_A===void 0&&(DA==="instanceMatrix"&&T.instanceMatrix&&(_A=T.instanceMatrix),DA==="instanceColor"&&T.instanceColor&&(_A=T.instanceColor)),NA===void 0||NA.attribute!==_A||_A&&NA.data!==_A.data)return!0;eA++}return C.attributesNum!==eA||C.index!==X}function M(T,U,H,X){let _={},CA=U.attributes,eA=0,nA=H.getAttributes();for(let DA in nA)if(nA[DA].location>=0){let NA=CA[DA];NA===void 0&&(DA==="instanceMatrix"&&T.instanceMatrix&&(NA=T.instanceMatrix),DA==="instanceColor"&&T.instanceColor&&(NA=T.instanceColor));let _A={};_A.attribute=NA,NA&&NA.data&&(_A.data=NA.data),_[DA]=_A,eA++}C.attributes=_,C.attributesNum=eA,C.index=X}function E(){let T=C.newAttributes;for(let U=0,H=T.length;U<H;U++)T[U]=0}function a(T){r(T,0)}function r(T,U){let H=C.newAttributes,X=C.enabledAttributes,_=C.attributeDivisors;H[T]=1,X[T]===0&&(i.enableVertexAttribArray(T),X[T]=1),_[T]!==U&&(i.vertexAttribDivisor(T,U),_[T]=U)}function l(){let T=C.newAttributes,U=C.enabledAttributes;for(let H=0,X=U.length;H<X;H++)U[H]!==T[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function z(T,U,H,X,_,CA,eA){eA===!0?i.vertexAttribIPointer(T,U,H,_,CA):i.vertexAttribPointer(T,U,H,X,_,CA)}function c(T,U,H,X){E();let _=X.attributes,CA=H.getAttributes(),eA=U.defaultAttributeValues;for(let nA in CA){let DA=CA[nA];if(DA.location>=0){let cA=_[nA];if(cA===void 0&&(nA==="instanceMatrix"&&T.instanceMatrix&&(cA=T.instanceMatrix),nA==="instanceColor"&&T.instanceColor&&(cA=T.instanceColor)),cA!==void 0){let NA=cA.normalized,_A=cA.itemSize,re=A.get(cA);if(re===void 0)continue;let Ce=re.buffer,MA=re.type,gA=re.bytesPerElement,xA=MA===i.INT||MA===i.UNSIGNED_INT||cA.gpuType===vw;if(cA.isInterleavedBufferAttribute){let vA=cA.data,FA=vA.stride,Pe=cA.offset;if(vA.isInstancedInterleavedBuffer){for(let HA=0;HA<DA.locationSize;HA++)r(DA.location+HA,vA.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vA.meshPerAttribute*vA.count)}else for(let HA=0;HA<DA.locationSize;HA++)a(DA.location+HA);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let HA=0;HA<DA.locationSize;HA++)z(DA.location+HA,_A/DA.locationSize,MA,NA,FA*gA,(Pe+_A/DA.locationSize*HA)*gA,xA)}else{if(cA.isInstancedBufferAttribute){for(let vA=0;vA<DA.locationSize;vA++)r(DA.location+vA,cA.meshPerAttribute);T.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=cA.meshPerAttribute*cA.count)}else for(let vA=0;vA<DA.locationSize;vA++)a(DA.location+vA);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let vA=0;vA<DA.locationSize;vA++)z(DA.location+vA,_A/DA.locationSize,MA,NA,_A*gA,_A/DA.locationSize*vA*gA,xA)}}else if(eA!==void 0){let NA=eA[nA];if(NA!==void 0)switch(NA.length){case 2:i.vertexAttrib2fv(DA.location,NA);break;case 3:i.vertexAttrib3fv(DA.location,NA);break;case 4:i.vertexAttrib4fv(DA.location,NA);break;default:i.vertexAttrib1fv(DA.location,NA)}}}}l()}function h(){O();for(let T in t){let U=t[T];for(let H in U){let X=U[H];for(let _ in X)g(X[_].object),delete X[_];delete U[H]}delete t[T]}}function u(T){if(t[T.id]===void 0)return;let U=t[T.id];for(let H in U){let X=U[H];for(let _ in X)g(X[_].object),delete X[_];delete U[H]}delete t[T.id]}function Q(T){for(let U in t){let H=t[U];if(H[T.id]===void 0)continue;let X=H[T.id];for(let _ in X)g(X[_].object),delete X[_];delete H[T.id]}}function O(){j(),P=!0,C!==D&&(C=D,w(C.object))}function j(){D.geometry=null,D.program=null,D.wireframe=!1}return{setup:s,reset:O,resetDefaultState:j,dispose:h,releaseStatesOfGeometry:u,releaseStatesOfProgram:Q,initAttributes:E,enableAttribute:a,disableUnusedAttributes:l}}function Kz(i,A,e){let t;function D(w){t=w}function C(w,g){i.drawArrays(t,w,g),e.update(g,t,1)}function P(w,g,n){n!==0&&(i.drawArraysInstanced(t,w,g,n),e.update(g,t,n))}function s(w,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,w,0,g,0,n);let o=0;for(let M=0;M<n;M++)o+=g[M];e.update(o,t,1)}function B(w,g,n,I){if(n===0)return;let o=A.get("WEBGL_multi_draw");if(o===null)for(let M=0;M<w.length;M++)P(w[M],g[M],I[M]);else{o.multiDrawArraysInstancedWEBGL(t,w,0,g,0,I,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*I[E];e.update(M,t,1)}}this.setMode=D,this.render=C,this.renderInstances=P,this.renderMultiDraw=s,this.renderMultiDrawInstances=B}function Xz(i,A,e,t){let D;function C(){if(D!==void 0)return D;if(A.has("EXT_texture_filter_anisotropic")===!0){let Q=A.get("EXT_texture_filter_anisotropic");D=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else D=0;return D}function P(Q){return!(Q!==kt&&t.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(Q){let O=Q===mt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(Q!==BD&&t.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==wD&&!O)}function B(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=e.precision!==void 0?e.precision:"highp",g=B(w);g!==w&&(console.warn("THREE.WebGLRenderer:",w,"not supported, using",g,"instead."),w=g);let n=e.logarithmicDepthBuffer===!0,I=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),o=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),a=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),l=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),h=M>0,u=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:C,getMaxPrecision:B,textureFormatReadable:P,textureTypeReadable:s,precision:w,logarithmicDepthBuffer:n,reverseDepthBuffer:I,maxTextures:o,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:l,maxVaryings:z,maxFragmentUniforms:c,vertexTextures:h,maxSamples:u}}function Wz(i){let A=this,e=null,t=0,D=!1,C=!1,P=new UD,s=new ve,B={value:null,needsUpdate:!1};this.uniform=B,this.numPlanes=0,this.numIntersection=0,this.init=function(n,I){let o=n.length!==0||I||t!==0||D;return D=I,t=n.length,o},this.beginShadows=function(){C=!0,g(null)},this.endShadows=function(){C=!1},this.setGlobalState=function(n,I){e=g(n,I,0)},this.setState=function(n,I,o){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=i.get(n);if(!D||M===null||M.length===0||C&&!a)C?g(null):w();else{let l=C?0:t,z=l*4,c=r.clippingState||null;B.value=c,c=g(M,I,z,o);for(let h=0;h!==z;++h)c[h]=e[h];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=l}};function w(){B.value!==e&&(B.value=e,B.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function g(n,I,o,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=B.value,M!==!0||a===null){let r=o+E*4,l=I.matrixWorldInverse;s.getNormalMatrix(l),(a===null||a.length<r)&&(a=new Float32Array(r));for(let z=0,c=o;z!==E;++z,c+=4)P.copy(n[z]).applyMatrix4(l,s),P.normal.toArray(a,c),a[c+3]=P.constant}B.value=a,B.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function qz(i){let A=new WeakMap;function e(P,s){return s===Qw?P.mapping=BC:s===jw&&(P.mapping=wC),P}function t(P){if(P&&P.isTexture){let s=P.mapping;if(s===Qw||s===jw)if(A.has(P)){let B=A.get(P).texture;return e(B,P.mapping)}else{let B=P.image;if(B&&B.height>0){let w=new FB(B.height);return w.fromEquirectangularTexture(i,P),A.set(P,w),P.addEventListener("dispose",D),e(w.texture,P.mapping)}else return null}}return P}function D(P){let s=P.target;s.removeEventListener("dispose",D);let B=A.get(s);B!==void 0&&(A.delete(s),B.dispose())}function C(){A=new WeakMap}return{get:t,dispose:C}}var CP=4,Xr=[.125,.215,.35,.446,.526,.582],aC=20,Wn=new Ci,Wr=new pA,qn=null,_n=0,$n=0,AI=!1,MC=(1+Math.sqrt(5))/2,iP=1/MC,qr=[new G(-MC,iP,0),new G(MC,iP,0),new G(-iP,0,MC),new G(iP,0,MC),new G(0,MC,-iP),new G(0,MC,iP),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],sP=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,D=100){qn=this._renderer.getRenderTarget(),_n=this._renderer.getActiveCubeFace(),$n=this._renderer.getActiveMipmapLevel(),AI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let C=this._allocateTargets();return C.depthBuffer=!0,this._sceneToCubeUV(A,t,D,C),e>0&&this._blur(C,0,0,e),this._applyPMREM(C),this._cleanup(C),C}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=AM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$r(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(qn,_n,$n),this._renderer.xr.enabled=AI,A.scissorTest=!1,Pg(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===BC||A.mapping===wC?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),qn=this._renderer.getRenderTarget(),_n=this._renderer.getActiveCubeFace(),$n=this._renderer.getActiveMipmapLevel(),AI=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:pt,minFilter:pt,generateMipmaps:!1,type:mt,format:kt,colorSpace:Ut,depthBuffer:!1},D=_r(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_r(A,e,t);let{_lodMax:C}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_z(C)),this._blurMaterial=$z(C,A,e)}return D}_compileMaterial(A){let e=new L(this._lodPlanes[0],A);this._renderer.compile(e,Wn)}_sceneToCubeUV(A,e,t,D){let s=new zt(90,1,e,t),B=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,I=g.toneMapping;g.getClearColor(Wr),g.toneMapping=si,g.autoClear=!1;let o=new Pt({name:"PMREM.Background",side:ht,depthWrite:!1,depthTest:!1}),M=new L(new ne,o),E=!1,a=A.background;a?a.isColor&&(o.color.copy(a),A.background=null,E=!0):(o.color.copy(Wr),E=!0);for(let r=0;r<6;r++){let l=r%3;l===0?(s.up.set(0,B[r],0),s.lookAt(w[r],0,0)):l===1?(s.up.set(0,0,B[r]),s.lookAt(0,w[r],0)):(s.up.set(0,B[r],0),s.lookAt(0,0,w[r]));let z=this._cubeSize;Pg(D,l*z,r>2?z:0,z,z),g.setRenderTarget(D),E&&g.render(M,s),g.render(A,s)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=I,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let t=this._renderer,D=A.mapping===BC||A.mapping===wC;D?(this._cubemapMaterial===null&&(this._cubemapMaterial=AM()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$r());let C=D?this._cubemapMaterial:this._equirectMaterial,P=new L(this._lodPlanes[0],C),s=C.uniforms;s.envMap.value=A;let B=this._cubeSize;Pg(e,0,0,3*B,2*B),t.setRenderTarget(e),t.render(P,Wn)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let D=this._lodPlanes.length;for(let C=1;C<D;C++){let P=Math.sqrt(this._sigmas[C]*this._sigmas[C]-this._sigmas[C-1]*this._sigmas[C-1]),s=qr[(D-C-1)%qr.length];this._blur(A,C-1,C,P,s)}e.autoClear=t}_blur(A,e,t,D,C){let P=this._pingPongRenderTarget;this._halfBlur(A,P,e,t,D,"latitudinal",C),this._halfBlur(P,A,t,t,D,"longitudinal",C)}_halfBlur(A,e,t,D,C,P,s){let B=this._renderer,w=this._blurMaterial;P!=="latitudinal"&&P!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new L(this._lodPlanes[D],w),I=w.uniforms,o=this._sizeLods[t]-1,M=isFinite(C)?Math.PI/(2*o):2*Math.PI/(2*aC-1),E=C/M,a=isFinite(C)?1+Math.floor(g*E):aC;a>aC&&console.warn(`sigmaRadians, ${C}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${aC}`);let r=[],l=0;for(let Q=0;Q<aC;++Q){let O=Q/E,j=Math.exp(-O*O/2);r.push(j),Q===0?l+=j:Q<a&&(l+=2*j)}for(let Q=0;Q<r.length;Q++)r[Q]=r[Q]/l;I.envMap.value=A.texture,I.samples.value=a,I.weights.value=r,I.latitudinal.value=P==="latitudinal",s&&(I.poleAxis.value=s);let{_lodMax:z}=this;I.dTheta.value=M,I.mipInt.value=z-t;let c=this._sizeLods[D],h=3*c*(D>z-CP?D-z+CP:0),u=4*(this._cubeSize-c);Pg(e,h,u,3*c,2*c),B.setRenderTarget(e),B.render(n,Wn)}};function _z(i){let A=[],e=[],t=[],D=i,C=i-CP+1+Xr.length;for(let P=0;P<C;P++){let s=Math.pow(2,D);e.push(s);let B=1/s;P>i-CP?B=Xr[P-i+CP-1]:P===0&&(B=0),t.push(B);let w=1/(s-2),g=-w,n=1+w,I=[g,g,n,g,n,n,g,g,n,n,g,n],o=6,M=6,E=3,a=2,r=1,l=new Float32Array(E*M*o),z=new Float32Array(a*M*o),c=new Float32Array(r*M*o);for(let u=0;u<o;u++){let Q=u%3*2/3-1,O=u>2?0:-1,j=[Q,O,0,Q+2/3,O,0,Q+2/3,O+1,0,Q,O,0,Q+2/3,O+1,0,Q,O+1,0];l.set(j,E*M*u),z.set(I,a*M*u);let T=[u,u,u,u,u,u];c.set(T,r*M*u)}let h=new tt;h.setAttribute("position",new qe(l,E)),h.setAttribute("uv",new qe(z,a)),h.setAttribute("faceIndex",new qe(c,r)),A.push(h),D>CP&&D--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function _r(i,A,e){let t=new at(i,A,e);return t.texture.mapping=ls,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function Pg(i,A,e,t,D){i.viewport.set(A,e,t,D),i.scissor.set(A,e,t,D)}function $z(i,A,e){let t=new Float32Array(aC),D=new G(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:aC,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:D}},vertexShader:gI(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function $r(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gI(),fragmentShader:`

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
		`,blending:jt,depthTest:!1,depthWrite:!1})}function AM(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gI(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jt,depthTest:!1,depthWrite:!1})}function gI(){return`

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
	`}function AT(i){let A=new WeakMap,e=null;function t(s){if(s&&s.isTexture){let B=s.mapping,w=B===Qw||B===jw,g=B===BC||B===wC;if(w||g){let n=A.get(s),I=n!==void 0?n.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==I)return e===null&&(e=new sP(i)),n=w?e.fromEquirectangular(s,n):e.fromCubemap(s,n),n.texture.pmremVersion=s.pmremVersion,A.set(s,n),n.texture;if(n!==void 0)return n.texture;{let o=s.image;return w&&o&&o.height>0||g&&o&&D(o)?(e===null&&(e=new sP(i)),n=w?e.fromEquirectangular(s):e.fromCubemap(s),n.texture.pmremVersion=s.pmremVersion,A.set(s,n),s.addEventListener("dispose",C),n.texture):null}}}return s}function D(s){let B=0,w=6;for(let g=0;g<w;g++)s[g]!==void 0&&B++;return B===w}function C(s){let B=s.target;B.removeEventListener("dispose",C);let w=A.get(B);w!==void 0&&(A.delete(B),w.dispose())}function P(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:P}}function eT(i){let A={};function e(t){if(A[t]!==void 0)return A[t];let D;switch(t){case"WEBGL_depth_texture":D=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":D=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":D=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":D=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:D=i.getExtension(t)}return A[t]=D,D}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let D=e(t);return D===null&&nC("THREE.WebGLRenderer: "+t+" extension not supported."),D}}}function tT(i,A,e,t){let D={},C=new WeakMap;function P(n){let I=n.target;I.index!==null&&A.remove(I.index);for(let M in I.attributes)A.remove(I.attributes[M]);I.removeEventListener("dispose",P),delete D[I.id];let o=C.get(I);o&&(A.remove(o),C.delete(I)),t.releaseStatesOfGeometry(I),I.isInstancedBufferGeometry===!0&&delete I._maxInstanceCount,e.memory.geometries--}function s(n,I){return D[I.id]===!0||(I.addEventListener("dispose",P),D[I.id]=!0,e.memory.geometries++),I}function B(n){let I=n.attributes;for(let o in I)A.update(I[o],i.ARRAY_BUFFER)}function w(n){let I=[],o=n.index,M=n.attributes.position,E=0;if(o!==null){let l=o.array;E=o.version;for(let z=0,c=l.length;z<c;z+=3){let h=l[z+0],u=l[z+1],Q=l[z+2];I.push(h,u,u,Q,Q,h)}}else if(M!==void 0){let l=M.array;E=M.version;for(let z=0,c=l.length/3-1;z<c;z+=3){let h=z+0,u=z+1,Q=z+2;I.push(h,u,u,Q,Q,h)}}else return;let a=new(Hn(I)?XP:KP)(I,1);a.version=E;let r=C.get(n);r&&A.remove(r),C.set(n,a)}function g(n){let I=C.get(n);if(I){let o=n.index;o!==null&&I.version<o.version&&w(n)}else w(n);return C.get(n)}return{get:s,update:B,getWireframeAttribute:g}}function DT(i,A,e){let t;function D(I){t=I}let C,P;function s(I){C=I.type,P=I.bytesPerElement}function B(I,o){i.drawElements(t,o,C,I*P),e.update(o,t,1)}function w(I,o,M){M!==0&&(i.drawElementsInstanced(t,o,C,I*P,M),e.update(o,t,M))}function g(I,o,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,o,0,C,I,0,M);let a=0;for(let r=0;r<M;r++)a+=o[r];e.update(a,t,1)}function n(I,o,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<I.length;r++)w(I[r]/P,o[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(t,o,0,C,I,0,E,0,M);let r=0;for(let l=0;l<M;l++)r+=o[l]*E[l];e.update(r,t,1)}}this.setMode=D,this.setIndex=s,this.render=B,this.renderInstances=w,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function iT(i){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(C,P,s){switch(e.calls++,P){case i.TRIANGLES:e.triangles+=s*(C/3);break;case i.LINES:e.lines+=s*(C/2);break;case i.LINE_STRIP:e.lines+=s*(C-1);break;case i.LINE_LOOP:e.lines+=s*C;break;case i.POINTS:e.points+=s*C;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",P);break}}function D(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:D,update:t}}function CT(i,A,e){let t=new WeakMap,D=new Ke;function C(P,s,B){let w=P.morphTargetInfluences,g=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,n=g!==void 0?g.length:0,I=t.get(s);if(I===void 0||I.count!==n){let j=function(){Q.dispose(),t.delete(s),s.removeEventListener("dispose",j)};I!==void 0&&I.texture.dispose();let o=s.morphAttributes.position!==void 0,M=s.morphAttributes.normal!==void 0,E=s.morphAttributes.color!==void 0,a=s.morphAttributes.position||[],r=s.morphAttributes.normal||[],l=s.morphAttributes.color||[],z=0;o===!0&&(z=1),M===!0&&(z=2),E===!0&&(z=3);let c=s.attributes.position.count*z,h=1;c>A.maxTextureSize&&(h=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let u=new Float32Array(c*h*4*n),Q=new JP(u,c,h,n);Q.type=wD,Q.needsUpdate=!0;let O=z*4;for(let T=0;T<n;T++){let U=a[T],H=r[T],X=l[T],_=c*h*4*T;for(let CA=0;CA<U.count;CA++){let eA=CA*O;o===!0&&(D.fromBufferAttribute(U,CA),u[_+eA+0]=D.x,u[_+eA+1]=D.y,u[_+eA+2]=D.z,u[_+eA+3]=0),M===!0&&(D.fromBufferAttribute(H,CA),u[_+eA+4]=D.x,u[_+eA+5]=D.y,u[_+eA+6]=D.z,u[_+eA+7]=0),E===!0&&(D.fromBufferAttribute(X,CA),u[_+eA+8]=D.x,u[_+eA+9]=D.y,u[_+eA+10]=D.z,u[_+eA+11]=X.itemSize===4?D.w:1)}}I={count:n,texture:Q,size:new TA(c,h)},t.set(s,I),s.addEventListener("dispose",j)}if(P.isInstancedMesh===!0&&P.morphTexture!==null)B.getUniforms().setValue(i,"morphTexture",P.morphTexture,e);else{let o=0;for(let E=0;E<w.length;E++)o+=w[E];let M=s.morphTargetsRelative?1:1-o;B.getUniforms().setValue(i,"morphTargetBaseInfluence",M),B.getUniforms().setValue(i,"morphTargetInfluences",w)}B.getUniforms().setValue(i,"morphTargetsTexture",I.texture,e),B.getUniforms().setValue(i,"morphTargetsTextureSize",I.size)}return{update:C}}function PT(i,A,e,t){let D=new WeakMap;function C(B){let w=t.render.frame,g=B.geometry,n=A.get(B,g);if(D.get(n)!==w&&(A.update(n),D.set(n,w)),B.isInstancedMesh&&(B.hasEventListener("dispose",s)===!1&&B.addEventListener("dispose",s),D.get(B)!==w&&(e.update(B.instanceMatrix,i.ARRAY_BUFFER),B.instanceColor!==null&&e.update(B.instanceColor,i.ARRAY_BUFFER),D.set(B,w))),B.isSkinnedMesh){let I=B.skeleton;D.get(I)!==w&&(I.update(),D.set(I,w))}return n}function P(){D=new WeakMap}function s(B){let w=B.target;w.removeEventListener("dispose",s),e.remove(w.instanceMatrix),w.instanceColor!==null&&e.remove(w.instanceColor)}return{update:C,dispose:P}}var zM=new vt,eM=new tC(1,1),TM=new JP,QM=new RB,jM=new qP,tM=[],DM=[],iM=new Float32Array(16),CM=new Float32Array(9),PM=new Float32Array(4);function BP(i,A,e){let t=i[0];if(t<=0||t>0)return i;let D=A*e,C=tM[D];if(C===void 0&&(C=new Float32Array(D),tM[D]=C),A!==0){t.toArray(C,0);for(let P=1,s=0;P!==A;++P)s+=e,i[P].toArray(C,s)}return C}function dt(i,A){if(i.length!==A.length)return!1;for(let e=0,t=i.length;e<t;e++)if(i[e]!==A[e])return!1;return!0}function ut(i,A){for(let e=0,t=A.length;e<t;e++)i[e]=A[e]}function wg(i,A){let e=DM[A];e===void 0&&(e=new Int32Array(A),DM[A]=e);for(let t=0;t!==A;++t)e[t]=i.allocateTextureUnit();return e}function sT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1f(this.addr,A),e[0]=A)}function BT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(dt(e,A))return;i.uniform2fv(this.addr,A),ut(e,A)}}function wT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(dt(e,A))return;i.uniform3fv(this.addr,A),ut(e,A)}}function gT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(dt(e,A))return;i.uniform4fv(this.addr,A),ut(e,A)}}function nT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(dt(e,A))return;i.uniformMatrix2fv(this.addr,!1,A),ut(e,A)}else{if(dt(e,t))return;PM.set(t),i.uniformMatrix2fv(this.addr,!1,PM),ut(e,t)}}function IT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(dt(e,A))return;i.uniformMatrix3fv(this.addr,!1,A),ut(e,A)}else{if(dt(e,t))return;CM.set(t),i.uniformMatrix3fv(this.addr,!1,CM),ut(e,t)}}function oT(i,A){let e=this.cache,t=A.elements;if(t===void 0){if(dt(e,A))return;i.uniformMatrix4fv(this.addr,!1,A),ut(e,A)}else{if(dt(e,t))return;iM.set(t),i.uniformMatrix4fv(this.addr,!1,iM),ut(e,t)}}function rT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1i(this.addr,A),e[0]=A)}function MT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(dt(e,A))return;i.uniform2iv(this.addr,A),ut(e,A)}}function aT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(dt(e,A))return;i.uniform3iv(this.addr,A),ut(e,A)}}function cT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(dt(e,A))return;i.uniform4iv(this.addr,A),ut(e,A)}}function ET(i,A){let e=this.cache;e[0]!==A&&(i.uniform1ui(this.addr,A),e[0]=A)}function zT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(dt(e,A))return;i.uniform2uiv(this.addr,A),ut(e,A)}}function TT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(dt(e,A))return;i.uniform3uiv(this.addr,A),ut(e,A)}}function QT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(dt(e,A))return;i.uniform4uiv(this.addr,A),ut(e,A)}}function jT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D);let C;this.type===i.SAMPLER_2D_SHADOW?(eM.compareFunction=pn,C=eM):C=zM,e.setTexture2D(A||C,D)}function lT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture3D(A||QM,D)}function vT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTextureCube(A||jM,D)}function dT(i,A,e){let t=this.cache,D=e.allocateTextureUnit();t[0]!==D&&(i.uniform1i(this.addr,D),t[0]=D),e.setTexture2DArray(A||TM,D)}function uT(i){switch(i){case 5126:return sT;case 35664:return BT;case 35665:return wT;case 35666:return gT;case 35674:return nT;case 35675:return IT;case 35676:return oT;case 5124:case 35670:return rT;case 35667:case 35671:return MT;case 35668:case 35672:return aT;case 35669:case 35673:return cT;case 5125:return ET;case 36294:return zT;case 36295:return TT;case 36296:return QT;case 35678:case 36198:case 36298:case 36306:case 35682:return jT;case 35679:case 36299:case 36307:return lT;case 35680:case 36300:case 36308:case 36293:return vT;case 36289:case 36303:case 36311:case 36292:return dT}}function OT(i,A){i.uniform1fv(this.addr,A)}function hT(i,A){let e=BP(A,this.size,2);i.uniform2fv(this.addr,e)}function fT(i,A){let e=BP(A,this.size,3);i.uniform3fv(this.addr,e)}function UT(i,A){let e=BP(A,this.size,4);i.uniform4fv(this.addr,e)}function GT(i,A){let e=BP(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mT(i,A){let e=BP(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function LT(i,A){let e=BP(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function NT(i,A){i.uniform1iv(this.addr,A)}function xT(i,A){i.uniform2iv(this.addr,A)}function yT(i,A){i.uniform3iv(this.addr,A)}function YT(i,A){i.uniform4iv(this.addr,A)}function bT(i,A){i.uniform1uiv(this.addr,A)}function RT(i,A){i.uniform2uiv(this.addr,A)}function pT(i,A){i.uniform3uiv(this.addr,A)}function FT(i,A){i.uniform4uiv(this.addr,A)}function ST(i,A,e){let t=this.cache,D=A.length,C=wg(e,D);dt(t,C)||(i.uniform1iv(this.addr,C),ut(t,C));for(let P=0;P!==D;++P)e.setTexture2D(A[P]||zM,C[P])}function kT(i,A,e){let t=this.cache,D=A.length,C=wg(e,D);dt(t,C)||(i.uniform1iv(this.addr,C),ut(t,C));for(let P=0;P!==D;++P)e.setTexture3D(A[P]||QM,C[P])}function HT(i,A,e){let t=this.cache,D=A.length,C=wg(e,D);dt(t,C)||(i.uniform1iv(this.addr,C),ut(t,C));for(let P=0;P!==D;++P)e.setTextureCube(A[P]||jM,C[P])}function VT(i,A,e){let t=this.cache,D=A.length,C=wg(e,D);dt(t,C)||(i.uniform1iv(this.addr,C),ut(t,C));for(let P=0;P!==D;++P)e.setTexture2DArray(A[P]||TM,C[P])}function ZT(i){switch(i){case 5126:return OT;case 35664:return hT;case 35665:return fT;case 35666:return UT;case 35674:return GT;case 35675:return mT;case 35676:return LT;case 5124:case 35670:return NT;case 35667:case 35671:return xT;case 35668:case 35672:return yT;case 35669:case 35673:return YT;case 5125:return bT;case 36294:return RT;case 36295:return pT;case 36296:return FT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return VT}}var tI=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=uT(e.type)}},DI=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZT(e.type)}},iI=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let D=this.seq;for(let C=0,P=D.length;C!==P;++C){let s=D[C];s.setValue(A,e[s.id],t)}}},eI=/(\w+)(\])?(\[|\.)?/g;function sM(i,A){i.seq.push(A),i.map[A.id]=A}function JT(i,A,e){let t=i.name,D=t.length;for(eI.lastIndex=0;;){let C=eI.exec(t),P=eI.lastIndex,s=C[1],B=C[2]==="]",w=C[3];if(B&&(s=s|0),w===void 0||w==="["&&P+2===D){sM(e,w===void 0?new tI(s,i,A):new DI(s,i,A));break}else{let n=e.map[s];n===void 0&&(n=new iI(s),sM(e,n)),e=n}}}var PP=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let D=0;D<t;++D){let C=A.getActiveUniform(e,D),P=A.getUniformLocation(e,C.name);JT(C,P,this)}}setValue(A,e,t,D){let C=this.map[e];C!==void 0&&C.setValue(A,t,D)}setOptional(A,e,t){let D=e[t];D!==void 0&&this.setValue(A,t,D)}static upload(A,e,t,D){for(let C=0,P=e.length;C!==P;++C){let s=e[C],B=t[s.id];B.needsUpdate!==!1&&s.setValue(A,B.value,D)}}static seqWithValue(A,e){let t=[];for(let D=0,C=A.length;D!==C;++D){let P=A[D];P.id in e&&t.push(P)}return t}};function BM(i,A,e){let t=i.createShader(A);return i.shaderSource(t,e),i.compileShader(t),t}var KT=37297,XT=0;function WT(i,A){let e=i.split(`
`),t=[],D=Math.max(A-6,0),C=Math.min(A+6,e.length);for(let P=D;P<C;P++){let s=P+1;t.push(`${s===A?">":" "} ${s}: ${e[P]}`)}return t.join(`
`)}var wM=new ve;function qT(i){Ne._getMatrix(wM,Ne.workingColorSpace,i);let A=`mat3( ${wM.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case HP:return[A,"LinearTransferOETF"];case We:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function gM(i,A,e){let t=i.getShaderParameter(A,i.COMPILE_STATUS),D=i.getShaderInfoLog(A).trim();if(t&&D==="")return"";let C=/ERROR: 0:(\d+)/.exec(D);if(C){let P=parseInt(C[1]);return e.toUpperCase()+`

`+D+`

`+WT(i.getShaderSource(A),P)}else return D}function _T(i,A){let e=qT(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $T(i,A){let e;switch(A){case aw:e="Linear";break;case cw:e="Reinhard";break;case Ew:e="Cineon";break;case AP:e="ACESFilmic";break;case zw:e="AgX";break;case Tw:e="Neutral";break;case dr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sg=new G;function AQ(){Ne.getLuminanceCoefficients(sg);let i=sg.x.toFixed(4),A=sg.y.toFixed(4),e=sg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eQ(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function tQ(i){let A=[];for(let e in i){let t=i[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function DQ(i,A){let e={},t=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let D=0;D<t;D++){let C=i.getActiveAttrib(A,D),P=C.name,s=1;C.type===i.FLOAT_MAT2&&(s=2),C.type===i.FLOAT_MAT3&&(s=3),C.type===i.FLOAT_MAT4&&(s=4),e[P]={type:C.type,location:i.getAttribLocation(A,P),locationSize:s}}return e}function Us(i){return i!==""}function nM(i,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function IM(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var iQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function CI(i){return i.replace(iQ,PQ)}var CQ=new Map;function PQ(i,A){let e=Le[A];if(e===void 0){let t=CQ.get(A);if(t!==void 0)e=Le[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return CI(e)}var sQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oM(i){return i.replace(sQ,BQ)}function BQ(i,A,e,t){let D="";for(let C=parseInt(A);C<parseInt(e);C++)D+=t.replace(/\[\s*i\s*\]/g,"[ "+C+" ]").replace(/UNROLLED_LOOP_INDEX/g,C);return D}function rM(i){let A=`precision ${i.precision} float;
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
#define LOW_PRECISION`),A}function wQ(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dn?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===sw?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===YD&&(A="SHADOWMAP_TYPE_VSM"),A}function gQ(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case BC:case wC:A="ENVMAP_TYPE_CUBE";break;case ls:A="ENVMAP_TYPE_CUBE_UV";break}return A}function nQ(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wC&&(A="ENVMAP_MODE_REFRACTION"),A}function IQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hn:A="ENVMAP_BLENDING_MULTIPLY";break;case lr:A="ENVMAP_BLENDING_MIX";break;case vr:A="ENVMAP_BLENDING_ADD";break}return A}function oQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:t,maxMip:e}}function rQ(i,A,e,t){let D=i.getContext(),C=e.defines,P=e.vertexShader,s=e.fragmentShader,B=wQ(e),w=gQ(e),g=nQ(e),n=IQ(e),I=oQ(e),o=eQ(e),M=tQ(C),E=D.createProgram(),a,r,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Us).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Us).join(`
`),r.length>0&&(r+=`
`)):(a=[rM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+B:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),r=[rM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+w:"",e.envMap?"#define "+g:"",e.envMap?"#define "+n:"",I?"#define CUBEUV_TEXEL_WIDTH "+I.texelWidth:"",I?"#define CUBEUV_TEXEL_HEIGHT "+I.texelHeight:"",I?"#define CUBEUV_MAX_MIP "+I.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+B:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?Le.tonemapping_pars_fragment:"",e.toneMapping!==si?$T("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,_T("linearToOutputTexel",e.outputColorSpace),AQ(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),P=CI(P),P=nM(P,e),P=IM(P,e),s=CI(s),s=nM(s,e),s=IM(s,e),P=oM(P),s=oM(s),e.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,a=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,r=["#define varying in",e.glslVersion===Fn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);let z=l+a+P,c=l+r+s,h=BM(D,D.VERTEX_SHADER,z),u=BM(D,D.FRAGMENT_SHADER,c);D.attachShader(E,h),D.attachShader(E,u),e.index0AttributeName!==void 0?D.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&D.bindAttribLocation(E,0,"position"),D.linkProgram(E);function Q(U){if(i.debug.checkShaderErrors){let H=D.getProgramInfoLog(E).trim(),X=D.getShaderInfoLog(h).trim(),_=D.getShaderInfoLog(u).trim(),CA=!0,eA=!0;if(D.getProgramParameter(E,D.LINK_STATUS)===!1)if(CA=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(D,E,h,u);else{let nA=gM(D,h,"vertex"),DA=gM(D,u,"fragment");console.error("THREE.WebGLProgram: Shader Error "+D.getError()+" - VALIDATE_STATUS "+D.getProgramParameter(E,D.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+nA+`
`+DA)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(X===""||_==="")&&(eA=!1);eA&&(U.diagnostics={runnable:CA,programLog:H,vertexShader:{log:X,prefix:a},fragmentShader:{log:_,prefix:r}})}D.deleteShader(h),D.deleteShader(u),O=new PP(D,E),j=DQ(D,E)}let O;this.getUniforms=function(){return O===void 0&&Q(this),O};let j;this.getAttributes=function(){return j===void 0&&Q(this),j};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=D.getProgramParameter(E,KT)),T},this.destroy=function(){t.releaseStatesOfProgram(this),D.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=XT++,this.cacheKey=A,this.usedTimes=1,this.program=E,this.vertexShader=h,this.fragmentShader=u,this}var MQ=0,PI=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let e=A.vertexShader,t=A.fragmentShader,D=this._getShaderStage(e),C=this._getShaderStage(t),P=this._getShaderCacheForMaterial(A);return P.has(D)===!1&&(P.add(D),D.usedTimes++),P.has(C)===!1&&(P.add(C),C.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let t of e)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,t=e.get(A);return t===void 0&&(t=new Set,e.set(A,t)),t}_getShaderStage(A){let e=this.shaderCache,t=e.get(A);return t===void 0&&(t=new sI(A),e.set(A,t)),t}},sI=class{constructor(A){this.id=MQ++,this.code=A,this.usedTimes=0}};function aQ(i,A,e,t,D,C,P){let s=new ZC,B=new PI,w=new Set,g=[],n=D.logarithmicDepthBuffer,I=D.vertexTextures,o=D.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPh
