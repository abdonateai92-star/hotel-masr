var Ar=0,cn=1,er=2;var En=1,ew=2,yt=3,Qt=0,dD=1,iD=2,TD=0,Vi=1,rB=2,zn=3,Tn=4,Dw=5,qD=100,Dr=101,tr=102,ir=103,Cr=104,DC=200,Pr=201,Br=202,sr=203,Os=204,hs=205,MB=206,wr=207,aB=208,gr=209,nr=210,Ir=211,or=212,rr=213,Mr=214,tw=0,iw=1,Cw=2,Hi=3,Pw=4,Bw=5,sw=6,ww=7,Qn=0,ar=1,cr=2,Pi=0,gw=1,nw=2,Iw=3,WC=4,Er=5,ow=6,rw=7,sn="attached",zr="detached",jn=300,tC=301,iC=302,Mw=303,aw=304,cB=306,CD=1e3,ft=1001,RC=1002,ED=1003,cw=1004;var CC=1005;var bD=1006,qC=1007;var vt=1008;var Pt=1009,ln=1010,vn=1011,_C=1012,Ew=1013,ui=1014,Bt=1015,UD=1016,zw=1017,Tw=1018,Bi=1020,un=35902,dn=1021,On=1022,RD=1023,hn=1024,fn=1025,ki=1026,qt=1027,Qw=1028,jw=1029,Un=1030,lw=1031;var vw=1033,EB=33776,zB=33777,TB=33778,QB=33779,uw=35840,dw=35841,Ow=35842,hw=35843,fw=36196,Uw=37492,Gw=37496,mw=37808,Lw=37809,Nw=37810,yw=37811,xw=37812,Yw=37813,bw=37814,Rw=37815,pw=37816,Fw=37817,Sw=37818,kw=37819,Vw=37820,Hw=37821,jB=36492,Zw=36494,Jw=36495,Gn=36283,Kw=36284,Xw=36285,Ww=36286,Tr=2200,Qr=2201,jr=2202,Zi=2300,Ji=2301,ds=2302,Fi=2400,Si=2401,bP=2402,qw=2500,lr=2501,mn=0,lB=1,$C=2,vr=3200,ur=3201;var _w=0,dr=1,si="",ne="srgb",hD="srgb-linear",RP="linear",Ke="srgb";var pi=7680;var wn=519,Or=512,hr=513,fr=514,Ln=515,Ur=516,Gr=517,mr=518,Lr=519,fs=35044;var Nn="300 es",Ut=2e3,pP=2001,Gt=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let D=this._listeners;D[A]===void 0&&(D[A]=[]),D[A].indexOf(e)===-1&&D[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let D=this._listeners;return D[A]!==void 0&&D[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let t=this._listeners[A];if(t!==void 0){let C=t.indexOf(e);C!==-1&&t.splice(C,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let D=this._listeners[A.type];if(D!==void 0){A.target=this;let t=D.slice(0);for(let C=0,P=t.length;C<P;C++)t[C].call(this,A);A.target=null}}},LD=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=1234567,NP=Math.PI/180,Ki=180/Math.PI;function Tt(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,D=Math.random()*4294967295|0;return(LD[i&255]+LD[i>>8&255]+LD[i>>16&255]+LD[i>>24&255]+"-"+LD[A&255]+LD[A>>8&255]+"-"+LD[A>>16&15|64]+LD[A>>24&255]+"-"+LD[e&63|128]+LD[e>>8&255]+"-"+LD[e>>16&255]+LD[e>>24&255]+LD[D&255]+LD[D>>8&255]+LD[D>>16&255]+LD[D>>24&255]).toLowerCase()}function he(i,A,e){return Math.max(A,Math.min(e,i))}function yn(i,A){return(i%A+A)%A}function Aa(i,A,e,D,t){return D+(i-A)*(t-D)/(e-A)}function ea(i,A,e){return i!==A?(e-i)/(A-i):0}function yP(i,A,e){return(1-e)*i+e*A}function Da(i,A,e,D){return yP(i,A,1-Math.exp(-e*D))}function ta(i,A=1){return A-Math.abs(yn(i,A*2)-A)}function ia(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*(3-2*i))}function Ca(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*i*(i*(i*6-15)+10))}function Pa(i,A){return i+Math.floor(Math.random()*(A-i+1))}function Ba(i,A){return i+Math.random()*(A-i)}function sa(i){return i*(.5-Math.random())}function wa(i){i!==void 0&&(go=i);let A=go+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function ga(i){return i*NP}function na(i){return i*Ki}function Ia(i){return(i&i-1)===0&&i!==0}function oa(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ra(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ma(i,A,e,D,t){let C=Math.cos,P=Math.sin,B=C(e/2),s=P(e/2),w=C((A+D)/2),g=P((A+D)/2),n=C((A-D)/2),I=P((A-D)/2),o=C((D-A)/2),M=P((D-A)/2);switch(t){case"XYX":i.set(B*g,s*n,s*I,B*w);break;case"YZY":i.set(s*I,B*g,s*n,B*w);break;case"ZXZ":i.set(s*n,s*I,B*g,B*w);break;case"XZX":i.set(B*g,s*M,s*o,B*w);break;case"YXY":i.set(s*o,B*g,s*M,B*w);break;case"ZYZ":i.set(s*M,s*o,B*g,B*w);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+t)}}function zt(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xn={DEG2RAD:NP,RAD2DEG:Ki,generateUUID:Tt,clamp:he,euclideanModulo:yn,mapLinear:Aa,inverseLerp:ea,lerp:yP,damp:Da,pingpong:ta,smoothstep:ia,smootherstep:Ca,randInt:Pa,randFloat:Ba,randFloatSpread:sa,seededRandom:wa,degToRad:ga,radToDeg:na,isPowerOfTwo:Ia,ceilPowerOfTwo:oa,floorPowerOfTwo:ra,setQuaternionFromProperEuler:Ma,normalize:We,denormalize:zt},MA=class i{constructor(A=0,e=0){i.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,D=this.y,t=A.elements;return this.x=t[0]*e+t[3]*D+t[6],this.y=t[1]*e+t[4]*D+t[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=he(this.x,A.x,e.x),this.y=he(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=he(this.x,A,e),this.y=he(this.y,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(he(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let D=this.dot(A)/e;return Math.acos(he(D,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,D=this.y-A.y;return e*e+D*D}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let D=Math.cos(e),t=Math.sin(e),C=this.x-A.x,P=this.y-A.y;return this.x=C*D-P*t+A.x,this.y=C*t+P*D+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(A,e,D,t,C,P,B,s,w){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,D,t,C,P,B,s,w)}set(A,e,D,t,C,P,B,s,w){let g=this.elements;return g[0]=A,g[1]=t,g[2]=B,g[3]=e,g[4]=C,g[5]=s,g[6]=D,g[7]=P,g[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,D=A.elements;return e[0]=D[0],e[1]=D[1],e[2]=D[2],e[3]=D[3],e[4]=D[4],e[5]=D[5],e[6]=D[6],e[7]=D[7],e[8]=D[8],this}extractBasis(A,e,D){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),D.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let D=A.elements,t=e.elements,C=this.elements,P=D[0],B=D[3],s=D[6],w=D[1],g=D[4],n=D[7],I=D[2],o=D[5],M=D[8],E=t[0],a=t[3],r=t[6],l=t[1],z=t[4],c=t[7],h=t[2],d=t[5],Q=t[8];return C[0]=P*E+B*l+s*h,C[3]=P*a+B*z+s*d,C[6]=P*r+B*c+s*Q,C[1]=w*E+g*l+n*h,C[4]=w*a+g*z+n*d,C[7]=w*r+g*c+n*Q,C[2]=I*E+o*l+M*h,C[5]=I*a+o*z+M*d,C[8]=I*r+o*c+M*Q,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8];return e*P*g-e*B*w-D*C*g+D*B*s+t*C*w-t*P*s}invert(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8],n=g*P-B*w,I=B*s-g*C,o=w*C-P*s,M=e*n+D*I+t*o;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(t*w-g*D)*E,A[2]=(B*D-t*P)*E,A[3]=I*E,A[4]=(g*e-t*s)*E,A[5]=(t*C-B*e)*E,A[6]=o*E,A[7]=(D*s-w*e)*E,A[8]=(P*e-D*C)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,D,t,C,P,B){let s=Math.cos(C),w=Math.sin(C);return this.set(D*s,D*w,-D*(s*P+w*B)+P+A,-t*w,t*s,-t*(-w*P+s*B)+B+e,0,0,1),this}scale(A,e){return this.premultiply(mg.makeScale(A,e)),this}rotate(A){return this.premultiply(mg.makeRotation(-A)),this}translate(A,e){return this.premultiply(mg.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,-D,0,D,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,D=A.elements;for(let t=0;t<9;t++)if(e[t]!==D[t])return!1;return!0}fromArray(A,e=0){for(let D=0;D<9;D++)this.elements[D]=A[D+e];return this}toArray(A=[],e=0){let D=this.elements;return A[e]=D[0],A[e+1]=D[1],A[e+2]=D[2],A[e+3]=D[3],A[e+4]=D[4],A[e+5]=D[5],A[e+6]=D[6],A[e+7]=D[7],A[e+8]=D[8],A}clone(){return new this.constructor().fromArray(this.elements)}},mg=new Qe;function Yn(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function pC(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nr(){let i=pC("canvas");return i.style.display="block",i}var no={};function PC(i){i in no||(no[i]=!0,console.warn(i))}function yr(i,A,e){return new Promise(function(D,t){function C(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:t();break;case i.TIMEOUT_EXPIRED:setTimeout(C,e);break;default:D()}}setTimeout(C,e)})}function xr(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function Yr(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var Io=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oo=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function aa(){let i={enabled:!0,workingColorSpace:hD,spaces:{},convert:function(t,C,P){return this.enabled===!1||C===P||!C||!P||(this.spaces[C].transfer===Ke&&(t.r=Wt(t.r),t.g=Wt(t.g),t.b=Wt(t.b)),this.spaces[C].primaries!==this.spaces[P].primaries&&(t.applyMatrix3(this.spaces[C].toXYZ),t.applyMatrix3(this.spaces[P].fromXYZ)),this.spaces[P].transfer===Ke&&(t.r=bC(t.r),t.g=bC(t.g),t.b=bC(t.b))),t},fromWorkingColorSpace:function(t,C){return this.convert(t,this.workingColorSpace,C)},toWorkingColorSpace:function(t,C){return this.convert(t,C,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===si?RP:this.spaces[t].transfer},getLuminanceCoefficients:function(t,C=this.workingColorSpace){return t.fromArray(this.spaces[C].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,C,P){return t.copy(this.spaces[C].toXYZ).multiply(this.spaces[P].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],D=[.3127,.329];return i.define({[hD]:{primaries:A,whitePoint:D,transfer:RP,toXYZ:Io,fromXYZ:oo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:A,whitePoint:D,transfer:Ke,toXYZ:Io,fromXYZ:oo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),i}var me=aa();function Wt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bC(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var QC,Us=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{QC===void 0&&(QC=pC("canvas")),QC.width=A.width,QC.height=A.height;let D=QC.getContext("2d");A instanceof ImageData?D.putImageData(A,0,0):D.drawImage(A,0,0,A.width,A.height),e=QC}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=pC("canvas");e.width=A.width,e.height=A.height;let D=e.getContext("2d");D.drawImage(A,0,0,A.width,A.height);let t=D.getImageData(0,0,A.width,A.height),C=t.data;for(let P=0;P<C.length;P++)C[P]=Wt(C[P]/255)*255;return D.putImageData(t,0,0),e}else if(A.data){let e=A.data.slice(0);for(let D=0;D<e.length;D++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[D]=Math.floor(Wt(e[D]/255)*255):e[D]=Wt(e[D]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ca=0,FP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ca++}),this.uuid=Tt(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let D={uuid:this.uuid,url:""},t=this.data;if(t!==null){let C;if(Array.isArray(t)){C=[];for(let P=0,B=t.length;P<B;P++)t[P].isDataTexture?C.push(Lg(t[P].image)):C.push(Lg(t[P]))}else C=Lg(t);D.url=C}return e||(A.images[this.uuid]=D),D}};function Lg(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Us.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ea=0,jD=class i extends Gt{constructor(A=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,D=ft,t=ft,C=bD,P=vt,B=RD,s=Pt,w=i.DEFAULT_ANISOTROPY,g=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Tt(),this.name="",this.source=new FP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=D,this.wrapT=t,this.magFilter=C,this.minFilter=P,this.anisotropy=w,this.format=B,this.internalFormat=null,this.type=s,this.offset=new MA(0,0),this.repeat=new MA(1,1),this.center=new MA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let D={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(D.userData=this.userData),e||(A.textures[this.uuid]=D),D}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==jn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case CD:A.x=A.x-Math.floor(A.x);break;case ft:A.x=A.x<0?0:1;break;case RC:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case CD:A.y=A.y-Math.floor(A.y);break;case ft:A.y=A.y<0?0:1;break;case RC:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};jD.DEFAULT_IMAGE=null;jD.DEFAULT_MAPPING=jn;jD.DEFAULT_ANISOTROPY=1;var He=class i{constructor(A=0,e=0,D=0,t=1){i.prototype.isVector4=!0,this.x=A,this.y=e,this.z=D,this.w=t}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,D,t){return this.x=A,this.y=e,this.z=D,this.w=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,D=this.y,t=this.z,C=this.w,P=A.elements;return this.x=P[0]*e+P[4]*D+P[8]*t+P[12]*C,this.y=P[1]*e+P[5]*D+P[9]*t+P[13]*C,this.z=P[2]*e+P[6]*D+P[10]*t+P[14]*C,this.w=P[3]*e+P[7]*D+P[11]*t+P[15]*C,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,D,t,C,s=A.elements,w=s[0],g=s[4],n=s[8],I=s[1],o=s[5],M=s[9],E=s[2],a=s[6],r=s[10];if(Math.abs(g-I)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+I)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(w+o+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(w+1)/2,c=(o+1)/2,h=(r+1)/2,d=(g+I)/4,Q=(n+E)/4,O=(M+a)/4;return z>c&&z>h?z<.01?(D=0,t=.707106781,C=.707106781):(D=Math.sqrt(z),t=d/D,C=Q/D):c>h?c<.01?(D=.707106781,t=0,C=.707106781):(t=Math.sqrt(c),D=d/t,C=O/t):h<.01?(D=.707106781,t=.707106781,C=0):(C=Math.sqrt(h),D=Q/C,t=O/C),this.set(D,t,C,e),this}let l=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(I-g)*(I-g));return Math.abs(l)<.001&&(l=1),this.x=(a-M)/l,this.y=(n-E)/l,this.z=(I-g)/l,this.w=Math.acos((w+o+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=he(this.x,A.x,e.x),this.y=he(this.y,A.y,e.y),this.z=he(this.z,A.z,e.z),this.w=he(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=he(this.x,A,e),this.y=he(this.y,A,e),this.z=he(this.z,A,e),this.w=he(this.w,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(he(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this.z=A.z+(e.z-A.z)*D,this.w=A.w+(e.w-A.w)*D,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gs=class extends Gt{constructor(A=1,e=1,D={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new He(0,0,A,e),this.scissorTest=!1,this.viewport=new He(0,0,A,e);let t={width:A,height:e,depth:1};D=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bD,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},D);let C=new jD(t,D.mapping,D.wrapS,D.wrapT,D.magFilter,D.minFilter,D.format,D.type,D.anisotropy,D.colorSpace);C.flipY=!1,C.generateMipmaps=D.generateMipmaps,C.internalFormat=D.internalFormat,this.textures=[];let P=D.count;for(let B=0;B<P;B++)this.textures[B]=C.clone(),this.textures[B].isRenderTargetTexture=!0;this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.depthTexture=D.depthTexture,this.samples=D.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,D=1){if(this.width!==A||this.height!==e||this.depth!==D){this.width=A,this.height=e,this.depth=D;for(let t=0,C=this.textures.length;t<C;t++)this.textures[t].image.width=A,this.textures[t].image.height=e,this.textures[t].image.depth=D;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let D=0,t=A.textures.length;D<t;D++)this.textures[D]=A.textures[D].clone(),this.textures[D].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new FP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oD=class extends Gs{constructor(A=1,e=1,D={}){super(A,e,D),this.isWebGLRenderTarget=!0}},SP=class extends jD{constructor(A=null,e=1,D=1,t=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:D,depth:t},this.magFilter=ED,this.minFilter=ED,this.wrapR=ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var ms=class extends jD{constructor(A=null,e=1,D=1,t=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:D,depth:t},this.magFilter=ED,this.minFilter=ED,this.wrapR=ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cD=class{constructor(A=0,e=0,D=0,t=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=D,this._w=t}static slerpFlat(A,e,D,t,C,P,B){let s=D[t+0],w=D[t+1],g=D[t+2],n=D[t+3],I=C[P+0],o=C[P+1],M=C[P+2],E=C[P+3];if(B===0){A[e+0]=s,A[e+1]=w,A[e+2]=g,A[e+3]=n;return}if(B===1){A[e+0]=I,A[e+1]=o,A[e+2]=M,A[e+3]=E;return}if(n!==E||s!==I||w!==o||g!==M){let a=1-B,r=s*I+w*o+g*M+n*E,l=r>=0?1:-1,z=1-r*r;if(z>Number.EPSILON){let h=Math.sqrt(z),d=Math.atan2(h,r*l);a=Math.sin(a*d)/h,B=Math.sin(B*d)/h}let c=B*l;if(s=s*a+I*c,w=w*a+o*c,g=g*a+M*c,n=n*a+E*c,a===1-B){let h=1/Math.sqrt(s*s+w*w+g*g+n*n);s*=h,w*=h,g*=h,n*=h}}A[e]=s,A[e+1]=w,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,D,t,C,P){let B=D[t],s=D[t+1],w=D[t+2],g=D[t+3],n=C[P],I=C[P+1],o=C[P+2],M=C[P+3];return A[e]=B*M+g*n+s*o-w*I,A[e+1]=s*M+g*I+w*n-B*o,A[e+2]=w*M+g*o+B*I-s*n,A[e+3]=g*M-B*n-s*I-w*o,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,D,t){return this._x=A,this._y=e,this._z=D,this._w=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let D=A._x,t=A._y,C=A._z,P=A._order,B=Math.cos,s=Math.sin,w=B(D/2),g=B(t/2),n=B(C/2),I=s(D/2),o=s(t/2),M=s(C/2);switch(P){case"XYZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"YXZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"ZXY":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"ZYX":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"YZX":this._x=I*g*n+w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n-I*o*M;break;case"XZY":this._x=I*g*n-w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n+I*o*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+P)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let D=e/2,t=Math.sin(D);return this._x=A.x*t,this._y=A.y*t,this._z=A.z*t,this._w=Math.cos(D),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,D=e[0],t=e[4],C=e[8],P=e[1],B=e[5],s=e[9],w=e[2],g=e[6],n=e[10],I=D+B+n;if(I>0){let o=.5/Math.sqrt(I+1);this._w=.25/o,this._x=(g-s)*o,this._y=(C-w)*o,this._z=(P-t)*o}else if(D>B&&D>n){let o=2*Math.sqrt(1+D-B-n);this._w=(g-s)/o,this._x=.25*o,this._y=(t+P)/o,this._z=(C+w)/o}else if(B>n){let o=2*Math.sqrt(1+B-D-n);this._w=(C-w)/o,this._x=(t+P)/o,this._y=.25*o,this._z=(s+g)/o}else{let o=2*Math.sqrt(1+n-D-B);this._w=(P-t)/o,this._x=(C+w)/o,this._y=(s+g)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let D=A.dot(e)+1;return D<Number.EPSILON?(D=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=D):(this._x=0,this._y=-A.z,this._z=A.y,this._w=D)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=D),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(he(this.dot(A),-1,1)))}rotateTowards(A,e){let D=this.angleTo(A);if(D===0)return this;let t=Math.min(1,e/D);return this.slerp(A,t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let D=A._x,t=A._y,C=A._z,P=A._w,B=e._x,s=e._y,w=e._z,g=e._w;return this._x=D*g+P*B+t*w-C*s,this._y=t*g+P*s+C*B-D*w,this._z=C*g+P*w+D*s-t*B,this._w=P*g-D*B-t*s-C*w,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let D=this._x,t=this._y,C=this._z,P=this._w,B=P*A._w+D*A._x+t*A._y+C*A._z;if(B<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,B=-B):this.copy(A),B>=1)return this._w=P,this._x=D,this._y=t,this._z=C,this;let s=1-B*B;if(s<=Number.EPSILON){let o=1-e;return this._w=o*P+e*this._w,this._x=o*D+e*this._x,this._y=o*t+e*this._y,this._z=o*C+e*this._z,this.normalize(),this}let w=Math.sqrt(s),g=Math.atan2(w,B),n=Math.sin((1-e)*g)/w,I=Math.sin(e*g)/w;return this._w=P*n+this._w*I,this._x=D*n+this._x*I,this._y=t*n+this._y*I,this._z=C*n+this._z*I,this._onChangeCallback(),this}slerpQuaternions(A,e,D){return this.copy(A).slerp(e,D)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),D=Math.random(),t=Math.sqrt(1-D),C=Math.sqrt(D);return this.set(t*Math.sin(A),t*Math.cos(A),C*Math.sin(e),C*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(A=0,e=0,D=0){i.prototype.isVector3=!0,this.x=A,this.y=e,this.z=D}set(A,e,D){return D===void 0&&(D=this.z),this.x=A,this.y=e,this.z=D,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(ro.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(ro.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,D=this.y,t=this.z,C=A.elements;return this.x=C[0]*e+C[3]*D+C[6]*t,this.y=C[1]*e+C[4]*D+C[7]*t,this.z=C[2]*e+C[5]*D+C[8]*t,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,D=this.y,t=this.z,C=A.elements,P=1/(C[3]*e+C[7]*D+C[11]*t+C[15]);return this.x=(C[0]*e+C[4]*D+C[8]*t+C[12])*P,this.y=(C[1]*e+C[5]*D+C[9]*t+C[13])*P,this.z=(C[2]*e+C[6]*D+C[10]*t+C[14])*P,this}applyQuaternion(A){let e=this.x,D=this.y,t=this.z,C=A.x,P=A.y,B=A.z,s=A.w,w=2*(P*t-B*D),g=2*(B*e-C*t),n=2*(C*D-P*e);return this.x=e+s*w+P*n-B*g,this.y=D+s*g+B*w-C*n,this.z=t+s*n+C*g-P*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,D=this.y,t=this.z,C=A.elements;return this.x=C[0]*e+C[4]*D+C[8]*t,this.y=C[1]*e+C[5]*D+C[9]*t,this.z=C[2]*e+C[6]*D+C[10]*t,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=he(this.x,A.x,e.x),this.y=he(this.y,A.y,e.y),this.z=he(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=he(this.x,A,e),this.y=he(this.y,A,e),this.z=he(this.z,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(he(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this.z=A.z+(e.z-A.z)*D,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let D=A.x,t=A.y,C=A.z,P=e.x,B=e.y,s=e.z;return this.x=t*s-C*B,this.y=C*P-D*s,this.z=D*B-t*P,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let D=A.dot(this)/e;return this.copy(A).multiplyScalar(D)}projectOnPlane(A){return Ng.copy(this).projectOnVector(A),this.sub(Ng)}reflect(A){return this.sub(Ng.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let D=this.dot(A)/e;return Math.acos(he(D,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,D=this.y-A.y,t=this.z-A.z;return e*e+D*D+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,D){let t=Math.sin(e)*A;return this.x=t*Math.sin(D),this.y=Math.cos(e)*A,this.z=t*Math.cos(D),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,D){return this.x=A*Math.sin(e),this.y=D,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),D=this.setFromMatrixColumn(A,1).length(),t=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=D,this.z=t,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,D=Math.sqrt(1-e*e);return this.x=D*Math.cos(A),this.y=e,this.z=D*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ng=new G,ro=new cD,fD=class{constructor(A=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,D=A.length;e<D;e+=3)this.expandByPoint(at.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,D=A.count;e<D;e++)this.expandByPoint(at.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,D=A.length;e<D;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let D=at.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(D),this.max.copy(A).add(D),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let D=A.geometry;if(D!==void 0){let C=D.getAttribute("position");if(e===!0&&C!==void 0&&A.isInstancedMesh!==!0)for(let P=0,B=C.count;P<B;P++)A.isMesh===!0?A.getVertexPosition(P,at):at.fromBufferAttribute(C,P),at.applyMatrix4(A.matrixWorld),this.expandByPoint(at);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),_B.copy(A.boundingBox)):(D.boundingBox===null&&D.computeBoundingBox(),_B.copy(D.boundingBox)),_B.applyMatrix4(A.matrixWorld),this.union(_B)}let t=A.children;for(let C=0,P=t.length;C<P;C++)this.expandByObject(t[C],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,at),at.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,D;return A.normal.x>0?(e=A.normal.x*this.min.x,D=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,D=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,D+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,D+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,D+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,D+=A.normal.z*this.min.z),e<=-A.constant&&D>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(lP),$B.subVectors(this.max,lP),jC.subVectors(A.a,lP),lC.subVectors(A.b,lP),vC.subVectors(A.c,lP),oi.subVectors(lC,jC),ri.subVectors(vC,lC),xi.subVectors(jC,vC);let e=[0,-oi.z,oi.y,0,-ri.z,ri.y,0,-xi.z,xi.y,oi.z,0,-oi.x,ri.z,0,-ri.x,xi.z,0,-xi.x,-oi.y,oi.x,0,-ri.y,ri.x,0,-xi.y,xi.x,0];return!yg(e,jC,lC,vC,$B)||(e=[1,0,0,0,1,0,0,0,1],!yg(e,jC,lC,vC,$B))?!1:(As.crossVectors(oi,ri),e=[As.x,As.y,As.z],yg(e,jC,lC,vC,$B))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,at).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(at).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(St[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),St[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),St[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),St[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),St[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),St[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),St[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),St[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(St),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},St=[new G,new G,new G,new G,new G,new G,new G,new G],at=new G,_B=new fD,jC=new G,lC=new G,vC=new G,oi=new G,ri=new G,xi=new G,lP=new G,$B=new G,As=new G,Yi=new G;function yg(i,A,e,D,t){for(let C=0,P=i.length-3;C<=P;C+=3){Yi.fromArray(i,C);let B=t.x*Math.abs(Yi.x)+t.y*Math.abs(Yi.y)+t.z*Math.abs(Yi.z),s=A.dot(Yi),w=e.dot(Yi),g=D.dot(Yi);if(Math.max(-Math.max(s,w,g),Math.min(s,w,g))>B)return!1}return!0}var za=new fD,vP=new G,xg=new G,HD=class{constructor(A=new G,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let D=this.center;e!==void 0?D.copy(e):za.setFromPoints(A).getCenter(D);let t=0;for(let C=0,P=A.length;C<P;C++)t=Math.max(t,D.distanceToSquared(A[C]));return this.radius=Math.sqrt(t),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let D=this.center.distanceToSquared(A);return e.copy(A),D>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;vP.subVectors(A,this.center);let e=vP.lengthSq();if(e>this.radius*this.radius){let D=Math.sqrt(e),t=(D-this.radius)*.5;this.center.addScaledVector(vP,t/D),this.radius+=t}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(xg.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(vP.copy(A.center).add(xg)),this.expandByPoint(vP.copy(A.center).sub(xg))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},kt=new G,Yg=new G,es=new G,Mi=new G,bg=new G,Ds=new G,Rg=new G,zi=class{constructor(A=new G,e=new G(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,kt)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let D=e.dot(this.direction);return D<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,D)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=kt.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(kt.copy(this.origin).addScaledVector(this.direction,e),kt.distanceToSquared(A))}distanceSqToSegment(A,e,D,t){Yg.copy(A).add(e).multiplyScalar(.5),es.copy(e).sub(A).normalize(),Mi.copy(this.origin).sub(Yg);let C=A.distanceTo(e)*.5,P=-this.direction.dot(es),B=Mi.dot(this.direction),s=-Mi.dot(es),w=Mi.lengthSq(),g=Math.abs(1-P*P),n,I,o,M;if(g>0)if(n=P*s-B,I=P*B-s,M=C*g,n>=0)if(I>=-M)if(I<=M){let E=1/g;n*=E,I*=E,o=n*(n+P*I+2*B)+I*(P*n+I+2*s)+w}else I=C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;else I=-C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;else I<=-M?(n=Math.max(0,-(-P*C+B)),I=n>0?-C:Math.min(Math.max(-C,-s),C),o=-n*n+I*(I+2*s)+w):I<=M?(n=0,I=Math.min(Math.max(-C,-s),C),o=I*(I+2*s)+w):(n=Math.max(0,-(P*C+B)),I=n>0?C:Math.min(Math.max(-C,-s),C),o=-n*n+I*(I+2*s)+w);else I=P>0?-C:C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;return D&&D.copy(this.origin).addScaledVector(this.direction,n),t&&t.copy(Yg).addScaledVector(es,I),o}intersectSphere(A,e){kt.subVectors(A.center,this.origin);let D=kt.dot(this.direction),t=kt.dot(kt)-D*D,C=A.radius*A.radius;if(t>C)return null;let P=Math.sqrt(C-t),B=D-P,s=D+P;return s<0?null:B<0?this.at(s,e):this.at(B,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let D=-(this.origin.dot(A.normal)+A.constant)/e;return D>=0?D:null}intersectPlane(A,e){let D=this.distanceToPlane(A);return D===null?null:this.at(D,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let D,t,C,P,B,s,w=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,I=this.origin;return w>=0?(D=(A.min.x-I.x)*w,t=(A.max.x-I.x)*w):(D=(A.max.x-I.x)*w,t=(A.min.x-I.x)*w),g>=0?(C=(A.min.y-I.y)*g,P=(A.max.y-I.y)*g):(C=(A.max.y-I.y)*g,P=(A.min.y-I.y)*g),D>P||C>t||((C>D||isNaN(D))&&(D=C),(P<t||isNaN(t))&&(t=P),n>=0?(B=(A.min.z-I.z)*n,s=(A.max.z-I.z)*n):(B=(A.max.z-I.z)*n,s=(A.min.z-I.z)*n),D>s||B>t)||((B>D||D!==D)&&(D=B),(s<t||t!==t)&&(t=s),t<0)?null:this.at(D>=0?D:t,e)}intersectsBox(A){return this.intersectBox(A,kt)!==null}intersectTriangle(A,e,D,t,C){bg.subVectors(e,A),Ds.subVectors(D,A),Rg.crossVectors(bg,Ds);let P=this.direction.dot(Rg),B;if(P>0){if(t)return null;B=1}else if(P<0)B=-1,P=-P;else return null;Mi.subVectors(this.origin,A);let s=B*this.direction.dot(Ds.crossVectors(Mi,Ds));if(s<0)return null;let w=B*this.direction.dot(bg.cross(Mi));if(w<0||s+w>P)return null;let g=-B*Mi.dot(Rg);return g<0?null:this.at(g/P,C)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a)}set(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=D,r[12]=t,r[1]=C,r[5]=P,r[9]=B,r[13]=s,r[2]=w,r[6]=g,r[10]=n,r[14]=I,r[3]=o,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let e=this.elements,D=A.elements;return e[0]=D[0],e[1]=D[1],e[2]=D[2],e[3]=D[3],e[4]=D[4],e[5]=D[5],e[6]=D[6],e[7]=D[7],e[8]=D[8],e[9]=D[9],e[10]=D[10],e[11]=D[11],e[12]=D[12],e[13]=D[13],e[14]=D[14],e[15]=D[15],this}copyPosition(A){let e=this.elements,D=A.elements;return e[12]=D[12],e[13]=D[13],e[14]=D[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,D){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),D.setFromMatrixColumn(this,2),this}makeBasis(A,e,D){return this.set(A.x,e.x,D.x,0,A.y,e.y,D.y,0,A.z,e.z,D.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,D=A.elements,t=1/uC.setFromMatrixColumn(A,0).length(),C=1/uC.setFromMatrixColumn(A,1).length(),P=1/uC.setFromMatrixColumn(A,2).length();return e[0]=D[0]*t,e[1]=D[1]*t,e[2]=D[2]*t,e[3]=0,e[4]=D[4]*C,e[5]=D[5]*C,e[6]=D[6]*C,e[7]=0,e[8]=D[8]*P,e[9]=D[9]*P,e[10]=D[10]*P,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,D=A.x,t=A.y,C=A.z,P=Math.cos(D),B=Math.sin(D),s=Math.cos(t),w=Math.sin(t),g=Math.cos(C),n=Math.sin(C);if(A.order==="XYZ"){let I=P*g,o=P*n,M=B*g,E=B*n;e[0]=s*g,e[4]=-s*n,e[8]=w,e[1]=o+M*w,e[5]=I-E*w,e[9]=-B*s,e[2]=E-I*w,e[6]=M+o*w,e[10]=P*s}else if(A.order==="YXZ"){let I=s*g,o=s*n,M=w*g,E=w*n;e[0]=I+E*B,e[4]=M*B-o,e[8]=P*w,e[1]=P*n,e[5]=P*g,e[9]=-B,e[2]=o*B-M,e[6]=E+I*B,e[10]=P*s}else if(A.order==="ZXY"){let I=s*g,o=s*n,M=w*g,E=w*n;e[0]=I-E*B,e[4]=-P*n,e[8]=M+o*B,e[1]=o+M*B,e[5]=P*g,e[9]=E-I*B,e[2]=-P*w,e[6]=B,e[10]=P*s}else if(A.order==="ZYX"){let I=P*g,o=P*n,M=B*g,E=B*n;e[0]=s*g,e[4]=M*w-o,e[8]=I*w+E,e[1]=s*n,e[5]=E*w+I,e[9]=o*w-M,e[2]=-w,e[6]=B*s,e[10]=P*s}else if(A.order==="YZX"){let I=P*s,o=P*w,M=B*s,E=B*w;e[0]=s*g,e[4]=E-I*n,e[8]=M*n+o,e[1]=n,e[5]=P*g,e[9]=-B*g,e[2]=-w*g,e[6]=o*n+M,e[10]=I-E*n}else if(A.order==="XZY"){let I=P*s,o=P*w,M=B*s,E=B*w;e[0]=s*g,e[4]=-n,e[8]=w*g,e[1]=I*n+E,e[5]=P*g,e[9]=o*n-M,e[2]=M*n-o,e[6]=B*g,e[10]=E*n+I}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Ta,A,Qa)}lookAt(A,e,D){let t=this.elements;return XD.subVectors(A,e),XD.lengthSq()===0&&(XD.z=1),XD.normalize(),ai.crossVectors(D,XD),ai.lengthSq()===0&&(Math.abs(D.z)===1?XD.x+=1e-4:XD.z+=1e-4,XD.normalize(),ai.crossVectors(D,XD)),ai.normalize(),ts.crossVectors(XD,ai),t[0]=ai.x,t[4]=ts.x,t[8]=XD.x,t[1]=ai.y,t[5]=ts.y,t[9]=XD.y,t[2]=ai.z,t[6]=ts.z,t[10]=XD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let D=A.elements,t=e.elements,C=this.elements,P=D[0],B=D[4],s=D[8],w=D[12],g=D[1],n=D[5],I=D[9],o=D[13],M=D[2],E=D[6],a=D[10],r=D[14],l=D[3],z=D[7],c=D[11],h=D[15],d=t[0],Q=t[4],O=t[8],j=t[12],T=t[1],U=t[5],p=t[9],Z=t[13],X=t[2],AA=t[6],_=t[10],PA=t[14],$=t[3],wA=t[7],hA=t[11],JA=t[15];return C[0]=P*d+B*T+s*X+w*$,C[4]=P*Q+B*U+s*AA+w*wA,C[8]=P*O+B*p+s*_+w*hA,C[12]=P*j+B*Z+s*PA+w*JA,C[1]=g*d+n*T+I*X+o*$,C[5]=g*Q+n*U+I*AA+o*wA,C[9]=g*O+n*p+I*_+o*hA,C[13]=g*j+n*Z+I*PA+o*JA,C[2]=M*d+E*T+a*X+r*$,C[6]=M*Q+E*U+a*AA+r*wA,C[10]=M*O+E*p+a*_+r*hA,C[14]=M*j+E*Z+a*PA+r*JA,C[3]=l*d+z*T+c*X+h*$,C[7]=l*Q+z*U+c*AA+h*wA,C[11]=l*O+z*p+c*_+h*hA,C[15]=l*j+z*Z+c*PA+h*JA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],D=A[4],t=A[8],C=A[12],P=A[1],B=A[5],s=A[9],w=A[13],g=A[2],n=A[6],I=A[10],o=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+C*s*n-t*w*n-C*B*I+D*w*I+t*B*o-D*s*o)+E*(+e*s*o-e*w*I+C*P*I-t*P*o+t*w*g-C*s*g)+a*(+e*w*n-e*B*o-C*P*n+D*P*o+C*B*g-D*w*g)+r*(-t*B*g-e*s*n+e*B*I+t*P*n-D*P*I+D*s*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,D){let t=this.elements;return A.isVector3?(t[12]=A.x,t[13]=A.y,t[14]=A.z):(t[12]=A,t[13]=e,t[14]=D),this}invert(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8],n=A[9],I=A[10],o=A[11],M=A[12],E=A[13],a=A[14],r=A[15],l=n*a*w-E*I*w+E*s*o-B*a*o-n*s*r+B*I*r,z=M*I*w-g*a*w-M*s*o+P*a*o+g*s*r-P*I*r,c=g*E*w-M*n*w+M*B*o-P*E*o-g*B*r+P*n*r,h=M*n*s-g*E*s-M*B*I+P*E*I+g*B*a-P*n*a,d=e*l+D*z+t*c+C*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/d;return A[0]=l*Q,A[1]=(E*I*C-n*a*C-E*t*o+D*a*o+n*t*r-D*I*r)*Q,A[2]=(B*a*C-E*s*C+E*t*w-D*a*w-B*t*r+D*s*r)*Q,A[3]=(n*s*C-B*I*C-n*t*w+D*I*w+B*t*o-D*s*o)*Q,A[4]=z*Q,A[5]=(g*a*C-M*I*C+M*t*o-e*a*o-g*t*r+e*I*r)*Q,A[6]=(M*s*C-P*a*C-M*t*w+e*a*w+P*t*r-e*s*r)*Q,A[7]=(P*I*C-g*s*C+g*t*w-e*I*w-P*t*o+e*s*o)*Q,A[8]=c*Q,A[9]=(M*n*C-g*E*C-M*D*o+e*E*o+g*D*r-e*n*r)*Q,A[10]=(P*E*C-M*B*C+M*D*w-e*E*w-P*D*r+e*B*r)*Q,A[11]=(g*B*C-P*n*C-g*D*w+e*n*w+P*D*o-e*B*o)*Q,A[12]=h*Q,A[13]=(g*E*t-M*n*t+M*D*I-e*E*I-g*D*a+e*n*a)*Q,A[14]=(M*B*t-P*E*t-M*D*s+e*E*s+P*D*a-e*B*a)*Q,A[15]=(P*n*t-g*B*t+g*D*s-e*n*s-P*D*I+e*B*I)*Q,this}scale(A){let e=this.elements,D=A.x,t=A.y,C=A.z;return e[0]*=D,e[4]*=t,e[8]*=C,e[1]*=D,e[5]*=t,e[9]*=C,e[2]*=D,e[6]*=t,e[10]*=C,e[3]*=D,e[7]*=t,e[11]*=C,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],D=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],t=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,D,t))}makeTranslation(A,e,D){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,D,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),D=Math.sin(A);return this.set(1,0,0,0,0,e,-D,0,0,D,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,0,D,0,0,1,0,0,-D,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,-D,0,0,D,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let D=Math.cos(e),t=Math.sin(e),C=1-D,P=A.x,B=A.y,s=A.z,w=C*P,g=C*B;return this.set(w*P+D,w*B-t*s,w*s+t*B,0,w*B+t*s,g*B+D,g*s-t*P,0,w*s-t*B,g*s+t*P,C*s*s+D,0,0,0,0,1),this}makeScale(A,e,D){return this.set(A,0,0,0,0,e,0,0,0,0,D,0,0,0,0,1),this}makeShear(A,e,D,t,C,P){return this.set(1,D,C,0,A,1,P,0,e,t,1,0,0,0,0,1),this}compose(A,e,D){let t=this.elements,C=e._x,P=e._y,B=e._z,s=e._w,w=C+C,g=P+P,n=B+B,I=C*w,o=C*g,M=C*n,E=P*g,a=P*n,r=B*n,l=s*w,z=s*g,c=s*n,h=D.x,d=D.y,Q=D.z;return t[0]=(1-(E+r))*h,t[1]=(o+c)*h,t[2]=(M-z)*h,t[3]=0,t[4]=(o-c)*d,t[5]=(1-(I+r))*d,t[6]=(a+l)*d,t[7]=0,t[8]=(M+z)*Q,t[9]=(a-l)*Q,t[10]=(1-(I+E))*Q,t[11]=0,t[12]=A.x,t[13]=A.y,t[14]=A.z,t[15]=1,this}decompose(A,e,D){let t=this.elements,C=uC.set(t[0],t[1],t[2]).length(),P=uC.set(t[4],t[5],t[6]).length(),B=uC.set(t[8],t[9],t[10]).length();this.determinant()<0&&(C=-C),A.x=t[12],A.y=t[13],A.z=t[14],ct.copy(this);let w=1/C,g=1/P,n=1/B;return ct.elements[0]*=w,ct.elements[1]*=w,ct.elements[2]*=w,ct.elements[4]*=g,ct.elements[5]*=g,ct.elements[6]*=g,ct.elements[8]*=n,ct.elements[9]*=n,ct.elements[10]*=n,e.setFromRotationMatrix(ct),D.x=C,D.y=P,D.z=B,this}makePerspective(A,e,D,t,C,P,B=Ut){let s=this.elements,w=2*C/(e-A),g=2*C/(D-t),n=(e+A)/(e-A),I=(D+t)/(D-t),o,M;if(B===Ut)o=-(P+C)/(P-C),M=-2*P*C/(P-C);else if(B===pP)o=-P/(P-C),M=-P*C/(P-C);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+B);return s[0]=w,s[4]=0,s[8]=n,s[12]=0,s[1]=0,s[5]=g,s[9]=I,s[13]=0,s[2]=0,s[6]=0,s[10]=o,s[14]=M,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(A,e,D,t,C,P,B=Ut){let s=this.elements,w=1/(e-A),g=1/(D-t),n=1/(P-C),I=(e+A)*w,o=(D+t)*g,M,E;if(B===Ut)M=(P+C)*n,E=-2*n;else if(B===pP)M=C*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+B);return s[0]=2*w,s[4]=0,s[8]=0,s[12]=-I,s[1]=0,s[5]=2*g,s[9]=0,s[13]=-o,s[2]=0,s[6]=0,s[10]=E,s[14]=-M,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(A){let e=this.elements,D=A.elements;for(let t=0;t<16;t++)if(e[t]!==D[t])return!1;return!0}fromArray(A,e=0){for(let D=0;D<16;D++)this.elements[D]=A[D+e];return this}toArray(A=[],e=0){let D=this.elements;return A[e]=D[0],A[e+1]=D[1],A[e+2]=D[2],A[e+3]=D[3],A[e+4]=D[4],A[e+5]=D[5],A[e+6]=D[6],A[e+7]=D[7],A[e+8]=D[8],A[e+9]=D[9],A[e+10]=D[10],A[e+11]=D[11],A[e+12]=D[12],A[e+13]=D[13],A[e+14]=D[14],A[e+15]=D[15],A}},uC=new G,ct=new Ie,Ta=new G(0,0,0),Qa=new G(1,1,1),ai=new G,ts=new G,XD=new G,Mo=new Ie,ao=new cD,jt=class i{constructor(A=0,e=0,D=0,t=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=D,this._order=t}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,D,t=this._order){return this._x=A,this._y=e,this._z=D,this._order=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,D=!0){let t=A.elements,C=t[0],P=t[4],B=t[8],s=t[1],w=t[5],g=t[9],n=t[2],I=t[6],o=t[10];switch(e){case"XYZ":this._y=Math.asin(he(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-g,o),this._z=Math.atan2(-P,C)):(this._x=Math.atan2(I,w),this._z=0);break;case"YXZ":this._x=Math.asin(-he(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(B,o),this._z=Math.atan2(s,w)):(this._y=Math.atan2(-n,C),this._z=0);break;case"ZXY":this._x=Math.asin(he(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-n,o),this._z=Math.atan2(-P,w)):(this._y=0,this._z=Math.atan2(s,C));break;case"ZYX":this._y=Math.asin(-he(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(I,o),this._z=Math.atan2(s,C)):(this._x=0,this._z=Math.atan2(-P,w));break;case"YZX":this._z=Math.asin(he(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-g,w),this._y=Math.atan2(-n,C)):(this._x=0,this._y=Math.atan2(B,o));break;case"XZY":this._z=Math.asin(-he(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(I,w),this._y=Math.atan2(B,C)):(this._x=Math.atan2(-g,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,D===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,D){return Mo.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Mo,e,D)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return ao.setFromEuler(this),this.setFromQuaternion(ao,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER="XYZ";var FC=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},ja=0,co=new G,dC=new cD,Vt=new Ie,is=new G,uP=new G,la=new G,va=new cD,Eo=new G(1,0,0),zo=new G(0,1,0),To=new G(0,0,1),Qo={type:"added"},ua={type:"removed"},OC={type:"childadded",child:null},pg={type:"childremoved",child:null},_e=class i extends Gt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ja++}),this.uuid=Tt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new G,e=new jt,D=new cD,t=new G(1,1,1);function C(){D.setFromEuler(e,!1)}function P(){e.setFromQuaternion(D,void 0,!1)}e._onChange(C),D._onChange(P),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:D},scale:{configurable:!0,enumerable:!0,value:t},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Qe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new FC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return dC.setFromAxisAngle(A,e),this.quaternion.multiply(dC),this}rotateOnWorldAxis(A,e){return dC.setFromAxisAngle(A,e),this.quaternion.premultiply(dC),this}rotateX(A){return this.rotateOnAxis(Eo,A)}rotateY(A){return this.rotateOnAxis(zo,A)}rotateZ(A){return this.rotateOnAxis(To,A)}translateOnAxis(A,e){return co.copy(A).applyQuaternion(this.quaternion),this.position.add(co.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(Eo,A)}translateY(A){return this.translateOnAxis(zo,A)}translateZ(A){return this.translateOnAxis(To,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Vt.copy(this.matrixWorld).invert())}lookAt(A,e,D){A.isVector3?is.copy(A):is.set(A,e,D);let t=this.parent;this.updateWorldMatrix(!0,!1),uP.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vt.lookAt(uP,is,this.up):Vt.lookAt(is,uP,this.up),this.quaternion.setFromRotationMatrix(Vt),t&&(Vt.extractRotation(t.matrixWorld),dC.setFromRotationMatrix(Vt),this.quaternion.premultiply(dC.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Qo),OC.child=A,this.dispatchEvent(OC),OC.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let D=0;D<arguments.length;D++)this.remove(arguments[D]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(ua),pg.child=A,this.dispatchEvent(pg),pg.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Vt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Vt.multiply(A.parent.matrixWorld)),A.applyMatrix4(Vt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Qo),OC.child=A,this.dispatchEvent(OC),OC.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let D=0,t=this.children.length;D<t;D++){let P=this.children[D].getObjectByProperty(A,e);if(P!==void 0)return P}}getObjectsByProperty(A,e,D=[]){this[A]===e&&D.push(this);let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].getObjectsByProperty(A,e,D);return D}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uP,A,la),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uP,va,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].updateMatrixWorld(A)}updateWorldMatrix(A,e){let D=this.parent;if(A===!0&&D!==null&&D.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",D={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},D.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let t={};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.castShadow===!0&&(t.castShadow=!0),this.receiveShadow===!0&&(t.receiveShadow=!0),this.visible===!1&&(t.visible=!1),this.frustumCulled===!1&&(t.frustumCulled=!1),this.renderOrder!==0&&(t.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(t.userData=this.userData),t.layers=this.layers.mask,t.matrix=this.matrix.toArray(),t.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(t.matrixAutoUpdate=!1),this.isInstancedMesh&&(t.type="InstancedMesh",t.count=this.count,t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(t.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(t.type="BatchedMesh",t.perObjectFrustumCulled=this.perObjectFrustumCulled,t.sortObjects=this.sortObjects,t.drawRanges=this._drawRanges,t.reservedRanges=this._reservedRanges,t.visibility=this._visibility,t.active=this._active,t.bounds=this._bounds.map(B=>({boxInitialized:B.boxInitialized,boxMin:B.box.min.toArray(),boxMax:B.box.max.toArray(),sphereInitialized:B.sphereInitialized,sphereRadius:B.sphere.radius,sphereCenter:B.sphere.center.toArray()})),t.maxInstanceCount=this._maxInstanceCount,t.maxVertexCount=this._maxVertexCount,t.maxIndexCount=this._maxIndexCount,t.geometryInitialized=this._geometryInitialized,t.geometryCount=this._geometryCount,t.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(t.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(t.boundingSphere={center:t.boundingSphere.center.toArray(),radius:t.boundingSphere.radius}),this.boundingBox!==null&&(t.boundingBox={min:t.boundingBox.min.toArray(),max:t.boundingBox.max.toArray()}));function C(B,s){return B[s.uuid]===void 0&&(B[s.uuid]=s.toJSON(A)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?t.background=this.background.toJSON():this.background.isTexture&&(t.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(t.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){t.geometry=C(A.geometries,this.geometry);let B=this.geometry.parameters;if(B!==void 0&&B.shapes!==void 0){let s=B.shapes;if(Array.isArray(s))for(let w=0,g=s.length;w<g;w++){let n=s[w];C(A.shapes,n)}else C(A.shapes,s)}}if(this.isSkinnedMesh&&(t.bindMode=this.bindMode,t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(C(A.skeletons,this.skeleton),t.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let B=[];for(let s=0,w=this.material.length;s<w;s++)B.push(C(A.materials,this.material[s]));t.material=B}else t.material=C(A.materials,this.material);if(this.children.length>0){t.children=[];for(let B=0;B<this.children.length;B++)t.children.push(this.children[B].toJSON(A).object)}if(this.animations.length>0){t.animations=[];for(let B=0;B<this.animations.length;B++){let s=this.animations[B];t.animations.push(C(A.animations,s))}}if(e){let B=P(A.geometries),s=P(A.materials),w=P(A.textures),g=P(A.images),n=P(A.shapes),I=P(A.skeletons),o=P(A.animations),M=P(A.nodes);B.length>0&&(D.geometries=B),s.length>0&&(D.materials=s),w.length>0&&(D.textures=w),g.length>0&&(D.images=g),n.length>0&&(D.shapes=n),I.length>0&&(D.skeletons=I),o.length>0&&(D.animations=o),M.length>0&&(D.nodes=M)}return D.object=t,D;function P(B){let s=[];for(let w in B){let g=B[w];delete g.metadata,s.push(g)}return s}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let D=0;D<A.children.length;D++){let t=A.children[D];this.add(t.clone())}return this}};_e.DEFAULT_UP=new G(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Et=new G,Ht=new G,Fg=new G,Zt=new G,hC=new G,fC=new G,jo=new G,Sg=new G,kg=new G,Vg=new G,Hg=new He,Zg=new He,Jg=new He,Kt=class i{constructor(A=new G,e=new G,D=new G){this.a=A,this.b=e,this.c=D}static getNormal(A,e,D,t){t.subVectors(D,e),Et.subVectors(A,e),t.cross(Et);let C=t.lengthSq();return C>0?t.multiplyScalar(1/Math.sqrt(C)):t.set(0,0,0)}static getBarycoord(A,e,D,t,C){Et.subVectors(t,e),Ht.subVectors(D,e),Fg.subVectors(A,e);let P=Et.dot(Et),B=Et.dot(Ht),s=Et.dot(Fg),w=Ht.dot(Ht),g=Ht.dot(Fg),n=P*w-B*B;if(n===0)return C.set(0,0,0),null;let I=1/n,o=(w*s-B*g)*I,M=(P*g-B*s)*I;return C.set(1-o-M,M,o)}static containsPoint(A,e,D,t){return this.getBarycoord(A,e,D,t,Zt)===null?!1:Zt.x>=0&&Zt.y>=0&&Zt.x+Zt.y<=1}static getInterpolation(A,e,D,t,C,P,B,s){return this.getBarycoord(A,e,D,t,Zt)===null?(s.x=0,s.y=0,"z"in s&&(s.z=0),"w"in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(C,Zt.x),s.addScaledVector(P,Zt.y),s.addScaledVector(B,Zt.z),s)}static getInterpolatedAttribute(A,e,D,t,C,P){return Hg.setScalar(0),Zg.setScalar(0),Jg.setScalar(0),Hg.fromBufferAttribute(A,e),Zg.fromBufferAttribute(A,D),Jg.fromBufferAttribute(A,t),P.setScalar(0),P.addScaledVector(Hg,C.x),P.addScaledVector(Zg,C.y),P.addScaledVector(Jg,C.z),P}static isFrontFacing(A,e,D,t){return Et.subVectors(D,e),Ht.subVectors(A,e),Et.cross(Ht).dot(t)<0}set(A,e,D){return this.a.copy(A),this.b.copy(e),this.c.copy(D),this}setFromPointsAndIndices(A,e,D,t){return this.a.copy(A[e]),this.b.copy(A[D]),this.c.copy(A[t]),this}setFromAttributeAndIndices(A,e,D,t){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,D),this.c.fromBufferAttribute(A,t),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return Et.subVectors(this.c,this.b),Ht.subVectors(this.a,this.b),Et.cross(Ht).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return i.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,D,t,C){return i.getInterpolation(A,this.a,this.b,this.c,e,D,t,C)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let D=this.a,t=this.b,C=this.c,P,B;hC.subVectors(t,D),fC.subVectors(C,D),Sg.subVectors(A,D);let s=hC.dot(Sg),w=fC.dot(Sg);if(s<=0&&w<=0)return e.copy(D);kg.subVectors(A,t);let g=hC.dot(kg),n=fC.dot(kg);if(g>=0&&n<=g)return e.copy(t);let I=s*n-g*w;if(I<=0&&s>=0&&g<=0)return P=s/(s-g),e.copy(D).addScaledVector(hC,P);Vg.subVectors(A,C);let o=hC.dot(Vg),M=fC.dot(Vg);if(M>=0&&o<=M)return e.copy(C);let E=o*w-s*M;if(E<=0&&w>=0&&M<=0)return B=w/(w-M),e.copy(D).addScaledVector(fC,B);let a=g*M-o*n;if(a<=0&&n-g>=0&&o-M>=0)return jo.subVectors(C,t),B=(n-g)/(n-g+(o-M)),e.copy(t).addScaledVector(jo,B);let r=1/(a+E+I);return P=E*r,B=I*r,e.copy(D).addScaledVector(hC,P).addScaledVector(fC,B)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},br={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Kg(i,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(A-i)*6*e:e<1/2?A:e<2/3?i+(A-i)*6*(2/3-e):i}var xA=class{constructor(A,e,D){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,D)}set(A,e,D){if(e===void 0&&D===void 0){let t=A;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(A,e,D);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=ne){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(A,e,D,t=me.workingColorSpace){return this.r=A,this.g=e,this.b=D,me.toWorkingColorSpace(this,t),this}setHSL(A,e,D,t=me.workingColorSpace){if(A=yn(A,1),e=he(e,0,1),D=he(D,0,1),e===0)this.r=this.g=this.b=D;else{let C=D<=.5?D*(1+e):D+e-D*e,P=2*D-C;this.r=Kg(P,C,A+1/3),this.g=Kg(P,C,A),this.b=Kg(P,C,A-1/3)}return me.toWorkingColorSpace(this,t),this}setStyle(A,e=ne){function D(C){C!==void 0&&parseFloat(C)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let t;if(t=/^(\w+)\(([^\)]*)\)/.exec(A)){let C,P=t[1],B=t[2];switch(P){case"rgb":case"rgba":if(C=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setRGB(Math.min(255,parseInt(C[1],10))/255,Math.min(255,parseInt(C[2],10))/255,Math.min(255,parseInt(C[3],10))/255,e);if(C=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setRGB(Math.min(100,parseInt(C[1],10))/100,Math.min(100,parseInt(C[2],10))/100,Math.min(100,parseInt(C[3],10))/100,e);break;case"hsl":case"hsla":if(C=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setHSL(parseFloat(C[1])/360,parseFloat(C[2])/100,parseFloat(C[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(A)){let C=t[1],P=C.length;if(P===3)return this.setRGB(parseInt(C.charAt(0),16)/15,parseInt(C.charAt(1),16)/15,parseInt(C.charAt(2),16)/15,e);if(P===6)return this.setHex(parseInt(C,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=ne){let D=br[A.toLowerCase()];return D!==void 0?this.setHex(D,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Wt(A.r),this.g=Wt(A.g),this.b=Wt(A.b),this}copyLinearToSRGB(A){return this.r=bC(A.r),this.g=bC(A.g),this.b=bC(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ne){return me.fromWorkingColorSpace(ND.copy(this),A),Math.round(he(ND.r*255,0,255))*65536+Math.round(he(ND.g*255,0,255))*256+Math.round(he(ND.b*255,0,255))}getHexString(A=ne){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=me.workingColorSpace){me.fromWorkingColorSpace(ND.copy(this),e);let D=ND.r,t=ND.g,C=ND.b,P=Math.max(D,t,C),B=Math.min(D,t,C),s,w,g=(B+P)/2;if(B===P)s=0,w=0;else{let n=P-B;switch(w=g<=.5?n/(P+B):n/(2-P-B),P){case D:s=(t-C)/n+(t<C?6:0);break;case t:s=(C-D)/n+2;break;case C:s=(D-t)/n+4;break}s/=6}return A.h=s,A.s=w,A.l=g,A}getRGB(A,e=me.workingColorSpace){return me.fromWorkingColorSpace(ND.copy(this),e),A.r=ND.r,A.g=ND.g,A.b=ND.b,A}getStyle(A=ne){me.fromWorkingColorSpace(ND.copy(this),A);let e=ND.r,D=ND.g,t=ND.b;return A!==ne?`color(${A} ${e.toFixed(3)} ${D.toFixed(3)} ${t.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(D*255)},${Math.round(t*255)})`}offsetHSL(A,e,D){return this.getHSL(ci),this.setHSL(ci.h+A,ci.s+e,ci.l+D)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,D){return this.r=A.r+(e.r-A.r)*D,this.g=A.g+(e.g-A.g)*D,this.b=A.b+(e.b-A.b)*D,this}lerpHSL(A,e){this.getHSL(ci),A.getHSL(Cs);let D=yP(ci.h,Cs.h,e),t=yP(ci.s,Cs.s,e),C=yP(ci.l,Cs.l,e);return this.setHSL(D,t,C),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,D=this.g,t=this.b,C=A.elements;return this.r=C[0]*e+C[3]*D+C[6]*t,this.g=C[1]*e+C[4]*D+C[7]*t,this.b=C[2]*e+C[5]*D+C[8]*t,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ND=new xA;xA.NAMES=br;var da=0,yD=class extends Gt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:da++}),this.uuid=Tt(),this.name="",this.type="Material",this.blending=Vi,this.side=Qt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Os,this.blendDst=hs,this.blendEquation=qD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xA(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wn,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let D=A[e];if(D===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let t=this[e];if(t===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}t&&t.isColor?t.set(D):t&&t.isVector3&&D&&D.isVector3?t.copy(D):this[e]=D}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let D={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};D.uuid=this.uuid,D.type=this.type,this.name!==""&&(D.name=this.name),this.color&&this.color.isColor&&(D.color=this.color.getHex()),this.roughness!==void 0&&(D.roughness=this.roughness),this.metalness!==void 0&&(D.metalness=this.metalness),this.sheen!==void 0&&(D.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(D.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(D.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(D.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(D.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(D.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(D.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(D.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(D.shininess=this.shininess),this.clearcoat!==void 0&&(D.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(D.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(D.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(D.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(D.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,D.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(D.dispersion=this.dispersion),this.iridescence!==void 0&&(D.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(D.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(D.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(D.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(D.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(D.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(D.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(D.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(D.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(D.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(D.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(D.lightMap=this.lightMap.toJSON(A).uuid,D.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(D.aoMap=this.aoMap.toJSON(A).uuid,D.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(D.bumpMap=this.bumpMap.toJSON(A).uuid,D.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(D.normalMap=this.normalMap.toJSON(A).uuid,D.normalMapType=this.normalMapType,D.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(D.displacementMap=this.displacementMap.toJSON(A).uuid,D.displacementScale=this.displacementScale,D.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(D.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(D.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(D.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(D.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(D.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(D.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(D.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(D.combine=this.combine)),this.envMapRotation!==void 0&&(D.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(D.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(D.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(D.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(D.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(D.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(D.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(D.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(D.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(D.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(D.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(D.size=this.size),this.shadowSide!==null&&(D.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(D.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(D.blending=this.blending),this.side!==Qt&&(D.side=this.side),this.vertexColors===!0&&(D.vertexColors=!0),this.opacity<1&&(D.opacity=this.opacity),this.transparent===!0&&(D.transparent=!0),this.blendSrc!==Os&&(D.blendSrc=this.blendSrc),this.blendDst!==hs&&(D.blendDst=this.blendDst),this.blendEquation!==qD&&(D.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(D.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(D.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(D.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(D.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(D.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(D.depthFunc=this.depthFunc),this.depthTest===!1&&(D.depthTest=this.depthTest),this.depthWrite===!1&&(D.depthWrite=this.depthWrite),this.colorWrite===!1&&(D.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(D.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wn&&(D.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(D.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(D.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(D.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(D.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(D.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(D.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(D.rotation=this.rotation),this.polygonOffset===!0&&(D.polygonOffset=!0),this.polygonOffsetFactor!==0&&(D.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(D.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(D.linewidth=this.linewidth),this.dashSize!==void 0&&(D.dashSize=this.dashSize),this.gapSize!==void 0&&(D.gapSize=this.gapSize),this.scale!==void 0&&(D.scale=this.scale),this.dithering===!0&&(D.dithering=!0),this.alphaTest>0&&(D.alphaTest=this.alphaTest),this.alphaHash===!0&&(D.alphaHash=!0),this.alphaToCoverage===!0&&(D.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(D.premultipliedAlpha=!0),this.forceSinglePass===!0&&(D.forceSinglePass=!0),this.wireframe===!0&&(D.wireframe=!0),this.wireframeLinewidth>1&&(D.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(D.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(D.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(D.flatShading=!0),this.visible===!1&&(D.visible=!1),this.toneMapped===!1&&(D.toneMapped=!1),this.fog===!1&&(D.fog=!1),Object.keys(this.userData).length>0&&(D.userData=this.userData);function t(C){let P=[];for(let B in C){let s=C[B];delete s.metadata,P.push(s)}return P}if(e){let C=t(A.textures),P=t(A.images);C.length>0&&(D.textures=C),P.length>0&&(D.images=P)}return D}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,D=null;if(e!==null){let t=e.length;D=new Array(t);for(let C=0;C!==t;++C)D[C]=e[C].clone()}return this.clippingPlanes=D,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ID=class extends yD{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=Qn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var MD=new G,Ps=new MA,qe=class{constructor(A,e,D=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=D,this.usage=fs,this.updateRanges=[],this.gpuType=Bt,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,D){A*=this.itemSize,D*=e.itemSize;for(let t=0,C=this.itemSize;t<C;t++)this.array[A+t]=e.array[D+t];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,D=this.count;e<D;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(A),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,D=this.count;e<D;e++)MD.fromBufferAttribute(this,e),MD.applyMatrix3(A),this.setXYZ(e,MD.x,MD.y,MD.z);return this}applyMatrix4(A){for(let e=0,D=this.count;e<D;e++)MD.fromBufferAttribute(this,e),MD.applyMatrix4(A),this.setXYZ(e,MD.x,MD.y,MD.z);return this}applyNormalMatrix(A){for(let e=0,D=this.count;e<D;e++)MD.fromBufferAttribute(this,e),MD.applyNormalMatrix(A),this.setXYZ(e,MD.x,MD.y,MD.z);return this}transformDirection(A){for(let e=0,D=this.count;e<D;e++)MD.fromBufferAttribute(this,e),MD.transformDirection(A),this.setXYZ(e,MD.x,MD.y,MD.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let D=this.array[A*this.itemSize+e];return this.normalized&&(D=zt(D,this.array)),D}setComponent(A,e,D){return this.normalized&&(D=We(D,this.array)),this.array[A*this.itemSize+e]=D,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=zt(e,this.array)),e}setX(A,e){return this.normalized&&(e=We(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=zt(e,this.array)),e}setY(A,e){return this.normalized&&(e=We(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=zt(e,this.array)),e}setZ(A,e){return this.normalized&&(e=We(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=zt(e,this.array)),e}setW(A,e){return this.normalized&&(e=We(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,D){return A*=this.itemSize,this.normalized&&(e=We(e,this.array),D=We(D,this.array)),this.array[A+0]=e,this.array[A+1]=D,this}setXYZ(A,e,D,t){return A*=this.itemSize,this.normalized&&(e=We(e,this.array),D=We(D,this.array),t=We(t,this.array)),this.array[A+0]=e,this.array[A+1]=D,this.array[A+2]=t,this}setXYZW(A,e,D,t,C){return A*=this.itemSize,this.normalized&&(e=We(e,this.array),D=We(D,this.array),t=We(t,this.array),C=We(C,this.array)),this.array[A+0]=e,this.array[A+1]=D,this.array[A+2]=t,this.array[A+3]=C,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==fs&&(A.usage=this.usage),A}};var kP=class extends qe{constructor(A,e,D){super(new Uint16Array(A),e,D)}};var VP=class extends qe{constructor(A,e,D){super(new Uint32Array(A),e,D)}};var Re=class extends qe{constructor(A,e,D){super(new Float32Array(A),e,D)}},Oa=0,Ct=new Ie,Xg=new _e,UC=new G,WD=new fD,dP=new fD,uD=new G,DD=class i extends Gt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=Tt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(Yn(A)?VP:kP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,D=0){this.groups.push({start:A,count:e,materialIndex:D})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let D=this.attributes.normal;if(D!==void 0){let C=new Qe().getNormalMatrix(A);D.applyNormalMatrix(C),D.needsUpdate=!0}let t=this.attributes.tangent;return t!==void 0&&(t.transformDirection(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return Ct.makeRotationFromQuaternion(A),this.applyMatrix4(Ct),this}rotateX(A){return Ct.makeRotationX(A),this.applyMatrix4(Ct),this}rotateY(A){return Ct.makeRotationY(A),this.applyMatrix4(Ct),this}rotateZ(A){return Ct.makeRotationZ(A),this.applyMatrix4(Ct),this}translate(A,e,D){return Ct.makeTranslation(A,e,D),this.applyMatrix4(Ct),this}scale(A,e,D){return Ct.makeScale(A,e,D),this.applyMatrix4(Ct),this}lookAt(A){return Xg.lookAt(A),Xg.updateMatrix(),this.applyMatrix4(Xg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(UC).negate(),this.translate(UC.x,UC.y,UC.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let D=[];for(let t=0,C=A.length;t<C;t++){let P=A[t];D.push(P.x,P.y,P.z||0)}this.setAttribute("position",new Re(D,3))}else{let D=Math.min(A.length,e.count);for(let t=0;t<D;t++){let C=A[t];e.setXYZ(t,C.x,C.y,C.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let D=0,t=e.length;D<t;D++){let C=e[D];WD.setFromBufferAttribute(C),this.morphTargetsRelative?(uD.addVectors(this.boundingBox.min,WD.min),this.boundingBox.expandByPoint(uD),uD.addVectors(this.boundingBox.max,WD.max),this.boundingBox.expandByPoint(uD)):(this.boundingBox.expandByPoint(WD.min),this.boundingBox.expandByPoint(WD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new HD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(A){let D=this.boundingSphere.center;if(WD.setFromBufferAttribute(A),e)for(let C=0,P=e.length;C<P;C++){let B=e[C];dP.setFromBufferAttribute(B),this.morphTargetsRelative?(uD.addVectors(WD.min,dP.min),WD.expandByPoint(uD),uD.addVectors(WD.max,dP.max),WD.expandByPoint(uD)):(WD.expandByPoint(dP.min),WD.expandByPoint(dP.max))}WD.getCenter(D);let t=0;for(let C=0,P=A.count;C<P;C++)uD.fromBufferAttribute(A,C),t=Math.max(t,D.distanceToSquared(uD));if(e)for(let C=0,P=e.length;C<P;C++){let B=e[C],s=this.morphTargetsRelative;for(let w=0,g=B.count;w<g;w++)uD.fromBufferAttribute(B,w),s&&(UC.fromBufferAttribute(A,w),uD.add(UC)),t=Math.max(t,D.distanceToSquared(uD))}this.boundingSphere.radius=Math.sqrt(t),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let D=e.position,t=e.normal,C=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*D.count),4));let P=this.getAttribute("tangent"),B=[],s=[];for(let O=0;O<D.count;O++)B[O]=new G,s[O]=new G;let w=new G,g=new G,n=new G,I=new MA,o=new MA,M=new MA,E=new G,a=new G;function r(O,j,T){w.fromBufferAttribute(D,O),g.fromBufferAttribute(D,j),n.fromBufferAttribute(D,T),I.fromBufferAttribute(C,O),o.fromBufferAttribute(C,j),M.fromBufferAttribute(C,T),g.sub(w),n.sub(w),o.sub(I),M.sub(I);let U=1/(o.x*M.y-M.x*o.y);isFinite(U)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-o.y).multiplyScalar(U),a.copy(n).multiplyScalar(o.x).addScaledVector(g,-M.x).multiplyScalar(U),B[O].add(E),B[j].add(E),B[T].add(E),s[O].add(a),s[j].add(a),s[T].add(a))}let l=this.groups;l.length===0&&(l=[{start:0,count:A.count}]);for(let O=0,j=l.length;O<j;++O){let T=l[O],U=T.start,p=T.count;for(let Z=U,X=U+p;Z<X;Z+=3)r(A.getX(Z+0),A.getX(Z+1),A.getX(Z+2))}let z=new G,c=new G,h=new G,d=new G;function Q(O){h.fromBufferAttribute(t,O),d.copy(h);let j=B[O];z.copy(j),z.sub(h.multiplyScalar(h.dot(j))).normalize(),c.crossVectors(d,j);let U=c.dot(s[O])<0?-1:1;P.setXYZW(O,z.x,z.y,z.z,U)}for(let O=0,j=l.length;O<j;++O){let T=l[O],U=T.start,p=T.count;for(let Z=U,X=U+p;Z<X;Z+=3)Q(A.getX(Z+0)),Q(A.getX(Z+1)),Q(A.getX(Z+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let D=this.getAttribute("normal");if(D===void 0)D=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",D);else for(let I=0,o=D.count;I<o;I++)D.setXYZ(I,0,0,0);let t=new G,C=new G,P=new G,B=new G,s=new G,w=new G,g=new G,n=new G;if(A)for(let I=0,o=A.count;I<o;I+=3){let M=A.getX(I+0),E=A.getX(I+1),a=A.getX(I+2);t.fromBufferAttribute(e,M),C.fromBufferAttribute(e,E),P.fromBufferAttribute(e,a),g.subVectors(P,C),n.subVectors(t,C),g.cross(n),B.fromBufferAttribute(D,M),s.fromBufferAttribute(D,E),w.fromBufferAttribute(D,a),B.add(g),s.add(g),w.add(g),D.setXYZ(M,B.x,B.y,B.z),D.setXYZ(E,s.x,s.y,s.z),D.setXYZ(a,w.x,w.y,w.z)}else for(let I=0,o=e.count;I<o;I+=3)t.fromBufferAttribute(e,I+0),C.fromBufferAttribute(e,I+1),P.fromBufferAttribute(e,I+2),g.subVectors(P,C),n.subVectors(t,C),g.cross(n),D.setXYZ(I+0,g.x,g.y,g.z),D.setXYZ(I+1,g.x,g.y,g.z),D.setXYZ(I+2,g.x,g.y,g.z);this.normalizeNormals(),D.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,D=A.count;e<D;e++)uD.fromBufferAttribute(A,e),uD.normalize(),A.setXYZ(e,uD.x,uD.y,uD.z)}toNonIndexed(){function A(B,s){let w=B.array,g=B.itemSize,n=B.normalized,I=new w.constructor(s.length*g),o=0,M=0;for(let E=0,a=s.length;E<a;E++){B.isInterleavedBufferAttribute?o=s[E]*B.data.stride+B.offset:o=s[E]*g;for(let r=0;r<g;r++)I[M++]=w[o++]}return new qe(I,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,D=this.index.array,t=this.attributes;for(let B in t){let s=t[B],w=A(s,D);e.setAttribute(B,w)}let C=this.morphAttributes;for(let B in C){let s=[],w=C[B];for(let g=0,n=w.length;g<n;g++){let I=w[g],o=A(I,D);s.push(o)}e.morphAttributes[B]=s}e.morphTargetsRelative=this.morphTargetsRelative;let P=this.groups;for(let B=0,s=P.length;B<s;B++){let w=P[B];e.addGroup(w.start,w.count,w.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let s=this.parameters;for(let w in s)s[w]!==void 0&&(A[w]=s[w]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let D=this.attributes;for(let s in D){let w=D[s];A.data.attributes[s]=w.toJSON(A.data)}let t={},C=!1;for(let s in this.morphAttributes){let w=this.morphAttributes[s],g=[];for(let n=0,I=w.length;n<I;n++){let o=w[n];g.push(o.toJSON(A.data))}g.length>0&&(t[s]=g,C=!0)}C&&(A.data.morphAttributes=t,A.data.morphTargetsRelative=this.morphTargetsRelative);let P=this.groups;P.length>0&&(A.data.groups=JSON.parse(JSON.stringify(P)));let B=this.boundingSphere;return B!==null&&(A.data.boundingSphere={center:B.center.toArray(),radius:B.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let D=A.index;D!==null&&this.setIndex(D.clone(e));let t=A.attributes;for(let w in t){let g=t[w];this.setAttribute(w,g.clone(e))}let C=A.morphAttributes;for(let w in C){let g=[],n=C[w];for(let I=0,o=n.length;I<o;I++)g.push(n[I].clone(e));this.morphAttributes[w]=g}this.morphTargetsRelative=A.morphTargetsRelative;let P=A.groups;for(let w=0,g=P.length;w<g;w++){let n=P[w];this.addGroup(n.start,n.count,n.materialIndex)}let B=A.boundingBox;B!==null&&(this.boundingBox=B.clone());let s=A.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=new Ie,bi=new zi,Bs=new HD,vo=new G,ss=new G,ws=new G,gs=new G,Wg=new G,ns=new G,uo=new G,Is=new G,y=class extends _e{constructor(A=new DD,e=new ID){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}getVertexPosition(A,e){let D=this.geometry,t=D.attributes.position,C=D.morphAttributes.position,P=D.morphTargetsRelative;e.fromBufferAttribute(t,A);let B=this.morphTargetInfluences;if(C&&B){ns.set(0,0,0);for(let s=0,w=C.length;s<w;s++){let g=B[s],n=C[s];g!==0&&(Wg.fromBufferAttribute(n,A),P?ns.addScaledVector(Wg,g):ns.addScaledVector(Wg.sub(e),g))}e.add(ns)}return e}raycast(A,e){let D=this.geometry,t=this.material,C=this.matrixWorld;t!==void 0&&(D.boundingSphere===null&&D.computeBoundingSphere(),Bs.copy(D.boundingSphere),Bs.applyMatrix4(C),bi.copy(A.ray).recast(A.near),!(Bs.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Bs,vo)===null||bi.origin.distanceToSquared(vo)>(A.far-A.near)**2))&&(lo.copy(C).invert(),bi.copy(A.ray).applyMatrix4(lo),!(D.boundingBox!==null&&bi.intersectsBox(D.boundingBox)===!1)&&this._computeIntersections(A,e,bi)))}_computeIntersections(A,e,D){let t,C=this.geometry,P=this.material,B=C.index,s=C.attributes.position,w=C.attributes.uv,g=C.attributes.uv1,n=C.attributes.normal,I=C.groups,o=C.drawRange;if(B!==null)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],l=Math.max(a.start,o.start),z=Math.min(B.count,Math.min(a.start+a.count,o.start+o.count));for(let c=l,h=z;c<h;c+=3){let d=B.getX(c),Q=B.getX(c+1),O=B.getX(c+2);t=os(this,r,A,D,w,g,n,d,Q,O),t&&(t.faceIndex=Math.floor(c/3),t.face.materialIndex=a.materialIndex,e.push(t))}}else{let M=Math.max(0,o.start),E=Math.min(B.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let l=B.getX(a),z=B.getX(a+1),c=B.getX(a+2);t=os(this,P,A,D,w,g,n,l,z,c),t&&(t.faceIndex=Math.floor(a/3),e.push(t))}}else if(s!==void 0)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],l=Math.max(a.start,o.start),z=Math.min(s.count,Math.min(a.start+a.count,o.start+o.count));for(let c=l,h=z;c<h;c+=3){let d=c,Q=c+1,O=c+2;t=os(this,r,A,D,w,g,n,d,Q,O),t&&(t.faceIndex=Math.floor(c/3),t.face.materialIndex=a.materialIndex,e.push(t))}}else{let M=Math.max(0,o.start),E=Math.min(s.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let l=a,z=a+1,c=a+2;t=os(this,P,A,D,w,g,n,l,z,c),t&&(t.faceIndex=Math.floor(a/3),e.push(t))}}}};function ha(i,A,e,D,t,C,P,B){let s;if(A.side===dD?s=D.intersectTriangle(P,C,t,!0,B):s=D.intersectTriangle(t,C,P,A.side===Qt,B),s===null)return null;Is.copy(B),Is.applyMatrix4(i.matrixWorld);let w=e.ray.origin.distanceTo(Is);return w<e.near||w>e.far?null:{distance:w,point:Is.clone(),object:i}}function os(i,A,e,D,t,C,P,B,s,w){i.getVertexPosition(B,ss),i.getVertexPosition(s,ws),i.getVertexPosition(w,gs);let g=ha(i,A,e,D,ss,ws,gs,uo);if(g){let n=new G;Kt.getBarycoord(uo,ss,ws,gs,n),t&&(g.uv=Kt.getInterpolatedAttribute(t,B,s,w,n,new MA)),C&&(g.uv1=Kt.getInterpolatedAttribute(C,B,s,w,n,new MA)),P&&(g.normal=Kt.getInterpolatedAttribute(P,B,s,w,n,new G),g.normal.dot(D.direction)>0&&g.normal.multiplyScalar(-1));let I={a:B,b:s,c:w,normal:new G,materialIndex:0};Kt.getNormal(ss,ws,gs,I.normal),g.face=I,g.barycoord=n}return g}var Ee=class i extends DD{constructor(A=1,e=1,D=1,t=1,C=1,P=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:D,widthSegments:t,heightSegments:C,depthSegments:P};let B=this;t=Math.floor(t),C=Math.floor(C),P=Math.floor(P);let s=[],w=[],g=[],n=[],I=0,o=0;M("z","y","x",-1,-1,D,e,A,P,C,0),M("z","y","x",1,-1,D,e,-A,P,C,1),M("x","z","y",1,1,A,D,e,t,P,2),M("x","z","y",1,-1,A,D,-e,t,P,3),M("x","y","z",1,-1,A,e,D,t,C,4),M("x","y","z",-1,-1,A,e,-D,t,C,5),this.setIndex(s),this.setAttribute("position",new Re(w,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(n,2));function M(E,a,r,l,z,c,h,d,Q,O,j){let T=c/Q,U=h/O,p=c/2,Z=h/2,X=d/2,AA=Q+1,_=O+1,PA=0,$=0,wA=new G;for(let hA=0;hA<_;hA++){let JA=hA*U-Z;for(let se=0;se<AA;se++){let $A=se*T-p;wA[E]=$A*l,wA[a]=JA*z,wA[r]=X,w.push(wA.x,wA.y,wA.z),wA[E]=0,wA[a]=0,wA[r]=d>0?1:-1,g.push(wA.x,wA.y,wA.z),n.push(se/Q),n.push(1-hA/O),PA+=1}}for(let hA=0;hA<O;hA++)for(let JA=0;JA<Q;JA++){let se=I+JA+AA*hA,$A=I+JA+AA*(hA+1),sA=I+(JA+1)+AA*(hA+1),CA=I+(JA+1)+AA*hA;s.push(se,$A,CA),s.push($A,sA,CA),$+=6}B.addGroup(o,$,j),o+=$,I+=PA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function BC(i){let A={};for(let e in i){A[e]={};for(let D in i[e]){let t=i[e][D];t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)?t.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][D]=null):A[e][D]=t.clone():Array.isArray(t)?A[e][D]=t.slice():A[e][D]=t}}return A}function xD(i){let A={};for(let e=0;e<i.length;e++){let D=BC(i[e]);for(let t in D)A[t]=D[t]}return A}function fa(i){let A=[];for(let e=0;e<i.length;e++)A.push(i[e].clone());return A}function bn(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:me.workingColorSpace}var pD={clone:BC,merge:xD},Ua=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ga=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,AD=class extends yD{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ua,this.fragmentShader=Ga,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=BC(A.uniforms),this.uniformsGroups=fa(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let t in this.uniforms){let P=this.uniforms[t].value;P&&P.isTexture?e.uniforms[t]={type:"t",value:P.toJSON(A).uuid}:P&&P.isColor?e.uniforms[t]={type:"c",value:P.getHex()}:P&&P.isVector2?e.uniforms[t]={type:"v2",value:P.toArray()}:P&&P.isVector3?e.uniforms[t]={type:"v3",value:P.toArray()}:P&&P.isVector4?e.uniforms[t]={type:"v4",value:P.toArray()}:P&&P.isMatrix3?e.uniforms[t]={type:"m3",value:P.toArray()}:P&&P.isMatrix4?e.uniforms[t]={type:"m4",value:P.toArray()}:e.uniforms[t]={value:P}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let D={};for(let t in this.extensions)this.extensions[t]===!0&&(D[t]=!0);return Object.keys(D).length>0&&(e.extensions=D),e}},HP=class extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ut}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new G,Oo=new MA,ho=new MA,aD=class extends HP{constructor(A=50,e=1,D=.1,t=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=D,this.far=t,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(NP*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(NP*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,D){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-A/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),D.set(Ei.x,Ei.y).multiplyScalar(-A/Ei.z)}getViewSize(A,e){return this.getViewBounds(A,Oo,ho),e.subVectors(ho,Oo)}setViewOffset(A,e,D,t,C,P){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=D,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(NP*.5*this.fov)/this.zoom,D=2*e,t=this.aspect*D,C=-.5*t,P=this.view;if(this.view!==null&&this.view.enabled){let s=P.fullWidth,w=P.fullHeight;C+=P.offsetX*t/s,e-=P.offsetY*D/w,t*=P.width/s,D*=P.height/w}let B=this.filmOffset;B!==0&&(C+=A*B/this.getFilmWidth()),this.projectionMatrix.makePerspective(C,C+t,e,e-D,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},GC=-90,mC=1,Ls=class extends _e{constructor(A,e,D){super(),this.type="CubeCamera",this.renderTarget=D,this.coordinateSystem=null,this.activeMipmapLevel=0;let t=new aD(GC,mC,A,e);t.layers=this.layers,this.add(t);let C=new aD(GC,mC,A,e);C.layers=this.layers,this.add(C);let P=new aD(GC,mC,A,e);P.layers=this.layers,this.add(P);let B=new aD(GC,mC,A,e);B.layers=this.layers,this.add(B);let s=new aD(GC,mC,A,e);s.layers=this.layers,this.add(s);let w=new aD(GC,mC,A,e);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[D,t,C,P,B,s]=e;for(let w of e)this.remove(w);if(A===Ut)D.up.set(0,1,0),D.lookAt(1,0,0),t.up.set(0,1,0),t.lookAt(-1,0,0),C.up.set(0,0,-1),C.lookAt(0,1,0),P.up.set(0,0,1),P.lookAt(0,-1,0),B.up.set(0,1,0),B.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(A===pP)D.up.set(0,-1,0),D.lookAt(-1,0,0),t.up.set(0,-1,0),t.lookAt(1,0,0),C.up.set(0,0,1),C.lookAt(0,1,0),P.up.set(0,0,-1),P.lookAt(0,-1,0),B.up.set(0,-1,0),B.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let w of e)this.add(w),w.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:D,activeMipmapLevel:t}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[C,P,B,s,w,g]=this.children,n=A.getRenderTarget(),I=A.getActiveCubeFace(),o=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=D.texture.generateMipmaps;D.texture.generateMipmaps=!1,A.setRenderTarget(D,0,t),A.render(e,C),A.setRenderTarget(D,1,t),A.render(e,P),A.setRenderTarget(D,2,t),A.render(e,B),A.setRenderTarget(D,3,t),A.render(e,s),A.setRenderTarget(D,4,t),A.render(e,w),D.texture.generateMipmaps=E,A.setRenderTarget(D,5,t),A.render(e,g),A.setRenderTarget(n,I,o),A.xr.enabled=M,D.texture.needsPMREMUpdate=!0}},ZP=class extends jD{constructor(A,e,D,t,C,P,B,s,w,g){A=A!==void 0?A:[],e=e!==void 0?e:tC,super(A,e,D,t,C,P,B,s,w,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Ns=class extends oD{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let D={width:A,height:A,depth:1},t=[D,D,D,D,D,D];this.texture=new ZP(t,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bD}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let D={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},t=new Ee(5,5,5),C=new AD({name:"CubemapFromEquirect",uniforms:BC(D.uniforms),vertexShader:D.vertexShader,fragmentShader:D.fragmentShader,side:dD,blending:TD});C.uniforms.tEquirect.value=e;let P=new y(t,C),B=e.minFilter;return e.minFilter===vt&&(e.minFilter=bD),new Ls(1,10,this).update(A,P),e.minFilter=B,P.geometry.dispose(),P.material.dispose(),this}clear(A,e,D,t){let C=A.getRenderTarget();for(let P=0;P<6;P++)A.setRenderTarget(this,P),A.clear(e,D,t);A.setRenderTarget(C)}};var JP=class i{constructor(A,e=1,D=1e3){this.isFog=!0,this.name="",this.color=new xA(A),this.near=e,this.far=D}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},SC=class extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=fs,this.updateRanges=[],this.version=0,this.uuid=Tt()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,D){A*=this.stride,D*=e.stride;for(let t=0,C=this.stride;t<C;t++)this.array[A+t]=e.array[D+t];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),D=new this.constructor(e,this.stride);return D.setUsage(this.usage),D}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},YD=new G,Ti=class i{constructor(A,e,D,t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=D,this.normalized=t}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,D=this.data.count;e<D;e++)YD.fromBufferAttribute(this,e),YD.applyMatrix4(A),this.setXYZ(e,YD.x,YD.y,YD.z);return this}applyNormalMatrix(A){for(let e=0,D=this.count;e<D;e++)YD.fromBufferAttribute(this,e),YD.applyNormalMatrix(A),this.setXYZ(e,YD.x,YD.y,YD.z);return this}transformDirection(A){for(let e=0,D=this.count;e<D;e++)YD.fromBufferAttribute(this,e),YD.transformDirection(A),this.setXYZ(e,YD.x,YD.y,YD.z);return this}getComponent(A,e){let D=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(D=zt(D,this.array)),D}setComponent(A,e,D){return this.normalized&&(D=We(D,this.array)),this.data.array[A*this.data.stride+this.offset+e]=D,this}setX(A,e){return this.normalized&&(e=We(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=We(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=We(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=We(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=zt(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=zt(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=zt(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=zt(e,this.array)),e}setXY(A,e,D){return A=A*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),D=We(D,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this}setXYZ(A,e,D,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),D=We(D,this.array),t=We(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this.data.array[A+2]=t,this}setXYZW(A,e,D,t,C){return A=A*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),D=We(D,this.array),t=We(t,this.array),C=We(C,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this.data.array[A+2]=t,this.data.array[A+3]=C,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let D=0;D<this.count;D++){let t=D*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[t+C])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let D=0;D<this.count;D++){let t=D*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[t+C])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kC=class extends yD{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},LC,OP=new G,NC=new G,yC=new G,xC=new MA,hP=new MA,Rr=new Ie,rs=new G,fP=new G,Ms=new G,fo=new MA,qg=new MA,Uo=new MA,KP=class extends _e{constructor(A=new kC){if(super(),this.isSprite=!0,this.type="Sprite",LC===void 0){LC=new DD;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),D=new Xi(e,5);LC.setIndex([0,1,2,0,2,3]),LC.setAttribute("position",new Ti(D,3,0,!1)),LC.setAttribute("uv",new Ti(D,2,3,!1))}this.geometry=LC,this.material=A,this.center=new MA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),NC.setFromMatrixScale(this.matrixWorld),Rr.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),yC.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&NC.multiplyScalar(-yC.z);let D=this.material.rotation,t,C;D!==0&&(C=Math.cos(D),t=Math.sin(D));let P=this.center;as(rs.set(-.5,-.5,0),yC,P,NC,t,C),as(fP.set(.5,-.5,0),yC,P,NC,t,C),as(Ms.set(.5,.5,0),yC,P,NC,t,C),fo.set(0,0),qg.set(1,0),Uo.set(1,1);let B=A.ray.intersectTriangle(rs,fP,Ms,!1,OP);if(B===null&&(as(fP.set(-.5,.5,0),yC,P,NC,t,C),qg.set(0,1),B=A.ray.intersectTriangle(rs,Ms,fP,!1,OP),B===null))return;let s=A.ray.origin.distanceTo(OP);s<A.near||s>A.far||e.push({distance:s,point:OP.clone(),uv:Kt.getInterpolation(OP,rs,fP,Ms,fo,qg,Uo,new MA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function as(i,A,e,D,t,C){xC.subVectors(i,e).addScalar(.5).multiply(D),t!==void 0?(hP.x=C*xC.x-t*xC.y,hP.y=t*xC.x+C*xC.y):hP.copy(xC),i.copy(A),i.x+=hP.x,i.y+=hP.y,i.applyMatrix4(Rr)}var Go=new G,mo=new He,Lo=new He,ma=new G,No=new Ie,cs=new G,_g=new HD,yo=new Ie,$g=new zi,Qi=class extends y{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sn,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new fD),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let D=0;D<e.count;D++)this.getVertexPosition(D,cs),this.boundingBox.expandByPoint(cs)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new HD),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let D=0;D<e.count;D++)this.getVertexPosition(D,cs),this.boundingSphere.expandByPoint(cs)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let D=this.material,t=this.matrixWorld;D!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_g.copy(this.boundingSphere),_g.applyMatrix4(t),A.ray.intersectsSphere(_g)!==!1&&(yo.copy(t).invert(),$g.copy(A.ray).applyMatrix4(yo),!(this.boundingBox!==null&&$g.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,$g)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new He,e=this.geometry.attributes.skinWeight;for(let D=0,t=e.count;D<t;D++){A.fromBufferAttribute(e,D);let C=1/A.manhattanLength();C!==1/0?A.multiplyScalar(C):A.set(1,0,0,0),e.setXYZW(D,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===sn?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let D=this.skeleton,t=this.geometry;mo.fromBufferAttribute(t.attributes.skinIndex,A),Lo.fromBufferAttribute(t.attributes.skinWeight,A),Go.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let C=0;C<4;C++){let P=Lo.getComponent(C);if(P!==0){let B=mo.getComponent(C);No.multiplyMatrices(D.bones[B].matrixWorld,D.boneInverses[B]),e.addScaledVector(ma.copy(Go).applyMatrix4(No),P)}}return e.applyMatrix4(this.bindMatrixInverse)}},VC=class extends _e{constructor(){super(),this.isBone=!0,this.type="Bone"}},_t=class extends jD{constructor(A=null,e=1,D=1,t,C,P,B,s,w=ED,g=ED,n,I){super(null,P,B,s,w,g,t,C,n,I),this.isDataTexture=!0,this.image={data:A,width:e,height:D},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xo=new Ie,La=new Ie,XP=class i{constructor(A=[],e=[]){this.uuid=Tt(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let D=0,t=this.bones.length;D<t;D++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let D=new Ie;this.bones[A]&&D.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(D)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let D=this.bones[A];D&&D.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let D=this.bones[A];D&&(D.parent&&D.parent.isBone?(D.matrix.copy(D.parent.matrixWorld).invert(),D.matrix.multiply(D.matrixWorld)):D.matrix.copy(D.matrixWorld),D.matrix.decompose(D.position,D.quaternion,D.scale))}}update(){let A=this.bones,e=this.boneInverses,D=this.boneMatrices,t=this.boneTexture;for(let C=0,P=A.length;C<P;C++){let B=A[C]?A[C].matrixWorld:La;xo.multiplyMatrices(B,e[C]),xo.toArray(D,C*16)}t!==null&&(t.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let D=new _t(e,A,A,RD,Bt);return D.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=D,this}getBoneByName(A){for(let e=0,D=this.bones.length;e<D;e++){let t=this.bones[e];if(t.name===A)return t}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let D=0,t=A.bones.length;D<t;D++){let C=A.bones[D],P=e[C];P===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",C),P=new VC),this.bones.push(P),this.boneInverses.push(new Ie().fromArray(A.boneInverses[D]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,D=this.boneInverses;for(let t=0,C=e.length;t<C;t++){let P=e[t];A.bones.push(P.uuid);let B=D[t];A.boneInverses.push(B.toArray())}return A}},ji=class extends qe{constructor(A,e,D,t=1){super(A,e,D),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=t}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},YC=new Ie,Yo=new Ie,Es=[],bo=new fD,Na=new Ie,UP=new y,GP=new HD,ZD=class extends y{constructor(A,e,D){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(D*16),16),this.instanceColor=null,this.morphTexture=null,this.count=D,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<D;t++)this.setMatrixAt(t,Na)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fD),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let D=0;D<e;D++)this.getMatrixAt(D,YC),bo.copy(A.boundingBox).applyMatrix4(YC),this.boundingBox.union(bo)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new HD),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let D=0;D<e;D++)this.getMatrixAt(D,YC),GP.copy(A.boundingSphere).applyMatrix4(YC),this.boundingSphere.union(GP)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let D=e.morphTargetInfluences,t=this.morphTexture.source.data.data,C=D.length+1,P=A*C+1;for(let B=0;B<D.length;B++)D[B]=t[P+B]}raycast(A,e){let D=this.matrixWorld,t=this.count;if(UP.geometry=this.geometry,UP.material=this.material,UP.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),GP.copy(this.boundingSphere),GP.applyMatrix4(D),A.ray.intersectsSphere(GP)!==!1))for(let C=0;C<t;C++){this.getMatrixAt(C,YC),Yo.multiplyMatrices(D,YC),UP.matrixWorld=Yo,UP.raycast(A,Es);for(let P=0,B=Es.length;P<B;P++){let s=Es[P];s.instanceId=C,s.object=this,e.push(s)}Es.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let D=e.morphTargetInfluences,t=D.length+1;this.morphTexture===null&&(this.morphTexture=new _t(new Float32Array(t*this.count),t,this.count,Qw,Bt));let C=this.morphTexture.source.data.data,P=0;for(let w=0;w<D.length;w++)P+=D[w];let B=this.geometry.morphTargetsRelative?1:1-P,s=t*A;C[s]=B,C.set(D,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},An=new G,ya=new G,xa=new Qe,ht=class{constructor(A=new G(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,D,t){return this.normal.set(A,e,D),this.constant=t,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,D){let t=An.subVectors(D,e).cross(ya.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(t,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let D=A.delta(An),t=this.normal.dot(D);if(t===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let C=-(A.start.dot(this.normal)+this.constant)/t;return C<0||C>1?null:e.copy(A.start).addScaledVector(D,C)}intersectsLine(A){let e=this.distanceToPoint(A.start),D=this.distanceToPoint(A.end);return e<0&&D>0||D<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let D=e||xa.getNormalMatrix(A),t=this.coplanarPoint(An).applyMatrix4(A),C=this.normal.applyMatrix3(D).normalize();return this.constant=-t.dot(C),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new HD,zs=new G,HC=class{constructor(A=new ht,e=new ht,D=new ht,t=new ht,C=new ht,P=new ht){this.planes=[A,e,D,t,C,P]}set(A,e,D,t,C,P){let B=this.planes;return B[0].copy(A),B[1].copy(e),B[2].copy(D),B[3].copy(t),B[4].copy(C),B[5].copy(P),this}copy(A){let e=this.planes;for(let D=0;D<6;D++)e[D].copy(A.planes[D]);return this}setFromProjectionMatrix(A,e=Ut){let D=this.planes,t=A.elements,C=t[0],P=t[1],B=t[2],s=t[3],w=t[4],g=t[5],n=t[6],I=t[7],o=t[8],M=t[9],E=t[10],a=t[11],r=t[12],l=t[13],z=t[14],c=t[15];if(D[0].setComponents(s-C,I-w,a-o,c-r).normalize(),D[1].setComponents(s+C,I+w,a+o,c+r).normalize(),D[2].setComponents(s+P,I+g,a+M,c+l).normalize(),D[3].setComponents(s-P,I-g,a-M,c-l).normalize(),D[4].setComponents(s-B,I-n,a-E,c-z).normalize(),e===Ut)D[5].setComponents(s+B,I+n,a+E,c+z).normalize();else if(e===pP)D[5].setComponents(B,n,E,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Ri.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(A){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(A.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(A){let e=this.planes,D=A.center,t=-A.radius;for(let C=0;C<6;C++)if(e[C].distanceToPoint(D)<t)return!1;return!0}intersectsBox(A){let e=this.planes;for(let D=0;D<6;D++){let t=e[D];if(zs.x=t.normal.x>0?A.max.x:A.min.x,zs.y=t.normal.y>0?A.max.y:A.min.y,zs.z=t.normal.z>0?A.max.z:A.min.z,t.distanceToPoint(zs)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let D=0;D<6;D++)if(e[D].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ZC=class extends yD{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},ys=new G,xs=new G,Ro=new Ie,mP=new zi,Ts=new HD,en=new G,po=new G,Wi=class extends _e{constructor(A=new DD,e=new ZC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,D=[0];for(let t=1,C=e.count;t<C;t++)ys.fromBufferAttribute(e,t-1),xs.fromBufferAttribute(e,t),D[t]=D[t-1],D[t]+=ys.distanceTo(xs);A.setAttribute("lineDistance",new Re(D,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let D=this.geometry,t=this.matrixWorld,C=A.params.Line.threshold,P=D.drawRange;if(D.boundingSphere===null&&D.computeBoundingSphere(),Ts.copy(D.boundingSphere),Ts.applyMatrix4(t),Ts.radius+=C,A.ray.intersectsSphere(Ts)===!1)return;Ro.copy(t).invert(),mP.copy(A.ray).applyMatrix4(Ro);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),s=B*B,w=this.isLineSegments?2:1,g=D.index,I=D.attributes.position;if(g!==null){let o=Math.max(0,P.start),M=Math.min(g.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=g.getX(E),l=g.getX(E+1),z=Qs(this,A,mP,s,r,l);z&&e.push(z)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(o),r=Qs(this,A,mP,s,E,a);r&&e.push(r)}}else{let o=Math.max(0,P.start),M=Math.min(I.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=Qs(this,A,mP,s,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=Qs(this,A,mP,s,M-1,o);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function Qs(i,A,e,D,t,C){let P=i.geometry.attributes.position;if(ys.fromBufferAttribute(P,t),xs.fromBufferAttribute(P,C),e.distanceSqToSegment(ys,xs,en,po)>D)return;en.applyMatrix4(i.matrixWorld);let s=A.ray.origin.distanceTo(en);if(!(s<A.near||s>A.far))return{distance:s,point:po.clone().applyMatrix4(i.matrixWorld),index:t,face:null,faceIndex:null,barycoord:null,object:i}}var Fo=new G,So=new G,WP=class extends Wi{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,D=[];for(let t=0,C=e.count;t<C;t+=2)Fo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,t+1),D[t]=t===0?0:D[t-1],D[t+1]=D[t]+Fo.distanceTo(So);A.setAttribute("lineDistance",new Re(D,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},qP=class extends Wi{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},$t=class extends yD{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},ko=new Ie,gn=new zi,js=new HD,ls=new G,li=class extends _e{constructor(A=new DD,e=new $t){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let D=this.geometry,t=this.matrixWorld,C=A.params.Points.threshold,P=D.drawRange;if(D.boundingSphere===null&&D.computeBoundingSphere(),js.copy(D.boundingSphere),js.applyMatrix4(t),js.radius+=C,A.ray.intersectsSphere(js)===!1)return;ko.copy(t).invert(),gn.copy(A.ray).applyMatrix4(ko);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),s=B*B,w=D.index,n=D.attributes.position;if(w!==null){let I=Math.max(0,P.start),o=Math.min(w.count,P.start+P.count);for(let M=I,E=o;M<E;M++){let a=w.getX(M);ls.fromBufferAttribute(n,a),Vo(ls,a,s,t,A,e,this)}}else{let I=Math.max(0,P.start),o=Math.min(n.count,P.start+P.count);for(let M=I,E=o;M<E;M++)ls.fromBufferAttribute(n,M),Vo(ls,M,s,t,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function Vo(i,A,e,D,t,C,P){let B=gn.distanceSqToPoint(i);if(B<e){let s=new G;gn.closestPointToPoint(i,s),s.applyMatrix4(D);let w=t.ray.origin.distanceTo(s);if(w<t.near||w>t.far)return;C.push({distance:w,distanceToRay:Math.sqrt(B),point:s,index:A,face:null,faceIndex:null,barycoord:null,object:P})}}var Ne=class extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}};var fe=class extends jD{constructor(A,e,D,t,C,P,B,s,w){super(A,e,D,t,C,P,B,s,w),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends jD{constructor(A,e,D,t,C,P,B,s,w,g=ki){if(g!==ki&&g!==qt)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");D===void 0&&g===ki&&(D=ui),D===void 0&&g===qt&&(D=Bi),super(null,t,C,P,B,s,g,D,w),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=B!==void 0?B:ED,this.minFilter=s!==void 0?s:ED,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_D=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let D=this.getUtoTmapping(A);return this.getPoint(D,e)}getPoints(A=5){let e=[];for(let D=0;D<=A;D++)e.push(this.getPoint(D/A));return e}getSpacedPoints(A=5){let e=[];for(let D=0;D<=A;D++)e.push(this.getPointAt(D/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],D,t=this.getPoint(0),C=0;e.push(0);for(let P=1;P<=A;P++)D=this.getPoint(P/A),C+=D.distanceTo(t),e.push(C),t=D;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let D=this.getLengths(),t=0,C=D.length,P;e?P=e:P=A*D[C-1];let B=0,s=C-1,w;for(;B<=s;)if(t=Math.floor(B+(s-B)/2),w=D[t]-P,w<0)B=t+1;else if(w>0)s=t-1;else{s=t;break}if(t=s,D[t]===P)return t/(C-1);let g=D[t],I=D[t+1]-g,o=(P-g)/I;return(t+o)/(C-1)}getTangent(A,e){let t=A-1e-4,C=A+1e-4;t<0&&(t=0),C>1&&(C=1);let P=this.getPoint(t),B=this.getPoint(C),s=e||(P.isVector2?new MA:new G);return s.copy(B).sub(P).normalize(),s}getTangentAt(A,e){let D=this.getUtoTmapping(A);return this.getTangent(D,e)}computeFrenetFrames(A,e){let D=new G,t=[],C=[],P=[],B=new G,s=new Ie;for(let o=0;o<=A;o++){let M=o/A;t[o]=this.getTangentAt(M,new G)}C[0]=new G,P[0]=new G;let w=Number.MAX_VALUE,g=Math.abs(t[0].x),n=Math.abs(t[0].y),I=Math.abs(t[0].z);g<=w&&(w=g,D.set(1,0,0)),n<=w&&(w=n,D.set(0,1,0)),I<=w&&D.set(0,0,1),B.crossVectors(t[0],D).normalize(),C[0].crossVectors(t[0],B),P[0].crossVectors(t[0],C[0]);for(let o=1;o<=A;o++){if(C[o]=C[o-1].clone(),P[o]=P[o-1].clone(),B.crossVectors(t[o-1],t[o]),B.length()>Number.EPSILON){B.normalize();let M=Math.acos(he(t[o-1].dot(t[o]),-1,1));C[o].applyMatrix4(s.makeRotationAxis(B,M))}P[o].crossVectors(t[o],C[o])}if(e===!0){let o=Math.acos(he(C[0].dot(C[A]),-1,1));o/=A,t[0].dot(B.crossVectors(C[0],C[A]))>0&&(o=-o);for(let M=1;M<=A;M++)C[M].applyMatrix4(s.makeRotationAxis(t[M],o*M)),P[M].crossVectors(t[M],C[M])}return{tangents:t,normals:C,binormals:P}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},JC=class extends _D{constructor(A=0,e=0,D=1,t=1,C=0,P=Math.PI*2,B=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=D,this.yRadius=t,this.aStartAngle=C,this.aEndAngle=P,this.aClockwise=B,this.aRotation=s}getPoint(A,e=new MA){let D=e,t=Math.PI*2,C=this.aEndAngle-this.aStartAngle,P=Math.abs(C)<Number.EPSILON;for(;C<0;)C+=t;for(;C>t;)C-=t;C<Number.EPSILON&&(P?C=0:C=t),this.aClockwise===!0&&!P&&(C===t?C=-t:C=C-t);let B=this.aStartAngle+A*C,s=this.aX+this.xRadius*Math.cos(B),w=this.aY+this.yRadius*Math.sin(B);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),I=s-this.aX,o=w-this.aY;s=I*g-o*n+this.aX,w=I*n+o*g+this.aY}return D.set(s,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Ys=class extends JC{constructor(A,e,D,t,C,P){super(A,e,D,D,t,C,P),this.isArcCurve=!0,this.type="ArcCurve"}};function Rn(){let i=0,A=0,e=0,D=0;function t(C,P,B,s){i=C,A=B,e=-3*C+3*P-2*B-s,D=2*C-2*P+B+s}return{initCatmullRom:function(C,P,B,s,w){t(P,B,w*(B-C),w*(s-P))},initNonuniformCatmullRom:function(C,P,B,s,w,g,n){let I=(P-C)/w-(B-C)/(w+g)+(B-P)/g,o=(B-P)/g-(s-P)/(g+n)+(s-B)/n;I*=g,o*=g,t(P,B,I,o)},calc:function(C){let P=C*C,B=P*C;return i+A*C+e*P+D*B}}}var vs=new G,Dn=new Rn,tn=new Rn,Cn=new Rn,bs=class extends _D{constructor(A=[],e=!1,D="centripetal",t=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=D,this.tension=t}getPoint(A,e=new G){let D=e,t=this.points,C=t.length,P=(C-(this.closed?0:1))*A,B=Math.floor(P),s=P-B;this.closed?B+=B>0?0:(Math.floor(Math.abs(B)/C)+1)*C:s===0&&B===C-1&&(B=C-2,s=1);let w,g;this.closed||B>0?w=t[(B-1)%C]:(vs.subVectors(t[0],t[1]).add(t[0]),w=vs);let n=t[B%C],I=t[(B+1)%C];if(this.closed||B+2<C?g=t[(B+2)%C]:(vs.subVectors(t[C-1],t[C-2]).add(t[C-1]),g=vs),this.curveType==="centripetal"||this.curveType==="chordal"){let o=this.curveType==="chordal"?.5:.25,M=Math.pow(w.distanceToSquared(n),o),E=Math.pow(n.distanceToSquared(I),o),a=Math.pow(I.distanceToSquared(g),o);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),Dn.initNonuniformCatmullRom(w.x,n.x,I.x,g.x,M,E,a),tn.initNonuniformCatmullRom(w.y,n.y,I.y,g.y,M,E,a),Cn.initNonuniformCatmullRom(w.z,n.z,I.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(Dn.initCatmullRom(w.x,n.x,I.x,g.x,this.tension),tn.initCatmullRom(w.y,n.y,I.y,g.y,this.tension),Cn.initCatmullRom(w.z,n.z,I.z,g.z,this.tension));return D.set(Dn.calc(s),tn.calc(s),Cn.calc(s)),D}copy(A){super.copy(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(t.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,D=this.points.length;e<D;e++){let t=this.points[e];A.points.push(t.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(new G().fromArray(t))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Ho(i,A,e,D,t){let C=(D-A)*.5,P=(t-e)*.5,B=i*i,s=i*B;return(2*e-2*D+C+P)*s+(-3*e+3*D-2*C-P)*B+C*i+e}function Ya(i,A){let e=1-i;return e*e*A}function ba(i,A){return 2*(1-i)*i*A}function Ra(i,A){return i*i*A}function xP(i,A,e,D){return Ya(i,A)+ba(i,e)+Ra(i,D)}function pa(i,A){let e=1-i;return e*e*e*A}function Fa(i,A){let e=1-i;return 3*e*e*i*A}function Sa(i,A){return 3*(1-i)*i*i*A}function ka(i,A){return i*i*i*A}function YP(i,A,e,D,t){return pa(i,A)+Fa(i,e)+Sa(i,D)+ka(i,t)}var _P=class extends _D{constructor(A=new MA,e=new MA,D=new MA,t=new MA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=D,this.v3=t}getPoint(A,e=new MA){let D=e,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return D.set(YP(A,t.x,C.x,P.x,B.x),YP(A,t.y,C.y,P.y,B.y)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Rs=class extends _D{constructor(A=new G,e=new G,D=new G,t=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=D,this.v3=t}getPoint(A,e=new G){let D=e,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return D.set(YP(A,t.x,C.x,P.x,B.x),YP(A,t.y,C.y,P.y,B.y),YP(A,t.z,C.z,P.z,B.z)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},$P=class extends _D{constructor(A=new MA,e=new MA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new MA){let D=e;return A===1?D.copy(this.v2):(D.copy(this.v2).sub(this.v1),D.multiplyScalar(A).add(this.v1)),D}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new MA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},ps=class extends _D{constructor(A=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new G){let D=e;return A===1?D.copy(this.v2):(D.copy(this.v2).sub(this.v1),D.multiplyScalar(A).add(this.v1)),D}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},AB=class extends _D{constructor(A=new MA,e=new MA,D=new MA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=D}getPoint(A,e=new MA){let D=e,t=this.v0,C=this.v1,P=this.v2;return D.set(xP(A,t.x,C.x,P.x),xP(A,t.y,C.y,P.y)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Fs=class extends _D{constructor(A=new G,e=new G,D=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=D}getPoint(A,e=new G){let D=e,t=this.v0,C=this.v1,P=this.v2;return D.set(xP(A,t.x,C.x,P.x),xP(A,t.y,C.y,P.y),xP(A,t.z,C.z,P.z)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},eB=class extends _D{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new MA){let D=e,t=this.points,C=(t.length-1)*A,P=Math.floor(C),B=C-P,s=t[P===0?P:P-1],w=t[P],g=t[P>t.length-2?t.length-1:P+1],n=t[P>t.length-3?t.length-1:P+2];return D.set(Ho(B,s.x,w.x,g.x,n.x),Ho(B,s.y,w.y,g.y,n.y)),D}copy(A){super.copy(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(t.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,D=this.points.length;e<D;e++){let t=this.points[e];A.points.push(t.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(new MA().fromArray(t))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Ys,CatmullRomCurve3:bs,CubicBezierCurve:_P,CubicBezierCurve3:Rs,EllipseCurve:JC,LineCurve:$P,LineCurve3:ps,QuadraticBezierCurve:AB,QuadraticBezierCurve3:Fs,SplineCurve:eB}),Ss=class extends _D{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let D=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[D](e,A))}return this}getPoint(A,e){let D=A*this.getLength(),t=this.getCurveLengths(),C=0;for(;C<t.length;){if(t[C]>=D){let P=t[C]-D,B=this.curves[C],s=B.getLength(),w=s===0?0:1-P/s;return B.getPointAt(w,e)}C++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let D=0,t=this.curves.length;D<t;D++)e+=this.curves[D].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let D=0;D<=A;D++)e.push(this.getPoint(D/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],D;for(let t=0,C=this.curves;t<C.length;t++){let P=C[t],B=P.isEllipseCurve?A*2:P.isLineCurve||P.isLineCurve3?1:P.isSplineCurve?A*P.points.length:A,s=P.getPoints(B);for(let w=0;w<s.length;w++){let g=s[w];D&&D.equals(g)||(e.push(g),D=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,D=A.curves.length;e<D;e++){let t=A.curves[e];this.curves.push(t.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,D=this.curves.length;e<D;e++){let t=this.curves[e];A.curves.push(t.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,D=A.curves.length;e<D;e++){let t=A.curves[e];this.curves.push(new Zo[t.type]().fromJSON(t))}return this}},ks=class extends Ss{constructor(A){super(),this.type="Path",this.currentPoint=new MA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,D=A.length;e<D;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let D=new $P(this.currentPoint.clone(),new MA(A,e));return this.curves.push(D),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,D,t){let C=new AB(this.currentPoint.clone(),new MA(A,e),new MA(D,t));return this.curves.push(C),this.currentPoint.set(D,t),this}bezierCurveTo(A,e,D,t,C,P){let B=new _P(this.currentPoint.clone(),new MA(A,e),new MA(D,t),new MA(C,P));return this.curves.push(B),this.currentPoint.set(C,P),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),D=new eB(e);return this.curves.push(D),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,D,t,C,P){let B=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(A+B,e+s,D,t,C,P),this}absarc(A,e,D,t,C,P){return this.absellipse(A,e,D,D,t,C,P),this}ellipse(A,e,D,t,C,P,B,s){let w=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+w,e+g,D,t,C,P,B,s),this}absellipse(A,e,D,t,C,P,B,s){let w=new JC(A,e,D,t,C,P,B,s);if(this.curves.length>0){let n=w.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(w);let g=w.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},KC=class i extends DD{constructor(A=[new MA(0,-.5),new MA(.5,0),new MA(0,.5)],e=12,D=0,t=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:D,phiLength:t},e=Math.floor(e),t=he(t,0,Math.PI*2);let C=[],P=[],B=[],s=[],w=[],g=1/e,n=new G,I=new MA,o=new G,M=new G,E=new G,a=0,r=0;for(let l=0;l<=A.length-1;l++)switch(l){case 0:a=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,o.x=r*1,o.y=-a,o.z=r*0,E.copy(o),o.normalize(),s.push(o.x,o.y,o.z);break;case A.length-1:s.push(E.x,E.y,E.z);break;default:a=A[l+1].x-A[l].x,r=A[l+1].y-A[l].y,o.x=r*1,o.y=-a,o.z=r*0,M.copy(o),o.x+=E.x,o.y+=E.y,o.z+=E.z,o.normalize(),s.push(o.x,o.y,o.z),E.copy(M)}for(let l=0;l<=e;l++){let z=D+l*g*t,c=Math.sin(z),h=Math.cos(z);for(let d=0;d<=A.length-1;d++){n.x=A[d].x*c,n.y=A[d].y,n.z=A[d].x*h,P.push(n.x,n.y,n.z),I.x=l/e,I.y=d/(A.length-1),B.push(I.x,I.y);let Q=s[3*d+0]*c,O=s[3*d+1],j=s[3*d+0]*h;w.push(Q,O,j)}}for(let l=0;l<e;l++)for(let z=0;z<A.length-1;z++){let c=z+l*A.length,h=c,d=c+A.length,Q=c+A.length+1,O=c+1;C.push(h,d,O),C.push(Q,O,d)}this.setIndex(C),this.setAttribute("position",new Re(P,3)),this.setAttribute("uv",new Re(B,2)),this.setAttribute("normal",new Re(w,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},DB=class i extends KC{constructor(A=1,e=1,D=4,t=8){let C=new ks;C.absarc(0,-e/2,A,Math.PI*1.5,0),C.absarc(0,e/2,A,0,Math.PI*.5),super(C.getPoints(D),t),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:D,radialSegments:t}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},JD=class i extends DD{constructor(A=1,e=32,D=0,t=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:D,thetaLength:t},e=Math.max(3,e);let C=[],P=[],B=[],s=[],w=new G,g=new MA;P.push(0,0,0),B.push(0,0,1),s.push(.5,.5);for(let n=0,I=3;n<=e;n++,I+=3){let o=D+n/e*t;w.x=A*Math.cos(o),w.y=A*Math.sin(o),P.push(w.x,w.y,w.z),B.push(0,0,1),g.x=(P[I]/A+1)/2,g.y=(P[I+1]/A+1)/2,s.push(g.x,g.y)}for(let n=1;n<=e;n++)C.push(n,n+1,0);this.setIndex(C),this.setAttribute("position",new Re(P,3)),this.setAttribute("normal",new Re(B,3)),this.setAttribute("uv",new Re(s,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},we=class i extends DD{constructor(A=1,e=1,D=1,t=32,C=1,P=!1,B=0,s=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:D,radialSegments:t,heightSegments:C,openEnded:P,thetaStart:B,thetaLength:s};let w=this;t=Math.floor(t),C=Math.floor(C);let g=[],n=[],I=[],o=[],M=0,E=[],a=D/2,r=0;l(),P===!1&&(A>0&&z(!0),e>0&&z(!1)),this.setIndex(g),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(I,3)),this.setAttribute("uv",new Re(o,2));function l(){let c=new G,h=new G,d=0,Q=(e-A)/D;for(let O=0;O<=C;O++){let j=[],T=O/C,U=T*(e-A)+A;for(let p=0;p<=t;p++){let Z=p/t,X=Z*s+B,AA=Math.sin(X),_=Math.cos(X);h.x=U*AA,h.y=-T*D+a,h.z=U*_,n.push(h.x,h.y,h.z),c.set(AA,Q,_).normalize(),I.push(c.x,c.y,c.z),o.push(Z,1-T),j.push(M++)}E.push(j)}for(let O=0;O<t;O++)for(let j=0;j<C;j++){let T=E[j][O],U=E[j+1][O],p=E[j+1][O+1],Z=E[j][O+1];(A>0||j!==0)&&(g.push(T,U,Z),d+=3),(e>0||j!==C-1)&&(g.push(U,p,Z),d+=3)}w.addGroup(r,d,0),r+=d}function z(c){let h=M,d=new MA,Q=new G,O=0,j=c===!0?A:e,T=c===!0?1:-1;for(let p=1;p<=t;p++)n.push(0,a*T,0),I.push(0,T,0),o.push(.5,.5),M++;let U=M;for(let p=0;p<=t;p++){let X=p/t*s+B,AA=Math.cos(X),_=Math.sin(X);Q.x=j*_,Q.y=a*T,Q.z=j*AA,n.push(Q.x,Q.y,Q.z),I.push(0,T,0),d.x=AA*.5+.5,d.y=_*.5*T+.5,o.push(d.x,d.y),M++}for(let p=0;p<t;p++){let Z=h+p,X=U+p;c===!0?g.push(X,X+1,Z):g.push(X+1,X,Z),O+=3}w.addGroup(r,O,c===!0?1:2),r+=O}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Ai=class i extends we{constructor(A=1,e=1,D=32,t=1,C=!1,P=0,B=Math.PI*2){super(0,A,e,D,t,C,P,B),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:D,heightSegments:t,openEnded:C,thetaStart:P,thetaLength:B}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Vs=class i extends DD{constructor(A=[],e=[],D=1,t=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:D,detail:t};let C=[],P=[];B(t),w(D),g(),this.setAttribute("position",new Re(C,3)),this.setAttribute("normal",new Re(C.slice(),3)),this.setAttribute("uv",new Re(P,2)),t===0?this.computeVertexNormals():this.normalizeNormals();function B(l){let z=new G,c=new G,h=new G;for(let d=0;d<e.length;d+=3)o(e[d+0],z),o(e[d+1],c),o(e[d+2],h),s(z,c,h,l)}function s(l,z,c,h){let d=h+1,Q=[];for(let O=0;O<=d;O++){Q[O]=[];let j=l.clone().lerp(c,O/d),T=z.clone().lerp(c,O/d),U=d-O;for(let p=0;p<=U;p++)p===0&&O===d?Q[O][p]=j:Q[O][p]=j.clone().lerp(T,p/U)}for(let O=0;O<d;O++)for(let j=0;j<2*(d-O)-1;j++){let T=Math.floor(j/2);j%2===0?(I(Q[O][T+1]),I(Q[O+1][T]),I(Q[O][T])):(I(Q[O][T+1]),I(Q[O+1][T+1]),I(Q[O+1][T]))}}function w(l){let z=new G;for(let c=0;c<C.length;c+=3)z.x=C[c+0],z.y=C[c+1],z.z=C[c+2],z.normalize().multiplyScalar(l),C[c+0]=z.x,C[c+1]=z.y,C[c+2]=z.z}function g(){let l=new G;for(let z=0;z<C.length;z+=3){l.x=C[z+0],l.y=C[z+1],l.z=C[z+2];let c=a(l)/2/Math.PI+.5,h=r(l)/Math.PI+.5;P.push(c,1-h)}M(),n()}function n(){for(let l=0;l<P.length;l+=6){let z=P[l+0],c=P[l+2],h=P[l+4],d=Math.max(z,c,h),Q=Math.min(z,c,h);d>.9&&Q<.1&&(z<.2&&(P[l+0]+=1),c<.2&&(P[l+2]+=1),h<.2&&(P[l+4]+=1))}}function I(l){C.push(l.x,l.y,l.z)}function o(l,z){let c=l*3;z.x=A[c+0],z.y=A[c+1],z.z=A[c+2]}function M(){let l=new G,z=new G,c=new G,h=new G,d=new MA,Q=new MA,O=new MA;for(let j=0,T=0;j<C.length;j+=9,T+=6){l.set(C[j+0],C[j+1],C[j+2]),z.set(C[j+3],C[j+4],C[j+5]),c.set(C[j+6],C[j+7],C[j+8]),d.set(P[T+0],P[T+1]),Q.set(P[T+2],P[T+3]),O.set(P[T+4],P[T+5]),h.copy(l).add(z).add(c).divideScalar(3);let U=a(h);E(d,T+0,l,U),E(Q,T+2,z,U),E(O,T+4,c,U)}}function E(l,z,c,h){h<0&&l.x===1&&(P[z]=l.x-1),c.x===0&&c.z===0&&(P[z]=h/2/Math.PI+.5)}function a(l){return Math.atan2(l.z,-l.x)}function r(l){return Math.atan2(-l.y,Math.sqrt(l.x*l.x+l.z*l.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.vertices,A.indices,A.radius,A.details)}};var tB=class i extends Vs{constructor(A=1,e=0){let D=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],t=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(D,t,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},qA=class i extends DD{constructor(A=1,e=1,D=1,t=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:D,heightSegments:t};let C=A/2,P=e/2,B=Math.floor(D),s=Math.floor(t),w=B+1,g=s+1,n=A/B,I=e/s,o=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let l=r*I-P;for(let z=0;z<w;z++){let c=z*n-C;M.push(c,-l,0),E.push(0,0,1),a.push(z/B),a.push(1-r/s)}}for(let r=0;r<s;r++)for(let l=0;l<B;l++){let z=l+w*r,c=l+w*(r+1),h=l+1+w*(r+1),d=l+1+w*r;o.push(z,c,d),o.push(c,h,d)}this.setIndex(o),this.setAttribute("position",new Re(M,3)),this.setAttribute("normal",new Re(E,3)),this.setAttribute("uv",new Re(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}};var Ze=class i extends DD{constructor(A=1,e=32,D=16,t=0,C=Math.PI*2,P=0,B=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:D,phiStart:t,phiLength:C,thetaStart:P,thetaLength:B},e=Math.max(3,Math.floor(e)),D=Math.max(2,Math.floor(D));let s=Math.min(P+B,Math.PI),w=0,g=[],n=new G,I=new G,o=[],M=[],E=[],a=[];for(let r=0;r<=D;r++){let l=[],z=r/D,c=0;r===0&&P===0?c=.5/e:r===D&&s===Math.PI&&(c=-.5/e);for(let h=0;h<=e;h++){let d=h/e;n.x=-A*Math.cos(t+d*C)*Math.sin(P+z*B),n.y=A*Math.cos(P+z*B),n.z=A*Math.sin(t+d*C)*Math.sin(P+z*B),M.push(n.x,n.y,n.z),I.copy(n).normalize(),E.push(I.x,I.y,I.z),a.push(d+c,1-z),l.push(w++)}g.push(l)}for(let r=0;r<D;r++)for(let l=0;l<e;l++){let z=g[r][l+1],c=g[r][l],h=g[r+1][l],d=g[r+1][l+1];(r!==0||P>0)&&o.push(z,c,d),(r!==D-1||s<Math.PI)&&o.push(c,h,d)}this.setIndex(o),this.setAttribute("position",new Re(M,3)),this.setAttribute("normal",new Re(E,3)),this.setAttribute("uv",new Re(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var _i=class i extends DD{constructor(A=1,e=.4,D=12,t=48,C=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:D,tubularSegments:t,arc:C},D=Math.floor(D),t=Math.floor(t);let P=[],B=[],s=[],w=[],g=new G,n=new G,I=new G;for(let o=0;o<=D;o++)for(let M=0;M<=t;M++){let E=M/t*C,a=o/D*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),B.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),I.subVectors(n,g).normalize(),s.push(I.x,I.y,I.z),w.push(M/t),w.push(o/D)}for(let o=1;o<=D;o++)for(let M=1;M<=t;M++){let E=(t+1)*o+M-1,a=(t+1)*(o-1)+M-1,r=(t+1)*(o-1)+M,l=(t+1)*o+M;P.push(E,a,l),P.push(a,r,l)}this.setIndex(P),this.setAttribute("position",new Re(B,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var iB=class extends AD{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},F=class extends yD{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_w,this.normalScale=new MA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},tD=class extends F{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new MA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var CB=class extends yD{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_w,this.normalScale=new MA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var Hs=class extends yD{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Zs=class extends yD{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function us(i,A,e){return!i||!e&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Va(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ha(i){function A(t,C){return i[t]-i[C]}let e=i.length,D=new Array(e);for(let t=0;t!==e;++t)D[t]=t;return D.sort(A),D}function Jo(i,A,e){let D=i.length,t=new i.constructor(D);for(let C=0,P=0;P!==D;++C){let B=e[C]*A;for(let s=0;s!==A;++s)t[P++]=i[B+s]}return t}function pr(i,A,e,D){let t=1,C=i[0];for(;C!==void 0&&C[D]===void 0;)C=i[t++];if(C===void 0)return;let P=C[D];if(P!==void 0)if(Array.isArray(P))do P=C[D],P!==void 0&&(A.push(C.time),e.push.apply(e,P)),C=i[t++];while(C!==void 0);else if(P.toArray!==void 0)do P=C[D],P!==void 0&&(A.push(C.time),P.toArray(e,e.length)),C=i[t++];while(C!==void 0);else do P=C[D],P!==void 0&&(A.push(C.time),e.push(P)),C=i[t++];while(C!==void 0)}var ei=class{constructor(A,e,D,t){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=t!==void 0?t:new e.constructor(D),this.sampleValues=e,this.valueSize=D,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,D=this._cachedIndex,t=e[D],C=e[D-1];A:{e:{let P;D:{t:if(!(A<t)){for(let B=D+2;;){if(t===void 0){if(A<C)break t;return D=e.length,this._cachedIndex=D,this.copySampleValue_(D-1)}if(D===B)break;if(C=t,t=e[++D],A<t)break e}P=e.length;break D}if(!(A>=C)){let B=e[1];A<B&&(D=2,C=B);for(let s=D-2;;){if(C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(D===s)break;if(t=C,C=e[--D-1],A>=C)break e}P=D,D=0;break D}break A}for(;D<P;){let B=D+P>>>1;A<e[B]?P=B:D=B+1}if(t=e[D],C=e[D-1],C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===void 0)return D=e.length,this._cachedIndex=D,this.copySampleValue_(D-1)}this._cachedIndex=D,this.intervalChanged_(D,C,t)}return this.interpolate_(D,C,A,t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,D=this.sampleValues,t=this.valueSize,C=A*t;for(let P=0;P!==t;++P)e[P]=D[C+P];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Js=class extends ei{constructor(A,e,D,t){super(A,e,D,t),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fi,endingEnd:Fi}}intervalChanged_(A,e,D){let t=this.parameterPositions,C=A-2,P=A+1,B=t[C],s=t[P];if(B===void 0)switch(this.getSettings_().endingStart){case Si:C=A,B=2*e-D;break;case bP:C=t.length-2,B=e+t[C]-t[C+1];break;default:C=A,B=D}if(s===void 0)switch(this.getSettings_().endingEnd){case Si:P=A,s=2*D-e;break;case bP:P=1,s=D+t[1]-t[0];break;default:P=A-1,s=e}let w=(D-e)*.5,g=this.valueSize;this._weightPrev=w/(e-B),this._weightNext=w/(s-D),this._offsetPrev=C*g,this._offsetNext=P*g}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=A*B,w=s-B,g=this._offsetPrev,n=this._offsetNext,I=this._weightPrev,o=this._weightNext,M=(D-e)/(t-e),E=M*M,a=E*M,r=-I*a+2*I*E-I*M,l=(1+I)*a+(-1.5-2*I)*E+(-.5+I)*M+1,z=(-1-o)*a+(1.5+o)*E+.5*M,c=o*a-o*E;for(let h=0;h!==B;++h)C[h]=r*P[g+h]+l*P[w+h]+z*P[s+h]+c*P[n+h];return C}},PB=class extends ei{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=A*B,w=s-B,g=(D-e)/(t-e),n=1-g;for(let I=0;I!==B;++I)C[I]=P[w+I]*n+P[s+I]*g;return C}},Ks=class extends ei{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A){return this.copySampleValue_(A-1)}},$D=class{constructor(A,e,D,t){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=us(e,this.TimeBufferType),this.values=us(D,this.ValueBufferType),this.setInterpolation(t||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,D;if(e.toJSON!==this.toJSON)D=e.toJSON(A);else{D={name:A.name,times:us(A.times,Array),values:us(A.values,Array)};let t=A.getInterpolation();t!==A.DefaultInterpolation&&(D.interpolation=t)}return D.type=A.ValueTypeName,D}InterpolantFactoryMethodDiscrete(A){return new Ks(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new PB(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new Js(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case Ji:e=this.InterpolantFactoryMethodLinear;break;case ds:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let D="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(D);return console.warn("THREE.KeyframeTrack:",D),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return Ji;case this.InterpolantFactoryMethodSmooth:return ds}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let D=0,t=e.length;D!==t;++D)e[D]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let D=0,t=e.length;D!==t;++D)e[D]*=A}return this}trim(A,e){let D=this.times,t=D.length,C=0,P=t-1;for(;C!==t&&D[C]<A;)++C;for(;P!==-1&&D[P]>e;)--P;if(++P,C!==0||P!==t){C>=P&&(P=Math.max(P,1),C=P-1);let B=this.getValueSize();this.times=D.slice(C,P),this.values=this.values.slice(C*B,P*B)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let D=this.times,t=this.values,C=D.length;C===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let P=null;for(let B=0;B!==C;B++){let s=D[B];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,B,s),A=!1;break}if(P!==null&&P>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,B,s,P),A=!1;break}P=s}if(t!==void 0&&Va(t))for(let B=0,s=t.length;B!==s;++B){let w=t[B];if(isNaN(w)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,B,w),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),D=this.getValueSize(),t=this.getInterpolation()===ds,C=A.length-1,P=1;for(let B=1;B<C;++B){let s=!1,w=A[B],g=A[B+1];if(w!==g&&(B!==1||w!==A[0]))if(t)s=!0;else{let n=B*D,I=n-D,o=n+D;for(let M=0;M!==D;++M){let E=e[n+M];if(E!==e[I+M]||E!==e[o+M]){s=!0;break}}}if(s){if(B!==P){A[P]=A[B];let n=B*D,I=P*D;for(let o=0;o!==D;++o)e[I+o]=e[n+o]}++P}}if(C>0){A[P]=A[C];for(let B=C*D,s=P*D,w=0;w!==D;++w)e[s+w]=e[B+w];++P}return P!==A.length?(this.times=A.slice(0,P),this.values=e.slice(0,P*D)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),D=this.constructor,t=new D(this.name,A,e);return t.createInterpolant=this.createInterpolant,t}};$D.prototype.TimeBufferType=Float32Array;$D.prototype.ValueBufferType=Float32Array;$D.prototype.DefaultInterpolation=Ji;var Di=class extends $D{constructor(A,e,D){super(A,e,D)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Zi;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var BB=class extends $D{};BB.prototype.ValueTypeName="color";var mt=class extends $D{};mt.prototype.ValueTypeName="number";var Xs=class extends ei{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=(D-e)/(t-e),w=A*B;for(let g=w+B;w!==g;w+=4)cD.slerpFlat(C,0,P,w-B,P,w,s);return C}},At=class extends $D{InterpolantFactoryMethodLinear(A){return new Xs(this.times,this.values,this.getValueSize(),A)}};At.prototype.ValueTypeName="quaternion";At.prototype.InterpolantFactoryMethodSmooth=void 0;var ti=class extends $D{constructor(A,e,D){super(A,e,D)}};ti.prototype.ValueTypeName="string";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Zi;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var lt=class extends $D{};lt.prototype.ValueTypeName="vector";var Lt=class{constructor(A="",e=-1,D=[],t=qw){this.name=A,this.tracks=D,this.duration=e,this.blendMode=t,this.uuid=Tt(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],D=A.tracks,t=1/(A.fps||1);for(let P=0,B=D.length;P!==B;++P)e.push(Ja(D[P]).scale(t));let C=new this(A.name,A.duration,e,A.blendMode);return C.uuid=A.uuid,C}static toJSON(A){let e=[],D=A.tracks,t={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let C=0,P=D.length;C!==P;++C)e.push($D.toJSON(D[C]));return t}static CreateFromMorphTargetSequence(A,e,D,t){let C=e.length,P=[];for(let B=0;B<C;B++){let s=[],w=[];s.push((B+C-1)%C,B,(B+1)%C),w.push(0,1,0);let g=Ha(s);s=Jo(s,1,g),w=Jo(w,1,g),!t&&s[0]===0&&(s.push(C),w.push(w[0])),P.push(new mt(".morphTargetInfluences["+e[B].name+"]",s,w).scale(1/D))}return new this(A,-1,P)}static findByName(A,e){let D=A;if(!Array.isArray(A)){let t=A;D=t.geometry&&t.geometry.animations||t.animations}for(let t=0;t<D.length;t++)if(D[t].name===e)return D[t];return null}static CreateClipsFromMorphTargetSequences(A,e,D){let t={},C=/^([\w-]*?)([\d]+)$/;for(let B=0,s=A.length;B<s;B++){let w=A[B],g=w.name.match(C);if(g&&g.length>1){let n=g[1],I=t[n];I||(t[n]=I=[]),I.push(w)}}let P=[];for(let B in t)P.push(this.CreateFromMorphTargetSequence(B,t[B],e,D));return P}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let D=function(n,I,o,M,E){if(o.length!==0){let a=[],r=[];pr(o,a,r,M),a.length!==0&&E.push(new n(I,a,r))}},t=[],C=A.name||"default",P=A.fps||30,B=A.blendMode,s=A.length||-1,w=A.hierarchy||[];for(let n=0;n<w.length;n++){let I=w[n].keys;if(!(!I||I.length===0))if(I[0].morphTargets){let o={},M;for(M=0;M<I.length;M++)if(I[M].morphTargets)for(let E=0;E<I[M].morphTargets.length;E++)o[I[M].morphTargets[E]]=-1;for(let E in o){let a=[],r=[];for(let l=0;l!==I[M].morphTargets.length;++l){let z=I[M];a.push(z.time),r.push(z.morphTarget===E?1:0)}t.push(new mt(".morphTargetInfluence["+E+"]",a,r))}s=o.length*P}else{let o=".bones["+e[n].name+"]";D(lt,o+".position",I,"pos",t),D(At,o+".quaternion",I,"rot",t),D(lt,o+".scale",I,"scl",t)}}return t.length===0?null:new this(C,s,t,B)}resetDuration(){let A=this.tracks,e=0;for(let D=0,t=A.length;D!==t;++D){let C=this.tracks[D];e=Math.max(e,C.times[C.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Za(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mt;case"vector":case"vector2":case"vector3":case"vector4":return lt;case"color":return BB;case"quaternion":return At;case"bool":case"boolean":return Di;case"string":return ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ja(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Za(i.type);if(i.times===void 0){let e=[],D=[];pr(i.keys,e,D,"value"),i.times=e,i.values=D}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var Xt={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ws=class{constructor(A,e,D){let t=this,C=!1,P=0,B=0,s,w=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=D,this.itemStart=function(g){B++,C===!1&&t.onStart!==void 0&&t.onStart(g,P,B),C=!0},this.itemEnd=function(g){P++,t.onProgress!==void 0&&t.onProgress(g,P,B),P===B&&(C=!1,t.onLoad!==void 0&&t.onLoad())},this.itemError=function(g){t.onError!==void 0&&t.onError(g)},this.resolveURL=function(g){return s?s(g):g},this.setURLModifier=function(g){return s=g,this},this.addHandler=function(g,n){return w.push(g,n),this},this.removeHandler=function(g){let n=w.indexOf(g);return n!==-1&&w.splice(n,2),this},this.getHandler=function(g){for(let n=0,I=w.length;n<I;n+=2){let o=w[n],M=w[n+1];if(o.global&&(o.lastIndex=0),o.test(g))return M}return null}}},Fr=new Ws,Nt=class{constructor(A){this.manager=A!==void 0?A:Fr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let D=this;return new Promise(function(t,C){D.load(A,t,e,C)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};Nt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jt={},nn=class extends Error{constructor(A,e){super(A),this.response=e}},XC=class extends Nt{constructor(A){super(A)}load(A,e,D,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=Xt.get(A);if(C!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(C),this.manager.itemEnd(A)},0),C;if(Jt[A]!==void 0){Jt[A].push({onLoad:e,onProgress:D,onError:t});return}Jt[A]=[],Jt[A].push({onLoad:e,onProgress:D,onError:t});let P=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),B=this.mimeType,s=this.responseType;fetch(P).then(w=>{if(w.status===200||w.status===0){if(w.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||w.body===void 0||w.body.getReader===void 0)return w;let g=Jt[A],n=w.body.getReader(),I=w.headers.get("X-File-Size")||w.headers.get("Content-Length"),o=I?parseInt(I):0,M=o!==0,E=0,a=new ReadableStream({start(r){l();function l(){n.read().then(({done:z,value:c})=>{if(z)r.close();else{E+=c.byteLength;let h=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:o});for(let d=0,Q=g.length;d<Q;d++){let O=g[d];O.onProgress&&O.onProgress(h)}r.enqueue(c),l()}},z=>{r.error(z)})}}});return new Response(a)}else throw new nn(`fetch for "${w.url}" responded with ${w.status}: ${w.statusText}`,w)}).then(w=>{switch(s){case"arraybuffer":return w.arrayBuffer();case"blob":return w.blob();case"document":return w.text().then(g=>new DOMParser().parseFromString(g,B));case"json":return w.json();default:if(B===void 0)return w.text();{let n=/charset="?([^;"\s]*)"?/i.exec(B),I=n&&n[1]?n[1].toLowerCase():void 0,o=new TextDecoder(I);return w.arrayBuffer().then(M=>o.decode(M))}}}).then(w=>{Xt.add(A,w);let g=Jt[A];delete Jt[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onLoad&&o.onLoad(w)}}).catch(w=>{let g=Jt[A];if(g===void 0)throw this.manager.itemError(A),w;delete Jt[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onError&&o.onError(w)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var qs=class extends Nt{constructor(A){super(A)}load(A,e,D,t){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Xt.get(A);if(P!==void 0)return C.manager.itemStart(A),setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P;let B=pC("img");function s(){g(),Xt.add(A,this),e&&e(this),C.manager.itemEnd(A)}function w(n){g(),t&&t(n),C.manager.itemError(A),C.manager.itemEnd(A)}function g(){B.removeEventListener("load",s,!1),B.removeEventListener("error",w,!1)}return B.addEventListener("load",s,!1),B.addEventListener("error",w,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(B.crossOrigin=this.crossOrigin),C.manager.itemStart(A),B.src=A,B}};var sB=class extends Nt{constructor(A){super(A)}load(A,e,D,t){let C=new jD,P=new qs(this.manager);return P.setCrossOrigin(this.crossOrigin),P.setPath(this.path),P.load(A,function(B){C.image=B,C.needsUpdate=!0,e!==void 0&&e(C)},D,t),C}},$i=class extends _e{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},wB=class extends $i{constructor(A,e,D){super(A,D),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},Pn=new Ie,Ko=new G,Xo=new G,gB=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new MA(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new HC,this._frameExtents=new MA(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,D=this.matrix;Ko.setFromMatrixPosition(A.matrixWorld),e.position.copy(Ko),Xo.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Xo),e.updateMatrixWorld(),Pn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pn),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(Pn)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},In=class extends gB{constructor(){super(new aD(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,D=Ki*2*A.angle*this.focus,t=this.mapSize.width/this.mapSize.height,C=A.distance||e.far;(D!==e.fov||t!==e.aspect||C!==e.far)&&(e.fov=D,e.aspect=t,e.far=C,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},nB=class extends $i{constructor(A,e,D=0,t=Math.PI/3,C=0,P=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.distance=D,this.angle=t,this.penumbra=C,this.decay=P,this.map=null,this.shadow=new In}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},Wo=new Ie,LP=new G,Bn=new G,on=class extends gB{constructor(){super(new aD(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new MA(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(A,e=0){let D=this.camera,t=this.matrix,C=A.distance||D.far;C!==D.far&&(D.far=C,D.updateProjectionMatrix()),LP.setFromMatrixPosition(A.matrixWorld),D.position.copy(LP),Bn.copy(D.position),Bn.add(this._cubeDirections[e]),D.up.copy(this._cubeUps[e]),D.lookAt(Bn),D.updateMatrixWorld(),t.makeTranslation(-LP.x,-LP.y,-LP.z),Wo.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wo)}},zD=class extends $i{constructor(A,e,D=0,t=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=D,this.decay=t,this.shadow=new on}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},ii=class extends HP{constructor(A=-1,e=1,D=1,t=-1,C=.1,P=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=D,this.bottom=t,this.near=C,this.far=P,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,D,t,C,P){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=D,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),D=(this.right+this.left)/2,t=(this.top+this.bottom)/2,C=D-A,P=D+A,B=t+e,s=t-e;if(this.view!==null&&this.view.enabled){let w=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;C+=w*this.view.offsetX,P=C+w*this.view.width,B-=g*this.view.offsetY,s=B-g*this.view.height}this.projectionMatrix.makeOrthographic(C,P,B,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rn=class extends gB{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},AC=class extends $i{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new rn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Ci=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let D=0,t=A.length;D<t;D++)e+=String.fromCharCode(A[D]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var IB=class extends Nt{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,D,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Xt.get(A);if(P!==void 0){if(C.manager.itemStart(A),P.then){P.then(w=>{e&&e(w),C.manager.itemEnd(A)}).catch(w=>{t&&t(w)});return}return setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P}let B={};B.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",B.headers=this.requestHeader;let s=fetch(A,B).then(function(w){return w.blob()}).then(function(w){return createImageBitmap(w,Object.assign(C.options,{colorSpaceConversion:"none"}))}).then(function(w){return Xt.add(A,w),e&&e(w),C.manager.itemEnd(A),w}).catch(function(w){t&&t(w),Xt.remove(A),C.manager.itemError(A),C.manager.itemEnd(A)});Xt.add(A,s),C.manager.itemStart(A)}};var _s=class extends aD{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},eC=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=qo();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function qo(){return performance.now()}var $s=class{constructor(A,e,D){this.binding=A,this.valueSize=D;let t,C,P;switch(e){case"quaternion":t=this._slerp,C=this._slerpAdditive,P=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(D*6),this._workIndex=5;break;case"string":case"bool":t=this._select,C=this._select,P=this._setAdditiveIdentityOther,this.buffer=new Array(D*5);break;default:t=this._lerp,C=this._lerpAdditive,P=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(D*5)}this._mixBufferRegion=t,this._mixBufferRegionAdditive=C,this._setIdentity=P,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let D=this.buffer,t=this.valueSize,C=A*t+t,P=this.cumulativeWeight;if(P===0){for(let B=0;B!==t;++B)D[C+B]=D[B];P=e}else{P+=e;let B=e/P;this._mixBufferRegion(D,C,0,B,t)}this.cumulativeWeight=P}accumulateAdditive(A){let e=this.buffer,D=this.valueSize,t=D*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,t,0,A,D),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,D=this.buffer,t=A*e+e,C=this.cumulativeWeight,P=this.cumulativeWeightAdditive,B=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,C<1){let s=e*this._origIndex;this._mixBufferRegion(D,t,s,1-C,e)}P>0&&this._mixBufferRegionAdditive(D,t,this._addIndex*e,1,e);for(let s=e,w=e+e;s!==w;++s)if(D[s]!==D[s+e]){B.setValue(D,t);break}}saveOriginalState(){let A=this.binding,e=this.buffer,D=this.valueSize,t=D*this._origIndex;A.getValue(e,t);for(let C=D,P=t;C!==P;++C)e[C]=e[t+C%D];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let D=A;D<e;D++)this.buffer[D]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let D=0;D<this.valueSize;D++)this.buffer[e+D]=this.buffer[A+D]}_select(A,e,D,t,C){if(t>=.5)for(let P=0;P!==C;++P)A[e+P]=A[D+P]}_slerp(A,e,D,t){cD.slerpFlat(A,e,A,e,A,D,t)}_slerpAdditive(A,e,D,t,C){let P=this._workIndex*C;cD.multiplyQuaternionsFlat(A,P,A,e,A,D),cD.slerpFlat(A,e,A,e,A,P,t)}_lerp(A,e,D,t,C){let P=1-t;for(let B=0;B!==C;++B){let s=e+B;A[s]=A[s]*P+A[D+B]*t}}_lerpAdditive(A,e,D,t,C){for(let P=0;P!==C;++P){let B=e+P;A[B]=A[B]+A[D+P]*t}}},pn="\\[\\]\\.:\\/",Ka=new RegExp("["+pn+"]","g"),Fn="[^"+pn+"]",Xa="[^"+pn.replace("\\.","")+"]",Wa=/((?:WC+[\/:])*)/.source.replace("WC",Fn),qa=/(WCOD+)?/.source.replace("WCOD",Xa),_a=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fn),$a=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fn),Ac=new RegExp("^"+Wa+qa+_a+$a+"$"),ec=["material","materials","bones","map"],Mn=class{constructor(A,e,D){let t=D||$e.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,t)}getValue(A,e){this.bind();let D=this._targetGroup.nCachedObjects_,t=this._bindings[D];t!==void 0&&t.getValue(A,e)}setValue(A,e){let D=this._bindings;for(let t=this._targetGroup.nCachedObjects_,C=D.length;t!==C;++t)D[t].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,D=A.length;e!==D;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,D=A.length;e!==D;++e)A[e].unbind()}},$e=class i{constructor(A,e,D){this.path=e,this.parsedPath=D||i.parseTrackName(e),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,D){return A&&A.isAnimationObjectGroup?new i.Composite(A,e,D):new i(A,e,D)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Ka,"")}static parseTrackName(A){let e=Ac.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let D={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},t=D.nodeName&&D.nodeName.lastIndexOf(".");if(t!==void 0&&t!==-1){let C=D.nodeName.substring(t+1);ec.indexOf(C)!==-1&&(D.nodeName=D.nodeName.substring(0,t),D.objectName=C)}if(D.propertyName===null||D.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return D}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let D=A.skeleton.getBoneByName(e);if(D!==void 0)return D}if(A.children){let D=function(C){for(let P=0;P<C.length;P++){let B=C[P];if(B.name===e||B.uuid===e)return B;let s=D(B.children);if(s)return s}return null},t=D(A.children);if(t)return t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)A[e++]=D[t]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,D=e.objectName,t=e.propertyName,C=e.propertyIndex;if(A||(A=i.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(D){let w=e.objectIndex;switch(D){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===w){w=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[D]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[D]}if(w!==void 0){if(A[w]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[w]}}let P=A[t];if(P===void 0){let w=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+w+"."+t+" but it wasn't found.",A);return}let B=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?B=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(B=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(C!==void 0){if(t==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[C]!==void 0&&(C=A.morphTargetDictionary[C])}s=this.BindingType.ArrayElement,this.resolvedProperty=P,this.propertyIndex=C}else P.fromArray!==void 0&&P.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=P):Array.isArray(P)?(s=this.BindingType.EntireArray,this.resolvedProperty=P):this.propertyName=t;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][B]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Mn;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=class{constructor(A,e,D=null,t=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=D,this.blendMode=t;let C=e.tracks,P=C.length,B=new Array(P),s={endingStart:Fi,endingEnd:Fi};for(let w=0;w!==P;++w){let g=C[w].createInterpolant(null);B[w]=g,g.settings=s}this._interpolantSettings=s,this._interpolants=B,this._propertyBindings=new Array(P),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,D){if(A.fadeOut(e),this.fadeIn(e),D){let t=this._clip.duration,C=A._clip.duration,P=C/t,B=t/C;A.warp(1,P,e),this.warp(B,1,e)}return this}crossFadeTo(A,e,D){return A.crossFadeFrom(this,e,D)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,D){let t=this._mixer,C=t.time,P=this.timeScale,B=this._timeScaleInterpolant;B===null&&(B=t._lendControlInterpolant(),this._timeScaleInterpolant=B);let s=B.parameterPositions,w=B.sampleValues;return s[0]=C,s[1]=C+D,w[0]=A/P,w[1]=e/P,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,D,t){if(!this.enabled){this._updateWeight(A);return}let C=this._startTime;if(C!==null){let s=(A-C)*D;s<0||D===0?e=0:(this._startTime=null,e=D*s)}e*=this._updateTimeScale(A);let P=this._updateTime(e),B=this._updateWeight(A);if(B>0){let s=this._interpolants,w=this._propertyBindings;switch(this.blendMode){case lr:for(let g=0,n=s.length;g!==n;++g)s[g].evaluate(P),w[g].accumulateAdditive(B);break;case qw:default:for(let g=0,n=s.length;g!==n;++g)s[g].evaluate(P),w[g].accumulate(t,B)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let D=this._weightInterpolant;if(D!==null){let t=D.evaluate(A)[0];e*=t,A>D.parameterPositions[1]&&(this.stopFading(),t===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let D=this._timeScaleInterpolant;if(D!==null){let t=D.evaluate(A)[0];e*=t,A>D.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,D=this.loop,t=this.time+A,C=this._loopCount,P=D===jr;if(A===0)return C===-1?t:P&&(C&1)===1?e-t:t;if(D===Tr){C===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(t>=e)t=e;else if(t<0)t=0;else{this.time=t;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(C===-1&&(A>=0?(C=0,this._setEndings(!0,this.repetitions===0,P)):this._setEndings(this.repetitions===0,!0,P)),t>=e||t<0){let B=Math.floor(t/e);t-=e*B,C+=Math.abs(B);let s=this.repetitions-C;if(s<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,t=A>0?e:0,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(s===1){let w=A<0;this._setEndings(w,!w,P)}else this._setEndings(!1,!1,P);this._loopCount=C,this.time=t,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:B})}}else this.time=t;if(P&&(C&1)===1)return e-t}return t}_setEndings(A,e,D){let t=this._interpolantSettings;D?(t.endingStart=Si,t.endingEnd=Si):(A?t.endingStart=this.zeroSlopeAtStart?Si:Fi:t.endingStart=bP,e?t.endingEnd=this.zeroSlopeAtEnd?Si:Fi:t.endingEnd=bP)}_scheduleFading(A,e,D){let t=this._mixer,C=t.time,P=this._weightInterpolant;P===null&&(P=t._lendControlInterpolant(),this._weightInterpolant=P);let B=P.parameterPositions,s=P.sampleValues;return B[0]=C,s[0]=e,B[1]=C+A,s[1]=D,this}},Dc=new Float32Array(1),vi=class extends Gt{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let D=A._localRoot||this._root,t=A._clip.tracks,C=t.length,P=A._propertyBindings,B=A._interpolants,s=D.uuid,w=this._bindingsByRootAndName,g=w[s];g===void 0&&(g={},w[s]=g);for(let n=0;n!==C;++n){let I=t[n],o=I.name,M=g[o];if(M!==void 0)++M.referenceCount,P[n]=M;else{if(M=P[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,s,o));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new $s($e.create(D,o,E),I.ValueTypeName,I.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,s,o),P[n]=M}B[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let D=(A._localRoot||this._root).uuid,t=A._clip.uuid,C=this._actionsByClip[t];this._bindAction(A,C&&C.knownActions[0]),this._addInactiveAction(A,t,D)}let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];C.useCount++===0&&(this._lendBinding(C),C.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];--C.useCount===0&&(C.restoreOriginalState(),this._takeBackBinding(C))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,D){let t=this._actions,C=this._actionsByClip,P=C[e];if(P===void 0)P={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,C[e]=P;else{let B=P.knownActions;A._byClipCacheIndex=B.length,B.push(A)}A._cacheIndex=t.length,t.push(A),P.actionByRoot[D]=A}_removeInactiveAction(A){let e=this._actions,D=e[e.length-1],t=A._cacheIndex;D._cacheIndex=t,e[t]=D,e.pop(),A._cacheIndex=null;let C=A._clip.uuid,P=this._actionsByClip,B=P[C],s=B.knownActions,w=s[s.length-1],g=A._byClipCacheIndex;w._byClipCacheIndex=g,s[g]=w,s.pop(),A._byClipCacheIndex=null;let n=B.actionByRoot,I=(A._localRoot||this._root).uuid;delete n[I],s.length===0&&delete P[C],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];--C.referenceCount===0&&this._removeInactiveBinding(C)}}_lendAction(A){let e=this._actions,D=A._cacheIndex,t=this._nActiveActions++,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_takeBackAction(A){let e=this._actions,D=A._cacheIndex,t=--this._nActiveActions,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_addInactiveBinding(A,e,D){let t=this._bindingsByRootAndName,C=this._bindings,P=t[e];P===void 0&&(P={},t[e]=P),P[D]=A,A._cacheIndex=C.length,C.push(A)}_removeInactiveBinding(A){let e=this._bindings,D=A.binding,t=D.rootNode.uuid,C=D.path,P=this._bindingsByRootAndName,B=P[t],s=e[e.length-1],w=A._cacheIndex;s._cacheIndex=w,e[w]=s,e.pop(),delete B[C],Object.keys(B).length===0&&delete P[t]}_lendBinding(A){let e=this._bindings,D=A._cacheIndex,t=this._nActiveBindings++,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_takeBackBinding(A){let e=this._bindings,D=A._cacheIndex,t=--this._nActiveBindings,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,D=A[e];return D===void 0&&(D=new PB(new Float32Array(2),new Float32Array(2),1,Dc),D.__cacheIndex=e,A[e]=D),D}_takeBackControlInterpolant(A){let e=this._controlInterpolants,D=A.__cacheIndex,t=--this._nActiveControlInterpolants,C=e[t];A.__cacheIndex=t,e[t]=A,C.__cacheIndex=D,e[D]=C}clipAction(A,e,D){let t=e||this._root,C=t.uuid,P=typeof A=="string"?Lt.findByName(t,A):A,B=P!==null?P.uuid:A,s=this._actionsByClip[B],w=null;if(D===void 0&&(P!==null?D=P.blendMode:D=qw),s!==void 0){let n=s.actionByRoot[C];if(n!==void 0&&n.blendMode===D)return n;w=s.knownActions[0],P===null&&(P=w._clip)}if(P===null)return null;let g=new Aw(this,P,e,D);return this._bindAction(g,w),this._addInactiveAction(g,B,C),g}existingAction(A,e){let D=e||this._root,t=D.uuid,C=typeof A=="string"?Lt.findByName(D,A):A,P=C?C.uuid:A,B=this._actionsByClip[P];return B!==void 0&&B.actionByRoot[t]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let D=e-1;D>=0;--D)A[D].stop();return this}update(A){A*=this.timeScale;let e=this._actions,D=this._nActiveActions,t=this.time+=A,C=Math.sign(A),P=this._accuIndex^=1;for(let w=0;w!==D;++w)e[w]._update(t,A,C,P);let B=this._bindings,s=this._nActiveBindings;for(let w=0;w!==s;++w)B[w].apply(P);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,D=A.uuid,t=this._actionsByClip,C=t[D];if(C!==void 0){let P=C.knownActions;for(let B=0,s=P.length;B!==s;++B){let w=P[B];this._deactivateAction(w);let g=w._cacheIndex,n=e[e.length-1];w._cacheIndex=null,w._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(w)}delete t[D]}}uncacheRoot(A){let e=A.uuid,D=this._actionsByClip;for(let P in D){let B=D[P].actionByRoot,s=B[e];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let t=this._bindingsByRootAndName,C=t[e];if(C!==void 0)for(let P in C){let B=C[P];B.restoreOriginalState(),this._removeInactiveBinding(B)}}uncacheAction(A,e){let D=this.existingAction(A,e);D!==null&&(this._deactivateAction(D),this._removeInactiveAction(D))}};var _o=new Ie,oB=class{constructor(A,e,D=0,t=1/0){this.ray=new zi(A,e),this.near=D,this.far=t,this.camera=null,this.layers=new FC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return _o.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_o),this}intersectObject(A,e=!0,D=[]){return an(A,this,D,e),D.sort($o),D}intersectObjects(A,e=!0,D=[]){for(let t=0,C=A.length;t<C;t++)an(A[t],this,D,e);return D.sort($o),D}};function $o(i,A){return i.distance-A.distance}function an(i,A,e,D){let t=!0;if(i.layers.test(A.layers)&&i.raycast(A,e)===!1&&(t=!1),t===!0&&D===!0){let C=i.children;for(let P=0,B=C.length;P<B;P++)an(C[P],A,e,!0)}}function Sn(i,A,e,D){let t=tc(D);switch(e){case dn:return i*A;case hn:return i*A;case fn:return i*A*2;case Qw:return i*A/t.components*t.byteLength;case jw:return i*A/t.components*t.byteLength;case Un:return i*A*2/t.components*t.byteLength;case lw:return i*A*2/t.components*t.byteLength;case On:return i*A*3/t.components*t.byteLength;case RD:return i*A*4/t.components*t.byteLength;case vw:return i*A*4/t.components*t.byteLength;case EB:case zB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case TB:case QB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case dw:case hw:return Math.max(i,16)*Math.max(A,8)/4;case uw:case Ow:return Math.max(i,8)*Math.max(A,8)/2;case fw:case Uw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case Gw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case mw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Lw:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case Nw:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case yw:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case xw:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case Yw:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case bw:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case Rw:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case pw:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case Fw:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case Sw:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case kw:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case Vw:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case Hw:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case jB:case Zw:case Jw:return Math.ceil(i/4)*Math.ceil(A/4)*16;case Gn:case Kw:return Math.ceil(i/4)*Math.ceil(A/4)*8;case Xw:case Ww:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tc(i){switch(i){case Pt:case ln:return{byteLength:1,components:1};case _C:case vn:case UD:return{byteLength:2,components:1};case zw:case Tw:return{byteLength:2,components:4};case ui:case Ew:case Bt:return{byteLength:4,components:1};case un:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function nM(){let i=null,A=!1,e=null,D=null;function t(C,P){e(C,P),D=i.requestAnimationFrame(t)}return{start:function(){A!==!0&&e!==null&&(D=i.requestAnimationFrame(t),A=!0)},stop:function(){i.cancelAnimationFrame(D),A=!1},setAnimationLoop:function(C){e=C},setContext:function(C){i=C}}}function Pc(i){let A=new WeakMap;function e(B,s){let w=B.array,g=B.usage,n=w.byteLength,I=i.createBuffer();i.bindBuffer(s,I),i.bufferData(s,w,g),B.onUploadCallback();let o;if(w instanceof Float32Array)o=i.FLOAT;else if(w instanceof Uint16Array)B.isFloat16BufferAttribute?o=i.HALF_FLOAT:o=i.UNSIGNED_SHORT;else if(w instanceof Int16Array)o=i.SHORT;else if(w instanceof Uint32Array)o=i.UNSIGNED_INT;else if(w instanceof Int32Array)o=i.INT;else if(w instanceof Int8Array)o=i.BYTE;else if(w instanceof Uint8Array)o=i.UNSIGNED_BYTE;else if(w instanceof Uint8ClampedArray)o=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+w);return{buffer:I,type:o,bytesPerElement:w.BYTES_PER_ELEMENT,version:B.version,size:n}}function D(B,s,w){let g=s.array,n=s.updateRanges;if(i.bindBuffer(w,B),n.length===0)i.bufferSubData(w,0,g);else{n.sort((o,M)=>o.start-M.start);let I=0;for(let o=1;o<n.length;o++){let M=n[I],E=n[o];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++I,n[I]=E)}n.length=I+1;for(let o=0,M=n.length;o<M;o++){let E=n[o];i.bufferSubData(w,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}s.clearUpdateRanges()}s.onUploadCallback()}function t(B){return B.isInterleavedBufferAttribute&&(B=B.data),A.get(B)}function C(B){B.isInterleavedBufferAttribute&&(B=B.data);let s=A.get(B);s&&(i.deleteBuffer(s.buffer),A.delete(B))}function P(B,s){if(B.isInterleavedBufferAttribute&&(B=B.data),B.isGLBufferAttribute){let g=A.get(B);(!g||g.version<B.version)&&A.set(B,{buffer:B.buffer,type:B.type,bytesPerElement:B.elementSize,version:B.version});return}let w=A.get(B);if(w===void 0)A.set(B,e(B,s));else if(w.version<B.version){if(w.size!==B.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");D(w.buffer,B,s),w.version=B.version}}return{get:t,remove:C,update:P}}var Bc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sc=`#ifdef USE_ALPHAHASH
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
#endif`,wc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ic=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,oc=`#ifdef USE_AOMAP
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
#endif`,rc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mc=`#ifdef USE_BATCHING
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
#endif`,ac=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ec=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tc=`#ifdef USE_IRIDESCENCE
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
#endif`,Qc=`#ifdef USE_BUMPMAP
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
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uc=`#define PI 3.141592653589793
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
} // validated`,Gc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mc=`vec3 transformedNormal = objectNormal;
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
#endif`,Lc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yc="gl_FragColor = linearToOutputTexel( gl_FragColor );",bc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rc=`#ifdef USE_ENVMAP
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
#endif`,pc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fc=`#ifdef USE_ENVMAP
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
#endif`,Sc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kc=`#ifdef USE_ENVMAP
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
#endif`,Vc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kc=`#ifdef USE_GRADIENTMAP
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
}`,Xc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_c=`uniform bool receiveShadow;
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
#endif`,$c=`#ifdef USE_ENVMAP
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
#endif`,AE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iE=`PhysicalMaterial material;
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
#endif`,CE=`struct PhysicalMaterial {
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
}`,PE=`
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
#endif`,BE=`#if defined( RE_IndirectDiffuse )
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
#endif`,sE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ME=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aE=`#if defined( USE_POINTS_UV )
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
#endif`,cE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,lE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fE=`#ifdef USE_NORMALMAP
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
#endif`,UE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,NE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,SE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,VE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,HE=`float getShadowMask() {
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
}`,ZE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JE=`#ifdef USE_SKINNING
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
#endif`,KE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,XE=`#ifdef USE_SKINNING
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
#endif`,WE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_E=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$E=`#ifndef saturate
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
#endif`,Dz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tz=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cz=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pz=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bz=`uniform sampler2D t2D;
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
}`,sz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wz=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gz=`varying vec3 vWorldDirection;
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
}`,Iz=`#include <common>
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
}`,oz=`#if DEPTH_PACKING == 3200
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
}`,Mz=`#define DISTANCE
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
}`,az=`varying vec3 vWorldDirection;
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
}`,jz=`#define LAMBERT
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
}`,lz=`#define LAMBERT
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
}`,vz=`#define MATCAP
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
}`,uz=`#define MATCAP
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
}`,dz=`#define NORMAL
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
}`,Oz=`#define NORMAL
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
}`,hz=`#define PHONG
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
}`,Uz=`#define STANDARD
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
}`,mz=`#define TOON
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
}`,Lz=`#define TOON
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
}`,Nz=`uniform float size;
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
}`,yz=`uniform vec3 diffuse;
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
}`,xz=`#include <common>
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
}`,Yz=`uniform vec3 color;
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
}`,Rz=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Bc,alphahash_pars_fragment:sc,alphamap_fragment:wc,alphamap_pars_fragment:gc,alphatest_fragment:nc,alphatest_pars_fragment:Ic,aomap_fragment:oc,aomap_pars_fragment:rc,batching_pars_vertex:Mc,batching_vertex:ac,begin_vertex:cc,beginnormal_vertex:Ec,bsdfs:zc,iridescence_fragment:Tc,bumpmap_pars_fragment:Qc,clipping_planes_fragment:jc,clipping_planes_pars_fragment:lc,clipping_planes_pars_vertex:vc,clipping_planes_vertex:uc,color_fragment:dc,color_pars_fragment:Oc,color_pars_vertex:hc,color_vertex:fc,common:Uc,cube_uv_reflection_fragment:Gc,defaultnormal_vertex:mc,displacementmap_pars_vertex:Lc,displacementmap_vertex:Nc,emissivemap_fragment:yc,emissivemap_pars_fragment:xc,colorspace_fragment:Yc,colorspace_pars_fragment:bc,envmap_fragment:Rc,envmap_common_pars_fragment:pc,envmap_pars_fragment:Fc,envmap_pars_vertex:Sc,envmap_physical_pars_fragment:$c,envmap_vertex:kc,fog_vertex:Vc,fog_pars_vertex:Hc,fog_fragment:Zc,fog_pars_fragment:Jc,gradientmap_pars_fragment:Kc,lightmap_pars_fragment:Xc,lights_lambert_fragment:Wc,lights_lambert_pars_fragment:qc,lights_pars_begin:_c,lights_toon_fragment:AE,lights_toon_pars_fragment:eE,lights_phong_fragment:DE,lights_phong_pars_fragment:tE,lights_physical_fragment:iE,lights_physical_pars_fragment:CE,lights_fragment_begin:PE,lights_fragment_maps:BE,lights_fragment_end:sE,logdepthbuf_fragment:wE,logdepthbuf_pars_fragment:gE,logdepthbuf_pars_vertex:nE,logdepthbuf_vertex:IE,map_fragment:oE,map_pars_fragment:rE,map_particle_fragment:ME,map_particle_pars_fragment:aE,metalnessmap_fragment:cE,metalnessmap_pars_fragment:EE,morphinstance_vertex:zE,morphcolor_vertex:TE,morphnormal_vertex:QE,morphtarget_pars_vertex:jE,morphtarget_vertex:lE,normal_fragment_begin:vE,normal_fragment_maps:uE,normal_pars_fragment:dE,normal_pars_vertex:OE,normal_vertex:hE,normalmap_pars_fragment:fE,clearcoat_normal_fragment_begin:UE,clearcoat_normal_fragment_maps:GE,clearcoat_pars_fragment:mE,iridescence_pars_fragment:LE,opaque_fragment:NE,packing:yE,premultiplied_alpha_fragment:xE,project_vertex:YE,dithering_fragment:bE,dithering_pars_fragment:RE,roughnessmap_fragment:pE,roughnessmap_pars_fragment:FE,shadowmap_pars_fragment:SE,shadowmap_pars_vertex:kE,shadowmap_vertex:VE,shadowmask_pars_fragment:HE,skinbase_vertex:ZE,skinning_pars_vertex:JE,skinning_vertex:KE,skinnormal_vertex:XE,specularmap_fragment:WE,specularmap_pars_fragment:qE,tonemapping_fragment:_E,tonemapping_pars_fragment:$E,transmission_fragment:Az,transmission_pars_fragment:ez,uv_pars_fragment:Dz,uv_pars_vertex:tz,uv_vertex:iz,worldpos_vertex:Cz,background_vert:Pz,background_frag:Bz,backgroundCube_vert:sz,backgroundCube_frag:wz,cube_vert:gz,cube_frag:nz,depth_vert:Iz,depth_frag:oz,distanceRGBA_vert:rz,distanceRGBA_frag:Mz,equirect_vert:az,equirect_frag:cz,linedashed_vert:Ez,linedashed_frag:zz,meshbasic_vert:Tz,meshbasic_frag:Qz,meshlambert_vert:jz,meshlambert_frag:lz,meshmatcap_vert:vz,meshmatcap_frag:uz,meshnormal_vert:dz,meshnormal_frag:Oz,meshphong_vert:hz,meshphong_frag:fz,meshphysical_vert:Uz,meshphysical_frag:Gz,meshtoon_vert:mz,meshtoon_frag:Lz,points_vert:Nz,points_frag:yz,shadow_vert:xz,shadow_frag:Yz,sprite_vert:bz,sprite_frag:Rz},pA={common:{diffuse:{value:new xA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new MA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new xA(16777215)},opacity:{value:1},center:{value:new MA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},xt={basic:{uniforms:xD([pA.common,pA.specularmap,pA.envmap,pA.aomap,pA.lightmap,pA.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:xD([pA.common,pA.specularmap,pA.envmap,pA.aomap,pA.lightmap,pA.emissivemap,pA.bumpmap,pA.normalmap,pA.displacementmap,pA.fog,pA.lights,{emissive:{value:new xA(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:xD([pA.common,pA.specularmap,pA.envmap,pA.aomap,pA.lightmap,pA.emissivemap,pA.bumpmap,pA.normalmap,pA.displacementmap,pA.fog,pA.lights,{emissive:{value:new xA(0)},specular:{value:new xA(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:xD([pA.common,pA.envmap,pA.aomap,pA.lightmap,pA.emissivemap,pA.bumpmap,pA.normalmap,pA.displacementmap,pA.roughnessmap,pA.metalnessmap,pA.fog,pA.lights,{emissive:{value:new xA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:xD([pA.common,pA.aomap,pA.lightmap,pA.emissivemap,pA.bumpmap,pA.normalmap,pA.displacementmap,pA.gradientmap,pA.fog,pA.lights,{emissive:{value:new xA(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:xD([pA.common,pA.bumpmap,pA.normalmap,pA.displacementmap,pA.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:xD([pA.points,pA.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:xD([pA.common,pA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:xD([pA.common,pA.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:xD([pA.common,pA.bumpmap,pA.normalmap,pA.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:xD([pA.sprite,pA.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:xD([pA.common,pA.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:xD([pA.lights,pA.fog,{color:{value:new xA(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};xt.physical={uniforms:xD([xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new MA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new xA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new MA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new xA(0)},specularColor:{value:new xA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new MA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var $w={r:0,b:0,g:0},sC=new jt,pz=new Ie;function Fz(i,A,e,D,t,C,P){let B=new xA(0),s=C===!0?0:1,w,g,n=null,I=0,o=null;function M(z){let c=z.isScene===!0?z.background:null;return c&&c.isTexture&&(c=(z.backgroundBlurriness>0?e:A).get(c)),c}function E(z){let c=!1,h=M(z);h===null?r(B,s):h&&h.isColor&&(r(h,1),c=!0);let d=i.xr.getEnvironmentBlendMode();d==="additive"?D.buffers.color.setClear(0,0,0,1,P):d==="alpha-blend"&&D.buffers.color.setClear(0,0,0,0,P),(i.autoClear||c)&&(D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function a(z,c){let h=M(c);h&&(h.isCubeTexture||h.mapping===cB)?(g===void 0&&(g=new y(new Ee(1,1,1),new AD({name:"BackgroundCubeMaterial",uniforms:BC(xt.backgroundCube.uniforms),vertexShader:xt.backgroundCube.vertexShader,fragmentShader:xt.backgroundCube.fragmentShader,side:dD,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(d,Q,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),t.update(g)),sC.copy(c.backgroundRotation),sC.x*=-1,sC.y*=-1,sC.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(sC.y*=-1,sC.z*=-1),g.material.uniforms.envMap.value=h,g.material.uniforms.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(pz.makeRotationFromEuler(sC)),g.material.toneMapped=me.getTransfer(h.colorSpace)!==Ke,(n!==h||I!==h.version||o!==i.toneMapping)&&(g.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):h&&h.isTexture&&(w===void 0&&(w=new y(new qA(2,2),new AD({name:"BackgroundMaterial",uniforms:BC(xt.background.uniforms),vertexShader:xt.background.vertexShader,fragmentShader:xt.background.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),w.geometry.deleteAttribute("normal"),Object.defineProperty(w.material,"map",{get:function(){return this.uniforms.t2D.value}}),t.update(w)),w.material.uniforms.t2D.value=h,w.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,w.material.toneMapped=me.getTransfer(h.colorSpace)!==Ke,h.matrixAutoUpdate===!0&&h.updateMatrix(),w.material.uniforms.uvTransform.value.copy(h.matrix),(n!==h||I!==h.version||o!==i.toneMapping)&&(w.material.needsUpdate=!0,n=h,I=h.version,o=i.toneMapping),w.layers.enableAll(),z.unshift(w,w.geometry,w.material,0,0,null))}function r(z,c){z.getRGB($w,bn(i)),D.buffers.color.setClear($w.r,$w.g,$w.b,c,P)}function l(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),w!==void 0&&(w.geometry.dispose(),w.material.dispose())}return{getClearColor:function(){return B},setClearColor:function(z,c=1){B.set(z),s=c,r(B,s)},getClearAlpha:function(){return s},setClearAlpha:function(z){s=z,r(B,s)},render:E,addToRenderList:a,dispose:l}}function Sz(i,A){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),D={},t=I(null),C=t,P=!1;function B(T,U,p,Z,X){let AA=!1,_=n(Z,p,U);C!==_&&(C=_,w(C.object)),AA=o(T,Z,p,X),AA&&M(T,Z,p,X),X!==null&&A.update(X,i.ELEMENT_ARRAY_BUFFER),(AA||P)&&(P=!1,c(T,U,p,Z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(X).buffer))}function s(){return i.createVertexArray()}function w(T){return i.bindVertexArray(T)}function g(T){return i.deleteVertexArray(T)}function n(T,U,p){let Z=p.wireframe===!0,X=D[T.id];X===void 0&&(X={},D[T.id]=X);let AA=X[U.id];AA===void 0&&(AA={},X[U.id]=AA);let _=AA[Z];return _===void 0&&(_=I(s()),AA[Z]=_),_}function I(T){let U=[],p=[],Z=[];for(let X=0;X<e;X++)U[X]=0,p[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:p,attributeDivisors:Z,object:T,attributes:{},index:null}}function o(T,U,p,Z){let X=C.attributes,AA=U.attributes,_=0,PA=p.getAttributes();for(let $ in PA)if(PA[$].location>=0){let hA=X[$],JA=AA[$];if(JA===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(JA=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(JA=T.instanceColor)),hA===void 0||hA.attribute!==JA||JA&&hA.data!==JA.data)return!0;_++}return C.attributesNum!==_||C.index!==Z}function M(T,U,p,Z){let X={},AA=U.attributes,_=0,PA=p.getAttributes();for(let $ in PA)if(PA[$].location>=0){let hA=AA[$];hA===void 0&&($==="instanceMatrix"&&T.instanceMatrix&&(hA=T.instanceMatrix),$==="instanceColor"&&T.instanceColor&&(hA=T.instanceColor));let JA={};JA.attribute=hA,hA&&hA.data&&(JA.data=hA.data),X[$]=JA,_++}C.attributes=X,C.attributesNum=_,C.index=Z}function E(){let T=C.newAttributes;for(let U=0,p=T.length;U<p;U++)T[U]=0}function a(T){r(T,0)}function r(T,U){let p=C.newAttributes,Z=C.enabledAttributes,X=C.attributeDivisors;p[T]=1,Z[T]===0&&(i.enableVertexAttribArray(T),Z[T]=1),X[T]!==U&&(i.vertexAttribDivisor(T,U),X[T]=U)}function l(){let T=C.newAttributes,U=C.enabledAttributes;for(let p=0,Z=U.length;p<Z;p++)U[p]!==T[p]&&(i.disableVertexAttribArray(p),U[p]=0)}function z(T,U,p,Z,X,AA,_){_===!0?i.vertexAttribIPointer(T,U,p,X,AA):i.vertexAttribPointer(T,U,p,Z,X,AA)}function c(T,U,p,Z){E();let X=Z.attributes,AA=p.getAttributes(),_=U.defaultAttributeValues;for(let PA in AA){let $=AA[PA];if($.location>=0){let wA=X[PA];if(wA===void 0&&(PA==="instanceMatrix"&&T.instanceMatrix&&(wA=T.instanceMatrix),PA==="instanceColor"&&T.instanceColor&&(wA=T.instanceColor)),wA!==void 0){let hA=wA.normalized,JA=wA.itemSize,se=A.get(wA);if(se===void 0)continue;let $A=se.buffer,sA=se.type,CA=se.bytesPerElement,UA=sA===i.INT||sA===i.UNSIGNED_INT||wA.gpuType===Ew;if(wA.isInterleavedBufferAttribute){let zA=wA.data,YA=zA.stride,Ae=wA.offset;if(zA.isInstancedInterleavedBuffer){for(let FA=0;FA<$.locationSize;FA++)r($.location+FA,zA.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=zA.meshPerAttribute*zA.count)}else for(let FA=0;FA<$.locationSize;FA++)a($.location+FA);i.bindBuffer(i.ARRAY_BUFFER,$A);for(let FA=0;FA<$.locationSize;FA++)z($.location+FA,JA/$.locationSize,sA,hA,YA*CA,(Ae+JA/$.locationSize*FA)*CA,UA)}else{if(wA.isInstancedBufferAttribute){for(let zA=0;zA<$.locationSize;zA++)r($.location+zA,wA.meshPerAttribute);T.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=wA.meshPerAttribute*wA.count)}else for(let zA=0;zA<$.locationSize;zA++)a($.location+zA);i.bindBuffer(i.ARRAY_BUFFER,$A);for(let zA=0;zA<$.locationSize;zA++)z($.location+zA,JA/$.locationSize,sA,hA,JA*CA,JA/$.locationSize*zA*CA,UA)}}else if(_!==void 0){let hA=_[PA];if(hA!==void 0)switch(hA.length){case 2:i.vertexAttrib2fv($.location,hA);break;case 3:i.vertexAttrib3fv($.location,hA);break;case 4:i.vertexAttrib4fv($.location,hA);break;default:i.vertexAttrib1fv($.location,hA)}}}}l()}function h(){O();for(let T in D){let U=D[T];for(let p in U){let Z=U[p];for(let X in Z)g(Z[X].object),delete Z[X];delete U[p]}delete D[T]}}function d(T){if(D[T.id]===void 0)return;let U=D[T.id];for(let p in U){let Z=U[p];for(let X in Z)g(Z[X].object),delete Z[X];delete U[p]}delete D[T.id]}function Q(T){for(let U in D){let p=D[U];if(p[T.id]===void 0)continue;let Z=p[T.id];for(let X in Z)g(Z[X].object),delete Z[X];delete p[T.id]}}function O(){j(),P=!0,C!==t&&(C=t,w(C.object))}function j(){t.geometry=null,t.program=null,t.wireframe=!1}return{setup:B,reset:O,resetDefaultState:j,dispose:h,releaseStatesOfGeometry:d,releaseStatesOfProgram:Q,initAttributes:E,enableAttribute:a,disableUnusedAttributes:l}}function kz(i,A,e){let D;function t(w){D=w}function C(w,g){i.drawArrays(D,w,g),e.update(g,D,1)}function P(w,g,n){n!==0&&(i.drawArraysInstanced(D,w,g,n),e.update(g,D,n))}function B(w,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(D,w,0,g,0,n);let o=0;for(let M=0;M<n;M++)o+=g[M];e.update(o,D,1)}function s(w,g,n,I){if(n===0)return;let o=A.get("WEBGL_multi_draw");if(o===null)for(let M=0;M<w.length;M++)P(w[M],g[M],I[M]);else{o.multiDrawArraysInstancedWEBGL(D,w,0,g,0,I,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*I[E];e.update(M,D,1)}}this.setMode=t,this.render=C,this.renderInstances=P,this.renderMultiDraw=B,this.renderMultiDrawInstances=s}function Vz(i,A,e,D){let t;function C(){if(t!==void 0)return t;if(A.has("EXT_texture_filter_anisotropic")===!0){let Q=A.get("EXT_texture_filter_anisotropic");t=i.getParameter(Q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else t=0;return t}function P(Q){return!(Q!==RD&&D.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function B(Q){let O=Q===UD&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(Q!==Pt&&D.convert(Q)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&Q!==Bt&&!O)}function s(Q){if(Q==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";Q="mediump"}return Q==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=e.precision!==void 0?e.precision:"highp",g=s(w);g!==w&&(console.warn("THREE.WebGLRenderer:",w,"not supported, using",g,"instead."),w=g);let n=e.logarithmicDepthBuffer===!0,I=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),o=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),a=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),l=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),h=M>0,d=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:C,getMaxPrecision:s,textureFormatReadable:P,textureTypeReadable:B,precision:w,logarithmicDepthBuffer:n,reverseDepthBuffer:I,maxTextures:o,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:l,maxVaryings:z,maxFragmentUniforms:c,vertexTextures:h,maxSamples:d}}function Hz(i){let A=this,e=null,D=0,t=!1,C=!1,P=new ht,B=new Qe,s={value:null,needsUpdate:!1};this.uniform=s,this.numPlanes=0,this.numIntersection=0,this.init=function(n,I){let o=n.length!==0||I||D!==0||t;return t=I,D=n.length,o},this.beginShadows=function(){C=!0,g(null)},this.endShadows=function(){C=!1},this.setGlobalState=function(n,I){e=g(n,I,0)},this.setState=function(n,I,o){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=i.get(n);if(!t||M===null||M.length===0||C&&!a)C?g(null):w();else{let l=C?0:D,z=l*4,c=r.clippingState||null;s.value=c,c=g(M,I,z,o);for(let h=0;h!==z;++h)c[h]=e[h];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=l}};function w(){s.value!==e&&(s.value=e,s.needsUpdate=D>0),A.numPlanes=D,A.numIntersection=0}function g(n,I,o,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=s.value,M!==!0||a===null){let r=o+E*4,l=I.matrixWorldInverse;B.getNormalMatrix(l),(a===null||a.length<r)&&(a=new Float32Array(r));for(let z=0,c=o;z!==E;++z,c+=4)P.copy(n[z]).applyMatrix4(l,B),P.normal.toArray(a,c),a[c+3]=P.constant}s.value=a,s.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function Zz(i){let A=new WeakMap;function e(P,B){return B===Mw?P.mapping=tC:B===aw&&(P.mapping=iC),P}function D(P){if(P&&P.isTexture){let B=P.mapping;if(B===Mw||B===aw)if(A.has(P)){let s=A.get(P).texture;return e(s,P.mapping)}else{let s=P.image;if(s&&s.height>0){let w=new Ns(s.height);return w.fromEquirectangularTexture(i,P),A.set(P,w),P.addEventListener("dispose",t),e(w.texture,P.mapping)}else return null}}return P}function t(P){let B=P.target;B.removeEventListener("dispose",t);let s=A.get(B);s!==void 0&&(A.delete(B),s.dispose())}function C(){A=new WeakMap}return{get:D,dispose:C}}var eP=4,Sr=[.125,.215,.35,.446,.526,.582],nC=20,kn=new ii,kr=new xA,Vn=null,Hn=0,Zn=0,Jn=!1,gC=(1+Math.sqrt(5))/2,AP=1/gC,Vr=[new G(-gC,AP,0),new G(gC,AP,0),new G(-AP,0,gC),new G(AP,0,gC),new G(0,gC,-AP),new G(0,gC,AP),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],tP=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,D=.1,t=100){Vn=this._renderer.getRenderTarget(),Hn=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel(),Jn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let C=this._allocateTargets();return C.depthBuffer=!0,this._sceneToCubeUV(A,D,t,C),e>0&&this._blur(C,0,0,e),this._applyPMREM(C),this._cleanup(C),C}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(Vn,Hn,Zn),this._renderer.xr.enabled=Jn,A.scissorTest=!1,Ag(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===tC||A.mapping===iC?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),Vn=this._renderer.getRenderTarget(),Hn=this._renderer.getActiveCubeFace(),Zn=this._renderer.getActiveMipmapLevel(),Jn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let D=e||this._allocateTargets();return this._textureToCubeUV(A,D),this._applyPMREM(D),this._cleanup(D),D}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,D={magFilter:bD,minFilter:bD,generateMipmaps:!1,type:UD,format:RD,colorSpace:hD,depthBuffer:!1},t=Hr(A,e,D);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hr(A,e,D);let{_lodMax:C}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jz(C)),this._blurMaterial=Kz(C,A,e)}return t}_compileMaterial(A){let e=new y(this._lodPlanes[0],A);this._renderer.compile(e,kn)}_sceneToCubeUV(A,e,D,t){let B=new aD(90,1,e,D),s=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,I=g.toneMapping;g.getClearColor(kr),g.toneMapping=Pi,g.autoClear=!1;let o=new ID({name:"PMREM.Background",side:dD,depthWrite:!1,depthTest:!1}),M=new y(new Ee,o),E=!1,a=A.background;a?a.isColor&&(o.color.copy(a),A.background=null,E=!0):(o.color.copy(kr),E=!0);for(let r=0;r<6;r++){let l=r%3;l===0?(B.up.set(0,s[r],0),B.lookAt(w[r],0,0)):l===1?(B.up.set(0,0,s[r]),B.lookAt(0,w[r],0)):(B.up.set(0,s[r],0),B.lookAt(0,0,w[r]));let z=this._cubeSize;Ag(t,l*z,r>2?z:0,z,z),g.setRenderTarget(t),E&&g.render(M,B),g.render(A,B)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=I,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let D=this._renderer,t=A.mapping===tC||A.mapping===iC;t?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jr()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zr());let C=t?this._cubemapMaterial:this._equirectMaterial,P=new y(this._lodPlanes[0],C),B=C.uniforms;B.envMap.value=A;let s=this._cubeSize;Ag(e,0,0,3*s,2*s),D.setRenderTarget(e),D.render(P,kn)}_applyPMREM(A){let e=this._renderer,D=e.autoClear;e.autoClear=!1;let t=this._lodPlanes.length;for(let C=1;C<t;C++){let P=Math.sqrt(this._sigmas[C]*this._sigmas[C]-this._sigmas[C-1]*this._sigmas[C-1]),B=Vr[(t-C-1)%Vr.length];this._blur(A,C-1,C,P,B)}e.autoClear=D}_blur(A,e,D,t,C){let P=this._pingPongRenderTarget;this._halfBlur(A,P,e,D,t,"latitudinal",C),this._halfBlur(P,A,D,D,t,"longitudinal",C)}_halfBlur(A,e,D,t,C,P,B){let s=this._renderer,w=this._blurMaterial;P!=="latitudinal"&&P!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new y(this._lodPlanes[t],w),I=w.uniforms,o=this._sizeLods[D]-1,M=isFinite(C)?Math.PI/(2*o):2*Math.PI/(2*nC-1),E=C/M,a=isFinite(C)?1+Math.floor(g*E):nC;a>nC&&console.warn(`sigmaRadians, ${C}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${nC}`);let r=[],l=0;for(let Q=0;Q<nC;++Q){let O=Q/E,j=Math.exp(-O*O/2);r.push(j),Q===0?l+=j:Q<a&&(l+=2*j)}for(let Q=0;Q<r.length;Q++)r[Q]=r[Q]/l;I.envMap.value=A.texture,I.samples.value=a,I.weights.value=r,I.latitudinal.value=P==="latitudinal",B&&(I.poleAxis.value=B);let{_lodMax:z}=this;I.dTheta.value=M,I.mipInt.value=z-D;let c=this._sizeLods[t],h=3*c*(t>z-eP?t-z+eP:0),d=4*(this._cubeSize-c);Ag(e,h,d,3*c,2*c),s.setRenderTarget(e),s.render(n,kn)}};function Jz(i){let A=[],e=[],D=[],t=i,C=i-eP+1+Sr.length;for(let P=0;P<C;P++){let B=Math.pow(2,t);e.push(B);let s=1/B;P>i-eP?s=Sr[P-i+eP-1]:P===0&&(s=0),D.push(s);let w=1/(B-2),g=-w,n=1+w,I=[g,g,n,g,n,n,g,g,n,n,g,n],o=6,M=6,E=3,a=2,r=1,l=new Float32Array(E*M*o),z=new Float32Array(a*M*o),c=new Float32Array(r*M*o);for(let d=0;d<o;d++){let Q=d%3*2/3-1,O=d>2?0:-1,j=[Q,O,0,Q+2/3,O,0,Q+2/3,O+1,0,Q,O,0,Q+2/3,O+1,0,Q,O+1,0];l.set(j,E*M*d),z.set(I,a*M*d);let T=[d,d,d,d,d,d];c.set(T,r*M*d)}let h=new DD;h.setAttribute("position",new qe(l,E)),h.setAttribute("uv",new qe(z,a)),h.setAttribute("faceIndex",new qe(c,r)),A.push(h),t>eP&&t--}return{lodPlanes:A,sizeLods:e,sigmas:D}}function Hr(i,A,e){let D=new oD(i,A,e);return D.texture.mapping=cB,D.texture.name="PMREM.cubeUv",D.scissorTest=!0,D}function Ag(i,A,e,D,t){i.viewport.set(A,e,D,t),i.scissor.set(A,e,D,t)}function Kz(i,A,e){let D=new Float32Array(nC),t=new G(0,1,0);return new AD({name:"SphericalGaussianBlur",defines:{n:nC,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:D},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t}},vertexShader:tI(),fragmentShader:`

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
		`,blending:TD,depthTest:!1,depthWrite:!1})}function Zr(){return new AD({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tI(),fragmentShader:`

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
		`,blending:TD,depthTest:!1,depthWrite:!1})}function Jr(){return new AD({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tI(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:TD,depthTest:!1,depthWrite:!1})}function tI(){return`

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
	`}function Xz(i){let A=new WeakMap,e=null;function D(B){if(B&&B.isTexture){let s=B.mapping,w=s===Mw||s===aw,g=s===tC||s===iC;if(w||g){let n=A.get(B),I=n!==void 0?n.texture.pmremVersion:0;if(B.isRenderTargetTexture&&B.pmremVersion!==I)return e===null&&(e=new tP(i)),n=w?e.fromEquirectangular(B,n):e.fromCubemap(B,n),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),n.texture;if(n!==void 0)return n.texture;{let o=B.image;return w&&o&&o.height>0||g&&o&&t(o)?(e===null&&(e=new tP(i)),n=w?e.fromEquirectangular(B):e.fromCubemap(B),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),B.addEventListener("dispose",C),n.texture):null}}}return B}function t(B){let s=0,w=6;for(let g=0;g<w;g++)B[g]!==void 0&&s++;return s===w}function C(B){let s=B.target;s.removeEventListener("dispose",C);let w=A.get(s);w!==void 0&&(A.delete(s),w.dispose())}function P(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:D,dispose:P}}function Wz(i){let A={};function e(D){if(A[D]!==void 0)return A[D];let t;switch(D){case"WEBGL_depth_texture":t=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":t=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":t=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":t=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:t=i.getExtension(D)}return A[D]=t,t}return{has:function(D){return e(D)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(D){let t=e(D);return t===null&&PC("THREE.WebGLRenderer: "+D+" extension not supported."),t}}}function qz(i,A,e,D){let t={},C=new WeakMap;function P(n){let I=n.target;I.index!==null&&A.remove(I.index);for(let M in I.attributes)A.remove(I.attributes[M]);I.removeEventListener("dispose",P),delete t[I.id];let o=C.get(I);o&&(A.remove(o),C.delete(I)),D.releaseStatesOfGeometry(I),I.isInstancedBufferGeometry===!0&&delete I._maxInstanceCount,e.memory.geometries--}function B(n,I){return t[I.id]===!0||(I.addEventListener("dispose",P),t[I.id]=!0,e.memory.geometries++),I}function s(n){let I=n.attributes;for(let o in I)A.update(I[o],i.ARRAY_BUFFER)}function w(n){let I=[],o=n.index,M=n.attributes.position,E=0;if(o!==null){let l=o.array;E=o.version;for(let z=0,c=l.length;z<c;z+=3){let h=l[z+0],d=l[z+1],Q=l[z+2];I.push(h,d,d,Q,Q,h)}}else if(M!==void 0){let l=M.array;E=M.version;for(let z=0,c=l.length/3-1;z<c;z+=3){let h=z+0,d=z+1,Q=z+2;I.push(h,d,d,Q,Q,h)}}else return;let a=new(Yn(I)?VP:kP)(I,1);a.version=E;let r=C.get(n);r&&A.remove(r),C.set(n,a)}function g(n){let I=C.get(n);if(I){let o=n.index;o!==null&&I.version<o.version&&w(n)}else w(n);return C.get(n)}return{get:B,update:s,getWireframeAttribute:g}}function _z(i,A,e){let D;function t(I){D=I}let C,P;function B(I){C=I.type,P=I.bytesPerElement}function s(I,o){i.drawElements(D,o,C,I*P),e.update(o,D,1)}function w(I,o,M){M!==0&&(i.drawElementsInstanced(D,o,C,I*P,M),e.update(o,D,M))}function g(I,o,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(D,o,0,C,I,0,M);let a=0;for(let r=0;r<M;r++)a+=o[r];e.update(a,D,1)}function n(I,o,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<I.length;r++)w(I[r]/P,o[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(D,o,0,C,I,0,E,0,M);let r=0;for(let l=0;l<M;l++)r+=o[l]*E[l];e.update(r,D,1)}}this.setMode=t,this.setIndex=B,this.render=s,this.renderInstances=w,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function $z(i){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function D(C,P,B){switch(e.calls++,P){case i.TRIANGLES:e.triangles+=B*(C/3);break;case i.LINES:e.lines+=B*(C/2);break;case i.LINE_STRIP:e.lines+=B*(C-1);break;case i.LINE_LOOP:e.lines+=B*C;break;case i.POINTS:e.points+=B*C;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",P);break}}function t(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:t,update:D}}function AT(i,A,e){let D=new WeakMap,t=new He;function C(P,B,s){let w=P.morphTargetInfluences,g=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,n=g!==void 0?g.length:0,I=D.get(B);if(I===void 0||I.count!==n){let j=function(){Q.dispose(),D.delete(B),B.removeEventListener("dispose",j)};I!==void 0&&I.texture.dispose();let o=B.morphAttributes.position!==void 0,M=B.morphAttributes.normal!==void 0,E=B.morphAttributes.color!==void 0,a=B.morphAttributes.position||[],r=B.morphAttributes.normal||[],l=B.morphAttributes.color||[],z=0;o===!0&&(z=1),M===!0&&(z=2),E===!0&&(z=3);let c=B.attributes.position.count*z,h=1;c>A.maxTextureSize&&(h=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let d=new Float32Array(c*h*4*n),Q=new SP(d,c,h,n);Q.type=Bt,Q.needsUpdate=!0;let O=z*4;for(let T=0;T<n;T++){let U=a[T],p=r[T],Z=l[T],X=c*h*4*T;for(let AA=0;AA<U.count;AA++){let _=AA*O;o===!0&&(t.fromBufferAttribute(U,AA),d[X+_+0]=t.x,d[X+_+1]=t.y,d[X+_+2]=t.z,d[X+_+3]=0),M===!0&&(t.fromBufferAttribute(p,AA),d[X+_+4]=t.x,d[X+_+5]=t.y,d[X+_+6]=t.z,d[X+_+7]=0),E===!0&&(t.fromBufferAttribute(Z,AA),d[X+_+8]=t.x,d[X+_+9]=t.y,d[X+_+10]=t.z,d[X+_+11]=Z.itemSize===4?t.w:1)}}I={count:n,texture:Q,size:new MA(c,h)},D.set(B,I),B.addEventListener("dispose",j)}if(P.isInstancedMesh===!0&&P.morphTexture!==null)s.getUniforms().setValue(i,"morphTexture",P.morphTexture,e);else{let o=0;for(let E=0;E<w.length;E++)o+=w[E];let M=B.morphTargetsRelative?1:1-o;s.getUniforms().setValue(i,"morphTargetBaseInfluence",M),s.getUniforms().setValue(i,"morphTargetInfluences",w)}s.getUniforms().setValue(i,"morphTargetsTexture",I.texture,e),s.getUniforms().setValue(i,"morphTargetsTextureSize",I.size)}return{update:C}}function eT(i,A,e,D){let t=new WeakMap;function C(s){let w=D.render.frame,g=s.geometry,n=A.get(s,g);if(t.get(n)!==w&&(A.update(n),t.set(n,w)),s.isInstancedMesh&&(s.hasEventListener("dispose",B)===!1&&s.addEventListener("dispose",B),t.get(s)!==w&&(e.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&e.update(s.instanceColor,i.ARRAY_BUFFER),t.set(s,w))),s.isSkinnedMesh){let I=s.skeleton;t.get(I)!==w&&(I.update(),t.set(I,w))}return n}function P(){t=new WeakMap}function B(s){let w=s.target;w.removeEventListener("dispose",B),e.remove(w.instanceMatrix),w.instanceColor!==null&&e.remove(w.instanceColor)}return{update:C,dispose:P}}var IM=new jD,Kr=new qi(1,1),oM=new SP,rM=new ms,MM=new ZP,Xr=[],Wr=[],qr=new Float32Array(16),_r=new Float32Array(9),$r=new Float32Array(4);function iP(i,A,e){let D=i[0];if(D<=0||D>0)return i;let t=A*e,C=Xr[t];if(C===void 0&&(C=new Float32Array(t),Xr[t]=C),A!==0){D.toArray(C,0);for(let P=1,B=0;P!==A;++P)B+=e,i[P].toArray(C,B)}return C}function lD(i,A){if(i.length!==A.length)return!1;for(let e=0,D=i.length;e<D;e++)if(i[e]!==A[e])return!1;return!0}function vD(i,A){for(let e=0,D=A.length;e<D;e++)i[e]=A[e]}function tg(i,A){let e=Wr[A];e===void 0&&(e=new Int32Array(A),Wr[A]=e);for(let D=0;D!==A;++D)e[D]=i.allocateTextureUnit();return e}function DT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1f(this.addr,A),e[0]=A)}function tT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(lD(e,A))return;i.uniform2fv(this.addr,A),vD(e,A)}}function iT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(lD(e,A))return;i.uniform3fv(this.addr,A),vD(e,A)}}function CT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(lD(e,A))return;i.uniform4fv(this.addr,A),vD(e,A)}}function PT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(lD(e,A))return;i.uniformMatrix2fv(this.addr,!1,A),vD(e,A)}else{if(lD(e,D))return;$r.set(D),i.uniformMatrix2fv(this.addr,!1,$r),vD(e,D)}}function BT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(lD(e,A))return;i.uniformMatrix3fv(this.addr,!1,A),vD(e,A)}else{if(lD(e,D))return;_r.set(D),i.uniformMatrix3fv(this.addr,!1,_r),vD(e,D)}}function sT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(lD(e,A))return;i.uniformMatrix4fv(this.addr,!1,A),vD(e,A)}else{if(lD(e,D))return;qr.set(D),i.uniformMatrix4fv(this.addr,!1,qr),vD(e,D)}}function wT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1i(this.addr,A),e[0]=A)}function gT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(lD(e,A))return;i.uniform2iv(this.addr,A),vD(e,A)}}function nT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(lD(e,A))return;i.uniform3iv(this.addr,A),vD(e,A)}}function IT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(lD(e,A))return;i.uniform4iv(this.addr,A),vD(e,A)}}function oT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1ui(this.addr,A),e[0]=A)}function rT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(lD(e,A))return;i.uniform2uiv(this.addr,A),vD(e,A)}}function MT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(lD(e,A))return;i.uniform3uiv(this.addr,A),vD(e,A)}}function aT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(lD(e,A))return;i.uniform4uiv(this.addr,A),vD(e,A)}}function cT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t);let C;this.type===i.SAMPLER_2D_SHADOW?(Kr.compareFunction=Ln,C=Kr):C=IM,e.setTexture2D(A||C,t)}function ET(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTexture3D(A||rM,t)}function zT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTextureCube(A||MM,t)}function TT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTexture2DArray(A||oM,t)}function QT(i){switch(i){case 5126:return DT;case 35664:return tT;case 35665:return iT;case 35666:return CT;case 35674:return PT;case 35675:return BT;case 35676:return sT;case 5124:case 35670:return wT;case 35667:case 35671:return gT;case 35668:case 35672:return nT;case 35669:case 35673:return IT;case 5125:return oT;case 36294:return rT;case 36295:return MT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return cT;case 35679:case 36299:case 36307:return ET;case 35680:case 36300:case 36308:case 36293:return zT;case 36289:case 36303:case 36311:case 36292:return TT}}function jT(i,A){i.uniform1fv(this.addr,A)}function lT(i,A){let e=iP(A,this.size,2);i.uniform2fv(this.addr,e)}function vT(i,A){let e=iP(A,this.size,3);i.uniform3fv(this.addr,e)}function uT(i,A){let e=iP(A,this.size,4);i.uniform4fv(this.addr,e)}function dT(i,A){let e=iP(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function OT(i,A){let e=iP(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hT(i,A){let e=iP(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fT(i,A){i.uniform1iv(this.addr,A)}function UT(i,A){i.uniform2iv(this.addr,A)}function GT(i,A){i.uniform3iv(this.addr,A)}function mT(i,A){i.uniform4iv(this.addr,A)}function LT(i,A){i.uniform1uiv(this.addr,A)}function NT(i,A){i.uniform2uiv(this.addr,A)}function yT(i,A){i.uniform3uiv(this.addr,A)}function xT(i,A){i.uniform4uiv(this.addr,A)}function YT(i,A,e){let D=this.cache,t=A.length,C=tg(e,t);lD(D,C)||(i.uniform1iv(this.addr,C),vD(D,C));for(let P=0;P!==t;++P)e.setTexture2D(A[P]||IM,C[P])}function bT(i,A,e){let D=this.cache,t=A.length,C=tg(e,t);lD(D,C)||(i.uniform1iv(this.addr,C),vD(D,C));for(let P=0;P!==t;++P)e.setTexture3D(A[P]||rM,C[P])}function RT(i,A,e){let D=this.cache,t=A.length,C=tg(e,t);lD(D,C)||(i.uniform1iv(this.addr,C),vD(D,C));for(let P=0;P!==t;++P)e.setTextureCube(A[P]||MM,C[P])}function pT(i,A,e){let D=this.cache,t=A.length,C=tg(e,t);lD(D,C)||(i.uniform1iv(this.addr,C),vD(D,C));for(let P=0;P!==t;++P)e.setTexture2DArray(A[P]||oM,C[P])}function FT(i){switch(i){case 5126:return jT;case 35664:return lT;case 35665:return vT;case 35666:return uT;case 35674:return dT;case 35675:return OT;case 35676:return hT;case 5124:case 35670:return fT;case 35667:case 35671:return UT;case 35668:case 35672:return GT;case 35669:case 35673:return mT;case 5125:return LT;case 36294:return NT;case 36295:return yT;case 36296:return xT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return RT;case 36289:case 36303:case 36311:case 36292:return pT}}var Xn=class{constructor(A,e,D){this.id=A,this.addr=D,this.cache=[],this.type=e.type,this.setValue=QT(e.type)}},Wn=class{constructor(A,e,D){this.id=A,this.addr=D,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FT(e.type)}},qn=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,D){let t=this.seq;for(let C=0,P=t.length;C!==P;++C){let B=t[C];B.setValue(A,e[B.id],D)}}},Kn=/(\w+)(\])?(\[|\.)?/g;function AM(i,A){i.seq.push(A),i.map[A.id]=A}function ST(i,A,e){let D=i.name,t=D.length;for(Kn.lastIndex=0;;){let C=Kn.exec(D),P=Kn.lastIndex,B=C[1],s=C[2]==="]",w=C[3];if(s&&(B=B|0),w===void 0||w==="["&&P+2===t){AM(e,w===void 0?new Xn(B,i,A):new Wn(B,i,A));break}else{let n=e.map[B];n===void 0&&(n=new qn(B),AM(e,n)),e=n}}}var DP=class{constructor(A,e){this.seq=[],this.map={};let D=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let t=0;t<D;++t){let C=A.getActiveUniform(e,t),P=A.getUniformLocation(e,C.name);ST(C,P,this)}}setValue(A,e,D,t){let C=this.map[e];C!==void 0&&C.setValue(A,D,t)}setOptional(A,e,D){let t=e[D];t!==void 0&&this.setValue(A,D,t)}static upload(A,e,D,t){for(let C=0,P=e.length;C!==P;++C){let B=e[C],s=D[B.id];s.needsUpdate!==!1&&B.setValue(A,s.value,t)}}static seqWithValue(A,e){let D=[];for(let t=0,C=A.length;t!==C;++t){let P=A[t];P.id in e&&D.push(P)}return D}};function eM(i,A,e){let D=i.createShader(A);return i.shaderSource(D,e),i.compileShader(D),D}var kT=37297,VT=0;function HT(i,A){let e=i.split(`
`),D=[],t=Math.max(A-6,0),C=Math.min(A+6,e.length);for(let P=t;P<C;P++){let B=P+1;D.push(`${B===A?">":" "} ${B}: ${e[P]}`)}return D.join(`
`)}var DM=new Qe;function ZT(i){me._getMatrix(DM,me.workingColorSpace,i);let A=`mat3( ${DM.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case RP:return[A,"LinearTransferOETF"];case Ke:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function tM(i,A,e){let D=i.getShaderParameter(A,i.COMPILE_STATUS),t=i.getShaderInfoLog(A).trim();if(D&&t==="")return"";let C=/ERROR: 0:(\d+)/.exec(t);if(C){let P=parseInt(C[1]);return e.toUpperCase()+`

`+t+`

`+HT(i.getShaderSource(A),P)}else return t}function JT(i,A){let e=ZT(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function KT(i,A){let e;switch(A){case gw:e="Linear";break;case nw:e="Reinhard";break;case Iw:e="Cineon";break;case WC:e="ACESFilmic";break;case ow:e="AgX";break;case rw:e="Neutral";break;case Er:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eg=new G;function XT(){me.getLuminanceCoefficients(eg);let i=eg.x.toFixed(4),A=eg.y.toFixed(4),e=eg.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vB).join(`
`)}function qT(i){let A=[];for(let e in i){let D=i[e];D!==!1&&A.push("#define "+e+" "+D)}return A.join(`
`)}function _T(i,A){let e={},D=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let t=0;t<D;t++){let C=i.getActiveAttrib(A,t),P=C.name,B=1;C.type===i.FLOAT_MAT2&&(B=2),C.type===i.FLOAT_MAT3&&(B=3),C.type===i.FLOAT_MAT4&&(B=4),e[P]={type:C.type,location:i.getAttribLocation(A,P),locationSize:B}}return e}function vB(i){return i!==""}function iM(i,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function CM(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var $T=/^[ \t]*#include +<([\w\d./]+)>/gm;function _n(i){return i.replace($T,eQ)}var AQ=new Map;function eQ(i,A){let e=Ue[A];if(e===void 0){let D=AQ.get(A);if(D!==void 0)e=Ue[D],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,D);else throw new Error("Can not resolve #include <"+A+">")}return _n(e)}var DQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function PM(i){return i.replace(DQ,tQ)}function tQ(i,A,e,D){let t="";for(let C=parseInt(A);C<parseInt(e);C++)t+=D.replace(/\[\s*i\s*\]/g,"[ "+C+" ]").replace(/UNROLLED_LOOP_INDEX/g,C);return t}function BM(i){let A=`precision ${i.precision} float;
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
#define LOW_PRECISION`),A}function iQ(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===En?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===ew?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yt&&(A="SHADOWMAP_TYPE_VSM"),A}function CQ(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case tC:case iC:A="ENVMAP_TYPE_CUBE";break;case cB:A="ENVMAP_TYPE_CUBE_UV";break}return A}function PQ(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===iC&&(A="ENVMAP_MODE_REFRACTION"),A}function BQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Qn:A="ENVMAP_BLENDING_MULTIPLY";break;case ar:A="ENVMAP_BLENDING_MIX";break;case cr:A="ENVMAP_BLENDING_ADD";break}return A}function sQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,D=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:D,maxMip:e}}function wQ(i,A,e,D){let t=i.getContext(),C=e.defines,P=e.vertexShader,B=e.fragmentShader,s=iQ(e),w=CQ(e),g=PQ(e),n=BQ(e),I=sQ(e),o=WT(e),M=qT(C),E=t.createProgram(),a,r,l=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(vB).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(vB).join(`
`),r.length>0&&(r+=`
`)):(a=[BM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vB).join(`
`),r=[BM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+w:"",e.envMap?"#define "+g:"",e.envMap?"#define "+n:"",I?"#define CUBEUV_TEXEL_WIDTH "+I.texelWidth:"",I?"#define CUBEUV_TEXEL_HEIGHT "+I.texelHeight:"",I?"#define CUBEUV_MAX_MIP "+I.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Ue.tonemapping_pars_fragment:"",e.toneMapping!==Pi?KT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,JT("linearToOutputTexel",e.outputColorSpace),XT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vB).join(`
`)),P=_n(P),P=iM(P,e),P=CM(P,e),B=_n(B),B=iM(B,e),B=CM(B,e),P=PM(P),B=PM(B),e.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,a=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,r=["#define varying in",e.glslVersion===Nn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);let z=l+a+P,c=l+r+B,h=eM(t,t.VERTEX_SHADER,z),d=eM(t,t.FRAGMENT_SHADER,c);t.attachShader(E,h),t.attachShader(E,d),e.index0AttributeName!==void 0?t.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&t.bindAttribLocation(E,0,"position"),t.linkProgram(E);function Q(U){if(i.debug.checkShaderErrors){let p=t.getProgramInfoLog(E).trim(),Z=t.getShaderInfoLog(h).trim(),X=t.getShaderInfoLog(d).trim(),AA=!0,_=!0;if(t.getProgramParameter(E,t.LINK_STATUS)===!1)if(AA=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(t,E,h,d);else{let PA=tM(t,h,"vertex"),$=tM(t,d,"fragment");console.error("THREE.WebGLProgram: Shader Error "+t.getError()+" - VALIDATE_STATUS "+t.getProgramParameter(E,t.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+p+`
`+PA+`
`+$)}else p!==""?console.warn("THREE.WebGLProgram: Program Info Log:",p):(Z===""||X==="")&&(_=!1);_&&(U.diagnostics={runnable:AA,programLog:p,vertexShader:{log:Z,prefix:a},fragmentShader:{log:X,prefix:r}})}t.deleteShader(h),t.deleteShader(d),O=new DP(t,E),j=_T(t,E)}let O;this.getUniforms=function(){return O===void 0&&Q(this),O};let j;this.getAttributes=function(){return j===void 0&&Q(this),j};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=t.getProgramParameter(E,kT)),T},this.destroy=function(){D.releaseStatesOfProgram(this),t.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=VT++,this.cacheKey=A,this.usedTimes=1,this.program=E,this.vertexShader=h,this.fragmentShader=d,this}var gQ=0,$n=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let e=A.vertexShader,D=A.fragmentShader,t=this._getShaderStage(e),C=this._getShaderStage(D),P=this._getShaderCacheForMaterial(A);return P.has(t)===!1&&(P.add(t),t.usedTimes++),P.has(C)===!1&&(P.add(C),C.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let D of e)D.usedTimes--,D.usedTimes===0&&this.shaderCache.delete(D.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,D=e.get(A);return D===void 0&&(D=new Set,e.set(A,D)),D}_getShaderStage(A){let e=this.shaderCache,D=e.get(A);return D===void 0&&(D=new AI(A),e.set(A,D)),D}},AI=class{constructor(A){this.id=gQ++,this.code=A,this.usedTimes=0}};function nQ(i,A,e,D,t,C,P){let B=new FC,s=new $n,w=new Set,g=[],n=t.logarithmicDepthBuffer,I=t.vertexTextures,o=t.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(j){return w.add(j),j===0?"uv":`uv${j}`}function a(j,T,U,p,Z){let X=p.fog,AA=Z.geometry,_=j.isMeshStandardMaterial?p.environment:null,PA=(j.isMeshStandardMaterial?e:A).get(j.envMap||_),$=PA&&PA.mapping===cB?PA.image.height:null,wA=M[j.type];j.precision!==null&&(o=t.getMaxPrecision(j.precision),o!==j.precision&&console.warn("THREE.WebGLProgram.getParameters:",j.precision,"not supported, using",o,"instead."));let hA=AA.morphAttributes.position||AA
