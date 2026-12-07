var $o=0,an=1,Ar=2;var cn=1,$s=2,mt=3,Et=0,lD=1,$e=2,rD=0,Si=1,IB=2,En=3,zn=4,Aw=5,XD=100,er=101,Dr=102,tr=103,ir=104,AC=200,Cr=201,Pr=202,Br=203,us=204,ds=205,oB=206,sr=207,rB=208,wr=209,gr=210,nr=211,Ir=212,or=213,rr=214,ew=0,Dw=1,tw=2,ki=3,iw=4,Cw=5,Pw=6,Bw=7,Tn=0,Mr=1,ar=2,ei=0,sw=1,ww=2,gw=3,JC=4,cr=5,nw=6,Iw=7,Bn="attached",Er="detached",Qn=300,eC=301,DC=302,ow=303,rw=304,MB=306,eD=1e3,dt=1001,xC=1002,oD=1003,Mw=1004;var tC=1005;var xD=1006,KC=1007;var Qt=1008;var it=1009,jn=1010,ln=1011,XC=1012,aw=1013,ji=1014,Ct=1015,hD=1016,cw=1017,Ew=1018,Di=1020,vn=35902,un=1021,dn=1022,YD=1023,On=1024,hn=1025,Fi=1026,Zt=1027,zw=1028,Tw=1029,fn=1030,Qw=1031;var jw=1033,aB=33776,cB=33777,EB=33778,zB=33779,lw=35840,vw=35841,uw=35842,dw=35843,Ow=36196,hw=37492,fw=37496,Uw=37808,Gw=37809,mw=37810,Lw=37811,Nw=37812,yw=37813,xw=37814,Yw=37815,bw=37816,Rw=37817,pw=37818,Fw=37819,Sw=37820,kw=37821,TB=36492,Vw=36494,Hw=36495,Un=36283,Zw=36284,Jw=36285,Kw=36286,zr=2200,Tr=2201,Qr=2202,Vi=2300,Hi=2301,vs=2302,Ri=2400,pi=2401,xP=2402,Xw=2500,jr=2501,Gn=0,QB=1,WC=2,lr=3200,vr=3201;var Ww=0,ur=1,ti="",Pe="srgb",uD="srgb-linear",YP="linear",pe="srgb";var bi=7680;var sn=519,dr=512,Or=513,hr=514,mn=515,fr=516,Ur=517,Gr=518,mr=519,Os=35044;var Ln="300 es",Ot=2e3,bP=2001,ht=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let D=this._listeners;D[A]===void 0&&(D[A]=[]),D[A].indexOf(e)===-1&&D[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let D=this._listeners;return D[A]!==void 0&&D[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let t=this._listeners[A];if(t!==void 0){let C=t.indexOf(e);C!==-1&&t.splice(C,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let D=this._listeners[A.type];if(D!==void 0){A.target=this;let t=D.slice(0);for(let C=0,P=t.length;C<P;C++)t[C].call(this,A);A.target=null}}},UD=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=1234567,mP=Math.PI/180,Zi=180/Math.PI;function ct(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,D=Math.random()*4294967295|0;return(UD[i&255]+UD[i>>8&255]+UD[i>>16&255]+UD[i>>24&255]+"-"+UD[A&255]+UD[A>>8&255]+"-"+UD[A>>16&15|64]+UD[A>>24&255]+"-"+UD[e&63|128]+UD[e>>8&255]+"-"+UD[e>>16&255]+UD[e>>24&255]+UD[D&255]+UD[D>>8&255]+UD[D>>16&255]+UD[D>>24&255]).toLowerCase()}function ve(i,A,e){return Math.max(A,Math.min(e,i))}function Nn(i,A){return(i%A+A)%A}function qM(i,A,e,D,t){return D+(i-A)*(t-D)/(e-A)}function _M(i,A,e){return i!==A?(e-i)/(A-i):0}function LP(i,A,e){return(1-e)*i+e*A}function $M(i,A,e,D){return LP(i,A,1-Math.exp(-e*D))}function Aa(i,A=1){return A-Math.abs(Nn(i,A*2)-A)}function ea(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*(3-2*i))}function Da(i,A,e){return i<=A?0:i>=e?1:(i=(i-A)/(e-A),i*i*i*(i*(i*6-15)+10))}function ta(i,A){return i+Math.floor(Math.random()*(A-i+1))}function ia(i,A){return i+Math.random()*(A-i)}function Ca(i){return i*(.5-Math.random())}function Pa(i){i!==void 0&&(wo=i);let A=wo+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Ba(i){return i*mP}function sa(i){return i*Zi}function wa(i){return(i&i-1)===0&&i!==0}function ga(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function na(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ia(i,A,e,D,t){let C=Math.cos,P=Math.sin,B=C(e/2),s=P(e/2),w=C((A+D)/2),g=P((A+D)/2),n=C((A-D)/2),I=P((A-D)/2),o=C((D-A)/2),M=P((D-A)/2);switch(t){case"XYX":i.set(B*g,s*n,s*I,B*w);break;case"YZY":i.set(s*I,B*g,s*n,B*w);break;case"ZXZ":i.set(s*n,s*I,B*g,B*w);break;case"XZX":i.set(B*g,s*M,s*o,B*w);break;case"YXY":i.set(s*o,B*g,s*M,B*w);break;case"ZYZ":i.set(s*M,s*o,B*g,B*w);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+t)}}function at(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yn={DEG2RAD:mP,RAD2DEG:Zi,generateUUID:ct,clamp:ve,euclideanModulo:Nn,mapLinear:qM,inverseLerp:_M,lerp:LP,damp:$M,pingpong:Aa,smoothstep:ea,smootherstep:Da,randInt:ta,randFloat:ia,randFloatSpread:Ca,seededRandom:Pa,degToRad:Ba,radToDeg:sa,isPowerOfTwo:wa,ceilPowerOfTwo:ga,floorPowerOfTwo:na,setQuaternionFromProperEuler:Ia,normalize:Ve,denormalize:at},IA=class i{constructor(A=0,e=0){i.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,D=this.y,t=A.elements;return this.x=t[0]*e+t[3]*D+t[6],this.y=t[1]*e+t[4]*D+t[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=ve(this.x,A.x,e.x),this.y=ve(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=ve(this.x,A,e),this.y=ve(this.y,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(ve(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let D=this.dot(A)/e;return Math.acos(ve(D,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,D=this.y-A.y;return e*e+D*D}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let D=Math.cos(e),t=Math.sin(e),C=this.x-A.x,P=this.y-A.y;return this.x=C*D-P*t+A.x,this.y=C*t+P*D+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ee=class i{constructor(A,e,D,t,C,P,B,s,w){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,D,t,C,P,B,s,w)}set(A,e,D,t,C,P,B,s,w){let g=this.elements;return g[0]=A,g[1]=t,g[2]=B,g[3]=e,g[4]=C,g[5]=s,g[6]=D,g[7]=P,g[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,D=A.elements;return e[0]=D[0],e[1]=D[1],e[2]=D[2],e[3]=D[3],e[4]=D[4],e[5]=D[5],e[6]=D[6],e[7]=D[7],e[8]=D[8],this}extractBasis(A,e,D){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),D.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let D=A.elements,t=e.elements,C=this.elements,P=D[0],B=D[3],s=D[6],w=D[1],g=D[4],n=D[7],I=D[2],o=D[5],M=D[8],E=t[0],a=t[3],r=t[6],j=t[1],z=t[4],c=t[7],u=t[2],v=t[5],O=t[8];return C[0]=P*E+B*j+s*u,C[3]=P*a+B*z+s*v,C[6]=P*r+B*c+s*O,C[1]=w*E+g*j+n*u,C[4]=w*a+g*z+n*v,C[7]=w*r+g*c+n*O,C[2]=I*E+o*j+M*u,C[5]=I*a+o*z+M*v,C[8]=I*r+o*c+M*O,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8];return e*P*g-e*B*w-D*C*g+D*B*s+t*C*w-t*P*s}invert(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8],n=g*P-B*w,I=B*s-g*C,o=w*C-P*s,M=e*n+D*I+t*o;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/M;return A[0]=n*E,A[1]=(t*w-g*D)*E,A[2]=(B*D-t*P)*E,A[3]=I*E,A[4]=(g*e-t*s)*E,A[5]=(t*C-B*e)*E,A[6]=o*E,A[7]=(D*s-w*e)*E,A[8]=(P*e-D*C)*E,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,D,t,C,P,B){let s=Math.cos(C),w=Math.sin(C);return this.set(D*s,D*w,-D*(s*P+w*B)+P+A,-t*w,t*s,-t*(-w*P+s*B)+B+e,0,0,1),this}scale(A,e){return this.premultiply(Gg.makeScale(A,e)),this}rotate(A){return this.premultiply(Gg.makeRotation(-A)),this}translate(A,e){return this.premultiply(Gg.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,-D,0,D,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,D=A.elements;for(let t=0;t<9;t++)if(e[t]!==D[t])return!1;return!0}fromArray(A,e=0){for(let D=0;D<9;D++)this.elements[D]=A[D+e];return this}toArray(A=[],e=0){let D=this.elements;return A[e]=D[0],A[e+1]=D[1],A[e+2]=D[2],A[e+3]=D[3],A[e+4]=D[4],A[e+5]=D[5],A[e+6]=D[6],A[e+7]=D[7],A[e+8]=D[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Gg=new Ee;function xn(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function YC(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lr(){let i=YC("canvas");return i.style.display="block",i}var go={};function iC(i){i in go||(go[i]=!0,console.warn(i))}function Nr(i,A,e){return new Promise(function(D,t){function C(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:t();break;case i.TIMEOUT_EXPIRED:setTimeout(C,e);break;default:D()}}setTimeout(C,e)})}function yr(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function xr(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var no=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Io=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oa(){let i={enabled:!0,workingColorSpace:uD,spaces:{},convert:function(t,C,P){return this.enabled===!1||C===P||!C||!P||(this.spaces[C].transfer===pe&&(t.r=Ht(t.r),t.g=Ht(t.g),t.b=Ht(t.b)),this.spaces[C].primaries!==this.spaces[P].primaries&&(t.applyMatrix3(this.spaces[C].toXYZ),t.applyMatrix3(this.spaces[P].fromXYZ)),this.spaces[P].transfer===pe&&(t.r=yC(t.r),t.g=yC(t.g),t.b=yC(t.b))),t},fromWorkingColorSpace:function(t,C){return this.convert(t,this.workingColorSpace,C)},toWorkingColorSpace:function(t,C){return this.convert(t,C,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===ti?YP:this.spaces[t].transfer},getLuminanceCoefficients:function(t,C=this.workingColorSpace){return t.fromArray(this.spaces[C].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,C,P){return t.copy(this.spaces[C].toXYZ).multiply(this.spaces[P].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],D=[.3127,.329];return i.define({[uD]:{primaries:A,whitePoint:D,transfer:YP,toXYZ:no,fromXYZ:Io,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:A,whitePoint:D,transfer:pe,toXYZ:no,fromXYZ:Io,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var fe=oa();function Ht(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yC(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var EC,hs=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{EC===void 0&&(EC=YC("canvas")),EC.width=A.width,EC.height=A.height;let D=EC.getContext("2d");A instanceof ImageData?D.putImageData(A,0,0):D.drawImage(A,0,0,A.width,A.height),e=EC}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=YC("canvas");e.width=A.width,e.height=A.height;let D=e.getContext("2d");D.drawImage(A,0,0,A.width,A.height);let t=D.getImageData(0,0,A.width,A.height),C=t.data;for(let P=0;P<C.length;P++)C[P]=Ht(C[P]/255)*255;return D.putImageData(t,0,0),e}else if(A.data){let e=A.data.slice(0);for(let D=0;D<e.length;D++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[D]=Math.floor(Ht(e[D]/255)*255):e[D]=Ht(e[D]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ra=0,RP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=ct(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let D={uuid:this.uuid,url:""},t=this.data;if(t!==null){let C;if(Array.isArray(t)){C=[];for(let P=0,B=t.length;P<B;P++)t[P].isDataTexture?C.push(mg(t[P].image)):C.push(mg(t[P]))}else C=mg(t);D.url=C}return e||(A.images[this.uuid]=D),D}};function mg(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hs.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ma=0,ED=class i extends ht{constructor(A=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,D=dt,t=dt,C=xD,P=Qt,B=YD,s=it,w=i.DEFAULT_ANISOTROPY,g=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=ct(),this.name="",this.source=new RP(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=D,this.wrapT=t,this.magFilter=C,this.minFilter=P,this.anisotropy=w,this.format=B,this.internalFormat=null,this.type=s,this.offset=new IA(0,0),this.repeat=new IA(1,1),this.center=new IA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let D={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(D.userData=this.userData),e||(A.textures[this.uuid]=D),D}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Qn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case eD:A.x=A.x-Math.floor(A.x);break;case dt:A.x=A.x<0?0:1;break;case xC:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case eD:A.y=A.y-Math.floor(A.y);break;case dt:A.y=A.y<0?0:1;break;case xC:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ED.DEFAULT_IMAGE=null;ED.DEFAULT_MAPPING=Qn;ED.DEFAULT_ANISOTROPY=1;var Ye=class i{constructor(A=0,e=0,D=0,t=1){i.prototype.isVector4=!0,this.x=A,this.y=e,this.z=D,this.w=t}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,D,t){return this.x=A,this.y=e,this.z=D,this.w=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,D=this.y,t=this.z,C=this.w,P=A.elements;return this.x=P[0]*e+P[4]*D+P[8]*t+P[12]*C,this.y=P[1]*e+P[5]*D+P[9]*t+P[13]*C,this.z=P[2]*e+P[6]*D+P[10]*t+P[14]*C,this.w=P[3]*e+P[7]*D+P[11]*t+P[15]*C,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,D,t,C,s=A.elements,w=s[0],g=s[4],n=s[8],I=s[1],o=s[5],M=s[9],E=s[2],a=s[6],r=s[10];if(Math.abs(g-I)<.01&&Math.abs(n-E)<.01&&Math.abs(M-a)<.01){if(Math.abs(g+I)<.1&&Math.abs(n+E)<.1&&Math.abs(M+a)<.1&&Math.abs(w+o+r-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let z=(w+1)/2,c=(o+1)/2,u=(r+1)/2,v=(g+I)/4,O=(n+E)/4,h=(M+a)/4;return z>c&&z>u?z<.01?(D=0,t=.707106781,C=.707106781):(D=Math.sqrt(z),t=v/D,C=O/D):c>u?c<.01?(D=.707106781,t=0,C=.707106781):(t=Math.sqrt(c),D=v/t,C=h/t):u<.01?(D=.707106781,t=.707106781,C=0):(C=Math.sqrt(u),D=O/C,t=h/C),this.set(D,t,C,e),this}let j=Math.sqrt((a-M)*(a-M)+(n-E)*(n-E)+(I-g)*(I-g));return Math.abs(j)<.001&&(j=1),this.x=(a-M)/j,this.y=(n-E)/j,this.z=(I-g)/j,this.w=Math.acos((w+o+r-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=ve(this.x,A.x,e.x),this.y=ve(this.y,A.y,e.y),this.z=ve(this.z,A.z,e.z),this.w=ve(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=ve(this.x,A,e),this.y=ve(this.y,A,e),this.z=ve(this.z,A,e),this.w=ve(this.w,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(ve(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this.z=A.z+(e.z-A.z)*D,this.w=A.w+(e.w-A.w)*D,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fs=class extends ht{constructor(A=1,e=1,D={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new Ye(0,0,A,e),this.scissorTest=!1,this.viewport=new Ye(0,0,A,e);let t={width:A,height:e,depth:1};D=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xD,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},D);let C=new ED(t,D.mapping,D.wrapS,D.wrapT,D.magFilter,D.minFilter,D.format,D.type,D.anisotropy,D.colorSpace);C.flipY=!1,C.generateMipmaps=D.generateMipmaps,C.internalFormat=D.internalFormat,this.textures=[];let P=D.count;for(let B=0;B<P;B++)this.textures[B]=C.clone(),this.textures[B].isRenderTargetTexture=!0;this.depthBuffer=D.depthBuffer,this.stencilBuffer=D.stencilBuffer,this.resolveDepthBuffer=D.resolveDepthBuffer,this.resolveStencilBuffer=D.resolveStencilBuffer,this.depthTexture=D.depthTexture,this.samples=D.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,D=1){if(this.width!==A||this.height!==e||this.depth!==D){this.width=A,this.height=e,this.depth=D;for(let t=0,C=this.textures.length;t<C;t++)this.textures[t].image.width=A,this.textures[t].image.height=e,this.textures[t].image.depth=D;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let D=0,t=A.textures.length;D<t;D++)this.textures[D]=A.textures[D].clone(),this.textures[D].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new RP(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sD=class extends fs{constructor(A=1,e=1,D={}){super(A,e,D),this.isWebGLRenderTarget=!0}},pP=class extends ED{constructor(A=null,e=1,D=1,t=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:D,depth:t},this.magFilter=oD,this.minFilter=oD,this.wrapR=dt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends ED{constructor(A=null,e=1,D=1,t=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:D,depth:t},this.magFilter=oD,this.minFilter=oD,this.wrapR=dt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ID=class{constructor(A=0,e=0,D=0,t=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=D,this._w=t}static slerpFlat(A,e,D,t,C,P,B){let s=D[t+0],w=D[t+1],g=D[t+2],n=D[t+3],I=C[P+0],o=C[P+1],M=C[P+2],E=C[P+3];if(B===0){A[e+0]=s,A[e+1]=w,A[e+2]=g,A[e+3]=n;return}if(B===1){A[e+0]=I,A[e+1]=o,A[e+2]=M,A[e+3]=E;return}if(n!==E||s!==I||w!==o||g!==M){let a=1-B,r=s*I+w*o+g*M+n*E,j=r>=0?1:-1,z=1-r*r;if(z>Number.EPSILON){let u=Math.sqrt(z),v=Math.atan2(u,r*j);a=Math.sin(a*v)/u,B=Math.sin(B*v)/u}let c=B*j;if(s=s*a+I*c,w=w*a+o*c,g=g*a+M*c,n=n*a+E*c,a===1-B){let u=1/Math.sqrt(s*s+w*w+g*g+n*n);s*=u,w*=u,g*=u,n*=u}}A[e]=s,A[e+1]=w,A[e+2]=g,A[e+3]=n}static multiplyQuaternionsFlat(A,e,D,t,C,P){let B=D[t],s=D[t+1],w=D[t+2],g=D[t+3],n=C[P],I=C[P+1],o=C[P+2],M=C[P+3];return A[e]=B*M+g*n+s*o-w*I,A[e+1]=s*M+g*I+w*n-B*o,A[e+2]=w*M+g*o+B*I-s*n,A[e+3]=g*M-B*n-s*I-w*o,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,D,t){return this._x=A,this._y=e,this._z=D,this._w=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let D=A._x,t=A._y,C=A._z,P=A._order,B=Math.cos,s=Math.sin,w=B(D/2),g=B(t/2),n=B(C/2),I=s(D/2),o=s(t/2),M=s(C/2);switch(P){case"XYZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"YXZ":this._x=I*g*n+w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"ZXY":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n-I*o*M;break;case"ZYX":this._x=I*g*n-w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n+I*o*M;break;case"YZX":this._x=I*g*n+w*o*M,this._y=w*o*n+I*g*M,this._z=w*g*M-I*o*n,this._w=w*g*n-I*o*M;break;case"XZY":this._x=I*g*n-w*o*M,this._y=w*o*n-I*g*M,this._z=w*g*M+I*o*n,this._w=w*g*n+I*o*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+P)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let D=e/2,t=Math.sin(D);return this._x=A.x*t,this._y=A.y*t,this._z=A.z*t,this._w=Math.cos(D),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,D=e[0],t=e[4],C=e[8],P=e[1],B=e[5],s=e[9],w=e[2],g=e[6],n=e[10],I=D+B+n;if(I>0){let o=.5/Math.sqrt(I+1);this._w=.25/o,this._x=(g-s)*o,this._y=(C-w)*o,this._z=(P-t)*o}else if(D>B&&D>n){let o=2*Math.sqrt(1+D-B-n);this._w=(g-s)/o,this._x=.25*o,this._y=(t+P)/o,this._z=(C+w)/o}else if(B>n){let o=2*Math.sqrt(1+B-D-n);this._w=(C-w)/o,this._x=(t+P)/o,this._y=.25*o,this._z=(s+g)/o}else{let o=2*Math.sqrt(1+n-D-B);this._w=(P-t)/o,this._x=(C+w)/o,this._y=(s+g)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let D=A.dot(e)+1;return D<Number.EPSILON?(D=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=D):(this._x=0,this._y=-A.z,this._z=A.y,this._w=D)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=D),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(ve(this.dot(A),-1,1)))}rotateTowards(A,e){let D=this.angleTo(A);if(D===0)return this;let t=Math.min(1,e/D);return this.slerp(A,t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let D=A._x,t=A._y,C=A._z,P=A._w,B=e._x,s=e._y,w=e._z,g=e._w;return this._x=D*g+P*B+t*w-C*s,this._y=t*g+P*s+C*B-D*w,this._z=C*g+P*w+D*s-t*B,this._w=P*g-D*B-t*s-C*w,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let D=this._x,t=this._y,C=this._z,P=this._w,B=P*A._w+D*A._x+t*A._y+C*A._z;if(B<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,B=-B):this.copy(A),B>=1)return this._w=P,this._x=D,this._y=t,this._z=C,this;let s=1-B*B;if(s<=Number.EPSILON){let o=1-e;return this._w=o*P+e*this._w,this._x=o*D+e*this._x,this._y=o*t+e*this._y,this._z=o*C+e*this._z,this.normalize(),this}let w=Math.sqrt(s),g=Math.atan2(w,B),n=Math.sin((1-e)*g)/w,I=Math.sin(e*g)/w;return this._w=P*n+this._w*I,this._x=D*n+this._x*I,this._y=t*n+this._y*I,this._z=C*n+this._z*I,this._onChangeCallback(),this}slerpQuaternions(A,e,D){return this.copy(A).slerp(e,D)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),D=Math.random(),t=Math.sqrt(1-D),C=Math.sqrt(D);return this.set(t*Math.sin(A),t*Math.cos(A),C*Math.sin(e),C*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(A=0,e=0,D=0){i.prototype.isVector3=!0,this.x=A,this.y=e,this.z=D}set(A,e,D){return D===void 0&&(D=this.z),this.x=A,this.y=e,this.z=D,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(oo.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(oo.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,D=this.y,t=this.z,C=A.elements;return this.x=C[0]*e+C[3]*D+C[6]*t,this.y=C[1]*e+C[4]*D+C[7]*t,this.z=C[2]*e+C[5]*D+C[8]*t,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,D=this.y,t=this.z,C=A.elements,P=1/(C[3]*e+C[7]*D+C[11]*t+C[15]);return this.x=(C[0]*e+C[4]*D+C[8]*t+C[12])*P,this.y=(C[1]*e+C[5]*D+C[9]*t+C[13])*P,this.z=(C[2]*e+C[6]*D+C[10]*t+C[14])*P,this}applyQuaternion(A){let e=this.x,D=this.y,t=this.z,C=A.x,P=A.y,B=A.z,s=A.w,w=2*(P*t-B*D),g=2*(B*e-C*t),n=2*(C*D-P*e);return this.x=e+s*w+P*n-B*g,this.y=D+s*g+B*w-C*n,this.z=t+s*n+C*g-P*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,D=this.y,t=this.z,C=A.elements;return this.x=C[0]*e+C[4]*D+C[8]*t,this.y=C[1]*e+C[5]*D+C[9]*t,this.z=C[2]*e+C[6]*D+C[10]*t,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=ve(this.x,A.x,e.x),this.y=ve(this.y,A.y,e.y),this.z=ve(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=ve(this.x,A,e),this.y=ve(this.y,A,e),this.z=ve(this.z,A,e),this}clampLength(A,e){let D=this.length();return this.divideScalar(D||1).multiplyScalar(ve(D,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,D){return this.x=A.x+(e.x-A.x)*D,this.y=A.y+(e.y-A.y)*D,this.z=A.z+(e.z-A.z)*D,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let D=A.x,t=A.y,C=A.z,P=e.x,B=e.y,s=e.z;return this.x=t*s-C*B,this.y=C*P-D*s,this.z=D*B-t*P,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let D=A.dot(this)/e;return this.copy(A).multiplyScalar(D)}projectOnPlane(A){return Lg.copy(this).projectOnVector(A),this.sub(Lg)}reflect(A){return this.sub(Lg.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let D=this.dot(A)/e;return Math.acos(ve(D,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,D=this.y-A.y,t=this.z-A.z;return e*e+D*D+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,D){let t=Math.sin(e)*A;return this.x=t*Math.sin(D),this.y=Math.cos(e)*A,this.z=t*Math.cos(D),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,D){return this.x=A*Math.sin(e),this.y=D,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),D=this.setFromMatrixColumn(A,1).length(),t=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=D,this.z=t,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,D=Math.sqrt(1-e*e);return this.x=D*Math.cos(A),this.y=e,this.z=D*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lg=new U,oo=new ID,dD=class{constructor(A=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,D=A.length;e<D;e+=3)this.expandByPoint(ot.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,D=A.count;e<D;e++)this.expandByPoint(ot.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,D=A.length;e<D;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let D=ot.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(D),this.max.copy(A).add(D),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let D=A.geometry;if(D!==void 0){let C=D.getAttribute("position");if(e===!0&&C!==void 0&&A.isInstancedMesh!==!0)for(let P=0,B=C.count;P<B;P++)A.isMesh===!0?A.getVertexPosition(P,ot):ot.fromBufferAttribute(C,P),ot.applyMatrix4(A.matrixWorld),this.expandByPoint(ot);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),WB.copy(A.boundingBox)):(D.boundingBox===null&&D.computeBoundingBox(),WB.copy(D.boundingBox)),WB.applyMatrix4(A.matrixWorld),this.union(WB)}let t=A.children;for(let C=0,P=t.length;C<P;C++)this.expandByObject(t[C],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,ot),ot.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,D;return A.normal.x>0?(e=A.normal.x*this.min.x,D=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,D=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,D+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,D+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,D+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,D+=A.normal.z*this.min.z),e<=-A.constant&&D>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(QP),qB.subVectors(this.max,QP),zC.subVectors(A.a,QP),TC.subVectors(A.b,QP),QC.subVectors(A.c,QP),wi.subVectors(TC,zC),gi.subVectors(QC,TC),Ni.subVectors(zC,QC);let e=[0,-wi.z,wi.y,0,-gi.z,gi.y,0,-Ni.z,Ni.y,wi.z,0,-wi.x,gi.z,0,-gi.x,Ni.z,0,-Ni.x,-wi.y,wi.x,0,-gi.y,gi.x,0,-Ni.y,Ni.x,0];return!Ng(e,zC,TC,QC,qB)||(e=[1,0,0,0,1,0,0,0,1],!Ng(e,zC,TC,QC,qB))?!1:(_B.crossVectors(wi,gi),e=[_B.x,_B.y,_B.z],Ng(e,zC,TC,QC,qB))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,ot).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(ot).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Yt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Yt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Yt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Yt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Yt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Yt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Yt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Yt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Yt),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},Yt=[new U,new U,new U,new U,new U,new U,new U,new U],ot=new U,WB=new dD,zC=new U,TC=new U,QC=new U,wi=new U,gi=new U,Ni=new U,QP=new U,qB=new U,_B=new U,yi=new U;function Ng(i,A,e,D,t){for(let C=0,P=i.length-3;C<=P;C+=3){yi.fromArray(i,C);let B=t.x*Math.abs(yi.x)+t.y*Math.abs(yi.y)+t.z*Math.abs(yi.z),s=A.dot(yi),w=e.dot(yi),g=D.dot(yi);if(Math.max(-Math.max(s,w,g),Math.min(s,w,g))>B)return!1}return!0}var aa=new dD,jP=new U,yg=new U,VD=class{constructor(A=new U,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let D=this.center;e!==void 0?D.copy(e):aa.setFromPoints(A).getCenter(D);let t=0;for(let C=0,P=A.length;C<P;C++)t=Math.max(t,D.distanceToSquared(A[C]));return this.radius=Math.sqrt(t),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let D=this.center.distanceToSquared(A);return e.copy(A),D>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;jP.subVectors(A,this.center);let e=jP.lengthSq();if(e>this.radius*this.radius){let D=Math.sqrt(e),t=(D-this.radius)*.5;this.center.addScaledVector(jP,t/D),this.radius+=t}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(yg.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(jP.copy(A.center).add(yg)),this.expandByPoint(jP.copy(A.center).sub(yg))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},bt=new U,xg=new U,$B=new U,ni=new U,Yg=new U,As=new U,bg=new U,Mi=class{constructor(A=new U,e=new U(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,bt)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let D=e.dot(this.direction);return D<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,D)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=bt.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(bt.copy(this.origin).addScaledVector(this.direction,e),bt.distanceToSquared(A))}distanceSqToSegment(A,e,D,t){xg.copy(A).add(e).multiplyScalar(.5),$B.copy(e).sub(A).normalize(),ni.copy(this.origin).sub(xg);let C=A.distanceTo(e)*.5,P=-this.direction.dot($B),B=ni.dot(this.direction),s=-ni.dot($B),w=ni.lengthSq(),g=Math.abs(1-P*P),n,I,o,M;if(g>0)if(n=P*s-B,I=P*B-s,M=C*g,n>=0)if(I>=-M)if(I<=M){let E=1/g;n*=E,I*=E,o=n*(n+P*I+2*B)+I*(P*n+I+2*s)+w}else I=C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;else I=-C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;else I<=-M?(n=Math.max(0,-(-P*C+B)),I=n>0?-C:Math.min(Math.max(-C,-s),C),o=-n*n+I*(I+2*s)+w):I<=M?(n=0,I=Math.min(Math.max(-C,-s),C),o=I*(I+2*s)+w):(n=Math.max(0,-(P*C+B)),I=n>0?C:Math.min(Math.max(-C,-s),C),o=-n*n+I*(I+2*s)+w);else I=P>0?-C:C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*s)+w;return D&&D.copy(this.origin).addScaledVector(this.direction,n),t&&t.copy(xg).addScaledVector($B,I),o}intersectSphere(A,e){bt.subVectors(A.center,this.origin);let D=bt.dot(this.direction),t=bt.dot(bt)-D*D,C=A.radius*A.radius;if(t>C)return null;let P=Math.sqrt(C-t),B=D-P,s=D+P;return s<0?null:B<0?this.at(s,e):this.at(B,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let D=-(this.origin.dot(A.normal)+A.constant)/e;return D>=0?D:null}intersectPlane(A,e){let D=this.distanceToPlane(A);return D===null?null:this.at(D,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let D,t,C,P,B,s,w=1/this.direction.x,g=1/this.direction.y,n=1/this.direction.z,I=this.origin;return w>=0?(D=(A.min.x-I.x)*w,t=(A.max.x-I.x)*w):(D=(A.max.x-I.x)*w,t=(A.min.x-I.x)*w),g>=0?(C=(A.min.y-I.y)*g,P=(A.max.y-I.y)*g):(C=(A.max.y-I.y)*g,P=(A.min.y-I.y)*g),D>P||C>t||((C>D||isNaN(D))&&(D=C),(P<t||isNaN(t))&&(t=P),n>=0?(B=(A.min.z-I.z)*n,s=(A.max.z-I.z)*n):(B=(A.max.z-I.z)*n,s=(A.min.z-I.z)*n),D>s||B>t)||((B>D||D!==D)&&(D=B),(s<t||t!==t)&&(t=s),t<0)?null:this.at(D>=0?D:t,e)}intersectsBox(A){return this.intersectBox(A,bt)!==null}intersectTriangle(A,e,D,t,C){Yg.subVectors(e,A),As.subVectors(D,A),bg.crossVectors(Yg,As);let P=this.direction.dot(bg),B;if(P>0){if(t)return null;B=1}else if(P<0)B=-1,P=-P;else return null;ni.subVectors(this.origin,A);let s=B*this.direction.dot(As.crossVectors(ni,As));if(s<0)return null;let w=B*this.direction.dot(Yg.cross(ni));if(w<0||s+w>P)return null;let g=-B*ni.dot(bg);return g<0?null:this.at(g/P,C)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a)}set(A,e,D,t,C,P,B,s,w,g,n,I,o,M,E,a){let r=this.elements;return r[0]=A,r[4]=e,r[8]=D,r[12]=t,r[1]=C,r[5]=P,r[9]=B,r[13]=s,r[2]=w,r[6]=g,r[10]=n,r[14]=I,r[3]=o,r[7]=M,r[11]=E,r[15]=a,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let e=this.elements,D=A.elements;return e[0]=D[0],e[1]=D[1],e[2]=D[2],e[3]=D[3],e[4]=D[4],e[5]=D[5],e[6]=D[6],e[7]=D[7],e[8]=D[8],e[9]=D[9],e[10]=D[10],e[11]=D[11],e[12]=D[12],e[13]=D[13],e[14]=D[14],e[15]=D[15],this}copyPosition(A){let e=this.elements,D=A.elements;return e[12]=D[12],e[13]=D[13],e[14]=D[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,D){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),D.setFromMatrixColumn(this,2),this}makeBasis(A,e,D){return this.set(A.x,e.x,D.x,0,A.y,e.y,D.y,0,A.z,e.z,D.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,D=A.elements,t=1/jC.setFromMatrixColumn(A,0).length(),C=1/jC.setFromMatrixColumn(A,1).length(),P=1/jC.setFromMatrixColumn(A,2).length();return e[0]=D[0]*t,e[1]=D[1]*t,e[2]=D[2]*t,e[3]=0,e[4]=D[4]*C,e[5]=D[5]*C,e[6]=D[6]*C,e[7]=0,e[8]=D[8]*P,e[9]=D[9]*P,e[10]=D[10]*P,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,D=A.x,t=A.y,C=A.z,P=Math.cos(D),B=Math.sin(D),s=Math.cos(t),w=Math.sin(t),g=Math.cos(C),n=Math.sin(C);if(A.order==="XYZ"){let I=P*g,o=P*n,M=B*g,E=B*n;e[0]=s*g,e[4]=-s*n,e[8]=w,e[1]=o+M*w,e[5]=I-E*w,e[9]=-B*s,e[2]=E-I*w,e[6]=M+o*w,e[10]=P*s}else if(A.order==="YXZ"){let I=s*g,o=s*n,M=w*g,E=w*n;e[0]=I+E*B,e[4]=M*B-o,e[8]=P*w,e[1]=P*n,e[5]=P*g,e[9]=-B,e[2]=o*B-M,e[6]=E+I*B,e[10]=P*s}else if(A.order==="ZXY"){let I=s*g,o=s*n,M=w*g,E=w*n;e[0]=I-E*B,e[4]=-P*n,e[8]=M+o*B,e[1]=o+M*B,e[5]=P*g,e[9]=E-I*B,e[2]=-P*w,e[6]=B,e[10]=P*s}else if(A.order==="ZYX"){let I=P*g,o=P*n,M=B*g,E=B*n;e[0]=s*g,e[4]=M*w-o,e[8]=I*w+E,e[1]=s*n,e[5]=E*w+I,e[9]=o*w-M,e[2]=-w,e[6]=B*s,e[10]=P*s}else if(A.order==="YZX"){let I=P*s,o=P*w,M=B*s,E=B*w;e[0]=s*g,e[4]=E-I*n,e[8]=M*n+o,e[1]=n,e[5]=P*g,e[9]=-B*g,e[2]=-w*g,e[6]=o*n+M,e[10]=I-E*n}else if(A.order==="XZY"){let I=P*s,o=P*w,M=B*s,E=B*w;e[0]=s*g,e[4]=-n,e[8]=w*g,e[1]=I*n+E,e[5]=P*g,e[9]=o*n-M,e[2]=M*n-o,e[6]=B*g,e[10]=E*n+I}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(ca,A,Ea)}lookAt(A,e,D){let t=this.elements;return JD.subVectors(A,e),JD.lengthSq()===0&&(JD.z=1),JD.normalize(),Ii.crossVectors(D,JD),Ii.lengthSq()===0&&(Math.abs(D.z)===1?JD.x+=1e-4:JD.z+=1e-4,JD.normalize(),Ii.crossVectors(D,JD)),Ii.normalize(),es.crossVectors(JD,Ii),t[0]=Ii.x,t[4]=es.x,t[8]=JD.x,t[1]=Ii.y,t[5]=es.y,t[9]=JD.y,t[2]=Ii.z,t[6]=es.z,t[10]=JD.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let D=A.elements,t=e.elements,C=this.elements,P=D[0],B=D[4],s=D[8],w=D[12],g=D[1],n=D[5],I=D[9],o=D[13],M=D[2],E=D[6],a=D[10],r=D[14],j=D[3],z=D[7],c=D[11],u=D[15],v=t[0],O=t[4],h=t[8],Q=t[12],T=t[1],G=t[5],N=t[9],p=t[13],K=t[2],$=t[6],q=t[10],tA=t[14],_=t[3],gA=t[7],dA=t[11],pA=t[15];return C[0]=P*v+B*T+s*K+w*_,C[4]=P*O+B*G+s*$+w*gA,C[8]=P*h+B*N+s*q+w*dA,C[12]=P*Q+B*p+s*tA+w*pA,C[1]=g*v+n*T+I*K+o*_,C[5]=g*O+n*G+I*$+o*gA,C[9]=g*h+n*N+I*q+o*dA,C[13]=g*Q+n*p+I*tA+o*pA,C[2]=M*v+E*T+a*K+r*_,C[6]=M*O+E*G+a*$+r*gA,C[10]=M*h+E*N+a*q+r*dA,C[14]=M*Q+E*p+a*tA+r*pA,C[3]=j*v+z*T+c*K+u*_,C[7]=j*O+z*G+c*$+u*gA,C[11]=j*h+z*N+c*q+u*dA,C[15]=j*Q+z*p+c*tA+u*pA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],D=A[4],t=A[8],C=A[12],P=A[1],B=A[5],s=A[9],w=A[13],g=A[2],n=A[6],I=A[10],o=A[14],M=A[3],E=A[7],a=A[11],r=A[15];return M*(+C*s*n-t*w*n-C*B*I+D*w*I+t*B*o-D*s*o)+E*(+e*s*o-e*w*I+C*P*I-t*P*o+t*w*g-C*s*g)+a*(+e*w*n-e*B*o-C*P*n+D*P*o+C*B*g-D*w*g)+r*(-t*B*g-e*s*n+e*B*I+t*P*n-D*P*I+D*s*g)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,D){let t=this.elements;return A.isVector3?(t[12]=A.x,t[13]=A.y,t[14]=A.z):(t[12]=A,t[13]=e,t[14]=D),this}invert(){let A=this.elements,e=A[0],D=A[1],t=A[2],C=A[3],P=A[4],B=A[5],s=A[6],w=A[7],g=A[8],n=A[9],I=A[10],o=A[11],M=A[12],E=A[13],a=A[14],r=A[15],j=n*a*w-E*I*w+E*s*o-B*a*o-n*s*r+B*I*r,z=M*I*w-g*a*w-M*s*o+P*a*o+g*s*r-P*I*r,c=g*E*w-M*n*w+M*B*o-P*E*o-g*B*r+P*n*r,u=M*n*s-g*E*s-M*B*I+P*E*I+g*B*a-P*n*a,v=e*j+D*z+t*c+C*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/v;return A[0]=j*O,A[1]=(E*I*C-n*a*C-E*t*o+D*a*o+n*t*r-D*I*r)*O,A[2]=(B*a*C-E*s*C+E*t*w-D*a*w-B*t*r+D*s*r)*O,A[3]=(n*s*C-B*I*C-n*t*w+D*I*w+B*t*o-D*s*o)*O,A[4]=z*O,A[5]=(g*a*C-M*I*C+M*t*o-e*a*o-g*t*r+e*I*r)*O,A[6]=(M*s*C-P*a*C-M*t*w+e*a*w+P*t*r-e*s*r)*O,A[7]=(P*I*C-g*s*C+g*t*w-e*I*w-P*t*o+e*s*o)*O,A[8]=c*O,A[9]=(M*n*C-g*E*C-M*D*o+e*E*o+g*D*r-e*n*r)*O,A[10]=(P*E*C-M*B*C+M*D*w-e*E*w-P*D*r+e*B*r)*O,A[11]=(g*B*C-P*n*C-g*D*w+e*n*w+P*D*o-e*B*o)*O,A[12]=u*O,A[13]=(g*E*t-M*n*t+M*D*I-e*E*I-g*D*a+e*n*a)*O,A[14]=(M*B*t-P*E*t-M*D*s+e*E*s+P*D*a-e*B*a)*O,A[15]=(P*n*t-g*B*t+g*D*s-e*n*s-P*D*I+e*B*I)*O,this}scale(A){let e=this.elements,D=A.x,t=A.y,C=A.z;return e[0]*=D,e[4]*=t,e[8]*=C,e[1]*=D,e[5]*=t,e[9]*=C,e[2]*=D,e[6]*=t,e[10]*=C,e[3]*=D,e[7]*=t,e[11]*=C,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],D=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],t=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,D,t))}makeTranslation(A,e,D){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,D,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),D=Math.sin(A);return this.set(1,0,0,0,0,e,-D,0,0,D,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,0,D,0,0,1,0,0,-D,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),D=Math.sin(A);return this.set(e,-D,0,0,D,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let D=Math.cos(e),t=Math.sin(e),C=1-D,P=A.x,B=A.y,s=A.z,w=C*P,g=C*B;return this.set(w*P+D,w*B-t*s,w*s+t*B,0,w*B+t*s,g*B+D,g*s-t*P,0,w*s-t*B,g*s+t*P,C*s*s+D,0,0,0,0,1),this}makeScale(A,e,D){return this.set(A,0,0,0,0,e,0,0,0,0,D,0,0,0,0,1),this}makeShear(A,e,D,t,C,P){return this.set(1,D,C,0,A,1,P,0,e,t,1,0,0,0,0,1),this}compose(A,e,D){let t=this.elements,C=e._x,P=e._y,B=e._z,s=e._w,w=C+C,g=P+P,n=B+B,I=C*w,o=C*g,M=C*n,E=P*g,a=P*n,r=B*n,j=s*w,z=s*g,c=s*n,u=D.x,v=D.y,O=D.z;return t[0]=(1-(E+r))*u,t[1]=(o+c)*u,t[2]=(M-z)*u,t[3]=0,t[4]=(o-c)*v,t[5]=(1-(I+r))*v,t[6]=(a+j)*v,t[7]=0,t[8]=(M+z)*O,t[9]=(a-j)*O,t[10]=(1-(I+E))*O,t[11]=0,t[12]=A.x,t[13]=A.y,t[14]=A.z,t[15]=1,this}decompose(A,e,D){let t=this.elements,C=jC.set(t[0],t[1],t[2]).length(),P=jC.set(t[4],t[5],t[6]).length(),B=jC.set(t[8],t[9],t[10]).length();this.determinant()<0&&(C=-C),A.x=t[12],A.y=t[13],A.z=t[14],rt.copy(this);let w=1/C,g=1/P,n=1/B;return rt.elements[0]*=w,rt.elements[1]*=w,rt.elements[2]*=w,rt.elements[4]*=g,rt.elements[5]*=g,rt.elements[6]*=g,rt.elements[8]*=n,rt.elements[9]*=n,rt.elements[10]*=n,e.setFromRotationMatrix(rt),D.x=C,D.y=P,D.z=B,this}makePerspective(A,e,D,t,C,P,B=Ot){let s=this.elements,w=2*C/(e-A),g=2*C/(D-t),n=(e+A)/(e-A),I=(D+t)/(D-t),o,M;if(B===Ot)o=-(P+C)/(P-C),M=-2*P*C/(P-C);else if(B===bP)o=-P/(P-C),M=-P*C/(P-C);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+B);return s[0]=w,s[4]=0,s[8]=n,s[12]=0,s[1]=0,s[5]=g,s[9]=I,s[13]=0,s[2]=0,s[6]=0,s[10]=o,s[14]=M,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(A,e,D,t,C,P,B=Ot){let s=this.elements,w=1/(e-A),g=1/(D-t),n=1/(P-C),I=(e+A)*w,o=(D+t)*g,M,E;if(B===Ot)M=(P+C)*n,E=-2*n;else if(B===bP)M=C*n,E=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+B);return s[0]=2*w,s[4]=0,s[8]=0,s[12]=-I,s[1]=0,s[5]=2*g,s[9]=0,s[13]=-o,s[2]=0,s[6]=0,s[10]=E,s[14]=-M,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(A){let e=this.elements,D=A.elements;for(let t=0;t<16;t++)if(e[t]!==D[t])return!1;return!0}fromArray(A,e=0){for(let D=0;D<16;D++)this.elements[D]=A[D+e];return this}toArray(A=[],e=0){let D=this.elements;return A[e]=D[0],A[e+1]=D[1],A[e+2]=D[2],A[e+3]=D[3],A[e+4]=D[4],A[e+5]=D[5],A[e+6]=D[6],A[e+7]=D[7],A[e+8]=D[8],A[e+9]=D[9],A[e+10]=D[10],A[e+11]=D[11],A[e+12]=D[12],A[e+13]=D[13],A[e+14]=D[14],A[e+15]=D[15],A}},jC=new U,rt=new ie,ca=new U(0,0,0),Ea=new U(1,1,1),Ii=new U,es=new U,JD=new U,ro=new ie,Mo=new ID,zt=class i{constructor(A=0,e=0,D=0,t=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=D,this._order=t}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,D,t=this._order){return this._x=A,this._y=e,this._z=D,this._order=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,D=!0){let t=A.elements,C=t[0],P=t[4],B=t[8],s=t[1],w=t[5],g=t[9],n=t[2],I=t[6],o=t[10];switch(e){case"XYZ":this._y=Math.asin(ve(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-g,o),this._z=Math.atan2(-P,C)):(this._x=Math.atan2(I,w),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(B,o),this._z=Math.atan2(s,w)):(this._y=Math.atan2(-n,C),this._z=0);break;case"ZXY":this._x=Math.asin(ve(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-n,o),this._z=Math.atan2(-P,w)):(this._y=0,this._z=Math.atan2(s,C));break;case"ZYX":this._y=Math.asin(-ve(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(I,o),this._z=Math.atan2(s,C)):(this._x=0,this._z=Math.atan2(-P,w));break;case"YZX":this._z=Math.asin(ve(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-g,w),this._y=Math.atan2(-n,C)):(this._x=0,this._y=Math.atan2(B,o));break;case"XZY":this._z=Math.asin(-ve(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(I,w),this._y=Math.atan2(B,C)):(this._x=Math.atan2(-g,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,D===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,D){return ro.makeRotationFromQuaternion(A),this.setFromRotationMatrix(ro,e,D)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return Mo.setFromEuler(this),this.setFromQuaternion(Mo,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zt.DEFAULT_ORDER="XYZ";var bC=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},za=0,ao=new U,lC=new ID,Rt=new ie,Ds=new U,lP=new U,Ta=new U,Qa=new ID,co=new U(1,0,0),Eo=new U(0,1,0),zo=new U(0,0,1),To={type:"added"},ja={type:"removed"},vC={type:"childadded",child:null},Rg={type:"childremoved",child:null},Xe=class i extends ht{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=ct(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new U,e=new zt,D=new ID,t=new U(1,1,1);function C(){D.setFromEuler(e,!1)}function P(){e.setFromQuaternion(D,void 0,!1)}e._onChange(C),D._onChange(P),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:D},scale:{configurable:!0,enumerable:!0,value:t},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ee}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return lC.setFromAxisAngle(A,e),this.quaternion.multiply(lC),this}rotateOnWorldAxis(A,e){return lC.setFromAxisAngle(A,e),this.quaternion.premultiply(lC),this}rotateX(A){return this.rotateOnAxis(co,A)}rotateY(A){return this.rotateOnAxis(Eo,A)}rotateZ(A){return this.rotateOnAxis(zo,A)}translateOnAxis(A,e){return ao.copy(A).applyQuaternion(this.quaternion),this.position.add(ao.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(co,A)}translateY(A){return this.translateOnAxis(Eo,A)}translateZ(A){return this.translateOnAxis(zo,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Rt.copy(this.matrixWorld).invert())}lookAt(A,e,D){A.isVector3?Ds.copy(A):Ds.set(A,e,D);let t=this.parent;this.updateWorldMatrix(!0,!1),lP.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rt.lookAt(lP,Ds,this.up):Rt.lookAt(Ds,lP,this.up),this.quaternion.setFromRotationMatrix(Rt),t&&(Rt.extractRotation(t.matrixWorld),lC.setFromRotationMatrix(Rt),this.quaternion.premultiply(lC.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(To),vC.child=A,this.dispatchEvent(vC),vC.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let D=0;D<arguments.length;D++)this.remove(arguments[D]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(ja),Rg.child=A,this.dispatchEvent(Rg),Rg.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Rt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Rt.multiply(A.parent.matrixWorld)),A.applyMatrix4(Rt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(To),vC.child=A,this.dispatchEvent(vC),vC.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let D=0,t=this.children.length;D<t;D++){let P=this.children[D].getObjectByProperty(A,e);if(P!==void 0)return P}}getObjectsByProperty(A,e,D=[]){this[A]===e&&D.push(this);let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].getObjectsByProperty(A,e,D);return D}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lP,A,Ta),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lP,Qa,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let D=0,t=e.length;D<t;D++)e[D].updateMatrixWorld(A)}updateWorldMatrix(A,e){let D=this.parent;if(A===!0&&D!==null&&D.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",D={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},D.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let t={};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.castShadow===!0&&(t.castShadow=!0),this.receiveShadow===!0&&(t.receiveShadow=!0),this.visible===!1&&(t.visible=!1),this.frustumCulled===!1&&(t.frustumCulled=!1),this.renderOrder!==0&&(t.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(t.userData=this.userData),t.layers=this.layers.mask,t.matrix=this.matrix.toArray(),t.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(t.matrixAutoUpdate=!1),this.isInstancedMesh&&(t.type="InstancedMesh",t.count=this.count,t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(t.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(t.type="BatchedMesh",t.perObjectFrustumCulled=this.perObjectFrustumCulled,t.sortObjects=this.sortObjects,t.drawRanges=this._drawRanges,t.reservedRanges=this._reservedRanges,t.visibility=this._visibility,t.active=this._active,t.bounds=this._bounds.map(B=>({boxInitialized:B.boxInitialized,boxMin:B.box.min.toArray(),boxMax:B.box.max.toArray(),sphereInitialized:B.sphereInitialized,sphereRadius:B.sphere.radius,sphereCenter:B.sphere.center.toArray()})),t.maxInstanceCount=this._maxInstanceCount,t.maxVertexCount=this._maxVertexCount,t.maxIndexCount=this._maxIndexCount,t.geometryInitialized=this._geometryInitialized,t.geometryCount=this._geometryCount,t.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(t.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(t.boundingSphere={center:t.boundingSphere.center.toArray(),radius:t.boundingSphere.radius}),this.boundingBox!==null&&(t.boundingBox={min:t.boundingBox.min.toArray(),max:t.boundingBox.max.toArray()}));function C(B,s){return B[s.uuid]===void 0&&(B[s.uuid]=s.toJSON(A)),s.uuid}if(this.isScene)this.background&&(this.background.isColor?t.background=this.background.toJSON():this.background.isTexture&&(t.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(t.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){t.geometry=C(A.geometries,this.geometry);let B=this.geometry.parameters;if(B!==void 0&&B.shapes!==void 0){let s=B.shapes;if(Array.isArray(s))for(let w=0,g=s.length;w<g;w++){let n=s[w];C(A.shapes,n)}else C(A.shapes,s)}}if(this.isSkinnedMesh&&(t.bindMode=this.bindMode,t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(C(A.skeletons,this.skeleton),t.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let B=[];for(let s=0,w=this.material.length;s<w;s++)B.push(C(A.materials,this.material[s]));t.material=B}else t.material=C(A.materials,this.material);if(this.children.length>0){t.children=[];for(let B=0;B<this.children.length;B++)t.children.push(this.children[B].toJSON(A).object)}if(this.animations.length>0){t.animations=[];for(let B=0;B<this.animations.length;B++){let s=this.animations[B];t.animations.push(C(A.animations,s))}}if(e){let B=P(A.geometries),s=P(A.materials),w=P(A.textures),g=P(A.images),n=P(A.shapes),I=P(A.skeletons),o=P(A.animations),M=P(A.nodes);B.length>0&&(D.geometries=B),s.length>0&&(D.materials=s),w.length>0&&(D.textures=w),g.length>0&&(D.images=g),n.length>0&&(D.shapes=n),I.length>0&&(D.skeletons=I),o.length>0&&(D.animations=o),M.length>0&&(D.nodes=M)}return D.object=t,D;function P(B){let s=[];for(let w in B){let g=B[w];delete g.metadata,s.push(g)}return s}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let D=0;D<A.children.length;D++){let t=A.children[D];this.add(t.clone())}return this}};Xe.DEFAULT_UP=new U(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mt=new U,pt=new U,pg=new U,Ft=new U,uC=new U,dC=new U,Qo=new U,Fg=new U,Sg=new U,kg=new U,Vg=new Ye,Hg=new Ye,Zg=new Ye,kt=class i{constructor(A=new U,e=new U,D=new U){this.a=A,this.b=e,this.c=D}static getNormal(A,e,D,t){t.subVectors(D,e),Mt.subVectors(A,e),t.cross(Mt);let C=t.lengthSq();return C>0?t.multiplyScalar(1/Math.sqrt(C)):t.set(0,0,0)}static getBarycoord(A,e,D,t,C){Mt.subVectors(t,e),pt.subVectors(D,e),pg.subVectors(A,e);let P=Mt.dot(Mt),B=Mt.dot(pt),s=Mt.dot(pg),w=pt.dot(pt),g=pt.dot(pg),n=P*w-B*B;if(n===0)return C.set(0,0,0),null;let I=1/n,o=(w*s-B*g)*I,M=(P*g-B*s)*I;return C.set(1-o-M,M,o)}static containsPoint(A,e,D,t){return this.getBarycoord(A,e,D,t,Ft)===null?!1:Ft.x>=0&&Ft.y>=0&&Ft.x+Ft.y<=1}static getInterpolation(A,e,D,t,C,P,B,s){return this.getBarycoord(A,e,D,t,Ft)===null?(s.x=0,s.y=0,"z"in s&&(s.z=0),"w"in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(C,Ft.x),s.addScaledVector(P,Ft.y),s.addScaledVector(B,Ft.z),s)}static getInterpolatedAttribute(A,e,D,t,C,P){return Vg.setScalar(0),Hg.setScalar(0),Zg.setScalar(0),Vg.fromBufferAttribute(A,e),Hg.fromBufferAttribute(A,D),Zg.fromBufferAttribute(A,t),P.setScalar(0),P.addScaledVector(Vg,C.x),P.addScaledVector(Hg,C.y),P.addScaledVector(Zg,C.z),P}static isFrontFacing(A,e,D,t){return Mt.subVectors(D,e),pt.subVectors(A,e),Mt.cross(pt).dot(t)<0}set(A,e,D){return this.a.copy(A),this.b.copy(e),this.c.copy(D),this}setFromPointsAndIndices(A,e,D,t){return this.a.copy(A[e]),this.b.copy(A[D]),this.c.copy(A[t]),this}setFromAttributeAndIndices(A,e,D,t){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,D),this.c.fromBufferAttribute(A,t),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return Mt.subVectors(this.c,this.b),pt.subVectors(this.a,this.b),Mt.cross(pt).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return i.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,D,t,C){return i.getInterpolation(A,this.a,this.b,this.c,e,D,t,C)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let D=this.a,t=this.b,C=this.c,P,B;uC.subVectors(t,D),dC.subVectors(C,D),Fg.subVectors(A,D);let s=uC.dot(Fg),w=dC.dot(Fg);if(s<=0&&w<=0)return e.copy(D);Sg.subVectors(A,t);let g=uC.dot(Sg),n=dC.dot(Sg);if(g>=0&&n<=g)return e.copy(t);let I=s*n-g*w;if(I<=0&&s>=0&&g<=0)return P=s/(s-g),e.copy(D).addScaledVector(uC,P);kg.subVectors(A,C);let o=uC.dot(kg),M=dC.dot(kg);if(M>=0&&o<=M)return e.copy(C);let E=o*w-s*M;if(E<=0&&w>=0&&M<=0)return B=w/(w-M),e.copy(D).addScaledVector(dC,B);let a=g*M-o*n;if(a<=0&&n-g>=0&&o-M>=0)return Qo.subVectors(C,t),B=(n-g)/(n-g+(o-M)),e.copy(t).addScaledVector(Qo,B);let r=1/(a+E+I);return P=E*r,B=I*r,e.copy(D).addScaledVector(uC,P).addScaledVector(dC,B)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Yr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Jg(i,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(A-i)*6*e:e<1/2?A:e<2/3?i+(A-i)*6*(2/3-e):i}var NA=class{constructor(A,e,D){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,D)}set(A,e,D){if(e===void 0&&D===void 0){let t=A;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(A,e,D);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=Pe){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(A,e,D,t=fe.workingColorSpace){return this.r=A,this.g=e,this.b=D,fe.toWorkingColorSpace(this,t),this}setHSL(A,e,D,t=fe.workingColorSpace){if(A=Nn(A,1),e=ve(e,0,1),D=ve(D,0,1),e===0)this.r=this.g=this.b=D;else{let C=D<=.5?D*(1+e):D+e-D*e,P=2*D-C;this.r=Jg(P,C,A+1/3),this.g=Jg(P,C,A),this.b=Jg(P,C,A-1/3)}return fe.toWorkingColorSpace(this,t),this}setStyle(A,e=Pe){function D(C){C!==void 0&&parseFloat(C)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let t;if(t=/^(\w+)\(([^\)]*)\)/.exec(A)){let C,P=t[1],B=t[2];switch(P){case"rgb":case"rgba":if(C=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setRGB(Math.min(255,parseInt(C[1],10))/255,Math.min(255,parseInt(C[2],10))/255,Math.min(255,parseInt(C[3],10))/255,e);if(C=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setRGB(Math.min(100,parseInt(C[1],10))/100,Math.min(100,parseInt(C[2],10))/100,Math.min(100,parseInt(C[3],10))/100,e);break;case"hsl":case"hsla":if(C=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return D(C[4]),this.setHSL(parseFloat(C[1])/360,parseFloat(C[2])/100,parseFloat(C[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(A)){let C=t[1],P=C.length;if(P===3)return this.setRGB(parseInt(C.charAt(0),16)/15,parseInt(C.charAt(1),16)/15,parseInt(C.charAt(2),16)/15,e);if(P===6)return this.setHex(parseInt(C,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=Pe){let D=Yr[A.toLowerCase()];return D!==void 0?this.setHex(D,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Ht(A.r),this.g=Ht(A.g),this.b=Ht(A.b),this}copyLinearToSRGB(A){return this.r=yC(A.r),this.g=yC(A.g),this.b=yC(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Pe){return fe.fromWorkingColorSpace(GD.copy(this),A),Math.round(ve(GD.r*255,0,255))*65536+Math.round(ve(GD.g*255,0,255))*256+Math.round(ve(GD.b*255,0,255))}getHexString(A=Pe){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=fe.workingColorSpace){fe.fromWorkingColorSpace(GD.copy(this),e);let D=GD.r,t=GD.g,C=GD.b,P=Math.max(D,t,C),B=Math.min(D,t,C),s,w,g=(B+P)/2;if(B===P)s=0,w=0;else{let n=P-B;switch(w=g<=.5?n/(P+B):n/(2-P-B),P){case D:s=(t-C)/n+(t<C?6:0);break;case t:s=(C-D)/n+2;break;case C:s=(D-t)/n+4;break}s/=6}return A.h=s,A.s=w,A.l=g,A}getRGB(A,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(GD.copy(this),e),A.r=GD.r,A.g=GD.g,A.b=GD.b,A}getStyle(A=Pe){fe.fromWorkingColorSpace(GD.copy(this),A);let e=GD.r,D=GD.g,t=GD.b;return A!==Pe?`color(${A} ${e.toFixed(3)} ${D.toFixed(3)} ${t.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(D*255)},${Math.round(t*255)})`}offsetHSL(A,e,D){return this.getHSL(oi),this.setHSL(oi.h+A,oi.s+e,oi.l+D)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,D){return this.r=A.r+(e.r-A.r)*D,this.g=A.g+(e.g-A.g)*D,this.b=A.b+(e.b-A.b)*D,this}lerpHSL(A,e){this.getHSL(oi),A.getHSL(ts);let D=LP(oi.h,ts.h,e),t=LP(oi.s,ts.s,e),C=LP(oi.l,ts.l,e);return this.setHSL(D,t,C),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,D=this.g,t=this.b,C=A.elements;return this.r=C[0]*e+C[3]*D+C[6]*t,this.g=C[1]*e+C[4]*D+C[7]*t,this.b=C[2]*e+C[5]*D+C[8]*t,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},GD=new NA;NA.NAMES=Yr;var la=0,mD=class extends ht{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=ct(),this.name="",this.type="Material",this.blending=Si,this.side=Et,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=us,this.blendDst=ds,this.blendEquation=XD,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new NA(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sn,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let D=A[e];if(D===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let t=this[e];if(t===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}t&&t.isColor?t.set(D):t&&t.isVector3&&D&&D.isVector3?t.copy(D):this[e]=D}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let D={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};D.uuid=this.uuid,D.type=this.type,this.name!==""&&(D.name=this.name),this.color&&this.color.isColor&&(D.color=this.color.getHex()),this.roughness!==void 0&&(D.roughness=this.roughness),this.metalness!==void 0&&(D.metalness=this.metalness),this.sheen!==void 0&&(D.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(D.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(D.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(D.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(D.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(D.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(D.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(D.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(D.shininess=this.shininess),this.clearcoat!==void 0&&(D.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(D.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(D.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(D.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(D.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,D.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(D.dispersion=this.dispersion),this.iridescence!==void 0&&(D.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(D.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(D.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(D.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(D.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(D.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(D.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(D.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(D.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(D.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(D.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(D.lightMap=this.lightMap.toJSON(A).uuid,D.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(D.aoMap=this.aoMap.toJSON(A).uuid,D.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(D.bumpMap=this.bumpMap.toJSON(A).uuid,D.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(D.normalMap=this.normalMap.toJSON(A).uuid,D.normalMapType=this.normalMapType,D.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(D.displacementMap=this.displacementMap.toJSON(A).uuid,D.displacementScale=this.displacementScale,D.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(D.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(D.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(D.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(D.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(D.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(D.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(D.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(D.combine=this.combine)),this.envMapRotation!==void 0&&(D.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(D.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(D.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(D.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(D.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(D.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(D.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(D.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(D.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(D.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(D.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(D.size=this.size),this.shadowSide!==null&&(D.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(D.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(D.blending=this.blending),this.side!==Et&&(D.side=this.side),this.vertexColors===!0&&(D.vertexColors=!0),this.opacity<1&&(D.opacity=this.opacity),this.transparent===!0&&(D.transparent=!0),this.blendSrc!==us&&(D.blendSrc=this.blendSrc),this.blendDst!==ds&&(D.blendDst=this.blendDst),this.blendEquation!==XD&&(D.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(D.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(D.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(D.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(D.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(D.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(D.depthFunc=this.depthFunc),this.depthTest===!1&&(D.depthTest=this.depthTest),this.depthWrite===!1&&(D.depthWrite=this.depthWrite),this.colorWrite===!1&&(D.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(D.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sn&&(D.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(D.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(D.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(D.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(D.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(D.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(D.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(D.rotation=this.rotation),this.polygonOffset===!0&&(D.polygonOffset=!0),this.polygonOffsetFactor!==0&&(D.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(D.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(D.linewidth=this.linewidth),this.dashSize!==void 0&&(D.dashSize=this.dashSize),this.gapSize!==void 0&&(D.gapSize=this.gapSize),this.scale!==void 0&&(D.scale=this.scale),this.dithering===!0&&(D.dithering=!0),this.alphaTest>0&&(D.alphaTest=this.alphaTest),this.alphaHash===!0&&(D.alphaHash=!0),this.alphaToCoverage===!0&&(D.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(D.premultipliedAlpha=!0),this.forceSinglePass===!0&&(D.forceSinglePass=!0),this.wireframe===!0&&(D.wireframe=!0),this.wireframeLinewidth>1&&(D.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(D.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(D.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(D.flatShading=!0),this.visible===!1&&(D.visible=!1),this.toneMapped===!1&&(D.toneMapped=!1),this.fog===!1&&(D.fog=!1),Object.keys(this.userData).length>0&&(D.userData=this.userData);function t(C){let P=[];for(let B in C){let s=C[B];delete s.metadata,P.push(s)}return P}if(e){let C=t(A.textures),P=t(A.images);C.length>0&&(D.textures=C),P.length>0&&(D.images=P)}return D}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,D=null;if(e!==null){let t=e.length;D=new Array(t);for(let C=0;C!==t;++C)D[C]=e[C].clone()}return this.clippingPlanes=D,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},PD=class extends mD{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new NA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.combine=Tn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var gD=new U,is=new IA,He=class{constructor(A,e,D=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=D,this.usage=Os,this.updateRanges=[],this.gpuType=Ct,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,D){A*=this.itemSize,D*=e.itemSize;for(let t=0,C=this.itemSize;t<C;t++)this.array[A+t]=e.array[D+t];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,D=this.count;e<D;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(A),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,D=this.count;e<D;e++)gD.fromBufferAttribute(this,e),gD.applyMatrix3(A),this.setXYZ(e,gD.x,gD.y,gD.z);return this}applyMatrix4(A){for(let e=0,D=this.count;e<D;e++)gD.fromBufferAttribute(this,e),gD.applyMatrix4(A),this.setXYZ(e,gD.x,gD.y,gD.z);return this}applyNormalMatrix(A){for(let e=0,D=this.count;e<D;e++)gD.fromBufferAttribute(this,e),gD.applyNormalMatrix(A),this.setXYZ(e,gD.x,gD.y,gD.z);return this}transformDirection(A){for(let e=0,D=this.count;e<D;e++)gD.fromBufferAttribute(this,e),gD.transformDirection(A),this.setXYZ(e,gD.x,gD.y,gD.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let D=this.array[A*this.itemSize+e];return this.normalized&&(D=at(D,this.array)),D}setComponent(A,e,D){return this.normalized&&(D=Ve(D,this.array)),this.array[A*this.itemSize+e]=D,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=at(e,this.array)),e}setX(A,e){return this.normalized&&(e=Ve(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=at(e,this.array)),e}setY(A,e){return this.normalized&&(e=Ve(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=at(e,this.array)),e}setZ(A,e){return this.normalized&&(e=Ve(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=at(e,this.array)),e}setW(A,e){return this.normalized&&(e=Ve(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,D){return A*=this.itemSize,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array)),this.array[A+0]=e,this.array[A+1]=D,this}setXYZ(A,e,D,t){return A*=this.itemSize,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array),t=Ve(t,this.array)),this.array[A+0]=e,this.array[A+1]=D,this.array[A+2]=t,this}setXYZW(A,e,D,t,C){return A*=this.itemSize,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array),t=Ve(t,this.array),C=Ve(C,this.array)),this.array[A+0]=e,this.array[A+1]=D,this.array[A+2]=t,this.array[A+3]=C,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==Os&&(A.usage=this.usage),A}};var FP=class extends He{constructor(A,e,D){super(new Uint16Array(A),e,D)}};var SP=class extends He{constructor(A,e,D){super(new Uint32Array(A),e,D)}};var ye=class extends He{constructor(A,e,D){super(new Float32Array(A),e,D)}},va=0,tt=new ie,Kg=new Xe,OC=new U,KD=new dD,vP=new dD,jD=new U,We=class i extends ht{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:va++}),this.uuid=ct(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(xn(A)?SP:FP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,D=0){this.groups.push({start:A,count:e,materialIndex:D})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let D=this.attributes.normal;if(D!==void 0){let C=new Ee().getNormalMatrix(A);D.applyNormalMatrix(C),D.needsUpdate=!0}let t=this.attributes.tangent;return t!==void 0&&(t.transformDirection(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return tt.makeRotationFromQuaternion(A),this.applyMatrix4(tt),this}rotateX(A){return tt.makeRotationX(A),this.applyMatrix4(tt),this}rotateY(A){return tt.makeRotationY(A),this.applyMatrix4(tt),this}rotateZ(A){return tt.makeRotationZ(A),this.applyMatrix4(tt),this}translate(A,e,D){return tt.makeTranslation(A,e,D),this.applyMatrix4(tt),this}scale(A,e,D){return tt.makeScale(A,e,D),this.applyMatrix4(tt),this}lookAt(A){return Kg.lookAt(A),Kg.updateMatrix(),this.applyMatrix4(Kg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(OC).negate(),this.translate(OC.x,OC.y,OC.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let D=[];for(let t=0,C=A.length;t<C;t++){let P=A[t];D.push(P.x,P.y,P.z||0)}this.setAttribute("position",new ye(D,3))}else{let D=Math.min(A.length,e.count);for(let t=0;t<D;t++){let C=A[t];e.setXYZ(t,C.x,C.y,C.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let D=0,t=e.length;D<t;D++){let C=e[D];KD.setFromBufferAttribute(C),this.morphTargetsRelative?(jD.addVectors(this.boundingBox.min,KD.min),this.boundingBox.expandByPoint(jD),jD.addVectors(this.boundingBox.max,KD.max),this.boundingBox.expandByPoint(jD)):(this.boundingBox.expandByPoint(KD.min),this.boundingBox.expandByPoint(KD.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new VD);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(A){let D=this.boundingSphere.center;if(KD.setFromBufferAttribute(A),e)for(let C=0,P=e.length;C<P;C++){let B=e[C];vP.setFromBufferAttribute(B),this.morphTargetsRelative?(jD.addVectors(KD.min,vP.min),KD.expandByPoint(jD),jD.addVectors(KD.max,vP.max),KD.expandByPoint(jD)):(KD.expandByPoint(vP.min),KD.expandByPoint(vP.max))}KD.getCenter(D);let t=0;for(let C=0,P=A.count;C<P;C++)jD.fromBufferAttribute(A,C),t=Math.max(t,D.distanceToSquared(jD));if(e)for(let C=0,P=e.length;C<P;C++){let B=e[C],s=this.morphTargetsRelative;for(let w=0,g=B.count;w<g;w++)jD.fromBufferAttribute(B,w),s&&(OC.fromBufferAttribute(A,w),jD.add(OC)),t=Math.max(t,D.distanceToSquared(jD))}this.boundingSphere.radius=Math.sqrt(t),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let D=e.position,t=e.normal,C=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*D.count),4));let P=this.getAttribute("tangent"),B=[],s=[];for(let h=0;h<D.count;h++)B[h]=new U,s[h]=new U;let w=new U,g=new U,n=new U,I=new IA,o=new IA,M=new IA,E=new U,a=new U;function r(h,Q,T){w.fromBufferAttribute(D,h),g.fromBufferAttribute(D,Q),n.fromBufferAttribute(D,T),I.fromBufferAttribute(C,h),o.fromBufferAttribute(C,Q),M.fromBufferAttribute(C,T),g.sub(w),n.sub(w),o.sub(I),M.sub(I);let G=1/(o.x*M.y-M.x*o.y);isFinite(G)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(n,-o.y).multiplyScalar(G),a.copy(n).multiplyScalar(o.x).addScaledVector(g,-M.x).multiplyScalar(G),B[h].add(E),B[Q].add(E),B[T].add(E),s[h].add(a),s[Q].add(a),s[T].add(a))}let j=this.groups;j.length===0&&(j=[{start:0,count:A.count}]);for(let h=0,Q=j.length;h<Q;++h){let T=j[h],G=T.start,N=T.count;for(let p=G,K=G+N;p<K;p+=3)r(A.getX(p+0),A.getX(p+1),A.getX(p+2))}let z=new U,c=new U,u=new U,v=new U;function O(h){u.fromBufferAttribute(t,h),v.copy(u);let Q=B[h];z.copy(Q),z.sub(u.multiplyScalar(u.dot(Q))).normalize(),c.crossVectors(v,Q);let G=c.dot(s[h])<0?-1:1;P.setXYZW(h,z.x,z.y,z.z,G)}for(let h=0,Q=j.length;h<Q;++h){let T=j[h],G=T.start,N=T.count;for(let p=G,K=G+N;p<K;p+=3)O(A.getX(p+0)),O(A.getX(p+1)),O(A.getX(p+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let D=this.getAttribute("normal");if(D===void 0)D=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",D);else for(let I=0,o=D.count;I<o;I++)D.setXYZ(I,0,0,0);let t=new U,C=new U,P=new U,B=new U,s=new U,w=new U,g=new U,n=new U;if(A)for(let I=0,o=A.count;I<o;I+=3){let M=A.getX(I+0),E=A.getX(I+1),a=A.getX(I+2);t.fromBufferAttribute(e,M),C.fromBufferAttribute(e,E),P.fromBufferAttribute(e,a),g.subVectors(P,C),n.subVectors(t,C),g.cross(n),B.fromBufferAttribute(D,M),s.fromBufferAttribute(D,E),w.fromBufferAttribute(D,a),B.add(g),s.add(g),w.add(g),D.setXYZ(M,B.x,B.y,B.z),D.setXYZ(E,s.x,s.y,s.z),D.setXYZ(a,w.x,w.y,w.z)}else for(let I=0,o=e.count;I<o;I+=3)t.fromBufferAttribute(e,I+0),C.fromBufferAttribute(e,I+1),P.fromBufferAttribute(e,I+2),g.subVectors(P,C),n.subVectors(t,C),g.cross(n),D.setXYZ(I+0,g.x,g.y,g.z),D.setXYZ(I+1,g.x,g.y,g.z),D.setXYZ(I+2,g.x,g.y,g.z);this.normalizeNormals(),D.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,D=A.count;e<D;e++)jD.fromBufferAttribute(A,e),jD.normalize(),A.setXYZ(e,jD.x,jD.y,jD.z)}toNonIndexed(){function A(B,s){let w=B.array,g=B.itemSize,n=B.normalized,I=new w.constructor(s.length*g),o=0,M=0;for(let E=0,a=s.length;E<a;E++){B.isInterleavedBufferAttribute?o=s[E]*B.data.stride+B.offset:o=s[E]*g;for(let r=0;r<g;r++)I[M++]=w[o++]}return new He(I,g,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,D=this.index.array,t=this.attributes;for(let B in t){let s=t[B],w=A(s,D);e.setAttribute(B,w)}let C=this.morphAttributes;for(let B in C){let s=[],w=C[B];for(let g=0,n=w.length;g<n;g++){let I=w[g],o=A(I,D);s.push(o)}e.morphAttributes[B]=s}e.morphTargetsRelative=this.morphTargetsRelative;let P=this.groups;for(let B=0,s=P.length;B<s;B++){let w=P[B];e.addGroup(w.start,w.count,w.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let s=this.parameters;for(let w in s)s[w]!==void 0&&(A[w]=s[w]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let D=this.attributes;for(let s in D){let w=D[s];A.data.attributes[s]=w.toJSON(A.data)}let t={},C=!1;for(let s in this.morphAttributes){let w=this.morphAttributes[s],g=[];for(let n=0,I=w.length;n<I;n++){let o=w[n];g.push(o.toJSON(A.data))}g.length>0&&(t[s]=g,C=!0)}C&&(A.data.morphAttributes=t,A.data.morphTargetsRelative=this.morphTargetsRelative);let P=this.groups;P.length>0&&(A.data.groups=JSON.parse(JSON.stringify(P)));let B=this.boundingSphere;return B!==null&&(A.data.boundingSphere={center:B.center.toArray(),radius:B.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let D=A.index;D!==null&&this.setIndex(D.clone(e));let t=A.attributes;for(let w in t){let g=t[w];this.setAttribute(w,g.clone(e))}let C=A.morphAttributes;for(let w in C){let g=[],n=C[w];for(let I=0,o=n.length;I<o;I++)g.push(n[I].clone(e));this.morphAttributes[w]=g}this.morphTargetsRelative=A.morphTargetsRelative;let P=A.groups;for(let w=0,g=P.length;w<g;w++){let n=P[w];this.addGroup(n.start,n.count,n.materialIndex)}let B=A.boundingBox;B!==null&&(this.boundingBox=B.clone());let s=A.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=new ie,xi=new Mi,Cs=new VD,lo=new U,Ps=new U,Bs=new U,ss=new U,Xg=new U,ws=new U,vo=new U,gs=new U,Y=class extends Xe{constructor(A=new We,e=new PD){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}getVertexPosition(A,e){let D=this.geometry,t=D.attributes.position,C=D.morphAttributes.position,P=D.morphTargetsRelative;e.fromBufferAttribute(t,A);let B=this.morphTargetInfluences;if(C&&B){ws.set(0,0,0);for(let s=0,w=C.length;s<w;s++){let g=B[s],n=C[s];g!==0&&(Xg.fromBufferAttribute(n,A),P?ws.addScaledVector(Xg,g):ws.addScaledVector(Xg.sub(e),g))}e.add(ws)}return e}raycast(A,e){let D=this.geometry,t=this.material,C=this.matrixWorld;t!==void 0&&(D.boundingSphere===null&&D.computeBoundingSphere(),Cs.copy(D.boundingSphere),Cs.applyMatrix4(C),xi.copy(A.ray).recast(A.near),!(Cs.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Cs,lo)===null||xi.origin.distanceToSquared(lo)>(A.far-A.near)**2))&&(jo.copy(C).invert(),xi.copy(A.ray).applyMatrix4(jo),!(D.boundingBox!==null&&xi.intersectsBox(D.boundingBox)===!1)&&this._computeIntersections(A,e,xi)))}_computeIntersections(A,e,D){let t,C=this.geometry,P=this.material,B=C.index,s=C.attributes.position,w=C.attributes.uv,g=C.attributes.uv1,n=C.attributes.normal,I=C.groups,o=C.drawRange;if(B!==null)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],j=Math.max(a.start,o.start),z=Math.min(B.count,Math.min(a.start+a.count,o.start+o.count));for(let c=j,u=z;c<u;c+=3){let v=B.getX(c),O=B.getX(c+1),h=B.getX(c+2);t=ns(this,r,A,D,w,g,n,v,O,h),t&&(t.faceIndex=Math.floor(c/3),t.face.materialIndex=a.materialIndex,e.push(t))}}else{let M=Math.max(0,o.start),E=Math.min(B.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let j=B.getX(a),z=B.getX(a+1),c=B.getX(a+2);t=ns(this,P,A,D,w,g,n,j,z,c),t&&(t.faceIndex=Math.floor(a/3),e.push(t))}}else if(s!==void 0)if(Array.isArray(P))for(let M=0,E=I.length;M<E;M++){let a=I[M],r=P[a.materialIndex],j=Math.max(a.start,o.start),z=Math.min(s.count,Math.min(a.start+a.count,o.start+o.count));for(let c=j,u=z;c<u;c+=3){let v=c,O=c+1,h=c+2;t=ns(this,r,A,D,w,g,n,v,O,h),t&&(t.faceIndex=Math.floor(c/3),t.face.materialIndex=a.materialIndex,e.push(t))}}else{let M=Math.max(0,o.start),E=Math.min(s.count,o.start+o.count);for(let a=M,r=E;a<r;a+=3){let j=a,z=a+1,c=a+2;t=ns(this,P,A,D,w,g,n,j,z,c),t&&(t.faceIndex=Math.floor(a/3),e.push(t))}}}};function ua(i,A,e,D,t,C,P,B){let s;if(A.side===lD?s=D.intersectTriangle(P,C,t,!0,B):s=D.intersectTriangle(t,C,P,A.side===Et,B),s===null)return null;gs.copy(B),gs.applyMatrix4(i.matrixWorld);let w=e.ray.origin.distanceTo(gs);return w<e.near||w>e.far?null:{distance:w,point:gs.clone(),object:i}}function ns(i,A,e,D,t,C,P,B,s,w){i.getVertexPosition(B,Ps),i.getVertexPosition(s,Bs),i.getVertexPosition(w,ss);let g=ua(i,A,e,D,Ps,Bs,ss,vo);if(g){let n=new U;kt.getBarycoord(vo,Ps,Bs,ss,n),t&&(g.uv=kt.getInterpolatedAttribute(t,B,s,w,n,new IA)),C&&(g.uv1=kt.getInterpolatedAttribute(C,B,s,w,n,new IA)),P&&(g.normal=kt.getInterpolatedAttribute(P,B,s,w,n,new U),g.normal.dot(D.direction)>0&&g.normal.multiplyScalar(-1));let I={a:B,b:s,c:w,normal:new U,materialIndex:0};kt.getNormal(Ps,Bs,ss,I.normal),g.face=I,g.barycoord=n}return g}var ze=class i extends We{constructor(A=1,e=1,D=1,t=1,C=1,P=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:D,widthSegments:t,heightSegments:C,depthSegments:P};let B=this;t=Math.floor(t),C=Math.floor(C),P=Math.floor(P);let s=[],w=[],g=[],n=[],I=0,o=0;M("z","y","x",-1,-1,D,e,A,P,C,0),M("z","y","x",1,-1,D,e,-A,P,C,1),M("x","z","y",1,1,A,D,e,t,P,2),M("x","z","y",1,-1,A,D,-e,t,P,3),M("x","y","z",1,-1,A,e,D,t,C,4),M("x","y","z",-1,-1,A,e,-D,t,C,5),this.setIndex(s),this.setAttribute("position",new ye(w,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(n,2));function M(E,a,r,j,z,c,u,v,O,h,Q){let T=c/O,G=u/h,N=c/2,p=u/2,K=v/2,$=O+1,q=h+1,tA=0,_=0,gA=new U;for(let dA=0;dA<q;dA++){let pA=dA*G-p;for(let ee=0;ee<$;ee++){let jA=ee*T-N;gA[E]=jA*j,gA[a]=pA*z,gA[r]=K,w.push(gA.x,gA.y,gA.z),gA[E]=0,gA[a]=0,gA[r]=v>0?1:-1,g.push(gA.x,gA.y,gA.z),n.push(ee/O),n.push(1-dA/h),tA+=1}}for(let dA=0;dA<h;dA++)for(let pA=0;pA<O;pA++){let ee=I+pA+$*dA,jA=I+pA+$*(dA+1),AA=I+(pA+1)+$*(dA+1),nA=I+(pA+1)+$*dA;s.push(ee,jA,nA),s.push(jA,AA,nA),_+=6}B.addGroup(o,_,Q),o+=_,I+=tA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function CC(i){let A={};for(let e in i){A[e]={};for(let D in i[e]){let t=i[e][D];t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)?t.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][D]=null):A[e][D]=t.clone():Array.isArray(t)?A[e][D]=t.slice():A[e][D]=t}}return A}function LD(i){let A={};for(let e=0;e<i.length;e++){let D=CC(i[e]);for(let t in D)A[t]=D[t]}return A}function da(i){let A=[];for(let e=0;e<i.length;e++)A.push(i[e].clone());return A}function Yn(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fe.workingColorSpace}var bD={clone:CC,merge:LD},Oa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ha=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends mD{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oa,this.fragmentShader=ha,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=CC(A.uniforms),this.uniformsGroups=da(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let t in this.uniforms){let P=this.uniforms[t].value;P&&P.isTexture?e.uniforms[t]={type:"t",value:P.toJSON(A).uuid}:P&&P.isColor?e.uniforms[t]={type:"c",value:P.getHex()}:P&&P.isVector2?e.uniforms[t]={type:"v2",value:P.toArray()}:P&&P.isVector3?e.uniforms[t]={type:"v3",value:P.toArray()}:P&&P.isVector4?e.uniforms[t]={type:"v4",value:P.toArray()}:P&&P.isMatrix3?e.uniforms[t]={type:"m3",value:P.toArray()}:P&&P.isMatrix4?e.uniforms[t]={type:"m4",value:P.toArray()}:e.uniforms[t]={value:P}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let D={};for(let t in this.extensions)this.extensions[t]===!0&&(D[t]=!0);return Object.keys(D).length>0&&(e.extensions=D),e}},kP=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Ot}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new U,uo=new IA,Oo=new IA,nD=class extends kP{constructor(A=50,e=1,D=.1,t=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=D,this.far=t,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=Zi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(mP*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(mP*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,D){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-A/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),D.set(ri.x,ri.y).multiplyScalar(-A/ri.z)}getViewSize(A,e){return this.getViewBounds(A,uo,Oo),e.subVectors(Oo,uo)}setViewOffset(A,e,D,t,C,P){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=D,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(mP*.5*this.fov)/this.zoom,D=2*e,t=this.aspect*D,C=-.5*t,P=this.view;if(this.view!==null&&this.view.enabled){let s=P.fullWidth,w=P.fullHeight;C+=P.offsetX*t/s,e-=P.offsetY*D/w,t*=P.width/s,D*=P.height/w}let B=this.filmOffset;B!==0&&(C+=A*B/this.getFilmWidth()),this.projectionMatrix.makePerspective(C,C+t,e,e-D,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hC=-90,fC=1,Gs=class extends Xe{constructor(A,e,D){super(),this.type="CubeCamera",this.renderTarget=D,this.coordinateSystem=null,this.activeMipmapLevel=0;let t=new nD(hC,fC,A,e);t.layers=this.layers,this.add(t);let C=new nD(hC,fC,A,e);C.layers=this.layers,this.add(C);let P=new nD(hC,fC,A,e);P.layers=this.layers,this.add(P);let B=new nD(hC,fC,A,e);B.layers=this.layers,this.add(B);let s=new nD(hC,fC,A,e);s.layers=this.layers,this.add(s);let w=new nD(hC,fC,A,e);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[D,t,C,P,B,s]=e;for(let w of e)this.remove(w);if(A===Ot)D.up.set(0,1,0),D.lookAt(1,0,0),t.up.set(0,1,0),t.lookAt(-1,0,0),C.up.set(0,0,-1),C.lookAt(0,1,0),P.up.set(0,0,1),P.lookAt(0,-1,0),B.up.set(0,1,0),B.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(A===bP)D.up.set(0,-1,0),D.lookAt(-1,0,0),t.up.set(0,-1,0),t.lookAt(1,0,0),C.up.set(0,0,1),C.lookAt(0,1,0),P.up.set(0,0,-1),P.lookAt(0,-1,0),B.up.set(0,-1,0),B.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let w of e)this.add(w),w.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:D,activeMipmapLevel:t}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[C,P,B,s,w,g]=this.children,n=A.getRenderTarget(),I=A.getActiveCubeFace(),o=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let E=D.texture.generateMipmaps;D.texture.generateMipmaps=!1,A.setRenderTarget(D,0,t),A.render(e,C),A.setRenderTarget(D,1,t),A.render(e,P),A.setRenderTarget(D,2,t),A.render(e,B),A.setRenderTarget(D,3,t),A.render(e,s),A.setRenderTarget(D,4,t),A.render(e,w),D.texture.generateMipmaps=E,A.setRenderTarget(D,5,t),A.render(e,g),A.setRenderTarget(n,I,o),A.xr.enabled=M,D.texture.needsPMREMUpdate=!0}},VP=class extends ED{constructor(A,e,D,t,C,P,B,s,w,g){A=A!==void 0?A:[],e=e!==void 0?e:eC,super(A,e,D,t,C,P,B,s,w,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},ms=class extends sD{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let D={width:A,height:A,depth:1},t=[D,D,D,D,D,D];this.texture=new VP(t,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xD}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let D={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},t=new ze(5,5,5),C=new Ke({name:"CubemapFromEquirect",uniforms:CC(D.uniforms),vertexShader:D.vertexShader,fragmentShader:D.fragmentShader,side:lD,blending:rD});C.uniforms.tEquirect.value=e;let P=new Y(t,C),B=e.minFilter;return e.minFilter===Qt&&(e.minFilter=xD),new Gs(1,10,this).update(A,P),e.minFilter=B,P.geometry.dispose(),P.material.dispose(),this}clear(A,e,D,t){let C=A.getRenderTarget();for(let P=0;P<6;P++)A.setRenderTarget(this,P),A.clear(e,D,t);A.setRenderTarget(C)}};var HP=class i{constructor(A,e=1,D=1e3){this.isFog=!0,this.name="",this.color=new NA(A),this.near=e,this.far=D}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},RC=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zt,this.environmentIntensity=1,this.environmentRotation=new zt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ji=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=Os,this.updateRanges=[],this.version=0,this.uuid=ct()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,D){A*=this.stride,D*=e.stride;for(let t=0,C=this.stride;t<C;t++)this.array[A+t]=e.array[D+t];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),D=new this.constructor(e,this.stride);return D.setUsage(this.usage),D}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},yD=new U,ai=class i{constructor(A,e,D,t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=D,this.normalized=t}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,D=this.data.count;e<D;e++)yD.fromBufferAttribute(this,e),yD.applyMatrix4(A),this.setXYZ(e,yD.x,yD.y,yD.z);return this}applyNormalMatrix(A){for(let e=0,D=this.count;e<D;e++)yD.fromBufferAttribute(this,e),yD.applyNormalMatrix(A),this.setXYZ(e,yD.x,yD.y,yD.z);return this}transformDirection(A){for(let e=0,D=this.count;e<D;e++)yD.fromBufferAttribute(this,e),yD.transformDirection(A),this.setXYZ(e,yD.x,yD.y,yD.z);return this}getComponent(A,e){let D=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(D=at(D,this.array)),D}setComponent(A,e,D){return this.normalized&&(D=Ve(D,this.array)),this.data.array[A*this.data.stride+this.offset+e]=D,this}setX(A,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=at(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=at(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=at(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=at(e,this.array)),e}setXY(A,e,D){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this}setXYZ(A,e,D,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array),t=Ve(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this.data.array[A+2]=t,this}setXYZW(A,e,D,t,C){return A=A*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),D=Ve(D,this.array),t=Ve(t,this.array),C=Ve(C,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=D,this.data.array[A+2]=t,this.data.array[A+3]=C,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let D=0;D<this.count;D++){let t=D*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[t+C])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let D=0;D<this.count;D++){let t=D*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)e.push(this.data.array[t+C])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pC=class extends mD{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new NA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},UC,uP=new U,GC=new U,mC=new U,LC=new IA,dP=new IA,br=new ie,Is=new U,OP=new U,os=new U,ho=new IA,Wg=new IA,fo=new IA,ZP=class extends Xe{constructor(A=new pC){if(super(),this.isSprite=!0,this.type="Sprite",UC===void 0){UC=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),D=new Ji(e,5);UC.setIndex([0,1,2,0,2,3]),UC.setAttribute("position",new ai(D,3,0,!1)),UC.setAttribute("uv",new ai(D,2,3,!1))}this.geometry=UC,this.material=A,this.center=new IA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),GC.setFromMatrixScale(this.matrixWorld),br.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),mC.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&GC.multiplyScalar(-mC.z);let D=this.material.rotation,t,C;D!==0&&(C=Math.cos(D),t=Math.sin(D));let P=this.center;rs(Is.set(-.5,-.5,0),mC,P,GC,t,C),rs(OP.set(.5,-.5,0),mC,P,GC,t,C),rs(os.set(.5,.5,0),mC,P,GC,t,C),ho.set(0,0),Wg.set(1,0),fo.set(1,1);let B=A.ray.intersectTriangle(Is,OP,os,!1,uP);if(B===null&&(rs(OP.set(-.5,.5,0),mC,P,GC,t,C),Wg.set(0,1),B=A.ray.intersectTriangle(Is,os,OP,!1,uP),B===null))return;let s=A.ray.origin.distanceTo(uP);s<A.near||s>A.far||e.push({distance:s,point:uP.clone(),uv:kt.getInterpolation(uP,Is,OP,os,ho,Wg,fo,new IA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function rs(i,A,e,D,t,C){LC.subVectors(i,e).addScalar(.5).multiply(D),t!==void 0?(dP.x=C*LC.x-t*LC.y,dP.y=t*LC.x+C*LC.y):dP.copy(LC),i.copy(A),i.x+=dP.x,i.y+=dP.y,i.applyMatrix4(br)}var Uo=new U,Go=new Ye,mo=new Ye,fa=new U,Lo=new ie,Ms=new U,qg=new VD,No=new ie,_g=new Mi,ci=class extends Y{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bn,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new dD),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let D=0;D<e.count;D++)this.getVertexPosition(D,Ms),this.boundingBox.expandByPoint(Ms)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new VD),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let D=0;D<e.count;D++)this.getVertexPosition(D,Ms),this.boundingSphere.expandByPoint(Ms)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let D=this.material,t=this.matrixWorld;D!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qg.copy(this.boundingSphere),qg.applyMatrix4(t),A.ray.intersectsSphere(qg)!==!1&&(No.copy(t).invert(),_g.copy(A.ray).applyMatrix4(No),!(this.boundingBox!==null&&_g.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,_g)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new Ye,e=this.geometry.attributes.skinWeight;for(let D=0,t=e.count;D<t;D++){A.fromBufferAttribute(e,D);let C=1/A.manhattanLength();C!==1/0?A.multiplyScalar(C):A.set(1,0,0,0),e.setXYZW(D,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===Bn?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Er?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let D=this.skeleton,t=this.geometry;Go.fromBufferAttribute(t.attributes.skinIndex,A),mo.fromBufferAttribute(t.attributes.skinWeight,A),Uo.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let C=0;C<4;C++){let P=mo.getComponent(C);if(P!==0){let B=Go.getComponent(C);Lo.multiplyMatrices(D.bones[B].matrixWorld,D.boneInverses[B]),e.addScaledVector(fa.copy(Uo).applyMatrix4(Lo),P)}}return e.applyMatrix4(this.bindMatrixInverse)}},FC=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jt=class extends ED{constructor(A=null,e=1,D=1,t,C,P,B,s,w=oD,g=oD,n,I){super(null,P,B,s,w,g,t,C,n,I),this.isDataTexture=!0,this.image={data:A,width:e,height:D},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yo=new ie,Ua=new ie,JP=class i{constructor(A=[],e=[]){this.uuid=ct(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let D=0,t=this.bones.length;D<t;D++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let D=new ie;this.bones[A]&&D.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(D)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let D=this.bones[A];D&&D.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let D=this.bones[A];D&&(D.parent&&D.parent.isBone?(D.matrix.copy(D.parent.matrixWorld).invert(),D.matrix.multiply(D.matrixWorld)):D.matrix.copy(D.matrixWorld),D.matrix.decompose(D.position,D.quaternion,D.scale))}}update(){let A=this.bones,e=this.boneInverses,D=this.boneMatrices,t=this.boneTexture;for(let C=0,P=A.length;C<P;C++){let B=A[C]?A[C].matrixWorld:Ua;yo.multiplyMatrices(B,e[C]),yo.toArray(D,C*16)}t!==null&&(t.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let D=new Jt(e,A,A,YD,Ct);return D.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=D,this}getBoneByName(A){for(let e=0,D=this.bones.length;e<D;e++){let t=this.bones[e];if(t.name===A)return t}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let D=0,t=A.bones.length;D<t;D++){let C=A.bones[D],P=e[C];P===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",C),P=new FC),this.bones.push(P),this.boneInverses.push(new ie().fromArray(A.boneInverses[D]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,D=this.boneInverses;for(let t=0,C=e.length;t<C;t++){let P=e[t];A.bones.push(P.uuid);let B=D[t];A.boneInverses.push(B.toArray())}return A}},Ei=class extends He{constructor(A,e,D,t=1){super(A,e,D),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=t}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},NC=new ie,xo=new ie,as=[],Yo=new dD,Ga=new ie,hP=new Y,fP=new VD,zi=class extends Y{constructor(A,e,D){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(D*16),16),this.instanceColor=null,this.morphTexture=null,this.count=D,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<D;t++)this.setMatrixAt(t,Ga)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dD),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let D=0;D<e;D++)this.getMatrixAt(D,NC),Yo.copy(A.boundingBox).applyMatrix4(NC),this.boundingBox.union(Yo)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new VD),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let D=0;D<e;D++)this.getMatrixAt(D,NC),fP.copy(A.boundingSphere).applyMatrix4(NC),this.boundingSphere.union(fP)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let D=e.morphTargetInfluences,t=this.morphTexture.source.data.data,C=D.length+1,P=A*C+1;for(let B=0;B<D.length;B++)D[B]=t[P+B]}raycast(A,e){let D=this.matrixWorld,t=this.count;if(hP.geometry=this.geometry,hP.material=this.material,hP.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fP.copy(this.boundingSphere),fP.applyMatrix4(D),A.ray.intersectsSphere(fP)!==!1))for(let C=0;C<t;C++){this.getMatrixAt(C,NC),xo.multiplyMatrices(D,NC),hP.matrixWorld=xo,hP.raycast(A,as);for(let P=0,B=as.length;P<B;P++){let s=as[P];s.instanceId=C,s.object=this,e.push(s)}as.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let D=e.morphTargetInfluences,t=D.length+1;this.morphTexture===null&&(this.morphTexture=new Jt(new Float32Array(t*this.count),t,this.count,zw,Ct));let C=this.morphTexture.source.data.data,P=0;for(let w=0;w<D.length;w++)P+=D[w];let B=this.geometry.morphTargetsRelative?1:1-P,s=t*A;C[s]=B,C.set(D,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},$g=new U,ma=new U,La=new Ee,ut=class{constructor(A=new U(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,D,t){return this.normal.set(A,e,D),this.constant=t,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,D){let t=$g.subVectors(D,e).cross(ma.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(t,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let D=A.delta($g),t=this.normal.dot(D);if(t===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let C=-(A.start.dot(this.normal)+this.constant)/t;return C<0||C>1?null:e.copy(A.start).addScaledVector(D,C)}intersectsLine(A){let e=this.distanceToPoint(A.start),D=this.distanceToPoint(A.end);return e<0&&D>0||D<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let D=e||La.getNormalMatrix(A),t=this.coplanarPoint($g).applyMatrix4(A),C=this.normal.applyMatrix3(D).normalize();return this.constant=-t.dot(C),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new VD,cs=new U,SC=class{constructor(A=new ut,e=new ut,D=new ut,t=new ut,C=new ut,P=new ut){this.planes=[A,e,D,t,C,P]}set(A,e,D,t,C,P){let B=this.planes;return B[0].copy(A),B[1].copy(e),B[2].copy(D),B[3].copy(t),B[4].copy(C),B[5].copy(P),this}copy(A){let e=this.planes;for(let D=0;D<6;D++)e[D].copy(A.planes[D]);return this}setFromProjectionMatrix(A,e=Ot){let D=this.planes,t=A.elements,C=t[0],P=t[1],B=t[2],s=t[3],w=t[4],g=t[5],n=t[6],I=t[7],o=t[8],M=t[9],E=t[10],a=t[11],r=t[12],j=t[13],z=t[14],c=t[15];if(D[0].setComponents(s-C,I-w,a-o,c-r).normalize(),D[1].setComponents(s+C,I+w,a+o,c+r).normalize(),D[2].setComponents(s+P,I+g,a+M,c+j).normalize(),D[3].setComponents(s-P,I-g,a-M,c-j).normalize(),D[4].setComponents(s-B,I-n,a-E,c-z).normalize(),e===Ot)D[5].setComponents(s+B,I+n,a+E,c+z).normalize();else if(e===bP)D[5].setComponents(B,n,E,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Yi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(A){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(A.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(A){let e=this.planes,D=A.center,t=-A.radius;for(let C=0;C<6;C++)if(e[C].distanceToPoint(D)<t)return!1;return!0}intersectsBox(A){let e=this.planes;for(let D=0;D<6;D++){let t=e[D];if(cs.x=t.normal.x>0?A.max.x:A.min.x,cs.y=t.normal.y>0?A.max.y:A.min.y,cs.z=t.normal.z>0?A.max.z:A.min.z,t.distanceToPoint(cs)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let D=0;D<6;D++)if(e[D].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var kC=class extends mD{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new NA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},Ls=new U,Ns=new U,bo=new ie,UP=new Mi,Es=new VD,An=new U,Ro=new U,Ki=class extends Xe{constructor(A=new We,e=new kC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,D=[0];for(let t=1,C=e.count;t<C;t++)Ls.fromBufferAttribute(e,t-1),Ns.fromBufferAttribute(e,t),D[t]=D[t-1],D[t]+=Ls.distanceTo(Ns);A.setAttribute("lineDistance",new ye(D,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,e){let D=this.geometry,t=this.matrixWorld,C=A.params.Line.threshold,P=D.drawRange;if(D.boundingSphere===null&&D.computeBoundingSphere(),Es.copy(D.boundingSphere),Es.applyMatrix4(t),Es.radius+=C,A.ray.intersectsSphere(Es)===!1)return;bo.copy(t).invert(),UP.copy(A.ray).applyMatrix4(bo);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),s=B*B,w=this.isLineSegments?2:1,g=D.index,I=D.attributes.position;if(g!==null){let o=Math.max(0,P.start),M=Math.min(g.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=g.getX(E),j=g.getX(E+1),z=zs(this,A,UP,s,r,j);z&&e.push(z)}if(this.isLineLoop){let E=g.getX(M-1),a=g.getX(o),r=zs(this,A,UP,s,E,a);r&&e.push(r)}}else{let o=Math.max(0,P.start),M=Math.min(I.count,P.start+P.count);for(let E=o,a=M-1;E<a;E+=w){let r=zs(this,A,UP,s,E,E+1);r&&e.push(r)}if(this.isLineLoop){let E=zs(this,A,UP,s,M-1,o);E&&e.push(E)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function zs(i,A,e,D,t,C){let P=i.geometry.attributes.position;if(Ls.fromBufferAttribute(P,t),Ns.fromBufferAttribute(P,C),e.distanceSqToSegment(Ls,Ns,An,Ro)>D)return;An.applyMatrix4(i.matrixWorld);let s=A.ray.origin.distanceTo(An);if(!(s<A.near||s>A.far))return{distance:s,point:Ro.clone().applyMatrix4(i.matrixWorld),index:t,face:null,faceIndex:null,barycoord:null,object:i}}var po=new U,Fo=new U,KP=class extends Ki{constructor(A,e){super(A,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let e=A.attributes.position,D=[];for(let t=0,C=e.count;t<C;t+=2)po.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,t+1),D[t]=t===0?0:D[t-1],D[t+1]=D[t]+po.distanceTo(Fo);A.setAttribute("lineDistance",new ye(D,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},XP=class extends Ki{constructor(A,e){super(A,e),this.isLineLoop=!0,this.type="LineLoop"}},Kt=class extends mD{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new NA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},So=new ie,wn=new Mi,Ts=new VD,Qs=new U,Ti=class extends Xe{constructor(A=new We,e=new Kt){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let D=this.geometry,t=this.matrixWorld,C=A.params.Points.threshold,P=D.drawRange;if(D.boundingSphere===null&&D.computeBoundingSphere(),Ts.copy(D.boundingSphere),Ts.applyMatrix4(t),Ts.radius+=C,A.ray.intersectsSphere(Ts)===!1)return;So.copy(t).invert(),wn.copy(A.ray).applyMatrix4(So);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),s=B*B,w=D.index,n=D.attributes.position;if(w!==null){let I=Math.max(0,P.start),o=Math.min(w.count,P.start+P.count);for(let M=I,E=o;M<E;M++){let a=w.getX(M);Qs.fromBufferAttribute(n,a),ko(Qs,a,s,t,A,e,this)}}else{let I=Math.max(0,P.start),o=Math.min(n.count,P.start+P.count);for(let M=I,E=o;M<E;M++)Qs.fromBufferAttribute(n,M),ko(Qs,M,s,t,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,D=Object.keys(e);if(D.length>0){let t=e[D[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function ko(i,A,e,D,t,C,P){let B=wn.distanceSqToPoint(i);if(B<e){let s=new U;wn.closestPointToPoint(i,s),s.applyMatrix4(D);let w=t.ray.origin.distanceTo(s);if(w<t.near||w>t.far)return;C.push({distance:w,distanceToRay:Math.sqrt(B),point:s,index:A,face:null,faceIndex:null,barycoord:null,object:P})}}var me=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Ue=class extends ED{constructor(A,e,D,t,C,P,B,s,w){super(A,e,D,t,C,P,B,s,w),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends ED{constructor(A,e,D,t,C,P,B,s,w,g=Fi){if(g!==Fi&&g!==Zt)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");D===void 0&&g===Fi&&(D=ji),D===void 0&&g===Zt&&(D=Di),super(null,t,C,P,B,s,g,D,w),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=B!==void 0?B:oD,this.minFilter=s!==void 0?s:oD,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},WD=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let D=this.getUtoTmapping(A);return this.getPoint(D,e)}getPoints(A=5){let e=[];for(let D=0;D<=A;D++)e.push(this.getPoint(D/A));return e}getSpacedPoints(A=5){let e=[];for(let D=0;D<=A;D++)e.push(this.getPointAt(D/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],D,t=this.getPoint(0),C=0;e.push(0);for(let P=1;P<=A;P++)D=this.getPoint(P/A),C+=D.distanceTo(t),e.push(C),t=D;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let D=this.getLengths(),t=0,C=D.length,P;e?P=e:P=A*D[C-1];let B=0,s=C-1,w;for(;B<=s;)if(t=Math.floor(B+(s-B)/2),w=D[t]-P,w<0)B=t+1;else if(w>0)s=t-1;else{s=t;break}if(t=s,D[t]===P)return t/(C-1);let g=D[t],I=D[t+1]-g,o=(P-g)/I;return(t+o)/(C-1)}getTangent(A,e){let t=A-1e-4,C=A+1e-4;t<0&&(t=0),C>1&&(C=1);let P=this.getPoint(t),B=this.getPoint(C),s=e||(P.isVector2?new IA:new U);return s.copy(B).sub(P).normalize(),s}getTangentAt(A,e){let D=this.getUtoTmapping(A);return this.getTangent(D,e)}computeFrenetFrames(A,e){let D=new U,t=[],C=[],P=[],B=new U,s=new ie;for(let o=0;o<=A;o++){let M=o/A;t[o]=this.getTangentAt(M,new U)}C[0]=new U,P[0]=new U;let w=Number.MAX_VALUE,g=Math.abs(t[0].x),n=Math.abs(t[0].y),I=Math.abs(t[0].z);g<=w&&(w=g,D.set(1,0,0)),n<=w&&(w=n,D.set(0,1,0)),I<=w&&D.set(0,0,1),B.crossVectors(t[0],D).normalize(),C[0].crossVectors(t[0],B),P[0].crossVectors(t[0],C[0]);for(let o=1;o<=A;o++){if(C[o]=C[o-1].clone(),P[o]=P[o-1].clone(),B.crossVectors(t[o-1],t[o]),B.length()>Number.EPSILON){B.normalize();let M=Math.acos(ve(t[o-1].dot(t[o]),-1,1));C[o].applyMatrix4(s.makeRotationAxis(B,M))}P[o].crossVectors(t[o],C[o])}if(e===!0){let o=Math.acos(ve(C[0].dot(C[A]),-1,1));o/=A,t[0].dot(B.crossVectors(C[0],C[A]))>0&&(o=-o);for(let M=1;M<=A;M++)C[M].applyMatrix4(s.makeRotationAxis(t[M],o*M)),P[M].crossVectors(t[M],C[M])}return{tangents:t,normals:C,binormals:P}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},VC=class extends WD{constructor(A=0,e=0,D=1,t=1,C=0,P=Math.PI*2,B=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=D,this.yRadius=t,this.aStartAngle=C,this.aEndAngle=P,this.aClockwise=B,this.aRotation=s}getPoint(A,e=new IA){let D=e,t=Math.PI*2,C=this.aEndAngle-this.aStartAngle,P=Math.abs(C)<Number.EPSILON;for(;C<0;)C+=t;for(;C>t;)C-=t;C<Number.EPSILON&&(P?C=0:C=t),this.aClockwise===!0&&!P&&(C===t?C=-t:C=C-t);let B=this.aStartAngle+A*C,s=this.aX+this.xRadius*Math.cos(B),w=this.aY+this.yRadius*Math.sin(B);if(this.aRotation!==0){let g=Math.cos(this.aRotation),n=Math.sin(this.aRotation),I=s-this.aX,o=w-this.aY;s=I*g-o*n+this.aX,w=I*n+o*g+this.aY}return D.set(s,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},ys=class extends VC{constructor(A,e,D,t,C,P){super(A,e,D,D,t,C,P),this.isArcCurve=!0,this.type="ArcCurve"}};function bn(){let i=0,A=0,e=0,D=0;function t(C,P,B,s){i=C,A=B,e=-3*C+3*P-2*B-s,D=2*C-2*P+B+s}return{initCatmullRom:function(C,P,B,s,w){t(P,B,w*(B-C),w*(s-P))},initNonuniformCatmullRom:function(C,P,B,s,w,g,n){let I=(P-C)/w-(B-C)/(w+g)+(B-P)/g,o=(B-P)/g-(s-P)/(g+n)+(s-B)/n;I*=g,o*=g,t(P,B,I,o)},calc:function(C){let P=C*C,B=P*C;return i+A*C+e*P+D*B}}}var js=new U,en=new bn,Dn=new bn,tn=new bn,xs=class extends WD{constructor(A=[],e=!1,D="centripetal",t=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=D,this.tension=t}getPoint(A,e=new U){let D=e,t=this.points,C=t.length,P=(C-(this.closed?0:1))*A,B=Math.floor(P),s=P-B;this.closed?B+=B>0?0:(Math.floor(Math.abs(B)/C)+1)*C:s===0&&B===C-1&&(B=C-2,s=1);let w,g;this.closed||B>0?w=t[(B-1)%C]:(js.subVectors(t[0],t[1]).add(t[0]),w=js);let n=t[B%C],I=t[(B+1)%C];if(this.closed||B+2<C?g=t[(B+2)%C]:(js.subVectors(t[C-1],t[C-2]).add(t[C-1]),g=js),this.curveType==="centripetal"||this.curveType==="chordal"){let o=this.curveType==="chordal"?.5:.25,M=Math.pow(w.distanceToSquared(n),o),E=Math.pow(n.distanceToSquared(I),o),a=Math.pow(I.distanceToSquared(g),o);E<1e-4&&(E=1),M<1e-4&&(M=E),a<1e-4&&(a=E),en.initNonuniformCatmullRom(w.x,n.x,I.x,g.x,M,E,a),Dn.initNonuniformCatmullRom(w.y,n.y,I.y,g.y,M,E,a),tn.initNonuniformCatmullRom(w.z,n.z,I.z,g.z,M,E,a)}else this.curveType==="catmullrom"&&(en.initCatmullRom(w.x,n.x,I.x,g.x,this.tension),Dn.initCatmullRom(w.y,n.y,I.y,g.y,this.tension),tn.initCatmullRom(w.z,n.z,I.z,g.z,this.tension));return D.set(en.calc(s),Dn.calc(s),tn.calc(s)),D}copy(A){super.copy(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(t.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,D=this.points.length;e<D;e++){let t=this.points[e];A.points.push(t.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(new U().fromArray(t))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function Vo(i,A,e,D,t){let C=(D-A)*.5,P=(t-e)*.5,B=i*i,s=i*B;return(2*e-2*D+C+P)*s+(-3*e+3*D-2*C-P)*B+C*i+e}function Na(i,A){let e=1-i;return e*e*A}function ya(i,A){return 2*(1-i)*i*A}function xa(i,A){return i*i*A}function NP(i,A,e,D){return Na(i,A)+ya(i,e)+xa(i,D)}function Ya(i,A){let e=1-i;return e*e*e*A}function ba(i,A){let e=1-i;return 3*e*e*i*A}function Ra(i,A){return 3*(1-i)*i*i*A}function pa(i,A){return i*i*i*A}function yP(i,A,e,D,t){return Ya(i,A)+ba(i,e)+Ra(i,D)+pa(i,t)}var WP=class extends WD{constructor(A=new IA,e=new IA,D=new IA,t=new IA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=D,this.v3=t}getPoint(A,e=new IA){let D=e,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return D.set(yP(A,t.x,C.x,P.x,B.x),yP(A,t.y,C.y,P.y,B.y)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ys=class extends WD{constructor(A=new U,e=new U,D=new U,t=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=D,this.v3=t}getPoint(A,e=new U){let D=e,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return D.set(yP(A,t.x,C.x,P.x,B.x),yP(A,t.y,C.y,P.y,B.y),yP(A,t.z,C.z,P.z,B.z)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},qP=class extends WD{constructor(A=new IA,e=new IA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new IA){let D=e;return A===1?D.copy(this.v2):(D.copy(this.v2).sub(this.v1),D.multiplyScalar(A).add(this.v1)),D}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new IA){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},bs=class extends WD{constructor(A=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=e}getPoint(A,e=new U){let D=e;return A===1?D.copy(this.v2):(D.copy(this.v2).sub(this.v1),D.multiplyScalar(A).add(this.v1)),D}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,e){return this.getTangent(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},_P=class extends WD{constructor(A=new IA,e=new IA,D=new IA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=D}getPoint(A,e=new IA){let D=e,t=this.v0,C=this.v1,P=this.v2;return D.set(NP(A,t.x,C.x,P.x),NP(A,t.y,C.y,P.y)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Rs=class extends WD{constructor(A=new U,e=new U,D=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=D}getPoint(A,e=new U){let D=e,t=this.v0,C=this.v1,P=this.v2;return D.set(NP(A,t.x,C.x,P.x),NP(A,t.y,C.y,P.y),NP(A,t.z,C.z,P.z)),D}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},$P=class extends WD{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,e=new IA){let D=e,t=this.points,C=(t.length-1)*A,P=Math.floor(C),B=C-P,s=t[P===0?P:P-1],w=t[P],g=t[P>t.length-2?t.length-1:P+1],n=t[P>t.length-3?t.length-1:P+2];return D.set(Vo(B,s.x,w.x,g.x,n.x),Vo(B,s.y,w.y,g.y,n.y)),D}copy(A){super.copy(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(t.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,D=this.points.length;e<D;e++){let t=this.points[e];A.points.push(t.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,D=A.points.length;e<D;e++){let t=A.points[e];this.points.push(new IA().fromArray(t))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:ys,CatmullRomCurve3:xs,CubicBezierCurve:WP,CubicBezierCurve3:Ys,EllipseCurve:VC,LineCurve:qP,LineCurve3:bs,QuadraticBezierCurve:_P,QuadraticBezierCurve3:Rs,SplineCurve:$P}),ps=class extends WD{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(e)){let D=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[D](e,A))}return this}getPoint(A,e){let D=A*this.getLength(),t=this.getCurveLengths(),C=0;for(;C<t.length;){if(t[C]>=D){let P=t[C]-D,B=this.curves[C],s=B.getLength(),w=s===0?0:1-P/s;return B.getPointAt(w,e)}C++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let D=0,t=this.curves.length;D<t;D++)e+=this.curves[D].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let D=0;D<=A;D++)e.push(this.getPoint(D/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],D;for(let t=0,C=this.curves;t<C.length;t++){let P=C[t],B=P.isEllipseCurve?A*2:P.isLineCurve||P.isLineCurve3?1:P.isSplineCurve?A*P.points.length:A,s=P.getPoints(B);for(let w=0;w<s.length;w++){let g=s[w];D&&D.equals(g)||(e.push(g),D=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,D=A.curves.length;e<D;e++){let t=A.curves[e];this.curves.push(t.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,D=this.curves.length;e<D;e++){let t=this.curves[e];A.curves.push(t.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,D=A.curves.length;e<D;e++){let t=A.curves[e];this.curves.push(new Ho[t.type]().fromJSON(t))}return this}},Fs=class extends ps{constructor(A){super(),this.type="Path",this.currentPoint=new IA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,D=A.length;e<D;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let D=new qP(this.currentPoint.clone(),new IA(A,e));return this.curves.push(D),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,D,t){let C=new _P(this.currentPoint.clone(),new IA(A,e),new IA(D,t));return this.curves.push(C),this.currentPoint.set(D,t),this}bezierCurveTo(A,e,D,t,C,P){let B=new WP(this.currentPoint.clone(),new IA(A,e),new IA(D,t),new IA(C,P));return this.curves.push(B),this.currentPoint.set(C,P),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),D=new $P(e);return this.curves.push(D),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,D,t,C,P){let B=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(A+B,e+s,D,t,C,P),this}absarc(A,e,D,t,C,P){return this.absellipse(A,e,D,D,t,C,P),this}ellipse(A,e,D,t,C,P,B,s){let w=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(A+w,e+g,D,t,C,P,B,s),this}absellipse(A,e,D,t,C,P,B,s){let w=new VC(A,e,D,t,C,P,B,s);if(this.curves.length>0){let n=w.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(w);let g=w.getPoint(1);return this.currentPoint.copy(g),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},HC=class i extends We{constructor(A=[new IA(0,-.5),new IA(.5,0),new IA(0,.5)],e=12,D=0,t=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:e,phiStart:D,phiLength:t},e=Math.floor(e),t=ve(t,0,Math.PI*2);let C=[],P=[],B=[],s=[],w=[],g=1/e,n=new U,I=new IA,o=new U,M=new U,E=new U,a=0,r=0;for(let j=0;j<=A.length-1;j++)switch(j){case 0:a=A[j+1].x-A[j].x,r=A[j+1].y-A[j].y,o.x=r*1,o.y=-a,o.z=r*0,E.copy(o),o.normalize(),s.push(o.x,o.y,o.z);break;case A.length-1:s.push(E.x,E.y,E.z);break;default:a=A[j+1].x-A[j].x,r=A[j+1].y-A[j].y,o.x=r*1,o.y=-a,o.z=r*0,M.copy(o),o.x+=E.x,o.y+=E.y,o.z+=E.z,o.normalize(),s.push(o.x,o.y,o.z),E.copy(M)}for(let j=0;j<=e;j++){let z=D+j*g*t,c=Math.sin(z),u=Math.cos(z);for(let v=0;v<=A.length-1;v++){n.x=A[v].x*c,n.y=A[v].y,n.z=A[v].x*u,P.push(n.x,n.y,n.z),I.x=j/e,I.y=v/(A.length-1),B.push(I.x,I.y);let O=s[3*v+0]*c,h=s[3*v+1],Q=s[3*v+0]*u;w.push(O,h,Q)}}for(let j=0;j<e;j++)for(let z=0;z<A.length-1;z++){let c=z+j*A.length,u=c,v=c+A.length,O=c+A.length+1,h=c+1;C.push(u,v,h),C.push(O,h,v)}this.setIndex(C),this.setAttribute("position",new ye(P,3)),this.setAttribute("uv",new ye(B,2)),this.setAttribute("normal",new ye(w,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},AB=class i extends HC{constructor(A=1,e=1,D=4,t=8){let C=new Fs;C.absarc(0,-e/2,A,Math.PI*1.5,0),C.absarc(0,e/2,A,0,Math.PI*.5),super(C.getPoints(D),t),this.type="CapsuleGeometry",this.parameters={radius:A,length:e,capSegments:D,radialSegments:t}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},HD=class i extends We{constructor(A=1,e=32,D=0,t=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:D,thetaLength:t},e=Math.max(3,e);let C=[],P=[],B=[],s=[],w=new U,g=new IA;P.push(0,0,0),B.push(0,0,1),s.push(.5,.5);for(let n=0,I=3;n<=e;n++,I+=3){let o=D+n/e*t;w.x=A*Math.cos(o),w.y=A*Math.sin(o),P.push(w.x,w.y,w.z),B.push(0,0,1),g.x=(P[I]/A+1)/2,g.y=(P[I+1]/A+1)/2,s.push(g.x,g.y)}for(let n=1;n<=e;n++)C.push(n,n+1,0);this.setIndex(C),this.setAttribute("position",new ye(P,3)),this.setAttribute("normal",new ye(B,3)),this.setAttribute("uv",new ye(s,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},ge=class i extends We{constructor(A=1,e=1,D=1,t=32,C=1,P=!1,B=0,s=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:D,radialSegments:t,heightSegments:C,openEnded:P,thetaStart:B,thetaLength:s};let w=this;t=Math.floor(t),C=Math.floor(C);let g=[],n=[],I=[],o=[],M=0,E=[],a=D/2,r=0;j(),P===!1&&(A>0&&z(!0),e>0&&z(!1)),this.setIndex(g),this.setAttribute("position",new ye(n,3)),this.setAttribute("normal",new ye(I,3)),this.setAttribute("uv",new ye(o,2));function j(){let c=new U,u=new U,v=0,O=(e-A)/D;for(let h=0;h<=C;h++){let Q=[],T=h/C,G=T*(e-A)+A;for(let N=0;N<=t;N++){let p=N/t,K=p*s+B,$=Math.sin(K),q=Math.cos(K);u.x=G*$,u.y=-T*D+a,u.z=G*q,n.push(u.x,u.y,u.z),c.set($,O,q).normalize(),I.push(c.x,c.y,c.z),o.push(p,1-T),Q.push(M++)}E.push(Q)}for(let h=0;h<t;h++)for(let Q=0;Q<C;Q++){let T=E[Q][h],G=E[Q+1][h],N=E[Q+1][h+1],p=E[Q][h+1];(A>0||Q!==0)&&(g.push(T,G,p),v+=3),(e>0||Q!==C-1)&&(g.push(G,N,p),v+=3)}w.addGroup(r,v,0),r+=v}function z(c){let u=M,v=new IA,O=new U,h=0,Q=c===!0?A:e,T=c===!0?1:-1;for(let N=1;N<=t;N++)n.push(0,a*T,0),I.push(0,T,0),o.push(.5,.5),M++;let G=M;for(let N=0;N<=t;N++){let K=N/t*s+B,$=Math.cos(K),q=Math.sin(K);O.x=Q*q,O.y=a*T,O.z=Q*$,n.push(O.x,O.y,O.z),I.push(0,T,0),v.x=$*.5+.5,v.y=q*.5*T+.5,o.push(v.x,v.y),M++}for(let N=0;N<t;N++){let p=u+N,K=G+N;c===!0?g.push(K,K+1,p):g.push(K+1,K,p),h+=3}w.addGroup(r,h,c===!0?1:2),r+=h}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Xt=class i extends ge{constructor(A=1,e=1,D=32,t=1,C=!1,P=0,B=Math.PI*2){super(0,A,e,D,t,C,P,B),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:D,heightSegments:t,openEnded:C,thetaStart:P,thetaLength:B}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},Ss=class i extends We{constructor(A=[],e=[],D=1,t=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:A,indices:e,radius:D,detail:t};let C=[],P=[];B(t),w(D),g(),this.setAttribute("position",new ye(C,3)),this.setAttribute("normal",new ye(C.slice(),3)),this.setAttribute("uv",new ye(P,2)),t===0?this.computeVertexNormals():this.normalizeNormals();function B(j){let z=new U,c=new U,u=new U;for(let v=0;v<e.length;v+=3)o(e[v+0],z),o(e[v+1],c),o(e[v+2],u),s(z,c,u,j)}function s(j,z,c,u){let v=u+1,O=[];for(let h=0;h<=v;h++){O[h]=[];let Q=j.clone().lerp(c,h/v),T=z.clone().lerp(c,h/v),G=v-h;for(let N=0;N<=G;N++)N===0&&h===v?O[h][N]=Q:O[h][N]=Q.clone().lerp(T,N/G)}for(let h=0;h<v;h++)for(let Q=0;Q<2*(v-h)-1;Q++){let T=Math.floor(Q/2);Q%2===0?(I(O[h][T+1]),I(O[h+1][T]),I(O[h][T])):(I(O[h][T+1]),I(O[h+1][T+1]),I(O[h+1][T]))}}function w(j){let z=new U;for(let c=0;c<C.length;c+=3)z.x=C[c+0],z.y=C[c+1],z.z=C[c+2],z.normalize().multiplyScalar(j),C[c+0]=z.x,C[c+1]=z.y,C[c+2]=z.z}function g(){let j=new U;for(let z=0;z<C.length;z+=3){j.x=C[z+0],j.y=C[z+1],j.z=C[z+2];let c=a(j)/2/Math.PI+.5,u=r(j)/Math.PI+.5;P.push(c,1-u)}M(),n()}function n(){for(let j=0;j<P.length;j+=6){let z=P[j+0],c=P[j+2],u=P[j+4],v=Math.max(z,c,u),O=Math.min(z,c,u);v>.9&&O<.1&&(z<.2&&(P[j+0]+=1),c<.2&&(P[j+2]+=1),u<.2&&(P[j+4]+=1))}}function I(j){C.push(j.x,j.y,j.z)}function o(j,z){let c=j*3;z.x=A[c+0],z.y=A[c+1],z.z=A[c+2]}function M(){let j=new U,z=new U,c=new U,u=new U,v=new IA,O=new IA,h=new IA;for(let Q=0,T=0;Q<C.length;Q+=9,T+=6){j.set(C[Q+0],C[Q+1],C[Q+2]),z.set(C[Q+3],C[Q+4],C[Q+5]),c.set(C[Q+6],C[Q+7],C[Q+8]),v.set(P[T+0],P[T+1]),O.set(P[T+2],P[T+3]),h.set(P[T+4],P[T+5]),u.copy(j).add(z).add(c).divideScalar(3);let G=a(u);E(v,T+0,j,G),E(O,T+2,z,G),E(h,T+4,c,G)}}function E(j,z,c,u){u<0&&j.x===1&&(P[z]=j.x-1),c.x===0&&c.z===0&&(P[z]=u/2/Math.PI+.5)}function a(j){return Math.atan2(j.z,-j.x)}function r(j){return Math.atan2(-j.y,Math.sqrt(j.x*j.x+j.z*j.z))}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.vertices,A.indices,A.radius,A.details)}};var eB=class i extends Ss{constructor(A=1,e=0){let D=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],t=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(D,t,A,e),this.type="OctahedronGeometry",this.parameters={radius:A,detail:e}}static fromJSON(A){return new i(A.radius,A.detail)}},KA=class i extends We{constructor(A=1,e=1,D=1,t=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:D,heightSegments:t};let C=A/2,P=e/2,B=Math.floor(D),s=Math.floor(t),w=B+1,g=s+1,n=A/B,I=e/s,o=[],M=[],E=[],a=[];for(let r=0;r<g;r++){let j=r*I-P;for(let z=0;z<w;z++){let c=z*n-C;M.push(c,-j,0),E.push(0,0,1),a.push(z/B),a.push(1-r/s)}}for(let r=0;r<s;r++)for(let j=0;j<B;j++){let z=j+w*r,c=j+w*(r+1),u=j+1+w*(r+1),v=j+1+w*r;o.push(z,c,v),o.push(c,u,v)}this.setIndex(o),this.setAttribute("position",new ye(M,3)),this.setAttribute("normal",new ye(E,3)),this.setAttribute("uv",new ye(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}};var Fe=class i extends We{constructor(A=1,e=32,D=16,t=0,C=Math.PI*2,P=0,B=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:D,phiStart:t,phiLength:C,thetaStart:P,thetaLength:B},e=Math.max(3,Math.floor(e)),D=Math.max(2,Math.floor(D));let s=Math.min(P+B,Math.PI),w=0,g=[],n=new U,I=new U,o=[],M=[],E=[],a=[];for(let r=0;r<=D;r++){let j=[],z=r/D,c=0;r===0&&P===0?c=.5/e:r===D&&s===Math.PI&&(c=-.5/e);for(let u=0;u<=e;u++){let v=u/e;n.x=-A*Math.cos(t+v*C)*Math.sin(P+z*B),n.y=A*Math.cos(P+z*B),n.z=A*Math.sin(t+v*C)*Math.sin(P+z*B),M.push(n.x,n.y,n.z),I.copy(n).normalize(),E.push(I.x,I.y,I.z),a.push(v+c,1-z),j.push(w++)}g.push(j)}for(let r=0;r<D;r++)for(let j=0;j<e;j++){let z=g[r][j+1],c=g[r][j],u=g[r+1][j],v=g[r+1][j+1];(r!==0||P>0)&&o.push(z,c,v),(r!==D-1||s<Math.PI)&&o.push(c,u,v)}this.setIndex(o),this.setAttribute("position",new ye(M,3)),this.setAttribute("normal",new ye(E,3)),this.setAttribute("uv",new ye(a,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var Wi=class i extends We{constructor(A=1,e=.4,D=12,t=48,C=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:A,tube:e,radialSegments:D,tubularSegments:t,arc:C},D=Math.floor(D),t=Math.floor(t);let P=[],B=[],s=[],w=[],g=new U,n=new U,I=new U;for(let o=0;o<=D;o++)for(let M=0;M<=t;M++){let E=M/t*C,a=o/D*Math.PI*2;n.x=(A+e*Math.cos(a))*Math.cos(E),n.y=(A+e*Math.cos(a))*Math.sin(E),n.z=e*Math.sin(a),B.push(n.x,n.y,n.z),g.x=A*Math.cos(E),g.y=A*Math.sin(E),I.subVectors(n,g).normalize(),s.push(I.x,I.y,I.z),w.push(M/t),w.push(o/D)}for(let o=1;o<=D;o++)for(let M=1;M<=t;M++){let E=(t+1)*o+M-1,a=(t+1)*(o-1)+M-1,r=(t+1)*(o-1)+M,j=(t+1)*o+M;P.push(E,a,j),P.push(a,r,j)}this.setIndex(P),this.setAttribute("position",new ye(B,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(w,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.tube,A.radialSegments,A.tubularSegments,A.arc)}};var DB=class extends Ke{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},H=class extends mD{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new NA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new NA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ww,this.normalScale=new IA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},_e=class extends H{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new IA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new NA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new NA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new NA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var tB=class extends mD{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ww,this.normalScale=new IA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var ks=class extends mD{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},Vs=class extends mD{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function ls(i,A,e){return!i||!e&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Fa(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){function A(t,C){return i[t]-i[C]}let e=i.length,D=new Array(e);for(let t=0;t!==e;++t)D[t]=t;return D.sort(A),D}function Zo(i,A,e){let D=i.length,t=new i.constructor(D);for(let C=0,P=0;P!==D;++C){let B=e[C]*A;for(let s=0;s!==A;++s)t[P++]=i[B+s]}return t}function Rr(i,A,e,D){let t=1,C=i[0];for(;C!==void 0&&C[D]===void 0;)C=i[t++];if(C===void 0)return;let P=C[D];if(P!==void 0)if(Array.isArray(P))do P=C[D],P!==void 0&&(A.push(C.time),e.push.apply(e,P)),C=i[t++];while(C!==void 0);else if(P.toArray!==void 0)do P=C[D],P!==void 0&&(A.push(C.time),P.toArray(e,e.length)),C=i[t++];while(C!==void 0);else do P=C[D],P!==void 0&&(A.push(C.time),e.push(P)),C=i[t++];while(C!==void 0)}var Wt=class{constructor(A,e,D,t){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=t!==void 0?t:new e.constructor(D),this.sampleValues=e,this.valueSize=D,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,D=this._cachedIndex,t=e[D],C=e[D-1];A:{e:{let P;D:{t:if(!(A<t)){for(let B=D+2;;){if(t===void 0){if(A<C)break t;return D=e.length,this._cachedIndex=D,this.copySampleValue_(D-1)}if(D===B)break;if(C=t,t=e[++D],A<t)break e}P=e.length;break D}if(!(A>=C)){let B=e[1];A<B&&(D=2,C=B);for(let s=D-2;;){if(C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(D===s)break;if(t=C,C=e[--D-1],A>=C)break e}P=D,D=0;break D}break A}for(;D<P;){let B=D+P>>>1;A<e[B]?P=B:D=B+1}if(t=e[D],C=e[D-1],C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===void 0)return D=e.length,this._cachedIndex=D,this.copySampleValue_(D-1)}this._cachedIndex=D,this.intervalChanged_(D,C,t)}return this.interpolate_(D,C,A,t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,D=this.sampleValues,t=this.valueSize,C=A*t;for(let P=0;P!==t;++P)e[P]=D[C+P];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hs=class extends Wt{constructor(A,e,D,t){super(A,e,D,t),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ri,endingEnd:Ri}}intervalChanged_(A,e,D){let t=this.parameterPositions,C=A-2,P=A+1,B=t[C],s=t[P];if(B===void 0)switch(this.getSettings_().endingStart){case pi:C=A,B=2*e-D;break;case xP:C=t.length-2,B=e+t[C]-t[C+1];break;default:C=A,B=D}if(s===void 0)switch(this.getSettings_().endingEnd){case pi:P=A,s=2*D-e;break;case xP:P=1,s=D+t[1]-t[0];break;default:P=A-1,s=e}let w=(D-e)*.5,g=this.valueSize;this._weightPrev=w/(e-B),this._weightNext=w/(s-D),this._offsetPrev=C*g,this._offsetNext=P*g}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=A*B,w=s-B,g=this._offsetPrev,n=this._offsetNext,I=this._weightPrev,o=this._weightNext,M=(D-e)/(t-e),E=M*M,a=E*M,r=-I*a+2*I*E-I*M,j=(1+I)*a+(-1.5-2*I)*E+(-.5+I)*M+1,z=(-1-o)*a+(1.5+o)*E+.5*M,c=o*a-o*E;for(let u=0;u!==B;++u)C[u]=r*P[g+u]+j*P[w+u]+z*P[s+u]+c*P[n+u];return C}},iB=class extends Wt{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=A*B,w=s-B,g=(D-e)/(t-e),n=1-g;for(let I=0;I!==B;++I)C[I]=P[w+I]*n+P[s+I]*g;return C}},Zs=class extends Wt{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A){return this.copySampleValue_(A-1)}},qD=class{constructor(A,e,D,t){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=ls(e,this.TimeBufferType),this.values=ls(D,this.ValueBufferType),this.setInterpolation(t||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,D;if(e.toJSON!==this.toJSON)D=e.toJSON(A);else{D={name:A.name,times:ls(A.times,Array),values:ls(A.values,Array)};let t=A.getInterpolation();t!==A.DefaultInterpolation&&(D.interpolation=t)}return D.type=A.ValueTypeName,D}InterpolantFactoryMethodDiscrete(A){return new Zs(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new iB(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new Hs(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case Vi:e=this.InterpolantFactoryMethodDiscrete;break;case Hi:e=this.InterpolantFactoryMethodLinear;break;case vs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let D="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(D);return console.warn("THREE.KeyframeTrack:",D),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return Hi;case this.InterpolantFactoryMethodSmooth:return vs}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let D=0,t=e.length;D!==t;++D)e[D]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let D=0,t=e.length;D!==t;++D)e[D]*=A}return this}trim(A,e){let D=this.times,t=D.length,C=0,P=t-1;for(;C!==t&&D[C]<A;)++C;for(;P!==-1&&D[P]>e;)--P;if(++P,C!==0||P!==t){C>=P&&(P=Math.max(P,1),C=P-1);let B=this.getValueSize();this.times=D.slice(C,P),this.values=this.values.slice(C*B,P*B)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let D=this.times,t=this.values,C=D.length;C===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let P=null;for(let B=0;B!==C;B++){let s=D[B];if(typeof s=="number"&&isNaN(s)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,B,s),A=!1;break}if(P!==null&&P>s){console.error("THREE.KeyframeTrack: Out of order keys.",this,B,s,P),A=!1;break}P=s}if(t!==void 0&&Fa(t))for(let B=0,s=t.length;B!==s;++B){let w=t[B];if(isNaN(w)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,B,w),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),D=this.getValueSize(),t=this.getInterpolation()===vs,C=A.length-1,P=1;for(let B=1;B<C;++B){let s=!1,w=A[B],g=A[B+1];if(w!==g&&(B!==1||w!==A[0]))if(t)s=!0;else{let n=B*D,I=n-D,o=n+D;for(let M=0;M!==D;++M){let E=e[n+M];if(E!==e[I+M]||E!==e[o+M]){s=!0;break}}}if(s){if(B!==P){A[P]=A[B];let n=B*D,I=P*D;for(let o=0;o!==D;++o)e[I+o]=e[n+o]}++P}}if(C>0){A[P]=A[C];for(let B=C*D,s=P*D,w=0;w!==D;++w)e[s+w]=e[B+w];++P}return P!==A.length?(this.times=A.slice(0,P),this.values=e.slice(0,P*D)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),D=this.constructor,t=new D(this.name,A,e);return t.createInterpolant=this.createInterpolant,t}};qD.prototype.TimeBufferType=Float32Array;qD.prototype.ValueBufferType=Float32Array;qD.prototype.DefaultInterpolation=Hi;var qt=class extends qD{constructor(A,e,D){super(A,e,D)}};qt.prototype.ValueTypeName="bool";qt.prototype.ValueBufferType=Array;qt.prototype.DefaultInterpolation=Vi;qt.prototype.InterpolantFactoryMethodLinear=void 0;qt.prototype.InterpolantFactoryMethodSmooth=void 0;var CB=class extends qD{};CB.prototype.ValueTypeName="color";var ft=class extends qD{};ft.prototype.ValueTypeName="number";var Js=class extends Wt{constructor(A,e,D,t){super(A,e,D,t)}interpolate_(A,e,D,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,s=(D-e)/(t-e),w=A*B;for(let g=w+B;w!==g;w+=4)ID.slerpFlat(C,0,P,w-B,P,w,s);return C}},_D=class extends qD{InterpolantFactoryMethodLinear(A){return new Js(this.times,this.values,this.getValueSize(),A)}};_D.prototype.ValueTypeName="quaternion";_D.prototype.InterpolantFactoryMethodSmooth=void 0;var _t=class extends qD{constructor(A,e,D){super(A,e,D)}};_t.prototype.ValueTypeName="string";_t.prototype.ValueBufferType=Array;_t.prototype.DefaultInterpolation=Vi;_t.prototype.InterpolantFactoryMethodLinear=void 0;_t.prototype.InterpolantFactoryMethodSmooth=void 0;var Tt=class extends qD{};Tt.prototype.ValueTypeName="vector";var Ut=class{constructor(A="",e=-1,D=[],t=Xw){this.name=A,this.tracks=D,this.duration=e,this.blendMode=t,this.uuid=ct(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],D=A.tracks,t=1/(A.fps||1);for(let P=0,B=D.length;P!==B;++P)e.push(Va(D[P]).scale(t));let C=new this(A.name,A.duration,e,A.blendMode);return C.uuid=A.uuid,C}static toJSON(A){let e=[],D=A.tracks,t={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let C=0,P=D.length;C!==P;++C)e.push(qD.toJSON(D[C]));return t}static CreateFromMorphTargetSequence(A,e,D,t){let C=e.length,P=[];for(let B=0;B<C;B++){let s=[],w=[];s.push((B+C-1)%C,B,(B+1)%C),w.push(0,1,0);let g=Sa(s);s=Zo(s,1,g),w=Zo(w,1,g),!t&&s[0]===0&&(s.push(C),w.push(w[0])),P.push(new ft(".morphTargetInfluences["+e[B].name+"]",s,w).scale(1/D))}return new this(A,-1,P)}static findByName(A,e){let D=A;if(!Array.isArray(A)){let t=A;D=t.geometry&&t.geometry.animations||t.animations}for(let t=0;t<D.length;t++)if(D[t].name===e)return D[t];return null}static CreateClipsFromMorphTargetSequences(A,e,D){let t={},C=/^([\w-]*?)([\d]+)$/;for(let B=0,s=A.length;B<s;B++){let w=A[B],g=w.name.match(C);if(g&&g.length>1){let n=g[1],I=t[n];I||(t[n]=I=[]),I.push(w)}}let P=[];for(let B in t)P.push(this.CreateFromMorphTargetSequence(B,t[B],e,D));return P}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let D=function(n,I,o,M,E){if(o.length!==0){let a=[],r=[];Rr(o,a,r,M),a.length!==0&&E.push(new n(I,a,r))}},t=[],C=A.name||"default",P=A.fps||30,B=A.blendMode,s=A.length||-1,w=A.hierarchy||[];for(let n=0;n<w.length;n++){let I=w[n].keys;if(!(!I||I.length===0))if(I[0].morphTargets){let o={},M;for(M=0;M<I.length;M++)if(I[M].morphTargets)for(let E=0;E<I[M].morphTargets.length;E++)o[I[M].morphTargets[E]]=-1;for(let E in o){let a=[],r=[];for(let j=0;j!==I[M].morphTargets.length;++j){let z=I[M];a.push(z.time),r.push(z.morphTarget===E?1:0)}t.push(new ft(".morphTargetInfluence["+E+"]",a,r))}s=o.length*P}else{let o=".bones["+e[n].name+"]";D(Tt,o+".position",I,"pos",t),D(_D,o+".quaternion",I,"rot",t),D(Tt,o+".scale",I,"scl",t)}}return t.length===0?null:new this(C,s,t,B)}resetDuration(){let A=this.tracks,e=0;for(let D=0,t=A.length;D!==t;++D){let C=this.tracks[D];e=Math.max(e,C.times[C.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ka(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ft;case"vector":case"vector2":case"vector3":case"vector4":return Tt;case"color":return CB;case"quaternion":return _D;case"bool":case"boolean":return qt;case"string":return _t}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Va(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=ka(i.type);if(i.times===void 0){let e=[],D=[];Rr(i.keys,e,D,"value"),i.times=e,i.values=D}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var Vt={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ks=class{constructor(A,e,D){let t=this,C=!1,P=0,B=0,s,w=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=D,this.itemStart=function(g){B++,C===!1&&t.onStart!==void 0&&t.onStart(g,P,B),C=!0},this.itemEnd=function(g){P++,t.onProgress!==void 0&&t.onProgress(g,P,B),P===B&&(C=!1,t.onLoad!==void 0&&t.onLoad())},this.itemError=function(g){t.onError!==void 0&&t.onError(g)},this.resolveURL=function(g){return s?s(g):g},this.setURLModifier=function(g){return s=g,this},this.addHandler=function(g,n){return w.push(g,n),this},this.removeHandler=function(g){let n=w.indexOf(g);return n!==-1&&w.splice(n,2),this},this.getHandler=function(g){for(let n=0,I=w.length;n<I;n+=2){let o=w[n],M=w[n+1];if(o.global&&(o.lastIndex=0),o.test(g))return M}return null}}},pr=new Ks,Gt=class{constructor(A){this.manager=A!==void 0?A:pr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let D=this;return new Promise(function(t,C){D.load(A,t,e,C)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};Gt.DEFAULT_MATERIAL_NAME="__DEFAULT";var St={},gn=class extends Error{constructor(A,e){super(A),this.response=e}},ZC=class extends Gt{constructor(A){super(A)}load(A,e,D,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=Vt.get(A);if(C!==void 0)return this.manager.itemStart(A),setTimeout(()=>{e&&e(C),this.manager.itemEnd(A)},0),C;if(St[A]!==void 0){St[A].push({onLoad:e,onProgress:D,onError:t});return}St[A]=[],St[A].push({onLoad:e,onProgress:D,onError:t});let P=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),B=this.mimeType,s=this.responseType;fetch(P).then(w=>{if(w.status===200||w.status===0){if(w.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||w.body===void 0||w.body.getReader===void 0)return w;let g=St[A],n=w.body.getReader(),I=w.headers.get("X-File-Size")||w.headers.get("Content-Length"),o=I?parseInt(I):0,M=o!==0,E=0,a=new ReadableStream({start(r){j();function j(){n.read().then(({done:z,value:c})=>{if(z)r.close();else{E+=c.byteLength;let u=new ProgressEvent("progress",{lengthComputable:M,loaded:E,total:o});for(let v=0,O=g.length;v<O;v++){let h=g[v];h.onProgress&&h.onProgress(u)}r.enqueue(c),j()}},z=>{r.error(z)})}}});return new Response(a)}else throw new gn(`fetch for "${w.url}" responded with ${w.status}: ${w.statusText}`,w)}).then(w=>{switch(s){case"arraybuffer":return w.arrayBuffer();case"blob":return w.blob();case"document":return w.text().then(g=>new DOMParser().parseFromString(g,B));case"json":return w.json();default:if(B===void 0)return w.text();{let n=/charset="?([^;"\s]*)"?/i.exec(B),I=n&&n[1]?n[1].toLowerCase():void 0,o=new TextDecoder(I);return w.arrayBuffer().then(M=>o.decode(M))}}}).then(w=>{Vt.add(A,w);let g=St[A];delete St[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onLoad&&o.onLoad(w)}}).catch(w=>{let g=St[A];if(g===void 0)throw this.manager.itemError(A),w;delete St[A];for(let n=0,I=g.length;n<I;n++){let o=g[n];o.onError&&o.onError(w)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var Xs=class extends Gt{constructor(A){super(A)}load(A,e,D,t){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Vt.get(A);if(P!==void 0)return C.manager.itemStart(A),setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P;let B=YC("img");function s(){g(),Vt.add(A,this),e&&e(this),C.manager.itemEnd(A)}function w(n){g(),t&&t(n),C.manager.itemError(A),C.manager.itemEnd(A)}function g(){B.removeEventListener("load",s,!1),B.removeEventListener("error",w,!1)}return B.addEventListener("load",s,!1),B.addEventListener("error",w,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(B.crossOrigin=this.crossOrigin),C.manager.itemStart(A),B.src=A,B}};var PB=class extends Gt{constructor(A){super(A)}load(A,e,D,t){let C=new ED,P=new Xs(this.manager);return P.setCrossOrigin(this.crossOrigin),P.setPath(this.path),P.load(A,function(B){C.image=B,C.needsUpdate=!0,e!==void 0&&e(C)},D,t),C}},qi=class extends Xe{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new NA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},BB=class extends qi{constructor(A,e,D){super(A,D),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new NA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},Cn=new ie,Jo=new U,Ko=new U,sB=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new IA(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new SC,this._frameExtents=new IA(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,D=this.matrix;Jo.setFromMatrixPosition(A.matrixWorld),e.position.copy(Jo),Ko.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Ko),e.updateMatrixWorld(),Cn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cn),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(Cn)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},nn=class extends sB{constructor(){super(new nD(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let e=this.camera,D=Zi*2*A.angle*this.focus,t=this.mapSize.width/this.mapSize.height,C=A.distance||e.far;(D!==e.fov||t!==e.aspect||C!==e.far)&&(e.fov=D,e.aspect=t,e.far=C,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},wB=class extends qi{constructor(A,e,D=0,t=Math.PI/3,C=0,P=2){super(A,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=D,this.angle=t,this.penumbra=C,this.decay=P,this.map=null,this.shadow=new nn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},Xo=new ie,GP=new U,Pn=new U,In=class extends sB{constructor(){super(new nD(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new IA(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(A,e=0){let D=this.camera,t=this.matrix,C=A.distance||D.far;C!==D.far&&(D.far=C,D.updateProjectionMatrix()),GP.setFromMatrixPosition(A.matrixWorld),D.position.copy(GP),Pn.copy(D.position),Pn.add(this._cubeDirections[e]),D.up.copy(this._cubeUps[e]),D.lookAt(Pn),D.updateMatrixWorld(),t.makeTranslation(-GP.x,-GP.y,-GP.z),Xo.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xo)}},OD=class extends qi{constructor(A,e,D=0,t=2){super(A,e),this.isPointLight=!0,this.type="PointLight",this.distance=D,this.decay=t,this.shadow=new In}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,e){return super.copy(A,e),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},$t=class extends kP{constructor(A=-1,e=1,D=1,t=-1,C=.1,P=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=D,this.bottom=t,this.near=C,this.far=P,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,D,t,C,P){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=D,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),D=(this.right+this.left)/2,t=(this.top+this.bottom)/2,C=D-A,P=D+A,B=t+e,s=t-e;if(this.view!==null&&this.view.enabled){let w=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;C+=w*this.view.offsetX,P=C+w*this.view.width,B-=g*this.view.offsetY,s=B-g*this.view.height}this.projectionMatrix.makeOrthographic(C,P,B,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},on=class extends sB{constructor(){super(new $t(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends qi{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new on}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Ai=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let D=0,t=A.length;D<t;D++)e+=String.fromCharCode(A[D]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.slice(0,e+1)}static resolveURL(A,e){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(A)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:e+A)}};var gB=class extends Gt{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,D,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Vt.get(A);if(P!==void 0){if(C.manager.itemStart(A),P.then){P.then(w=>{e&&e(w),C.manager.itemEnd(A)}).catch(w=>{t&&t(w)});return}return setTimeout(function(){e&&e(P),C.manager.itemEnd(A)},0),P}let B={};B.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",B.headers=this.requestHeader;let s=fetch(A,B).then(function(w){return w.blob()}).then(function(w){return createImageBitmap(w,Object.assign(C.options,{colorSpaceConversion:"none"}))}).then(function(w){return Vt.add(A,w),e&&e(w),C.manager.itemEnd(A),w}).catch(function(w){t&&t(w),Vt.remove(A),C.manager.itemError(A),C.manager.itemEnd(A)});Vt.add(A,s),C.manager.itemStart(A)}};var Ws=class extends nD{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},$i=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Wo();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function Wo(){return performance.now()}var qs=class{constructor(A,e,D){this.binding=A,this.valueSize=D;let t,C,P;switch(e){case"quaternion":t=this._slerp,C=this._slerpAdditive,P=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(D*6),this._workIndex=5;break;case"string":case"bool":t=this._select,C=this._select,P=this._setAdditiveIdentityOther,this.buffer=new Array(D*5);break;default:t=this._lerp,C=this._lerpAdditive,P=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(D*5)}this._mixBufferRegion=t,this._mixBufferRegionAdditive=C,this._setIdentity=P,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let D=this.buffer,t=this.valueSize,C=A*t+t,P=this.cumulativeWeight;if(P===0){for(let B=0;B!==t;++B)D[C+B]=D[B];P=e}else{P+=e;let B=e/P;this._mixBufferRegion(D,C,0,B,t)}this.cumulativeWeight=P}accumulateAdditive(A){let e=this.buffer,D=this.valueSize,t=D*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,t,0,A,D),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,D=this.buffer,t=A*e+e,C=this.cumulativeWeight,P=this.cumulativeWeightAdditive,B=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,C<1){let s=e*this._origIndex;this._mixBufferRegion(D,t,s,1-C,e)}P>0&&this._mixBufferRegionAdditive(D,t,this._addIndex*e,1,e);for(let s=e,w=e+e;s!==w;++s)if(D[s]!==D[s+e]){B.setValue(D,t);break}}saveOriginalState(){let A=this.binding,e=this.buffer,D=this.valueSize,t=D*this._origIndex;A.getValue(e,t);for(let C=D,P=t;C!==P;++C)e[C]=e[t+C%D];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let D=A;D<e;D++)this.buffer[D]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let D=0;D<this.valueSize;D++)this.buffer[e+D]=this.buffer[A+D]}_select(A,e,D,t,C){if(t>=.5)for(let P=0;P!==C;++P)A[e+P]=A[D+P]}_slerp(A,e,D,t){ID.slerpFlat(A,e,A,e,A,D,t)}_slerpAdditive(A,e,D,t,C){let P=this._workIndex*C;ID.multiplyQuaternionsFlat(A,P,A,e,A,D),ID.slerpFlat(A,e,A,e,A,P,t)}_lerp(A,e,D,t,C){let P=1-t;for(let B=0;B!==C;++B){let s=e+B;A[s]=A[s]*P+A[D+B]*t}}_lerpAdditive(A,e,D,t,C){for(let P=0;P!==C;++P){let B=e+P;A[B]=A[B]+A[D+P]*t}}},Rn="\\[\\]\\.:\\/",Ha=new RegExp("["+Rn+"]","g"),pn="[^"+Rn+"]",Za="[^"+Rn.replace("\\.","")+"]",Ja=/((?:WC+[\/:])*)/.source.replace("WC",pn),Ka=/(WCOD+)?/.source.replace("WCOD",Za),Xa=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pn),Wa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pn),qa=new RegExp("^"+Ja+Ka+Xa+Wa+"$"),_a=["material","materials","bones","map"],rn=class{constructor(A,e,D){let t=D||Je.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,t)}getValue(A,e){this.bind();let D=this._targetGroup.nCachedObjects_,t=this._bindings[D];t!==void 0&&t.getValue(A,e)}setValue(A,e){let D=this._bindings;for(let t=this._targetGroup.nCachedObjects_,C=D.length;t!==C;++t)D[t].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,D=A.length;e!==D;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,D=A.length;e!==D;++e)A[e].unbind()}},Je=class i{constructor(A,e,D){this.path=e,this.parsedPath=D||i.parseTrackName(e),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,D){return A&&A.isAnimationObjectGroup?new i.Composite(A,e,D):new i(A,e,D)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Ha,"")}static parseTrackName(A){let e=qa.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let D={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},t=D.nodeName&&D.nodeName.lastIndexOf(".");if(t!==void 0&&t!==-1){let C=D.nodeName.substring(t+1);_a.indexOf(C)!==-1&&(D.nodeName=D.nodeName.substring(0,t),D.objectName=C)}if(D.propertyName===null||D.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return D}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let D=A.skeleton.getBoneByName(e);if(D!==void 0)return D}if(A.children){let D=function(C){for(let P=0;P<C.length;P++){let B=C[P];if(B.name===e||B.uuid===e)return B;let s=D(B.children);if(s)return s}return null},t=D(A.children);if(t)return t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)A[e++]=D[t]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let D=this.resolvedProperty;for(let t=0,C=D.length;t!==C;++t)D[t]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,D=e.objectName,t=e.propertyName,C=e.propertyIndex;if(A||(A=i.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(D){let w=e.objectIndex;switch(D){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let g=0;g<A.length;g++)if(A[g].name===w){w=g;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[D]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[D]}if(w!==void 0){if(A[w]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[w]}}let P=A[t];if(P===void 0){let w=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+w+"."+t+" but it wasn't found.",A);return}let B=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?B=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(B=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(C!==void 0){if(t==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[C]!==void 0&&(C=A.morphTargetDictionary[C])}s=this.BindingType.ArrayElement,this.resolvedProperty=P,this.propertyIndex=C}else P.fromArray!==void 0&&P.toArray!==void 0?(s=this.BindingType.HasFromToArray,this.resolvedProperty=P):Array.isArray(P)?(s=this.BindingType.EntireArray,this.resolvedProperty=P):this.propertyName=t;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][B]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=rn;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _s=class{constructor(A,e,D=null,t=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=D,this.blendMode=t;let C=e.tracks,P=C.length,B=new Array(P),s={endingStart:Ri,endingEnd:Ri};for(let w=0;w!==P;++w){let g=C[w].createInterpolant(null);B[w]=g,g.settings=s}this._interpolantSettings=s,this._interpolants=B,this._propertyBindings=new Array(P),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Tr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,D){if(A.fadeOut(e),this.fadeIn(e),D){let t=this._clip.duration,C=A._clip.duration,P=C/t,B=t/C;A.warp(1,P,e),this.warp(B,1,e)}return this}crossFadeTo(A,e,D){return A.crossFadeFrom(this,e,D)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,D){let t=this._mixer,C=t.time,P=this.timeScale,B=this._timeScaleInterpolant;B===null&&(B=t._lendControlInterpolant(),this._timeScaleInterpolant=B);let s=B.parameterPositions,w=B.sampleValues;return s[0]=C,s[1]=C+D,w[0]=A/P,w[1]=e/P,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,D,t){if(!this.enabled){this._updateWeight(A);return}let C=this._startTime;if(C!==null){let s=(A-C)*D;s<0||D===0?e=0:(this._startTime=null,e=D*s)}e*=this._updateTimeScale(A);let P=this._updateTime(e),B=this._updateWeight(A);if(B>0){let s=this._interpolants,w=this._propertyBindings;switch(this.blendMode){case jr:for(let g=0,n=s.length;g!==n;++g)s[g].evaluate(P),w[g].accumulateAdditive(B);break;case Xw:default:for(let g=0,n=s.length;g!==n;++g)s[g].evaluate(P),w[g].accumulate(t,B)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let D=this._weightInterpolant;if(D!==null){let t=D.evaluate(A)[0];e*=t,A>D.parameterPositions[1]&&(this.stopFading(),t===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let D=this._timeScaleInterpolant;if(D!==null){let t=D.evaluate(A)[0];e*=t,A>D.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,D=this.loop,t=this.time+A,C=this._loopCount,P=D===Qr;if(A===0)return C===-1?t:P&&(C&1)===1?e-t:t;if(D===zr){C===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(t>=e)t=e;else if(t<0)t=0;else{this.time=t;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(C===-1&&(A>=0?(C=0,this._setEndings(!0,this.repetitions===0,P)):this._setEndings(this.repetitions===0,!0,P)),t>=e||t<0){let B=Math.floor(t/e);t-=e*B,C+=Math.abs(B);let s=this.repetitions-C;if(s<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,t=A>0?e:0,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(s===1){let w=A<0;this._setEndings(w,!w,P)}else this._setEndings(!1,!1,P);this._loopCount=C,this.time=t,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:B})}}else this.time=t;if(P&&(C&1)===1)return e-t}return t}_setEndings(A,e,D){let t=this._interpolantSettings;D?(t.endingStart=pi,t.endingEnd=pi):(A?t.endingStart=this.zeroSlopeAtStart?pi:Ri:t.endingStart=xP,e?t.endingEnd=this.zeroSlopeAtEnd?pi:Ri:t.endingEnd=xP)}_scheduleFading(A,e,D){let t=this._mixer,C=t.time,P=this._weightInterpolant;P===null&&(P=t._lendControlInterpolant(),this._weightInterpolant=P);let B=P.parameterPositions,s=P.sampleValues;return B[0]=C,s[0]=e,B[1]=C+A,s[1]=D,this}},$a=new Float32Array(1),Qi=class extends ht{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let D=A._localRoot||this._root,t=A._clip.tracks,C=t.length,P=A._propertyBindings,B=A._interpolants,s=D.uuid,w=this._bindingsByRootAndName,g=w[s];g===void 0&&(g={},w[s]=g);for(let n=0;n!==C;++n){let I=t[n],o=I.name,M=g[o];if(M!==void 0)++M.referenceCount,P[n]=M;else{if(M=P[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,s,o));continue}let E=e&&e._propertyBindings[n].binding.parsedPath;M=new qs(Je.create(D,o,E),I.ValueTypeName,I.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,s,o),P[n]=M}B[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let D=(A._localRoot||this._root).uuid,t=A._clip.uuid,C=this._actionsByClip[t];this._bindAction(A,C&&C.knownActions[0]),this._addInactiveAction(A,t,D)}let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];C.useCount++===0&&(this._lendBinding(C),C.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];--C.useCount===0&&(C.restoreOriginalState(),this._takeBackBinding(C))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,D){let t=this._actions,C=this._actionsByClip,P=C[e];if(P===void 0)P={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,C[e]=P;else{let B=P.knownActions;A._byClipCacheIndex=B.length,B.push(A)}A._cacheIndex=t.length,t.push(A),P.actionByRoot[D]=A}_removeInactiveAction(A){let e=this._actions,D=e[e.length-1],t=A._cacheIndex;D._cacheIndex=t,e[t]=D,e.pop(),A._cacheIndex=null;let C=A._clip.uuid,P=this._actionsByClip,B=P[C],s=B.knownActions,w=s[s.length-1],g=A._byClipCacheIndex;w._byClipCacheIndex=g,s[g]=w,s.pop(),A._byClipCacheIndex=null;let n=B.actionByRoot,I=(A._localRoot||this._root).uuid;delete n[I],s.length===0&&delete P[C],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let D=0,t=e.length;D!==t;++D){let C=e[D];--C.referenceCount===0&&this._removeInactiveBinding(C)}}_lendAction(A){let e=this._actions,D=A._cacheIndex,t=this._nActiveActions++,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_takeBackAction(A){let e=this._actions,D=A._cacheIndex,t=--this._nActiveActions,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_addInactiveBinding(A,e,D){let t=this._bindingsByRootAndName,C=this._bindings,P=t[e];P===void 0&&(P={},t[e]=P),P[D]=A,A._cacheIndex=C.length,C.push(A)}_removeInactiveBinding(A){let e=this._bindings,D=A.binding,t=D.rootNode.uuid,C=D.path,P=this._bindingsByRootAndName,B=P[t],s=e[e.length-1],w=A._cacheIndex;s._cacheIndex=w,e[w]=s,e.pop(),delete B[C],Object.keys(B).length===0&&delete P[t]}_lendBinding(A){let e=this._bindings,D=A._cacheIndex,t=this._nActiveBindings++,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_takeBackBinding(A){let e=this._bindings,D=A._cacheIndex,t=--this._nActiveBindings,C=e[t];A._cacheIndex=t,e[t]=A,C._cacheIndex=D,e[D]=C}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,D=A[e];return D===void 0&&(D=new iB(new Float32Array(2),new Float32Array(2),1,$a),D.__cacheIndex=e,A[e]=D),D}_takeBackControlInterpolant(A){let e=this._controlInterpolants,D=A.__cacheIndex,t=--this._nActiveControlInterpolants,C=e[t];A.__cacheIndex=t,e[t]=A,C.__cacheIndex=D,e[D]=C}clipAction(A,e,D){let t=e||this._root,C=t.uuid,P=typeof A=="string"?Ut.findByName(t,A):A,B=P!==null?P.uuid:A,s=this._actionsByClip[B],w=null;if(D===void 0&&(P!==null?D=P.blendMode:D=Xw),s!==void 0){let n=s.actionByRoot[C];if(n!==void 0&&n.blendMode===D)return n;w=s.knownActions[0],P===null&&(P=w._clip)}if(P===null)return null;let g=new _s(this,P,e,D);return this._bindAction(g,w),this._addInactiveAction(g,B,C),g}existingAction(A,e){let D=e||this._root,t=D.uuid,C=typeof A=="string"?Ut.findByName(D,A):A,P=C?C.uuid:A,B=this._actionsByClip[P];return B!==void 0&&B.actionByRoot[t]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let D=e-1;D>=0;--D)A[D].stop();return this}update(A){A*=this.timeScale;let e=this._actions,D=this._nActiveActions,t=this.time+=A,C=Math.sign(A),P=this._accuIndex^=1;for(let w=0;w!==D;++w)e[w]._update(t,A,C,P);let B=this._bindings,s=this._nActiveBindings;for(let w=0;w!==s;++w)B[w].apply(P);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,D=A.uuid,t=this._actionsByClip,C=t[D];if(C!==void 0){let P=C.knownActions;for(let B=0,s=P.length;B!==s;++B){let w=P[B];this._deactivateAction(w);let g=w._cacheIndex,n=e[e.length-1];w._cacheIndex=null,w._byClipCacheIndex=null,n._cacheIndex=g,e[g]=n,e.pop(),this._removeInactiveBindingsForAction(w)}delete t[D]}}uncacheRoot(A){let e=A.uuid,D=this._actionsByClip;for(let P in D){let B=D[P].actionByRoot,s=B[e];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let t=this._bindingsByRootAndName,C=t[e];if(C!==void 0)for(let P in C){let B=C[P];B.restoreOriginalState(),this._removeInactiveBinding(B)}}uncacheAction(A,e){let D=this.existingAction(A,e);D!==null&&(this._deactivateAction(D),this._removeInactiveAction(D))}};var qo=new ie,nB=class{constructor(A,e,D=0,t=1/0){this.ray=new Mi(A,e),this.near=D,this.far=t,this.camera=null,this.layers=new bC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,e){this.ray.set(A,e)}setFromCamera(A,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(A){return qo.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qo),this}intersectObject(A,e=!0,D=[]){return Mn(A,this,D,e),D.sort(_o),D}intersectObjects(A,e=!0,D=[]){for(let t=0,C=A.length;t<C;t++)Mn(A[t],this,D,e);return D.sort(_o),D}};function _o(i,A){return i.distance-A.distance}function Mn(i,A,e,D){let t=!0;if(i.layers.test(A.layers)&&i.raycast(A,e)===!1&&(t=!1),t===!0&&D===!0){let C=i.children;for(let P=0,B=C.length;P<B;P++)Mn(C[P],A,e,!0)}}function Fn(i,A,e,D){let t=Ac(D);switch(e){case un:return i*A;case On:return i*A;case hn:return i*A*2;case zw:return i*A/t.components*t.byteLength;case Tw:return i*A/t.components*t.byteLength;case fn:return i*A*2/t.components*t.byteLength;case Qw:return i*A*2/t.components*t.byteLength;case dn:return i*A*3/t.components*t.byteLength;case YD:return i*A*4/t.components*t.byteLength;case jw:return i*A*4/t.components*t.byteLength;case aB:case cB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case EB:case zB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case vw:case dw:return Math.max(i,16)*Math.max(A,8)/4;case lw:case uw:return Math.max(i,8)*Math.max(A,8)/2;case Ow:case hw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case fw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Uw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Gw:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case mw:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case Lw:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case Nw:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case yw:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case xw:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case Yw:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case bw:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case Rw:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case pw:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case Fw:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case Sw:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case kw:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case TB:case Vw:case Hw:return Math.ceil(i/4)*Math.ceil(A/4)*16;case Un:case Zw:return Math.ceil(i/4)*Math.ceil(A/4)*8;case Jw:case Kw:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ac(i){switch(i){case it:case jn:return{byteLength:1,components:1};case XC:case ln:case hD:return{byteLength:2,components:1};case cw:case Ew:return{byteLength:2,components:4};case ji:case aw:case Ct:return{byteLength:4,components:1};case vn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function gM(){let i=null,A=!1,e=null,D=null;function t(C,P){e(C,P),D=i.requestAnimationFrame(t)}return{start:function(){A!==!0&&e!==null&&(D=i.requestAnimationFrame(t),A=!0)},stop:function(){i.cancelAnimationFrame(D),A=!1},setAnimationLoop:function(C){e=C},setContext:function(C){i=C}}}function tc(i){let A=new WeakMap;function e(B,s){let w=B.array,g=B.usage,n=w.byteLength,I=i.createBuffer();i.bindBuffer(s,I),i.bufferData(s,w,g),B.onUploadCallback();let o;if(w instanceof Float32Array)o=i.FLOAT;else if(w instanceof Uint16Array)B.isFloat16BufferAttribute?o=i.HALF_FLOAT:o=i.UNSIGNED_SHORT;else if(w instanceof Int16Array)o=i.SHORT;else if(w instanceof Uint32Array)o=i.UNSIGNED_INT;else if(w instanceof Int32Array)o=i.INT;else if(w instanceof Int8Array)o=i.BYTE;else if(w instanceof Uint8Array)o=i.UNSIGNED_BYTE;else if(w instanceof Uint8ClampedArray)o=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+w);return{buffer:I,type:o,bytesPerElement:w.BYTES_PER_ELEMENT,version:B.version,size:n}}function D(B,s,w){let g=s.array,n=s.updateRanges;if(i.bindBuffer(w,B),n.length===0)i.bufferSubData(w,0,g);else{n.sort((o,M)=>o.start-M.start);let I=0;for(let o=1;o<n.length;o++){let M=n[I],E=n[o];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++I,n[I]=E)}n.length=I+1;for(let o=0,M=n.length;o<M;o++){let E=n[o];i.bufferSubData(w,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}s.clearUpdateRanges()}s.onUploadCallback()}function t(B){return B.isInterleavedBufferAttribute&&(B=B.data),A.get(B)}function C(B){B.isInterleavedBufferAttribute&&(B=B.data);let s=A.get(B);s&&(i.deleteBuffer(s.buffer),A.delete(B))}function P(B,s){if(B.isInterleavedBufferAttribute&&(B=B.data),B.isGLBufferAttribute){let g=A.get(B);(!g||g.version<B.version)&&A.set(B,{buffer:B.buffer,type:B.type,bytesPerElement:B.elementSize,version:B.version});return}let w=A.get(B);if(w===void 0)A.set(B,e(B,s));else if(w.version<B.version){if(w.size!==B.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");D(w.buffer,B,s),w.version=B.version}}return{get:t,remove:C,update:P}}var ic=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cc=`#ifdef USE_ALPHAHASH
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
#endif`,Pc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gc=`#ifdef USE_AOMAP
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
#endif`,nc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ic=`#ifdef USE_BATCHING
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
#endif`,oc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ac=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cc=`#ifdef USE_IRIDESCENCE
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
#endif`,Ec=`#ifdef USE_BUMPMAP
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
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Oc=`#define PI 3.141592653589793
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
} // validated`,hc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fc=`vec3 transformedNormal = objectNormal;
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
#endif`,Uc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nc="gl_FragColor = linearToOutputTexel( gl_FragColor );",yc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xc=`#ifdef USE_ENVMAP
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
#endif`,Yc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bc=`#ifdef USE_ENVMAP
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
#endif`,Rc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pc=`#ifdef USE_ENVMAP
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
#endif`,Fc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hc=`#ifdef USE_GRADIENTMAP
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
}`,Zc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xc=`uniform bool receiveShadow;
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
#endif`,Wc=`#ifdef USE_ENVMAP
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
#endif`,qc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_c=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$c=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eE=`PhysicalMaterial material;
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
#endif`,DE=`struct PhysicalMaterial {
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
}`,tE=`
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
#endif`,iE=`#if defined( RE_IndirectDiffuse )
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
#endif`,CE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,PE=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BE=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oE=`#if defined( USE_POINTS_UV )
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
#endif`,rE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ME=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zE=`#ifdef USE_MORPHTARGETS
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
#endif`,TE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dE=`#ifdef USE_NORMALMAP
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
#endif`,OE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,LE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SE=`float getShadowMask() {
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
}`,kE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,VE=`#ifdef USE_SKINNING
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
#endif`,HE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZE=`#ifdef USE_SKINNING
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
#endif`,JE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,KE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qE=`#ifdef USE_TRANSMISSION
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
#endif`,_E=`#ifdef USE_TRANSMISSION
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
#endif`,$E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Az=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ez=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dz=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tz=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iz=`uniform sampler2D t2D;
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
}`,sz=`uniform samplerCube tCube;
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
}`,gz=`#if DEPTH_PACKING == 3200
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
}`,nz=`#define DISTANCE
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
}`,Iz=`#define DISTANCE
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
}`,oz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rz=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mz=`uniform float scale;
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
}`,az=`uniform vec3 diffuse;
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
}`,cz=`#include <common>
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
}`,Ez=`uniform vec3 diffuse;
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
}`,zz=`#define LAMBERT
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
}`,Tz=`#define LAMBERT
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
}`,Qz=`#define MATCAP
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
}`,jz=`#define MATCAP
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
}`,lz=`#define NORMAL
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
}`,vz=`#define NORMAL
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
}`,uz=`#define PHONG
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
}`,Oz=`#define STANDARD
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
}`,hz=`#define STANDARD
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
}`,fz=`#define TOON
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
}`,Uz=`#define TOON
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
}`,Gz=`uniform float size;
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
}`,Lz=`#include <common>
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
}`,yz=`uniform float rotation;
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
}`,xz=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:ic,alphahash_pars_fragment:Cc,alphamap_fragment:Pc,alphamap_pars_fragment:Bc,alphatest_fragment:sc,alphatest_pars_fragment:wc,aomap_fragment:gc,aomap_pars_fragment:nc,batching_pars_vertex:Ic,batching_vertex:oc,begin_vertex:rc,beginnormal_vertex:Mc,bsdfs:ac,iridescence_fragment:cc,bumpmap_pars_fragment:Ec,clipping_planes_fragment:zc,clipping_planes_pars_fragment:Tc,clipping_planes_pars_vertex:Qc,clipping_planes_vertex:jc,color_fragment:lc,color_pars_fragment:vc,color_pars_vertex:uc,color_vertex:dc,common:Oc,cube_uv_reflection_fragment:hc,defaultnormal_vertex:fc,displacementmap_pars_vertex:Uc,displacementmap_vertex:Gc,emissivemap_fragment:mc,emissivemap_pars_fragment:Lc,colorspace_fragment:Nc,colorspace_pars_fragment:yc,envmap_fragment:xc,envmap_common_pars_fragment:Yc,envmap_pars_fragment:bc,envmap_pars_vertex:Rc,envmap_physical_pars_fragment:Wc,envmap_vertex:pc,fog_vertex:Fc,fog_pars_vertex:Sc,fog_fragment:kc,fog_pars_fragment:Vc,gradientmap_pars_fragment:Hc,lightmap_pars_fragment:Zc,lights_lambert_fragment:Jc,lights_lambert_pars_fragment:Kc,lights_pars_begin:Xc,lights_toon_fragment:qc,lights_toon_pars_fragment:_c,lights_phong_fragment:$c,lights_phong_pars_fragment:AE,lights_physical_fragment:eE,lights_physical_pars_fragment:DE,lights_fragment_begin:tE,lights_fragment_maps:iE,lights_fragment_end:CE,logdepthbuf_fragment:PE,logdepthbuf_pars_fragment:BE,logdepthbuf_pars_vertex:sE,logdepthbuf_vertex:wE,map_fragment:gE,map_pars_fragment:nE,map_particle_fragment:IE,map_particle_pars_fragment:oE,metalnessmap_fragment:rE,metalnessmap_pars_fragment:ME,morphinstance_vertex:aE,morphcolor_vertex:cE,morphnormal_vertex:EE,morphtarget_pars_vertex:zE,morphtarget_vertex:TE,normal_fragment_begin:QE,normal_fragment_maps:jE,normal_pars_fragment:lE,normal_pars_vertex:vE,normal_vertex:uE,normalmap_pars_fragment:dE,clearcoat_normal_fragment_begin:OE,clearcoat_normal_fragment_maps:hE,clearcoat_pars_fragment:fE,iridescence_pars_fragment:UE,opaque_fragment:GE,packing:mE,premultiplied_alpha_fragment:LE,project_vertex:NE,dithering_fragment:yE,dithering_pars_fragment:xE,roughnessmap_fragment:YE,roughnessmap_pars_fragment:bE,shadowmap_pars_fragment:RE,shadowmap_pars_vertex:pE,shadowmap_vertex:FE,shadowmask_pars_fragment:SE,skinbase_vertex:kE,skinning_pars_vertex:VE,skinning_vertex:HE,skinnormal_vertex:ZE,specularmap_fragment:JE,specularmap_pars_fragment:KE,tonemapping_fragment:XE,tonemapping_pars_fragment:WE,transmission_fragment:qE,transmission_pars_fragment:_E,uv_pars_fragment:$E,uv_pars_vertex:Az,uv_vertex:ez,worldpos_vertex:Dz,background_vert:tz,background_frag:iz,backgroundCube_vert:Cz,backgroundCube_frag:Pz,cube_vert:Bz,cube_frag:sz,depth_vert:wz,depth_frag:gz,distanceRGBA_vert:nz,distanceRGBA_frag:Iz,equirect_vert:oz,equirect_frag:rz,linedashed_vert:Mz,linedashed_frag:az,meshbasic_vert:cz,meshbasic_frag:Ez,meshlambert_vert:zz,meshlambert_frag:Tz,meshmatcap_vert:Qz,meshmatcap_frag:jz,meshnormal_vert:lz,meshnormal_frag:vz,meshphong_vert:uz,meshphong_frag:dz,meshphysical_vert:Oz,meshphysical_frag:hz,meshtoon_vert:fz,meshtoon_frag:Uz,points_vert:Gz,points_frag:mz,shadow_vert:Lz,shadow_frag:Nz,sprite_vert:yz,sprite_frag:xz},YA={common:{diffuse:{value:new NA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new IA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new NA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new NA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new NA(16777215)},opacity:{value:1},center:{value:new IA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Lt={basic:{uniforms:LD([YA.common,YA.specularmap,YA.envmap,YA.aomap,YA.lightmap,YA.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:LD([YA.common,YA.specularmap,YA.envmap,YA.aomap,YA.lightmap,YA.emissivemap,YA.bumpmap,YA.normalmap,YA.displacementmap,YA.fog,YA.lights,{emissive:{value:new NA(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:LD([YA.common,YA.specularmap,YA.envmap,YA.aomap,YA.lightmap,YA.emissivemap,YA.bumpmap,YA.normalmap,YA.displacementmap,YA.fog,YA.lights,{emissive:{value:new NA(0)},specular:{value:new NA(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:LD([YA.common,YA.envmap,YA.aomap,YA.lightmap,YA.emissivemap,YA.bumpmap,YA.normalmap,YA.displacementmap,YA.roughnessmap,YA.metalnessmap,YA.fog,YA.lights,{emissive:{value:new NA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:LD([YA.common,YA.aomap,YA.lightmap,YA.emissivemap,YA.bumpmap,YA.normalmap,YA.displacementmap,YA.gradientmap,YA.fog,YA.lights,{emissive:{value:new NA(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:LD([YA.common,YA.bumpmap,YA.normalmap,YA.displacementmap,YA.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:LD([YA.points,YA.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:LD([YA.common,YA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:LD([YA.common,YA.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:LD([YA.common,YA.bumpmap,YA.normalmap,YA.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:LD([YA.sprite,YA.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:LD([YA.common,YA.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:LD([YA.lights,YA.fog,{color:{value:new NA(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Lt.physical={uniforms:LD([Lt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new IA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new NA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new IA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new NA(0)},specularColor:{value:new NA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new IA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var qw={r:0,b:0,g:0},PC=new zt,Yz=new ie;function bz(i,A,e,D,t,C,P){let B=new NA(0),s=C===!0?0:1,w,g,n=null,I=0,o=null;function M(z){let c=z.isScene===!0?z.background:null;return c&&c.isTexture&&(c=(z.backgroundBlurriness>0?e:A).get(c)),c}function E(z){let c=!1,u=M(z);u===null?r(B,s):u&&u.isColor&&(r(u,1),c=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?D.buffers.color.setClear(0,0,0,1,P):v==="alpha-blend"&&D.buffers.color.setClear(0,0,0,0,P),(i.autoClear||c)&&(D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function a(z,c){let u=M(c);u&&(u.isCubeTexture||u.mapping===MB)?(g===void 0&&(g=new Y(new ze(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:CC(Lt.backgroundCube.uniforms),vertexShader:Lt.backgroundCube.vertexShader,fragmentShader:Lt.backgroundCube.fragmentShader,side:lD,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(v,O,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),t.update(g)),PC.copy(c.backgroundRotation),PC.x*=-1,PC.y*=-1,PC.z*=-1,u.isCubeTexture&&u.isRenderTargetTexture===!1&&(PC.y*=-1,PC.z*=-1),g.material.uniforms.envMap.value=u,g.material.uniforms.flipEnvMap.value=u.isCubeTexture&&u.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=c.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Yz.makeRotationFromEuler(PC)),g.material.toneMapped=fe.getTransfer(u.colorSpace)!==pe,(n!==u||I!==u.version||o!==i.toneMapping)&&(g.material.needsUpdate=!0,n=u,I=u.version,o=i.toneMapping),g.layers.enableAll(),z.unshift(g,g.geometry,g.material,0,0,null)):u&&u.isTexture&&(w===void 0&&(w=new Y(new KA(2,2),new Ke({name:"BackgroundMaterial",uniforms:CC(Lt.background.uniforms),vertexShader:Lt.background.vertexShader,fragmentShader:Lt.background.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1})),w.geometry.deleteAttribute("normal"),Object.defineProperty(w.material,"map",{get:function(){return this.uniforms.t2D.value}}),t.update(w)),w.material.uniforms.t2D.value=u,w.material.uniforms.backgroundIntensity.value=c.backgroundIntensity,w.material.toneMapped=fe.getTransfer(u.colorSpace)!==pe,u.matrixAutoUpdate===!0&&u.updateMatrix(),w.material.uniforms.uvTransform.value.copy(u.matrix),(n!==u||I!==u.version||o!==i.toneMapping)&&(w.material.needsUpdate=!0,n=u,I=u.version,o=i.toneMapping),w.layers.enableAll(),z.unshift(w,w.geometry,w.material,0,0,null))}function r(z,c){z.getRGB(qw,Yn(i)),D.buffers.color.setClear(qw.r,qw.g,qw.b,c,P)}function j(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),w!==void 0&&(w.geometry.dispose(),w.material.dispose())}return{getClearColor:function(){return B},setClearColor:function(z,c=1){B.set(z),s=c,r(B,s)},getClearAlpha:function(){return s},setClearAlpha:function(z){s=z,r(B,s)},render:E,addToRenderList:a,dispose:j}}function Rz(i,A){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),D={},t=I(null),C=t,P=!1;function B(T,G,N,p,K){let $=!1,q=n(p,N,G);C!==q&&(C=q,w(C.object)),$=o(T,p,N,K),$&&M(T,p,N,K),K!==null&&A.update(K,i.ELEMENT_ARRAY_BUFFER),($||P)&&(P=!1,c(T,G,N,p),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(K).buffer))}function s(){return i.createVertexArray()}function w(T){return i.bindVertexArray(T)}function g(T){return i.deleteVertexArray(T)}function n(T,G,N){let p=N.wireframe===!0,K=D[T.id];K===void 0&&(K={},D[T.id]=K);let $=K[G.id];$===void 0&&($={},K[G.id]=$);let q=$[p];return q===void 0&&(q=I(s()),$[p]=q),q}function I(T){let G=[],N=[],p=[];for(let K=0;K<e;K++)G[K]=0,N[K]=0,p[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:p,object:T,attributes:{},index:null}}function o(T,G,N,p){let K=C.attributes,$=G.attributes,q=0,tA=N.getAttributes();for(let _ in tA)if(tA[_].location>=0){let dA=K[_],pA=$[_];if(pA===void 0&&(_==="instanceMatrix"&&T.instanceMatrix&&(pA=T.instanceMatrix),_==="instanceColor"&&T.instanceColor&&(pA=T.instanceColor)),dA===void 0||dA.attribute!==pA||pA&&dA.data!==pA.data)return!0;q++}return C.attributesNum!==q||C.index!==p}function M(T,G,N,p){let K={},$=G.attributes,q=0,tA=N.getAttributes();for(let _ in tA)if(tA[_].location>=0){let dA=$[_];dA===void 0&&(_==="instanceMatrix"&&T.instanceMatrix&&(dA=T.instanceMatrix),_==="instanceColor"&&T.instanceColor&&(dA=T.instanceColor));let pA={};pA.attribute=dA,dA&&dA.data&&(pA.data=dA.data),K[_]=pA,q++}C.attributes=K,C.attributesNum=q,C.index=p}function E(){let T=C.newAttributes;for(let G=0,N=T.length;G<N;G++)T[G]=0}function a(T){r(T,0)}function r(T,G){let N=C.newAttributes,p=C.enabledAttributes,K=C.attributeDivisors;N[T]=1,p[T]===0&&(i.enableVertexAttribArray(T),p[T]=1),K[T]!==G&&(i.vertexAttribDivisor(T,G),K[T]=G)}function j(){let T=C.newAttributes,G=C.enabledAttributes;for(let N=0,p=G.length;N<p;N++)G[N]!==T[N]&&(i.disableVertexAttribArray(N),G[N]=0)}function z(T,G,N,p,K,$,q){q===!0?i.vertexAttribIPointer(T,G,N,K,$):i.vertexAttribPointer(T,G,N,p,K,$)}function c(T,G,N,p){E();let K=p.attributes,$=N.getAttributes(),q=G.defaultAttributeValues;for(let tA in $){let _=$[tA];if(_.location>=0){let gA=K[tA];if(gA===void 0&&(tA==="instanceMatrix"&&T.instanceMatrix&&(gA=T.instanceMatrix),tA==="instanceColor"&&T.instanceColor&&(gA=T.instanceColor)),gA!==void 0){let dA=gA.normalized,pA=gA.itemSize,ee=A.get(gA);if(ee===void 0)continue;let jA=ee.buffer,AA=ee.type,nA=ee.bytesPerElement,UA=AA===i.INT||AA===i.UNSIGNED_INT||gA.gpuType===aw;if(gA.isInterleavedBufferAttribute){let OA=gA.data,xA=OA.stride,De=gA.offset;if(OA.isInstancedInterleavedBuffer){for(let ZA=0;ZA<_.locationSize;ZA++)r(_.location+ZA,OA.meshPerAttribute);T.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=OA.meshPerAttribute*OA.count)}else for(let ZA=0;ZA<_.locationSize;ZA++)a(_.location+ZA);i.bindBuffer(i.ARRAY_BUFFER,jA);for(let ZA=0;ZA<_.locationSize;ZA++)z(_.location+ZA,pA/_.locationSize,AA,dA,xA*nA,(De+pA/_.locationSize*ZA)*nA,UA)}else{if(gA.isInstancedBufferAttribute){for(let OA=0;OA<_.locationSize;OA++)r(_.location+OA,gA.meshPerAttribute);T.isInstancedMesh!==!0&&p._maxInstanceCount===void 0&&(p._maxInstanceCount=gA.meshPerAttribute*gA.count)}else for(let OA=0;OA<_.locationSize;OA++)a(_.location+OA);i.bindBuffer(i.ARRAY_BUFFER,jA);for(let OA=0;OA<_.locationSize;OA++)z(_.location+OA,pA/_.locationSize,AA,dA,pA*nA,pA/_.locationSize*OA*nA,UA)}}else if(q!==void 0){let dA=q[tA];if(dA!==void 0)switch(dA.length){case 2:i.vertexAttrib2fv(_.location,dA);break;case 3:i.vertexAttrib3fv(_.location,dA);break;case 4:i.vertexAttrib4fv(_.location,dA);break;default:i.vertexAttrib1fv(_.location,dA)}}}}j()}function u(){h();for(let T in D){let G=D[T];for(let N in G){let p=G[N];for(let K in p)g(p[K].object),delete p[K];delete G[N]}delete D[T]}}function v(T){if(D[T.id]===void 0)return;let G=D[T.id];for(let N in G){let p=G[N];for(let K in p)g(p[K].object),delete p[K];delete G[N]}delete D[T.id]}function O(T){for(let G in D){let N=D[G];if(N[T.id]===void 0)continue;let p=N[T.id];for(let K in p)g(p[K].object),delete p[K];delete N[T.id]}}function h(){Q(),P=!0,C!==t&&(C=t,w(C.object))}function Q(){t.geometry=null,t.program=null,t.wireframe=!1}return{setup:B,reset:h,resetDefaultState:Q,dispose:u,releaseStatesOfGeometry:v,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:a,disableUnusedAttributes:j}}function pz(i,A,e){let D;function t(w){D=w}function C(w,g){i.drawArrays(D,w,g),e.update(g,D,1)}function P(w,g,n){n!==0&&(i.drawArraysInstanced(D,w,g,n),e.update(g,D,n))}function B(w,g,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(D,w,0,g,0,n);let o=0;for(let M=0;M<n;M++)o+=g[M];e.update(o,D,1)}function s(w,g,n,I){if(n===0)return;let o=A.get("WEBGL_multi_draw");if(o===null)for(let M=0;M<w.length;M++)P(w[M],g[M],I[M]);else{o.multiDrawArraysInstancedWEBGL(D,w,0,g,0,I,0,n);let M=0;for(let E=0;E<n;E++)M+=g[E]*I[E];e.update(M,D,1)}}this.setMode=t,this.render=C,this.renderInstances=P,this.renderMultiDraw=B,this.renderMultiDrawInstances=s}function Fz(i,A,e,D){let t;function C(){if(t!==void 0)return t;if(A.has("EXT_texture_filter_anisotropic")===!0){let O=A.get("EXT_texture_filter_anisotropic");t=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else t=0;return t}function P(O){return!(O!==YD&&D.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function B(O){let h=O===hD&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(O!==it&&D.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ct&&!h)}function s(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=e.precision!==void 0?e.precision:"highp",g=s(w);g!==w&&(console.warn("THREE.WebGLRenderer:",w,"not supported, using",g,"instead."),w=g);let n=e.logarithmicDepthBuffer===!0,I=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),o=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),a=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),j=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),c=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),u=M>0,v=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:C,getMaxPrecision:s,textureFormatReadable:P,textureTypeReadable:B,precision:w,logarithmicDepthBuffer:n,reverseDepthBuffer:I,maxTextures:o,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:a,maxAttributes:r,maxVertexUniforms:j,maxVaryings:z,maxFragmentUniforms:c,vertexTextures:u,maxSamples:v}}function Sz(i){let A=this,e=null,D=0,t=!1,C=!1,P=new ut,B=new Ee,s={value:null,needsUpdate:!1};this.uniform=s,this.numPlanes=0,this.numIntersection=0,this.init=function(n,I){let o=n.length!==0||I||D!==0||t;return t=I,D=n.length,o},this.beginShadows=function(){C=!0,g(null)},this.endShadows=function(){C=!1},this.setGlobalState=function(n,I){e=g(n,I,0)},this.setState=function(n,I,o){let M=n.clippingPlanes,E=n.clipIntersection,a=n.clipShadows,r=i.get(n);if(!t||M===null||M.length===0||C&&!a)C?g(null):w();else{let j=C?0:D,z=j*4,c=r.clippingState||null;s.value=c,c=g(M,I,z,o);for(let u=0;u!==z;++u)c[u]=e[u];r.clippingState=c,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=j}};function w(){s.value!==e&&(s.value=e,s.needsUpdate=D>0),A.numPlanes=D,A.numIntersection=0}function g(n,I,o,M){let E=n!==null?n.length:0,a=null;if(E!==0){if(a=s.value,M!==!0||a===null){let r=o+E*4,j=I.matrixWorldInverse;B.getNormalMatrix(j),(a===null||a.length<r)&&(a=new Float32Array(r));for(let z=0,c=o;z!==E;++z,c+=4)P.copy(n[z]).applyMatrix4(j,B),P.normal.toArray(a,c),a[c+3]=P.constant}s.value=a,s.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,a}}function kz(i){let A=new WeakMap;function e(P,B){return B===ow?P.mapping=eC:B===rw&&(P.mapping=DC),P}function D(P){if(P&&P.isTexture){let B=P.mapping;if(B===ow||B===rw)if(A.has(P)){let s=A.get(P).texture;return e(s,P.mapping)}else{let s=P.image;if(s&&s.height>0){let w=new ms(s.height);return w.fromEquirectangularTexture(i,P),A.set(P,w),P.addEventListener("dispose",t),e(w.texture,P.mapping)}else return null}}return P}function t(P){let B=P.target;B.removeEventListener("dispose",t);let s=A.get(B);s!==void 0&&(A.delete(B),s.dispose())}function C(){A=new WeakMap}return{get:D,dispose:C}}var _C=4,Fr=[.125,.215,.35,.446,.526,.582],wC=20,Sn=new $t,Sr=new NA,kn=null,Vn=0,Hn=0,Zn=!1,sC=(1+Math.sqrt(5))/2,qC=1/sC,kr=[new U(-sC,qC,0),new U(sC,qC,0),new U(-qC,0,sC),new U(qC,0,sC),new U(0,sC,-qC),new U(0,sC,qC),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],AP=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,D=.1,t=100){kn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),Hn=this._renderer.getActiveMipmapLevel(),Zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let C=this._allocateTargets();return C.depthBuffer=!0,this._sceneToCubeUV(A,D,t,C),e>0&&this._blur(C,0,0,e),this._applyPMREM(C),this._cleanup(C),C}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(kn,Vn,Hn),this._renderer.xr.enabled=Zn,A.scissorTest=!1,_w(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===eC||A.mapping===DC?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),kn=this._renderer.getRenderTarget(),Vn=this._renderer.getActiveCubeFace(),Hn=this._renderer.getActiveMipmapLevel(),Zn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let D=e||this._allocateTargets();return this._textureToCubeUV(A,D),this._applyPMREM(D),this._cleanup(D),D}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,D={magFilter:xD,minFilter:xD,generateMipmaps:!1,type:hD,format:YD,colorSpace:uD,depthBuffer:!1},t=Vr(A,e,D);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vr(A,e,D);let{_lodMax:C}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vz(C)),this._blurMaterial=Hz(C,A,e)}return t}_compileMaterial(A){let e=new Y(this._lodPlanes[0],A);this._renderer.compile(e,Sn)}_sceneToCubeUV(A,e,D,t){let B=new nD(90,1,e,D),s=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],g=this._renderer,n=g.autoClear,I=g.toneMapping;g.getClearColor(Sr),g.toneMapping=ei,g.autoClear=!1;let o=new PD({name:"PMREM.Background",side:lD,depthWrite:!1,depthTest:!1}),M=new Y(new ze,o),E=!1,a=A.background;a?a.isColor&&(o.color.copy(a),A.background=null,E=!0):(o.color.copy(Sr),E=!0);for(let r=0;r<6;r++){let j=r%3;j===0?(B.up.set(0,s[r],0),B.lookAt(w[r],0,0)):j===1?(B.up.set(0,0,s[r]),B.lookAt(0,w[r],0)):(B.up.set(0,s[r],0),B.lookAt(0,0,w[r]));let z=this._cubeSize;_w(t,j*z,r>2?z:0,z,z),g.setRenderTarget(t),E&&g.render(M,B),g.render(A,B)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=I,g.autoClear=n,A.background=a}_textureToCubeUV(A,e){let D=this._renderer,t=A.mapping===eC||A.mapping===DC;t?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zr()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hr());let C=t?this._cubemapMaterial:this._equirectMaterial,P=new Y(this._lodPlanes[0],C),B=C.uniforms;B.envMap.value=A;let s=this._cubeSize;_w(e,0,0,3*s,2*s),D.setRenderTarget(e),D.render(P,Sn)}_applyPMREM(A){let e=this._renderer,D=e.autoClear;e.autoClear=!1;let t=this._lodPlanes.length;for(let C=1;C<t;C++){let P=Math.sqrt(this._sigmas[C]*this._sigmas[C]-this._sigmas[C-1]*this._sigmas[C-1]),B=kr[(t-C-1)%kr.length];this._blur(A,C-1,C,P,B)}e.autoClear=D}_blur(A,e,D,t,C){let P=this._pingPongRenderTarget;this._halfBlur(A,P,e,D,t,"latitudinal",C),this._halfBlur(P,A,D,D,t,"longitudinal",C)}_halfBlur(A,e,D,t,C,P,B){let s=this._renderer,w=this._blurMaterial;P!=="latitudinal"&&P!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let g=3,n=new Y(this._lodPlanes[t],w),I=w.uniforms,o=this._sizeLods[D]-1,M=isFinite(C)?Math.PI/(2*o):2*Math.PI/(2*wC-1),E=C/M,a=isFinite(C)?1+Math.floor(g*E):wC;a>wC&&console.warn(`sigmaRadians, ${C}, is too large and will clip, as it requested ${a} samples when the maximum is set to ${wC}`);let r=[],j=0;for(let O=0;O<wC;++O){let h=O/E,Q=Math.exp(-h*h/2);r.push(Q),O===0?j+=Q:O<a&&(j+=2*Q)}for(let O=0;O<r.length;O++)r[O]=r[O]/j;I.envMap.value=A.texture,I.samples.value=a,I.weights.value=r,I.latitudinal.value=P==="latitudinal",B&&(I.poleAxis.value=B);let{_lodMax:z}=this;I.dTheta.value=M,I.mipInt.value=z-D;let c=this._sizeLods[t],u=3*c*(t>z-_C?t-z+_C:0),v=4*(this._cubeSize-c);_w(e,u,v,3*c,2*c),s.setRenderTarget(e),s.render(n,Sn)}};function Vz(i){let A=[],e=[],D=[],t=i,C=i-_C+1+Fr.length;for(let P=0;P<C;P++){let B=Math.pow(2,t);e.push(B);let s=1/B;P>i-_C?s=Fr[P-i+_C-1]:P===0&&(s=0),D.push(s);let w=1/(B-2),g=-w,n=1+w,I=[g,g,n,g,n,n,g,g,n,n,g,n],o=6,M=6,E=3,a=2,r=1,j=new Float32Array(E*M*o),z=new Float32Array(a*M*o),c=new Float32Array(r*M*o);for(let v=0;v<o;v++){let O=v%3*2/3-1,h=v>2?0:-1,Q=[O,h,0,O+2/3,h,0,O+2/3,h+1,0,O,h,0,O+2/3,h+1,0,O,h+1,0];j.set(Q,E*M*v),z.set(I,a*M*v);let T=[v,v,v,v,v,v];c.set(T,r*M*v)}let u=new We;u.setAttribute("position",new He(j,E)),u.setAttribute("uv",new He(z,a)),u.setAttribute("faceIndex",new He(c,r)),A.push(u),t>_C&&t--}return{lodPlanes:A,sizeLods:e,sigmas:D}}function Vr(i,A,e){let D=new sD(i,A,e);return D.texture.mapping=MB,D.texture.name="PMREM.cubeUv",D.scissorTest=!0,D}function _w(i,A,e,D,t){i.viewport.set(A,e,D,t),i.scissor.set(A,e,D,t)}function Hz(i,A,e){let D=new Float32Array(wC),t=new U(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:wC,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:D},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t}},vertexShader:DI(),fragmentShader:`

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
		`,blending:rD,depthTest:!1,depthWrite:!1})}function Hr(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:DI(),fragmentShader:`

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
		`,blending:rD,depthTest:!1,depthWrite:!1})}function Zr(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:DI(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rD,depthTest:!1,depthWrite:!1})}function DI(){return`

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
	`}function Zz(i){let A=new WeakMap,e=null;function D(B){if(B&&B.isTexture){let s=B.mapping,w=s===ow||s===rw,g=s===eC||s===DC;if(w||g){let n=A.get(B),I=n!==void 0?n.texture.pmremVersion:0;if(B.isRenderTargetTexture&&B.pmremVersion!==I)return e===null&&(e=new AP(i)),n=w?e.fromEquirectangular(B,n):e.fromCubemap(B,n),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),n.texture;if(n!==void 0)return n.texture;{let o=B.image;return w&&o&&o.height>0||g&&o&&t(o)?(e===null&&(e=new AP(i)),n=w?e.fromEquirectangular(B):e.fromCubemap(B),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),B.addEventListener("dispose",C),n.texture):null}}}return B}function t(B){let s=0,w=6;for(let g=0;g<w;g++)B[g]!==void 0&&s++;return s===w}function C(B){let s=B.target;s.removeEventListener("dispose",C);let w=A.get(s);w!==void 0&&(A.delete(s),w.dispose())}function P(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:D,dispose:P}}function Jz(i){let A={};function e(D){if(A[D]!==void 0)return A[D];let t;switch(D){case"WEBGL_depth_texture":t=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":t=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":t=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":t=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:t=i.getExtension(D)}return A[D]=t,t}return{has:function(D){return e(D)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(D){let t=e(D);return t===null&&iC("THREE.WebGLRenderer: "+D+" extension not supported."),t}}}function Kz(i,A,e,D){let t={},C=new WeakMap;function P(n){let I=n.target;I.index!==null&&A.remove(I.index);for(let M in I.attributes)A.remove(I.attributes[M]);I.removeEventListener("dispose",P),delete t[I.id];let o=C.get(I);o&&(A.remove(o),C.delete(I)),D.releaseStatesOfGeometry(I),I.isInstancedBufferGeometry===!0&&delete I._maxInstanceCount,e.memory.geometries--}function B(n,I){return t[I.id]===!0||(I.addEventListener("dispose",P),t[I.id]=!0,e.memory.geometries++),I}function s(n){let I=n.attributes;for(let o in I)A.update(I[o],i.ARRAY_BUFFER)}function w(n){let I=[],o=n.index,M=n.attributes.position,E=0;if(o!==null){let j=o.array;E=o.version;for(let z=0,c=j.length;z<c;z+=3){let u=j[z+0],v=j[z+1],O=j[z+2];I.push(u,v,v,O,O,u)}}else if(M!==void 0){let j=M.array;E=M.version;for(let z=0,c=j.length/3-1;z<c;z+=3){let u=z+0,v=z+1,O=z+2;I.push(u,v,v,O,O,u)}}else return;let a=new(xn(I)?SP:FP)(I,1);a.version=E;let r=C.get(n);r&&A.remove(r),C.set(n,a)}function g(n){let I=C.get(n);if(I){let o=n.index;o!==null&&I.version<o.version&&w(n)}else w(n);return C.get(n)}return{get:B,update:s,getWireframeAttribute:g}}function Xz(i,A,e){let D;function t(I){D=I}let C,P;function B(I){C=I.type,P=I.bytesPerElement}function s(I,o){i.drawElements(D,o,C,I*P),e.update(o,D,1)}function w(I,o,M){M!==0&&(i.drawElementsInstanced(D,o,C,I*P,M),e.update(o,D,M))}function g(I,o,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(D,o,0,C,I,0,M);let a=0;for(let r=0;r<M;r++)a+=o[r];e.update(a,D,1)}function n(I,o,M,E){if(M===0)return;let a=A.get("WEBGL_multi_draw");if(a===null)for(let r=0;r<I.length;r++)w(I[r]/P,o[r],E[r]);else{a.multiDrawElementsInstancedWEBGL(D,o,0,C,I,0,E,0,M);let r=0;for(let j=0;j<M;j++)r+=o[j]*E[j];e.update(r,D,1)}}this.setMode=t,this.setIndex=B,this.render=s,this.renderInstances=w,this.renderMultiDraw=g,this.renderMultiDrawInstances=n}function Wz(i){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function D(C,P,B){switch(e.calls++,P){case i.TRIANGLES:e.triangles+=B*(C/3);break;case i.LINES:e.lines+=B*(C/2);break;case i.LINE_STRIP:e.lines+=B*(C-1);break;case i.LINE_LOOP:e.lines+=B*C;break;case i.POINTS:e.points+=B*C;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",P);break}}function t(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:t,update:D}}function qz(i,A,e){let D=new WeakMap,t=new Ye;function C(P,B,s){let w=P.morphTargetInfluences,g=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,n=g!==void 0?g.length:0,I=D.get(B);if(I===void 0||I.count!==n){let Q=function(){O.dispose(),D.delete(B),B.removeEventListener("dispose",Q)};I!==void 0&&I.texture.dispose();let o=B.morphAttributes.position!==void 0,M=B.morphAttributes.normal!==void 0,E=B.morphAttributes.color!==void 0,a=B.morphAttributes.position||[],r=B.morphAttributes.normal||[],j=B.morphAttributes.color||[],z=0;o===!0&&(z=1),M===!0&&(z=2),E===!0&&(z=3);let c=B.attributes.position.count*z,u=1;c>A.maxTextureSize&&(u=Math.ceil(c/A.maxTextureSize),c=A.maxTextureSize);let v=new Float32Array(c*u*4*n),O=new pP(v,c,u,n);O.type=Ct,O.needsUpdate=!0;let h=z*4;for(let T=0;T<n;T++){let G=a[T],N=r[T],p=j[T],K=c*u*4*T;for(let $=0;$<G.count;$++){let q=$*h;o===!0&&(t.fromBufferAttribute(G,$),v[K+q+0]=t.x,v[K+q+1]=t.y,v[K+q+2]=t.z,v[K+q+3]=0),M===!0&&(t.fromBufferAttribute(N,$),v[K+q+4]=t.x,v[K+q+5]=t.y,v[K+q+6]=t.z,v[K+q+7]=0),E===!0&&(t.fromBufferAttribute(p,$),v[K+q+8]=t.x,v[K+q+9]=t.y,v[K+q+10]=t.z,v[K+q+11]=p.itemSize===4?t.w:1)}}I={count:n,texture:O,size:new IA(c,u)},D.set(B,I),B.addEventListener("dispose",Q)}if(P.isInstancedMesh===!0&&P.morphTexture!==null)s.getUniforms().setValue(i,"morphTexture",P.morphTexture,e);else{let o=0;for(let E=0;E<w.length;E++)o+=w[E];let M=B.morphTargetsRelative?1:1-o;s.getUniforms().setValue(i,"morphTargetBaseInfluence",M),s.getUniforms().setValue(i,"morphTargetInfluences",w)}s.getUniforms().setValue(i,"morphTargetsTexture",I.texture,e),s.getUniforms().setValue(i,"morphTargetsTextureSize",I.size)}return{update:C}}function _z(i,A,e,D){let t=new WeakMap;function C(s){let w=D.render.frame,g=s.geometry,n=A.get(s,g);if(t.get(n)!==w&&(A.update(n),t.set(n,w)),s.isInstancedMesh&&(s.hasEventListener("dispose",B)===!1&&s.addEventListener("dispose",B),t.get(s)!==w&&(e.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&e.update(s.instanceColor,i.ARRAY_BUFFER),t.set(s,w))),s.isSkinnedMesh){let I=s.skeleton;t.get(I)!==w&&(I.update(),t.set(I,w))}return n}function P(){t=new WeakMap}function B(s){let w=s.target;w.removeEventListener("dispose",B),e.remove(w.instanceMatrix),w.instanceColor!==null&&e.remove(w.instanceColor)}return{update:C,dispose:P}}var nM=new ED,Jr=new Xi(1,1),IM=new pP,oM=new Us,rM=new VP,Kr=[],Xr=[],Wr=new Float32Array(16),qr=new Float32Array(9),_r=new Float32Array(4);function eP(i,A,e){let D=i[0];if(D<=0||D>0)return i;let t=A*e,C=Kr[t];if(C===void 0&&(C=new Float32Array(t),Kr[t]=C),A!==0){D.toArray(C,0);for(let P=1,B=0;P!==A;++P)B+=e,i[P].toArray(C,B)}return C}function zD(i,A){if(i.length!==A.length)return!1;for(let e=0,D=i.length;e<D;e++)if(i[e]!==A[e])return!1;return!0}function TD(i,A){for(let e=0,D=A.length;e<D;e++)i[e]=A[e]}function eg(i,A){let e=Xr[A];e===void 0&&(e=new Int32Array(A),Xr[A]=e);for(let D=0;D!==A;++D)e[D]=i.allocateTextureUnit();return e}function $z(i,A){let e=this.cache;e[0]!==A&&(i.uniform1f(this.addr,A),e[0]=A)}function AT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(zD(e,A))return;i.uniform2fv(this.addr,A),TD(e,A)}}function eT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(zD(e,A))return;i.uniform3fv(this.addr,A),TD(e,A)}}function DT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(zD(e,A))return;i.uniform4fv(this.addr,A),TD(e,A)}}function tT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(zD(e,A))return;i.uniformMatrix2fv(this.addr,!1,A),TD(e,A)}else{if(zD(e,D))return;_r.set(D),i.uniformMatrix2fv(this.addr,!1,_r),TD(e,D)}}function iT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(zD(e,A))return;i.uniformMatrix3fv(this.addr,!1,A),TD(e,A)}else{if(zD(e,D))return;qr.set(D),i.uniformMatrix3fv(this.addr,!1,qr),TD(e,D)}}function CT(i,A){let e=this.cache,D=A.elements;if(D===void 0){if(zD(e,A))return;i.uniformMatrix4fv(this.addr,!1,A),TD(e,A)}else{if(zD(e,D))return;Wr.set(D),i.uniformMatrix4fv(this.addr,!1,Wr),TD(e,D)}}function PT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1i(this.addr,A),e[0]=A)}function BT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(zD(e,A))return;i.uniform2iv(this.addr,A),TD(e,A)}}function sT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(zD(e,A))return;i.uniform3iv(this.addr,A),TD(e,A)}}function wT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(zD(e,A))return;i.uniform4iv(this.addr,A),TD(e,A)}}function gT(i,A){let e=this.cache;e[0]!==A&&(i.uniform1ui(this.addr,A),e[0]=A)}function nT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(zD(e,A))return;i.uniform2uiv(this.addr,A),TD(e,A)}}function IT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(zD(e,A))return;i.uniform3uiv(this.addr,A),TD(e,A)}}function oT(i,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(zD(e,A))return;i.uniform4uiv(this.addr,A),TD(e,A)}}function rT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t);let C;this.type===i.SAMPLER_2D_SHADOW?(Jr.compareFunction=mn,C=Jr):C=nM,e.setTexture2D(A||C,t)}function MT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTexture3D(A||oM,t)}function aT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTextureCube(A||rM,t)}function cT(i,A,e){let D=this.cache,t=e.allocateTextureUnit();D[0]!==t&&(i.uniform1i(this.addr,t),D[0]=t),e.setTexture2DArray(A||IM,t)}function ET(i){switch(i){case 5126:return $z;case 35664:return AT;case 35665:return eT;case 35666:return DT;case 35674:return tT;case 35675:return iT;case 35676:return CT;case 5124:case 35670:return PT;case 35667:case 35671:return BT;case 35668:case 35672:return sT;case 35669:case 35673:return wT;case 5125:return gT;case 36294:return nT;case 36295:return IT;case 36296:return oT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return aT;case 36289:case 36303:case 36311:case 36292:return cT}}function zT(i,A){i.uniform1fv(this.addr,A)}function TT(i,A){let e=eP(A,this.size,2);i.uniform2fv(this.addr,e)}function QT(i,A){let e=eP(A,this.size,3);i.uniform3fv(this.addr,e)}function jT(i,A){let e=eP(A,this.size,4);i.uniform4fv(this.addr,e)}function lT(i,A){let e=eP(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vT(i,A){let e=eP(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function uT(i,A){let e=eP(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function dT(i,A){i.uniform1iv(this.addr,A)}function OT(i,A){i.uniform2iv(this.addr,A)}function hT(i,A){i.uniform3iv(this.addr,A)}function fT(i,A){i.uniform4iv(this.addr,A)}function UT(i,A){i.uniform1uiv(this.addr,A)}function GT(i,A){i.uniform2uiv(this.addr,A)}function mT(i,A){i.uniform3uiv(this.addr,A)}function LT(i,A){i.uniform4uiv(this.addr,A)}function NT(i,A,e){let D=this.cache,t=A.length,C=eg(e,t);zD(D,C)||(i.uniform1iv(this.addr,C),TD(D,C));for(let P=0;P!==t;++P)e.setTexture2D(A[P]||nM,C[P])}function yT(i,A,e){let D=this.cache,t=A.length,C=eg(e,t);zD(D,C)||(i.uniform1iv(this.addr,C),TD(D,C));for(let P=0;P!==t;++P)e.setTexture3D(A[P]||oM,C[P])}function xT(i,A,e){let D=this.cache,t=A.length,C=eg(e,t);zD(D,C)||(i.uniform1iv(this.addr,C),TD(D,C));for(let P=0;P!==t;++P)e.setTextureCube(A[P]||rM,C[P])}function YT(i,A,e){let D=this.cache,t=A.length,C=eg(e,t);zD(D,C)||(i.uniform1iv(this.addr,C),TD(D,C));for(let P=0;P!==t;++P)e.setTexture2DArray(A[P]||IM,C[P])}function bT(i){switch(i){case 5126:return zT;case 35664:return TT;case 35665:return QT;case 35666:return jT;case 35674:return lT;case 35675:return vT;case 35676:return uT;case 5124:case 35670:return dT;case 35667:case 35671:return OT;case 35668:case 35672:return hT;case 35669:case 35673:return fT;case 5125:return UT;case 36294:return GT;case 36295:return mT;case 36296:return LT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return yT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return YT}}var Kn=class{constructor(A,e,D){this.id=A,this.addr=D,this.cache=[],this.type=e.type,this.setValue=ET(e.type)}},Xn=class{constructor(A,e,D){this.id=A,this.addr=D,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bT(e.type)}},Wn=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,D){let t=this.seq;for(let C=0,P=t.length;C!==P;++C){let B=t[C];B.setValue(A,e[B.id],D)}}},Jn=/(\w+)(\])?(\[|\.)?/g;function $r(i,A){i.seq.push(A),i.map[A.id]=A}function RT(i,A,e){let D=i.name,t=D.length;for(Jn.lastIndex=0;;){let C=Jn.exec(D),P=Jn.lastIndex,B=C[1],s=C[2]==="]",w=C[3];if(s&&(B=B|0),w===void 0||w==="["&&P+2===t){$r(e,w===void 0?new Kn(B,i,A):new Xn(B,i,A));break}else{let n=e.map[B];n===void 0&&(n=new Wn(B),$r(e,n)),e=n}}}var $C=class{constructor(A,e){this.seq=[],this.map={};let D=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let t=0;t<D;++t){let C=A.getActiveUniform(e,t),P=A.getUniformLocation(e,C.name);RT(C,P,this)}}setValue(A,e,D,t){let C=this.map[e];C!==void 0&&C.setValue(A,D,t)}setOptional(A,e,D){let t=e[D];t!==void 0&&this.setValue(A,D,t)}static upload(A,e,D,t){for(let C=0,P=e.length;C!==P;++C){let B=e[C],s=D[B.id];s.needsUpdate!==!1&&B.setValue(A,s.value,t)}}static seqWithValue(A,e){let D=[];for(let t=0,C=A.length;t!==C;++t){let P=A[t];P.id in e&&D.push(P)}return D}};function AM(i,A,e){let D=i.createShader(A);return i.shaderSource(D,e),i.compileShader(D),D}var pT=37297,FT=0;function ST(i,A){let e=i.split(`
`),D=[],t=Math.max(A-6,0),C=Math.min(A+6,e.length);for(let P=t;P<C;P++){let B=P+1;D.push(`${B===A?">":" "} ${B}: ${e[P]}`)}return D.join(`
`)}var eM=new Ee;function kT(i){fe._getMatrix(eM,fe.workingColorSpace,i);let A=`mat3( ${eM.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case YP:return[A,"LinearTransferOETF"];case pe:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function DM(i,A,e){let D=i.getShaderParameter(A,i.COMPILE_STATUS),t=i.getShaderInfoLog(A).trim();if(D&&t==="")return"";let C=/ERROR: 0:(\d+)/.exec(t);if(C){let P=parseInt(C[1]);return e.toUpperCase()+`

`+t+`

`+ST(i.getShaderSource(A),P)}else return t}function VT(i,A){let e=kT(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function HT(i,A){let e;switch(A){case sw:e="Linear";break;case ww:e="Reinhard";break;case gw:e="Cineon";break;case JC:e="ACESFilmic";break;case nw:e="AgX";break;case Iw:e="Neutral";break;case cr:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $w=new U;function ZT(){fe.getLuminanceCoefficients($w);let i=$w.x.toFixed(4),A=$w.y.toFixed(4),e=$w.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function JT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jB).join(`
`)}function KT(i){let A=[];for(let e in i){let D=i[e];D!==!1&&A.push("#define "+e+" "+D)}return A.join(`
`)}function XT(i,A){let e={},D=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let t=0;t<D;t++){let C=i.getActiveAttrib(A,t),P=C.name,B=1;C.type===i.FLOAT_MAT2&&(B=2),C.type===i.FLOAT_MAT3&&(B=3),C.type===i.FLOAT_MAT4&&(B=4),e[P]={type:C.type,location:i.getAttribLocation(A,P),locationSize:B}}return e}function jB(i){return i!==""}function tM(i,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function iM(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var WT=/^[ \t]*#include +<([\w\d./]+)>/gm;function qn(i){return i.replace(WT,_T)}var qT=new Map;function _T(i,A){let e=ue[A];if(e===void 0){let D=qT.get(A);if(D!==void 0)e=ue[D],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,D);else throw new Error("Can not resolve #include <"+A+">")}return qn(e)}var $T=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function CM(i){return i.replace($T,AQ)}function AQ(i,A,e,D){let t="";for(let C=parseInt(A);C<parseInt(e);C++)t+=D.replace(/\[\s*i\s*\]/g,"[ "+C+" ]").replace(/UNROLLED_LOOP_INDEX/g,C);return t}function PM(i){let A=`precision ${i.precision} float;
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
#define LOW_PRECISION`),A}function eQ(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cn?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===$s?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mt&&(A="SHADOWMAP_TYPE_VSM"),A}function DQ(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case eC:case DC:A="ENVMAP_TYPE_CUBE";break;case MB:A="ENVMAP_TYPE_CUBE_UV";break}return A}function tQ(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===DC&&(A="ENVMAP_MODE_REFRACTION"),A}function iQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tn:A="ENVMAP_BLENDING_MULTIPLY";break;case Mr:A="ENVMAP_BLENDING_MIX";break;case ar:A="ENVMAP_BLENDING_ADD";break}return A}function CQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,D=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:D,maxMip:e}}function PQ(i,A,e,D){let t=i.getContext(),C=e.defines,P=e.vertexShader,B=e.fragmentShader,s=eQ(e),w=DQ(e),g=tQ(e),n=iQ(e),I=CQ(e),o=JT(e),M=KT(C),E=t.createProgram(),a,r,j=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(a=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(jB).join(`
`),a.length>0&&(a+=`
`),r=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(jB).join(`
`),r.length>0&&(r+=`
`)):(a=[PM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jB).join(`
`),r=[PM(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+w:"",e.envMap?"#define "+g:"",e.envMap?"#define "+n:"",I?"#define CUBEUV_TEXEL_WIDTH "+I.texelWidth:"",I?"#define CUBEUV_TEXEL_HEIGHT "+I.texelHeight:"",I?"#define CUBEUV_MAX_MIP "+I.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+s:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ue.tonemapping_pars_fragment:"",e.toneMapping!==ei?HT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,VT("linearToOutputTexel",e.outputColorSpace),ZT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jB).join(`
`)),P=qn(P),P=tM(P,e),P=iM(P,e),B=qn(B),B=tM(B,e),B=iM(B,e),P=CM(P),B=CM(B),e.isRawShaderMaterial!==!0&&(j=`#version 300 es
`,a=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+a,r=["#define varying in",e.glslVersion===Ln?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ln?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);let z=j+a+P,c=j+r+B,u=AM(t,t.VERTEX_SHADER,z),v=AM(t,t.FRAGMENT_SHADER,c);t.attachShader(E,u),t.attachShader(E,v),e.index0AttributeName!==void 0?t.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&t.bindAttribLocation(E,0,"position"),t.linkProgram(E);function O(G){if(i.debug.checkShaderErrors){let N=t.getProgramInfoLog(E).trim(),p=t.getShaderInfoLog(u).trim(),K=t.getShaderInfoLog(v).trim(),$=!0,q=!0;if(t.getProgramParameter(E,t.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(t,E,u,v);else{let tA=DM(t,u,"vertex"),_=DM(t,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+t.getError()+" - VALIDATE_STATUS "+t.getProgramParameter(E,t.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+N+`
`+tA+`
`+_)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(p===""||K==="")&&(q=!1);q&&(G.diagnostics={runnable:$,programLog:N,vertexShader:{log:p,prefix:a},fragmentShader:{log:K,prefix:r}})}t.deleteShader(u),t.deleteShader(v),h=new $C(t,E),Q=XT(t,E)}let h;this.getUniforms=function(){return h===void 0&&O(this),h};let Q;this.getAttributes=function(){return Q===void 0&&O(this),Q};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=t.getProgramParameter(E,pT)),T},this.destroy=function(){D.releaseStatesOfProgram(this),t.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=FT++,this.cacheKey=A,this.usedTimes=1,this.program=E,this.vertexShader=u,this.fragmentShader=v,this}var BQ=0,_n=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let e=A.vertexShader,D=A.fragmentShader,t=this._getShaderStage(e),C=this._getShaderStage(D),P=this._getShaderCacheForMaterial(A);return P.has(t)===!1&&(P.add(t),t.usedTimes++),P.has(C)===!1&&(P.add(C),C.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let D of e)D.usedTimes--,D.usedTimes===0&&this.shaderCache.delete(D.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,D=e.get(A);return D===void 0&&(D=new Set,e.set(A,D)),D}_getShaderStage(A){let e=this.shaderCache,D=e.get(A);return D===void 0&&(D=new $n(A),e.set(A,D)),D}},$n=class{constructor(A){this.id=BQ++,this.code=A,this.usedTimes=0}};function sQ(i,A,e,D,t,C,P){let B=new bC,s=new _n,w=new Set,g=[],n=t.logarithmicDepthBuffer,I=t.vertexTextures,o=t.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(Q){return w.add(Q),Q===0?"uv":`uv${Q}`}function a(Q,T,G,N,p){let K=N.fog,$=p.geometry,q=Q.isMeshStandardMaterial?N.environment:null,tA=(Q.isMeshStandardMaterial?e:A).get(Q.envMap||q),_=tA&&tA.mapping===MB?tA.image.height:null,gA=M[Q.type];Q.precision!==null&&(o=t.getMaxPrecision(Q.precision),o!==Q.precision&&console.warn("THREE.WebGLProgram.getParameters:",Q.precision,"not supported, using",o,"instead."));let dA=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,p
