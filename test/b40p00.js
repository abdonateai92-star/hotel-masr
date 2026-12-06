var Zo=0,Bn=1,Ho=2;var gn=1,Vg=2,ut=3,gt=0,we=1,bD=2,De=0,yi=1,BB=2,wn=3,sn=4,Zg=5,be=100,Jo=101,Ko=102,Xo=103,Wo=104,Hi=200,qo=201,_o=202,$o=203,ag=204,Eg=205,gB=206,Ar=207,wB=208,Dr=209,er=210,tr=211,ir=212,Cr=213,Pr=214,Hg=0,Jg=1,Kg=2,xi=3,Xg=4,Wg=5,qg=6,_g=7,nn=0,Br=1,gr=2,Wt=0,$g=1,Aw=2,Dw=3,SC=4,wr=5,ew=6,tw=7,qs="attached",sr="detached",In=300,Ji=301,Ki=302,iw=303,Cw=304,sB=306,RD=1e3,zt=1001,fC=1002,Ae=1003,Pw=1004;var Xi=1005;var de=1006,kC=1007;var It=1008;var Xe=1009,on=1010,rn=1011,VC=1012,Bw=1013,ci=1014,We=1015,re=1016,gw=1017,ww=1018,qt=1020,Mn=35902,cn=1021,an=1022,he=1023,En=1024,zn=1025,Ni=1026,St=1027,sw=1028,nw=1029,Qn=1030,Iw=1031;var ow=1033,nB=33776,IB=33777,oB=33778,rB=33779,rw=35840,Mw=35841,cw=35842,aw=35843,Ew=36196,zw=37492,Qw=37496,Tw=37808,jw=37809,vw=37810,lw=37811,uw=37812,dw=37813,Ow=37814,hw=37815,Uw=37816,fw=37817,Gw=37818,mw=37819,Lw=37820,Nw=37821,MB=36492,yw=36494,xw=36495,Tn=36283,Yw=36284,bw=36285,Rw=36286,nr=2200,Ir=2201,or=2202,Yi=2300,bi=2301,cg=2302,mi=2400,Li=2401,mP=2402,Fw=2500,rr=2501,jn=0,cB=1,ZC=2,Mr=3200,cr=3201;var pw=0,ar=1,_t="",ID="srgb",Ie="srgb-linear",LP="linear",vD="srgb";var Gi=7680;var _s=519,Er=512,zr=513,Qr=514,vn=515,Tr=516,jr=517,vr=518,lr=519,zg=35044;var ln="300 es",Qt=2e3,NP=2001,Tt=class{addEventListener(A,D){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(D)===-1&&e[A].push(D)}hasEventListener(A,D){if(this._listeners===void 0)return!1;let e=this._listeners;return e[A]!==void 0&&e[A].indexOf(D)!==-1}removeEventListener(A,D){if(this._listeners===void 0)return;let t=this._listeners[A];if(t!==void 0){let C=t.indexOf(D);C!==-1&&t.splice(C,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let e=this._listeners[A.type];if(e!==void 0){A.target=this;let t=e.slice(0);for(let C=0,P=t.length;C<P;C++)t[C].call(this,A);A.target=null}}},ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Do=1234567,hP=Math.PI/180,Ri=180/Math.PI;function Bt(){let i=Math.random()*4294967295|0,A=Math.random()*4294967295|0,D=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(ae[i&255]+ae[i>>8&255]+ae[i>>16&255]+ae[i>>24&255]+"-"+ae[A&255]+ae[A>>8&255]+"-"+ae[A>>16&15|64]+ae[A>>24&255]+"-"+ae[D&63|128]+ae[D>>8&255]+"-"+ae[D>>16&255]+ae[D>>24&255]+ae[e&255]+ae[e>>8&255]+ae[e>>16&255]+ae[e>>24&255]).toLowerCase()}function gD(i,A,D){return Math.max(A,Math.min(D,i))}function un(i,A){return(i%A+A)%A}function RM(i,A,D,e,t){return e+(i-A)*(t-e)/(D-A)}function FM(i,A,D){return i!==A?(D-i)/(A-i):0}function UP(i,A,D){return(1-D)*i+D*A}function pM(i,A,D,e){return UP(i,A,1-Math.exp(-D*e))}function SM(i,A=1){return A-Math.abs(un(i,A*2)-A)}function kM(i,A,D){return i<=A?0:i>=D?1:(i=(i-A)/(D-A),i*i*(3-2*i))}function VM(i,A,D){return i<=A?0:i>=D?1:(i=(i-A)/(D-A),i*i*i*(i*(i*6-15)+10))}function ZM(i,A){return i+Math.floor(Math.random()*(A-i+1))}function HM(i,A){return i+Math.random()*(A-i)}function JM(i){return i*(.5-Math.random())}function KM(i){i!==void 0&&(Do=i);let A=Do+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function XM(i){return i*hP}function WM(i){return i*Ri}function qM(i){return(i&i-1)===0&&i!==0}function _M(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $M(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ac(i,A,D,e,t){let C=Math.cos,P=Math.sin,B=C(D/2),g=P(D/2),w=C((A+e)/2),s=P((A+e)/2),n=C((A-e)/2),I=P((A-e)/2),o=C((e-A)/2),M=P((e-A)/2);switch(t){case"XYX":i.set(B*s,g*n,g*I,B*w);break;case"YZY":i.set(g*I,B*s,g*n,B*w);break;case"ZXZ":i.set(g*n,g*I,B*s,B*w);break;case"XZX":i.set(B*s,g*M,g*o,B*w);break;case"YXY":i.set(g*o,B*s,g*M,B*w);break;case"ZYZ":i.set(g*M,g*o,B*s,B*w);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+t)}}function Pt(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hD(i,A){switch(A.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dn={DEG2RAD:hP,RAD2DEG:Ri,generateUUID:Bt,clamp:gD,euclideanModulo:un,mapLinear:RM,inverseLerp:FM,lerp:UP,damp:pM,pingpong:SM,smoothstep:kM,smootherstep:VM,randInt:ZM,randFloat:HM,randFloatSpread:JM,seededRandom:KM,degToRad:XM,radToDeg:WM,isPowerOfTwo:qM,ceilPowerOfTwo:_M,floorPowerOfTwo:$M,setQuaternionFromProperEuler:Ac,normalize:hD,denormalize:Pt},nA=class i{constructor(A=0,D=0){i.prototype.isVector2=!0,this.x=A,this.y=D}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,D){return this.x=A,this.y=D,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,D){switch(A){case 0:this.x=D;break;case 1:this.y=D;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,D){return this.x=A.x+D.x,this.y=A.y+D.y,this}addScaledVector(A,D){return this.x+=A.x*D,this.y+=A.y*D,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,D){return this.x=A.x-D.x,this.y=A.y-D.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let D=this.x,e=this.y,t=A.elements;return this.x=t[0]*D+t[3]*e+t[6],this.y=t[1]*D+t[4]*e+t[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,D){return this.x=gD(this.x,A.x,D.x),this.y=gD(this.y,A.y,D.y),this}clampScalar(A,D){return this.x=gD(this.x,A,D),this.y=gD(this.y,A,D),this}clampLength(A,D){let e=this.length();return this.divideScalar(e||1).multiplyScalar(gD(e,A,D))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let D=Math.sqrt(this.lengthSq()*A.lengthSq());if(D===0)return Math.PI/2;let e=this.dot(A)/D;return Math.acos(gD(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let D=this.x-A.x,e=this.y-A.y;return D*D+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,D){return this.x+=(A.x-this.x)*D,this.y+=(A.y-this.y)*D,this}lerpVectors(A,D,e){return this.x=A.x+(D.x-A.x)*e,this.y=A.y+(D.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,D=0){return this.x=A[D],this.y=A[D+1],this}toArray(A=[],D=0){return A[D]=this.x,A[D+1]=this.y,A}fromBufferAttribute(A,D){return this.x=A.getX(D),this.y=A.getY(D),this}rotateAround(A,D){let e=Math.cos(D),t=Math.sin(D),C=this.x-A.x,P=this.y-A.y;return this.x=C*e-P*t+A.x,this.y=C*t+P*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},DD=class i{constructor(A,D,e,t,C,P,B,g,w){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,D,e,t,C,P,B,g,w)}set(A,D,e,t,C,P,B,g,w){let s=this.elements;return s[0]=A,s[1]=t,s[2]=B,s[3]=D,s[4]=C,s[5]=g,s[6]=e,s[7]=P,s[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let D=this.elements,e=A.elements;return D[0]=e[0],D[1]=e[1],D[2]=e[2],D[3]=e[3],D[4]=e[4],D[5]=e[5],D[6]=e[6],D[7]=e[7],D[8]=e[8],this}extractBasis(A,D,e){return A.setFromMatrix3Column(this,0),D.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let D=A.elements;return this.set(D[0],D[4],D[8],D[1],D[5],D[9],D[2],D[6],D[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,D){let e=A.elements,t=D.elements,C=this.elements,P=e[0],B=e[3],g=e[6],w=e[1],s=e[4],n=e[7],I=e[2],o=e[5],M=e[8],a=t[0],c=t[3],r=t[6],d=t[1],Q=t[4],E=t[7],u=t[2],l=t[5],O=t[8];return C[0]=P*a+B*d+g*u,C[3]=P*c+B*Q+g*l,C[6]=P*r+B*E+g*O,C[1]=w*a+s*d+n*u,C[4]=w*c+s*Q+n*l,C[7]=w*r+s*E+n*O,C[2]=I*a+o*d+M*u,C[5]=I*c+o*Q+M*l,C[8]=I*r+o*E+M*O,this}multiplyScalar(A){let D=this.elements;return D[0]*=A,D[3]*=A,D[6]*=A,D[1]*=A,D[4]*=A,D[7]*=A,D[2]*=A,D[5]*=A,D[8]*=A,this}determinant(){let A=this.elements,D=A[0],e=A[1],t=A[2],C=A[3],P=A[4],B=A[5],g=A[6],w=A[7],s=A[8];return D*P*s-D*B*w-e*C*s+e*B*g+t*C*w-t*P*g}invert(){let A=this.elements,D=A[0],e=A[1],t=A[2],C=A[3],P=A[4],B=A[5],g=A[6],w=A[7],s=A[8],n=s*P-B*w,I=B*g-s*C,o=w*C-P*g,M=D*n+e*I+t*o;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let a=1/M;return A[0]=n*a,A[1]=(t*w-s*e)*a,A[2]=(B*e-t*P)*a,A[3]=I*a,A[4]=(s*D-t*g)*a,A[5]=(t*C-B*D)*a,A[6]=o*a,A[7]=(e*g-w*D)*a,A[8]=(P*D-e*C)*a,this}transpose(){let A,D=this.elements;return A=D[1],D[1]=D[3],D[3]=A,A=D[2],D[2]=D[6],D[6]=A,A=D[5],D[5]=D[7],D[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let D=this.elements;return A[0]=D[0],A[1]=D[3],A[2]=D[6],A[3]=D[1],A[4]=D[4],A[5]=D[7],A[6]=D[2],A[7]=D[5],A[8]=D[8],this}setUvTransform(A,D,e,t,C,P,B){let g=Math.cos(C),w=Math.sin(C);return this.set(e*g,e*w,-e*(g*P+w*B)+P+A,-t*w,t*g,-t*(-w*P+g*B)+B+D,0,0,1),this}scale(A,D){return this.premultiply(js.makeScale(A,D)),this}rotate(A){return this.premultiply(js.makeRotation(-A)),this}translate(A,D){return this.premultiply(js.makeTranslation(A,D)),this}makeTranslation(A,D){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,D,0,0,1),this}makeRotation(A){let D=Math.cos(A),e=Math.sin(A);return this.set(D,-e,0,e,D,0,0,0,1),this}makeScale(A,D){return this.set(A,0,0,0,D,0,0,0,1),this}equals(A){let D=this.elements,e=A.elements;for(let t=0;t<9;t++)if(D[t]!==e[t])return!1;return!0}fromArray(A,D=0){for(let e=0;e<9;e++)this.elements[e]=A[e+D];return this}toArray(A=[],D=0){let e=this.elements;return A[D]=e[0],A[D+1]=e[1],A[D+2]=e[2],A[D+3]=e[3],A[D+4]=e[4],A[D+5]=e[5],A[D+6]=e[6],A[D+7]=e[7],A[D+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}},js=new DD;function On(i){for(let A=i.length-1;A>=0;--A)if(i[A]>=65535)return!0;return!1}function GC(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ur(){let i=GC("canvas");return i.style.display="block",i}var eo={};function Wi(i){i in eo||(eo[i]=!0,console.warn(i))}function dr(i,A,D){return new Promise(function(e,t){function C(){switch(i.clientWaitSync(A,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:t();break;case i.TIMEOUT_EXPIRED:setTimeout(C,D);break;default:e()}}setTimeout(C,D)})}function Or(i){let A=i.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function hr(i){let A=i.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var to=new DD().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),io=new DD().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dc(){let i={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(t,C,P){return this.enabled===!1||C===P||!C||!P||(this.spaces[C].transfer===vD&&(t.r=pt(t.r),t.g=pt(t.g),t.b=pt(t.b)),this.spaces[C].primaries!==this.spaces[P].primaries&&(t.applyMatrix3(this.spaces[C].toXYZ),t.applyMatrix3(this.spaces[P].fromXYZ)),this.spaces[P].transfer===vD&&(t.r=UC(t.r),t.g=UC(t.g),t.b=UC(t.b))),t},fromWorkingColorSpace:function(t,C){return this.convert(t,this.workingColorSpace,C)},toWorkingColorSpace:function(t,C){return this.convert(t,C,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===_t?LP:this.spaces[t].transfer},getLuminanceCoefficients:function(t,C=this.workingColorSpace){return t.fromArray(this.spaces[C].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,C,P){return t.copy(this.spaces[C].toXYZ).multiply(this.spaces[P].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],D=[.2126,.7152,.0722],e=[.3127,.329];return i.define({[Ie]:{primaries:A,whitePoint:e,transfer:LP,toXYZ:to,fromXYZ:io,luminanceCoefficients:D,workingColorSpaceConfig:{unpackColorSpace:ID},outputColorSpaceConfig:{drawingBufferColorSpace:ID}},[ID]:{primaries:A,whitePoint:e,transfer:vD,toXYZ:to,fromXYZ:io,luminanceCoefficients:D,outputColorSpaceConfig:{drawingBufferColorSpace:ID}}}),i}var nD=Dc();function pt(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function UC(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var IC,Qg=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let D;if(A instanceof HTMLCanvasElement)D=A;else{IC===void 0&&(IC=GC("canvas")),IC.width=A.width,IC.height=A.height;let e=IC.getContext("2d");A instanceof ImageData?e.putImageData(A,0,0):e.drawImage(A,0,0,A.width,A.height),D=IC}return D.width>2048||D.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),D.toDataURL("image/jpeg",.6)):D.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let D=GC("canvas");D.width=A.width,D.height=A.height;let e=D.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let t=e.getImageData(0,0,A.width,A.height),C=t.data;for(let P=0;P<C.length;P++)C[P]=pt(C[P]/255)*255;return e.putImageData(t,0,0),D}else if(A.data){let D=A.data.slice(0);for(let e=0;e<D.length;e++)D instanceof Uint8Array||D instanceof Uint8ClampedArray?D[e]=Math.floor(pt(D[e]/255)*255):D[e]=pt(D[e]);return{data:D,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},ec=0,yP=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=Bt(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let D=A===void 0||typeof A=="string";if(!D&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},t=this.data;if(t!==null){let C;if(Array.isArray(t)){C=[];for(let P=0,B=t.length;P<B;P++)t[P].isDataTexture?C.push(vs(t[P].image)):C.push(vs(t[P]))}else C=vs(t);e.url=C}return D||(A.images[this.uuid]=e),e}};function vs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tc=0,ie=class i extends Tt{constructor(A=i.DEFAULT_IMAGE,D=i.DEFAULT_MAPPING,e=zt,t=zt,C=de,P=It,B=he,g=Xe,w=i.DEFAULT_ANISOTROPY,s=_t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=Bt(),this.name="",this.source=new yP(A),this.mipmaps=[],this.mapping=D,this.channel=0,this.wrapS=e,this.wrapT=t,this.magFilter=C,this.minFilter=P,this.anisotropy=w,this.format=B,this.internalFormat=null,this.type=g,this.offset=new nA(0,0),this.repeat=new nA(1,1),this.center=new nA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new DD,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=s,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let D=A===void 0||typeof A=="string";if(!D&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),D||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==In)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case RD:A.x=A.x-Math.floor(A.x);break;case zt:A.x=A.x<0?0:1;break;case fC:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case RD:A.y=A.y-Math.floor(A.y);break;case zt:A.y=A.y<0?0:1;break;case fC:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ie.DEFAULT_IMAGE=null;ie.DEFAULT_MAPPING=In;ie.DEFAULT_ANISOTROPY=1;var TD=class i{constructor(A=0,D=0,e=0,t=1){i.prototype.isVector4=!0,this.x=A,this.y=D,this.z=e,this.w=t}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,D,e,t){return this.x=A,this.y=D,this.z=e,this.w=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,D){switch(A){case 0:this.x=D;break;case 1:this.y=D;break;case 2:this.z=D;break;case 3:this.w=D;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,D){return this.x=A.x+D.x,this.y=A.y+D.y,this.z=A.z+D.z,this.w=A.w+D.w,this}addScaledVector(A,D){return this.x+=A.x*D,this.y+=A.y*D,this.z+=A.z*D,this.w+=A.w*D,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,D){return this.x=A.x-D.x,this.y=A.y-D.y,this.z=A.z-D.z,this.w=A.w-D.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let D=this.x,e=this.y,t=this.z,C=this.w,P=A.elements;return this.x=P[0]*D+P[4]*e+P[8]*t+P[12]*C,this.y=P[1]*D+P[5]*e+P[9]*t+P[13]*C,this.z=P[2]*D+P[6]*e+P[10]*t+P[14]*C,this.w=P[3]*D+P[7]*e+P[11]*t+P[15]*C,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let D=Math.sqrt(1-A.w*A.w);return D<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/D,this.y=A.y/D,this.z=A.z/D),this}setAxisAngleFromRotationMatrix(A){let D,e,t,C,g=A.elements,w=g[0],s=g[4],n=g[8],I=g[1],o=g[5],M=g[9],a=g[2],c=g[6],r=g[10];if(Math.abs(s-I)<.01&&Math.abs(n-a)<.01&&Math.abs(M-c)<.01){if(Math.abs(s+I)<.1&&Math.abs(n+a)<.1&&Math.abs(M+c)<.1&&Math.abs(w+o+r-3)<.1)return this.set(1,0,0,0),this;D=Math.PI;let Q=(w+1)/2,E=(o+1)/2,u=(r+1)/2,l=(s+I)/4,O=(n+a)/4,U=(M+c)/4;return Q>E&&Q>u?Q<.01?(e=0,t=.707106781,C=.707106781):(e=Math.sqrt(Q),t=l/e,C=O/e):E>u?E<.01?(e=.707106781,t=0,C=.707106781):(t=Math.sqrt(E),e=l/t,C=U/t):u<.01?(e=.707106781,t=.707106781,C=0):(C=Math.sqrt(u),e=O/C,t=U/C),this.set(e,t,C,D),this}let d=Math.sqrt((c-M)*(c-M)+(n-a)*(n-a)+(I-s)*(I-s));return Math.abs(d)<.001&&(d=1),this.x=(c-M)/d,this.y=(n-a)/d,this.z=(I-s)/d,this.w=Math.acos((w+o+r-1)/2),this}setFromMatrixPosition(A){let D=A.elements;return this.x=D[12],this.y=D[13],this.z=D[14],this.w=D[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,D){return this.x=gD(this.x,A.x,D.x),this.y=gD(this.y,A.y,D.y),this.z=gD(this.z,A.z,D.z),this.w=gD(this.w,A.w,D.w),this}clampScalar(A,D){return this.x=gD(this.x,A,D),this.y=gD(this.y,A,D),this.z=gD(this.z,A,D),this.w=gD(this.w,A,D),this}clampLength(A,D){let e=this.length();return this.divideScalar(e||1).multiplyScalar(gD(e,A,D))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,D){return this.x+=(A.x-this.x)*D,this.y+=(A.y-this.y)*D,this.z+=(A.z-this.z)*D,this.w+=(A.w-this.w)*D,this}lerpVectors(A,D,e){return this.x=A.x+(D.x-A.x)*e,this.y=A.y+(D.y-A.y)*e,this.z=A.z+(D.z-A.z)*e,this.w=A.w+(D.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,D=0){return this.x=A[D],this.y=A[D+1],this.z=A[D+2],this.w=A[D+3],this}toArray(A=[],D=0){return A[D]=this.x,A[D+1]=this.y,A[D+2]=this.z,A[D+3]=this.w,A}fromBufferAttribute(A,D){return this.x=A.getX(D),this.y=A.getY(D),this.z=A.getZ(D),this.w=A.getW(D),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tg=class extends Tt{constructor(A=1,D=1,e={}){super(),this.isRenderTarget=!0,this.width=A,this.height=D,this.depth=1,this.scissor=new TD(0,0,A,D),this.scissorTest=!1,this.viewport=new TD(0,0,A,D);let t={width:A,height:D,depth:1};e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:de,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},e);let C=new ie(t,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace);C.flipY=!1,C.generateMipmaps=e.generateMipmaps,C.internalFormat=e.internalFormat,this.textures=[];let P=e.count;for(let B=0;B<P;B++)this.textures[B]=C.clone(),this.textures[B].isRenderTargetTexture=!0;this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.depthTexture=e.depthTexture,this.samples=e.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,D,e=1){if(this.width!==A||this.height!==D||this.depth!==e){this.width=A,this.height=D,this.depth=e;for(let t=0,C=this.textures.length;t<C;t++)this.textures[t].image.width=A,this.textures[t].image.height=D,this.textures[t].image.depth=e;this.dispose()}this.viewport.set(0,0,A,D),this.scissor.set(0,0,A,D)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let e=0,t=A.textures.length;e<t;e++)this.textures[e]=A.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0;let D=Object.assign({},A.texture.image);return this.texture.source=new yP(D),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},JD=class extends Tg{constructor(A=1,D=1,e={}){super(A,D,e),this.isWebGLRenderTarget=!0}},xP=class extends ie{constructor(A=null,D=1,e=1,t=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:D,height:e,depth:t},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var jg=class extends ie{constructor(A=null,D=1,e=1,t=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:D,height:e,depth:t},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $D=class{constructor(A=0,D=0,e=0,t=1){this.isQuaternion=!0,this._x=A,this._y=D,this._z=e,this._w=t}static slerpFlat(A,D,e,t,C,P,B){let g=e[t+0],w=e[t+1],s=e[t+2],n=e[t+3],I=C[P+0],o=C[P+1],M=C[P+2],a=C[P+3];if(B===0){A[D+0]=g,A[D+1]=w,A[D+2]=s,A[D+3]=n;return}if(B===1){A[D+0]=I,A[D+1]=o,A[D+2]=M,A[D+3]=a;return}if(n!==a||g!==I||w!==o||s!==M){let c=1-B,r=g*I+w*o+s*M+n*a,d=r>=0?1:-1,Q=1-r*r;if(Q>Number.EPSILON){let u=Math.sqrt(Q),l=Math.atan2(u,r*d);c=Math.sin(c*l)/u,B=Math.sin(B*l)/u}let E=B*d;if(g=g*c+I*E,w=w*c+o*E,s=s*c+M*E,n=n*c+a*E,c===1-B){let u=1/Math.sqrt(g*g+w*w+s*s+n*n);g*=u,w*=u,s*=u,n*=u}}A[D]=g,A[D+1]=w,A[D+2]=s,A[D+3]=n}static multiplyQuaternionsFlat(A,D,e,t,C,P){let B=e[t],g=e[t+1],w=e[t+2],s=e[t+3],n=C[P],I=C[P+1],o=C[P+2],M=C[P+3];return A[D]=B*M+s*n+g*o-w*I,A[D+1]=g*M+s*I+w*n-B*o,A[D+2]=w*M+s*o+B*I-g*n,A[D+3]=s*M-B*n-g*I-w*o,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,D,e,t){return this._x=A,this._y=D,this._z=e,this._w=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,D=!0){let e=A._x,t=A._y,C=A._z,P=A._order,B=Math.cos,g=Math.sin,w=B(e/2),s=B(t/2),n=B(C/2),I=g(e/2),o=g(t/2),M=g(C/2);switch(P){case"XYZ":this._x=I*s*n+w*o*M,this._y=w*o*n-I*s*M,this._z=w*s*M+I*o*n,this._w=w*s*n-I*o*M;break;case"YXZ":this._x=I*s*n+w*o*M,this._y=w*o*n-I*s*M,this._z=w*s*M-I*o*n,this._w=w*s*n+I*o*M;break;case"ZXY":this._x=I*s*n-w*o*M,this._y=w*o*n+I*s*M,this._z=w*s*M+I*o*n,this._w=w*s*n-I*o*M;break;case"ZYX":this._x=I*s*n-w*o*M,this._y=w*o*n+I*s*M,this._z=w*s*M-I*o*n,this._w=w*s*n+I*o*M;break;case"YZX":this._x=I*s*n+w*o*M,this._y=w*o*n+I*s*M,this._z=w*s*M-I*o*n,this._w=w*s*n-I*o*M;break;case"XZY":this._x=I*s*n-w*o*M,this._y=w*o*n-I*s*M,this._z=w*s*M+I*o*n,this._w=w*s*n+I*o*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+P)}return D===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,D){let e=D/2,t=Math.sin(e);return this._x=A.x*t,this._y=A.y*t,this._z=A.z*t,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let D=A.elements,e=D[0],t=D[4],C=D[8],P=D[1],B=D[5],g=D[9],w=D[2],s=D[6],n=D[10],I=e+B+n;if(I>0){let o=.5/Math.sqrt(I+1);this._w=.25/o,this._x=(s-g)*o,this._y=(C-w)*o,this._z=(P-t)*o}else if(e>B&&e>n){let o=2*Math.sqrt(1+e-B-n);this._w=(s-g)/o,this._x=.25*o,this._y=(t+P)/o,this._z=(C+w)/o}else if(B>n){let o=2*Math.sqrt(1+B-e-n);this._w=(C-w)/o,this._x=(t+P)/o,this._y=.25*o,this._z=(g+s)/o}else{let o=2*Math.sqrt(1+n-e-B);this._w=(P-t)/o,this._x=(C+w)/o,this._y=(g+s)/o,this._z=.25*o}return this._onChangeCallback(),this}setFromUnitVectors(A,D){let e=A.dot(D)+1;return e<Number.EPSILON?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*D.z-A.z*D.y,this._y=A.z*D.x-A.x*D.z,this._z=A.x*D.y-A.y*D.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(gD(this.dot(A),-1,1)))}rotateTowards(A,D){let e=this.angleTo(A);if(e===0)return this;let t=Math.min(1,D/e);return this.slerp(A,t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,D){let e=A._x,t=A._y,C=A._z,P=A._w,B=D._x,g=D._y,w=D._z,s=D._w;return this._x=e*s+P*B+t*w-C*g,this._y=t*s+P*g+C*B-e*w,this._z=C*s+P*w+e*g-t*B,this._w=P*s-e*B-t*g-C*w,this._onChangeCallback(),this}slerp(A,D){if(D===0)return this;if(D===1)return this.copy(A);let e=this._x,t=this._y,C=this._z,P=this._w,B=P*A._w+e*A._x+t*A._y+C*A._z;if(B<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,B=-B):this.copy(A),B>=1)return this._w=P,this._x=e,this._y=t,this._z=C,this;let g=1-B*B;if(g<=Number.EPSILON){let o=1-D;return this._w=o*P+D*this._w,this._x=o*e+D*this._x,this._y=o*t+D*this._y,this._z=o*C+D*this._z,this.normalize(),this}let w=Math.sqrt(g),s=Math.atan2(w,B),n=Math.sin((1-D)*s)/w,I=Math.sin(D*s)/w;return this._w=P*n+this._w*I,this._x=e*n+this._x*I,this._y=t*n+this._y*I,this._z=C*n+this._z*I,this._onChangeCallback(),this}slerpQuaternions(A,D,e){return this.copy(A).slerp(D,e)}random(){let A=2*Math.PI*Math.random(),D=2*Math.PI*Math.random(),e=Math.random(),t=Math.sqrt(1-e),C=Math.sqrt(e);return this.set(t*Math.sin(A),t*Math.cos(A),C*Math.sin(D),C*Math.cos(D))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,D=0){return this._x=A[D],this._y=A[D+1],this._z=A[D+2],this._w=A[D+3],this._onChangeCallback(),this}toArray(A=[],D=0){return A[D]=this._x,A[D+1]=this._y,A[D+2]=this._z,A[D+3]=this._w,A}fromBufferAttribute(A,D){return this._x=A.getX(D),this._y=A.getY(D),this._z=A.getZ(D),this._w=A.getW(D),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},f=class i{constructor(A=0,D=0,e=0){i.prototype.isVector3=!0,this.x=A,this.y=D,this.z=e}set(A,D,e){return e===void 0&&(e=this.z),this.x=A,this.y=D,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,D){switch(A){case 0:this.x=D;break;case 1:this.y=D;break;case 2:this.z=D;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,D){return this.x=A.x+D.x,this.y=A.y+D.y,this.z=A.z+D.z,this}addScaledVector(A,D){return this.x+=A.x*D,this.y+=A.y*D,this.z+=A.z*D,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,D){return this.x=A.x-D.x,this.y=A.y-D.y,this.z=A.z-D.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,D){return this.x=A.x*D.x,this.y=A.y*D.y,this.z=A.z*D.z,this}applyEuler(A){return this.applyQuaternion(Co.setFromEuler(A))}applyAxisAngle(A,D){return this.applyQuaternion(Co.setFromAxisAngle(A,D))}applyMatrix3(A){let D=this.x,e=this.y,t=this.z,C=A.elements;return this.x=C[0]*D+C[3]*e+C[6]*t,this.y=C[1]*D+C[4]*e+C[7]*t,this.z=C[2]*D+C[5]*e+C[8]*t,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let D=this.x,e=this.y,t=this.z,C=A.elements,P=1/(C[3]*D+C[7]*e+C[11]*t+C[15]);return this.x=(C[0]*D+C[4]*e+C[8]*t+C[12])*P,this.y=(C[1]*D+C[5]*e+C[9]*t+C[13])*P,this.z=(C[2]*D+C[6]*e+C[10]*t+C[14])*P,this}applyQuaternion(A){let D=this.x,e=this.y,t=this.z,C=A.x,P=A.y,B=A.z,g=A.w,w=2*(P*t-B*e),s=2*(B*D-C*t),n=2*(C*e-P*D);return this.x=D+g*w+P*n-B*s,this.y=e+g*s+B*w-C*n,this.z=t+g*n+C*s-P*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let D=this.x,e=this.y,t=this.z,C=A.elements;return this.x=C[0]*D+C[4]*e+C[8]*t,this.y=C[1]*D+C[5]*e+C[9]*t,this.z=C[2]*D+C[6]*e+C[10]*t,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,D){return this.x=gD(this.x,A.x,D.x),this.y=gD(this.y,A.y,D.y),this.z=gD(this.z,A.z,D.z),this}clampScalar(A,D){return this.x=gD(this.x,A,D),this.y=gD(this.y,A,D),this.z=gD(this.z,A,D),this}clampLength(A,D){let e=this.length();return this.divideScalar(e||1).multiplyScalar(gD(e,A,D))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,D){return this.x+=(A.x-this.x)*D,this.y+=(A.y-this.y)*D,this.z+=(A.z-this.z)*D,this}lerpVectors(A,D,e){return this.x=A.x+(D.x-A.x)*e,this.y=A.y+(D.y-A.y)*e,this.z=A.z+(D.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,D){let e=A.x,t=A.y,C=A.z,P=D.x,B=D.y,g=D.z;return this.x=t*g-C*B,this.y=C*P-e*g,this.z=e*B-t*P,this}projectOnVector(A){let D=A.lengthSq();if(D===0)return this.set(0,0,0);let e=A.dot(this)/D;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return ls.copy(this).projectOnVector(A),this.sub(ls)}reflect(A){return this.sub(ls.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let D=Math.sqrt(this.lengthSq()*A.lengthSq());if(D===0)return Math.PI/2;let e=this.dot(A)/D;return Math.acos(gD(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let D=this.x-A.x,e=this.y-A.y,t=this.z-A.z;return D*D+e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,D,e){let t=Math.sin(D)*A;return this.x=t*Math.sin(e),this.y=Math.cos(D)*A,this.z=t*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,D,e){return this.x=A*Math.sin(D),this.y=e,this.z=A*Math.cos(D),this}setFromMatrixPosition(A){let D=A.elements;return this.x=D[12],this.y=D[13],this.z=D[14],this}setFromMatrixScale(A){let D=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),t=this.setFromMatrixColumn(A,2).length();return this.x=D,this.y=e,this.z=t,this}setFromMatrixColumn(A,D){return this.fromArray(A.elements,D*4)}setFromMatrix3Column(A,D){return this.fromArray(A.elements,D*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,D=0){return this.x=A[D],this.y=A[D+1],this.z=A[D+2],this}toArray(A=[],D=0){return A[D]=this.x,A[D+1]=this.y,A[D+2]=this.z,A}fromBufferAttribute(A,D){return this.x=A.getX(D),this.y=A.getY(D),this.z=A.getZ(D),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,D=Math.random()*2-1,e=Math.sqrt(1-D*D);return this.x=e*Math.cos(A),this.y=D,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ls=new f,Co=new $D,oe=class{constructor(A=new f(1/0,1/0,1/0),D=new f(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=D}set(A,D){return this.min.copy(A),this.max.copy(D),this}setFromArray(A){this.makeEmpty();for(let D=0,e=A.length;D<e;D+=3)this.expandByPoint(tt.fromArray(A,D));return this}setFromBufferAttribute(A){this.makeEmpty();for(let D=0,e=A.count;D<e;D++)this.expandByPoint(tt.fromBufferAttribute(A,D));return this}setFromPoints(A){this.makeEmpty();for(let D=0,e=A.length;D<e;D++)this.expandByPoint(A[D]);return this}setFromCenterAndSize(A,D){let e=tt.copy(D).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,D=!1){return this.makeEmpty(),this.expandByObject(A,D)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,D=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let C=e.getAttribute("position");if(D===!0&&C!==void 0&&A.isInstancedMesh!==!0)for(let P=0,B=C.count;P<B;P++)A.isMesh===!0?A.getVertexPosition(P,tt):tt.fromBufferAttribute(C,P),tt.applyMatrix4(A.matrixWorld),this.expandByPoint(tt);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),SB.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),SB.copy(e.boundingBox)),SB.applyMatrix4(A.matrixWorld),this.union(SB)}let t=A.children;for(let C=0,P=t.length;C<P;C++)this.expandByObject(t[C],D);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,D){return D.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,tt),tt.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let D,e;return A.normal.x>0?(D=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(D=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(D+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(D+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(D+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(D+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),D<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(aP),kB.subVectors(this.max,aP),oC.subVectors(A.a,aP),rC.subVectors(A.b,aP),MC.subVectors(A.c,aP),ti.subVectors(rC,oC),ii.subVectors(MC,rC),Oi.subVectors(oC,MC);let D=[0,-ti.z,ti.y,0,-ii.z,ii.y,0,-Oi.z,Oi.y,ti.z,0,-ti.x,ii.z,0,-ii.x,Oi.z,0,-Oi.x,-ti.y,ti.x,0,-ii.y,ii.x,0,-Oi.y,Oi.x,0];return!us(D,oC,rC,MC,kB)||(D=[1,0,0,0,1,0,0,0,1],!us(D,oC,rC,MC,kB))?!1:(VB.crossVectors(ti,ii),D=[VB.x,VB.y,VB.z],us(D,oC,rC,MC,kB))}clampPoint(A,D){return D.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,tt).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(tt).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Lt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Lt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Lt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Lt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Lt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Lt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Lt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Lt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Lt),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},Lt=[new f,new f,new f,new f,new f,new f,new f,new f],tt=new f,SB=new oe,oC=new f,rC=new f,MC=new f,ti=new f,ii=new f,Oi=new f,aP=new f,kB=new f,VB=new f,hi=new f;function us(i,A,D,e,t){for(let C=0,P=i.length-3;C<=P;C+=3){hi.fromArray(i,C);let B=t.x*Math.abs(hi.x)+t.y*Math.abs(hi.y)+t.z*Math.abs(hi.z),g=A.dot(hi),w=D.dot(hi),s=e.dot(hi);if(Math.max(-Math.max(g,w,s),Math.min(g,w,s))>B)return!1}return!0}var ic=new oe,EP=new f,ds=new f,Ne=class{constructor(A=new f,D=-1){this.isSphere=!0,this.center=A,this.radius=D}set(A,D){return this.center.copy(A),this.radius=D,this}setFromPoints(A,D){let e=this.center;D!==void 0?e.copy(D):ic.setFromPoints(A).getCenter(e);let t=0;for(let C=0,P=A.length;C<P;C++)t=Math.max(t,e.distanceToSquared(A[C]));return this.radius=Math.sqrt(t),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let D=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=D*D}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,D){let e=this.center.distanceToSquared(A);return D.copy(A),e>this.radius*this.radius&&(D.sub(this.center).normalize(),D.multiplyScalar(this.radius).add(this.center)),D}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;EP.subVectors(A,this.center);let D=EP.lengthSq();if(D>this.radius*this.radius){let e=Math.sqrt(D),t=(e-this.radius)*.5;this.center.addScaledVector(EP,t/e),this.radius+=t}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(ds.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(EP.copy(A.center).add(ds)),this.expandByPoint(EP.copy(A.center).sub(ds))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nt=new f,Os=new f,ZB=new f,Ci=new f,hs=new f,HB=new f,Us=new f,wi=class{constructor(A=new f,D=new f(0,0,-1)){this.origin=A,this.direction=D}set(A,D){return this.origin.copy(A),this.direction.copy(D),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,D){return D.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,Nt)),this}closestPointToPoint(A,D){D.subVectors(A,this.origin);let e=D.dot(this.direction);return e<0?D.copy(this.origin):D.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let D=Nt.subVectors(A,this.origin).dot(this.direction);return D<0?this.origin.distanceToSquared(A):(Nt.copy(this.origin).addScaledVector(this.direction,D),Nt.distanceToSquared(A))}distanceSqToSegment(A,D,e,t){Os.copy(A).add(D).multiplyScalar(.5),ZB.copy(D).sub(A).normalize(),Ci.copy(this.origin).sub(Os);let C=A.distanceTo(D)*.5,P=-this.direction.dot(ZB),B=Ci.dot(this.direction),g=-Ci.dot(ZB),w=Ci.lengthSq(),s=Math.abs(1-P*P),n,I,o,M;if(s>0)if(n=P*g-B,I=P*B-g,M=C*s,n>=0)if(I>=-M)if(I<=M){let a=1/s;n*=a,I*=a,o=n*(n+P*I+2*B)+I*(P*n+I+2*g)+w}else I=C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*g)+w;else I=-C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*g)+w;else I<=-M?(n=Math.max(0,-(-P*C+B)),I=n>0?-C:Math.min(Math.max(-C,-g),C),o=-n*n+I*(I+2*g)+w):I<=M?(n=0,I=Math.min(Math.max(-C,-g),C),o=I*(I+2*g)+w):(n=Math.max(0,-(P*C+B)),I=n>0?C:Math.min(Math.max(-C,-g),C),o=-n*n+I*(I+2*g)+w);else I=P>0?-C:C,n=Math.max(0,-(P*I+B)),o=-n*n+I*(I+2*g)+w;return e&&e.copy(this.origin).addScaledVector(this.direction,n),t&&t.copy(Os).addScaledVector(ZB,I),o}intersectSphere(A,D){Nt.subVectors(A.center,this.origin);let e=Nt.dot(this.direction),t=Nt.dot(Nt)-e*e,C=A.radius*A.radius;if(t>C)return null;let P=Math.sqrt(C-t),B=e-P,g=e+P;return g<0?null:B<0?this.at(g,D):this.at(B,D)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let D=A.normal.dot(this.direction);if(D===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/D;return e>=0?e:null}intersectPlane(A,D){let e=this.distanceToPlane(A);return e===null?null:this.at(e,D)}intersectsPlane(A){let D=A.distanceToPoint(this.origin);return D===0||A.normal.dot(this.direction)*D<0}intersectBox(A,D){let e,t,C,P,B,g,w=1/this.direction.x,s=1/this.direction.y,n=1/this.direction.z,I=this.origin;return w>=0?(e=(A.min.x-I.x)*w,t=(A.max.x-I.x)*w):(e=(A.max.x-I.x)*w,t=(A.min.x-I.x)*w),s>=0?(C=(A.min.y-I.y)*s,P=(A.max.y-I.y)*s):(C=(A.max.y-I.y)*s,P=(A.min.y-I.y)*s),e>P||C>t||((C>e||isNaN(e))&&(e=C),(P<t||isNaN(t))&&(t=P),n>=0?(B=(A.min.z-I.z)*n,g=(A.max.z-I.z)*n):(B=(A.max.z-I.z)*n,g=(A.min.z-I.z)*n),e>g||B>t)||((B>e||e!==e)&&(e=B),(g<t||t!==t)&&(t=g),t<0)?null:this.at(e>=0?e:t,D)}intersectsBox(A){return this.intersectBox(A,Nt)!==null}intersectTriangle(A,D,e,t,C){hs.subVectors(D,A),HB.subVectors(e,A),Us.crossVectors(hs,HB);let P=this.direction.dot(Us),B;if(P>0){if(t)return null;B=1}else if(P<0)B=-1,P=-P;else return null;Ci.subVectors(this.origin,A);let g=B*this.direction.dot(HB.crossVectors(Ci,HB));if(g<0)return null;let w=B*this.direction.dot(hs.cross(Ci));if(w<0||g+w>P)return null;let s=-B*Ci.dot(Us);return s<0?null:this.at(s/P,C)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kA=class i{constructor(A,D,e,t,C,P,B,g,w,s,n,I,o,M,a,c){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,D,e,t,C,P,B,g,w,s,n,I,o,M,a,c)}set(A,D,e,t,C,P,B,g,w,s,n,I,o,M,a,c){let r=this.elements;return r[0]=A,r[4]=D,r[8]=e,r[12]=t,r[1]=C,r[5]=P,r[9]=B,r[13]=g,r[2]=w,r[6]=s,r[10]=n,r[14]=I,r[3]=o,r[7]=M,r[11]=a,r[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(A){let D=this.elements,e=A.elements;return D[0]=e[0],D[1]=e[1],D[2]=e[2],D[3]=e[3],D[4]=e[4],D[5]=e[5],D[6]=e[6],D[7]=e[7],D[8]=e[8],D[9]=e[9],D[10]=e[10],D[11]=e[11],D[12]=e[12],D[13]=e[13],D[14]=e[14],D[15]=e[15],this}copyPosition(A){let D=this.elements,e=A.elements;return D[12]=e[12],D[13]=e[13],D[14]=e[14],this}setFromMatrix3(A){let D=A.elements;return this.set(D[0],D[3],D[6],0,D[1],D[4],D[7],0,D[2],D[5],D[8],0,0,0,0,1),this}extractBasis(A,D,e){return A.setFromMatrixColumn(this,0),D.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this}makeBasis(A,D,e){return this.set(A.x,D.x,e.x,0,A.y,D.y,e.y,0,A.z,D.z,e.z,0,0,0,0,1),this}extractRotation(A){let D=this.elements,e=A.elements,t=1/cC.setFromMatrixColumn(A,0).length(),C=1/cC.setFromMatrixColumn(A,1).length(),P=1/cC.setFromMatrixColumn(A,2).length();return D[0]=e[0]*t,D[1]=e[1]*t,D[2]=e[2]*t,D[3]=0,D[4]=e[4]*C,D[5]=e[5]*C,D[6]=e[6]*C,D[7]=0,D[8]=e[8]*P,D[9]=e[9]*P,D[10]=e[10]*P,D[11]=0,D[12]=0,D[13]=0,D[14]=0,D[15]=1,this}makeRotationFromEuler(A){let D=this.elements,e=A.x,t=A.y,C=A.z,P=Math.cos(e),B=Math.sin(e),g=Math.cos(t),w=Math.sin(t),s=Math.cos(C),n=Math.sin(C);if(A.order==="XYZ"){let I=P*s,o=P*n,M=B*s,a=B*n;D[0]=g*s,D[4]=-g*n,D[8]=w,D[1]=o+M*w,D[5]=I-a*w,D[9]=-B*g,D[2]=a-I*w,D[6]=M+o*w,D[10]=P*g}else if(A.order==="YXZ"){let I=g*s,o=g*n,M=w*s,a=w*n;D[0]=I+a*B,D[4]=M*B-o,D[8]=P*w,D[1]=P*n,D[5]=P*s,D[9]=-B,D[2]=o*B-M,D[6]=a+I*B,D[10]=P*g}else if(A.order==="ZXY"){let I=g*s,o=g*n,M=w*s,a=w*n;D[0]=I-a*B,D[4]=-P*n,D[8]=M+o*B,D[1]=o+M*B,D[5]=P*s,D[9]=a-I*B,D[2]=-P*w,D[6]=B,D[10]=P*g}else if(A.order==="ZYX"){let I=P*s,o=P*n,M=B*s,a=B*n;D[0]=g*s,D[4]=M*w-o,D[8]=I*w+a,D[1]=g*n,D[5]=a*w+I,D[9]=o*w-M,D[2]=-w,D[6]=B*g,D[10]=P*g}else if(A.order==="YZX"){let I=P*g,o=P*w,M=B*g,a=B*w;D[0]=g*s,D[4]=a-I*n,D[8]=M*n+o,D[1]=n,D[5]=P*s,D[9]=-B*s,D[2]=-w*s,D[6]=o*n+M,D[10]=I-a*n}else if(A.order==="XZY"){let I=P*g,o=P*w,M=B*g,a=B*w;D[0]=g*s,D[4]=-n,D[8]=w*s,D[1]=I*n+a,D[5]=P*s,D[9]=o*n-M,D[2]=M*n-o,D[6]=B*s,D[10]=a*n+I}return D[3]=0,D[7]=0,D[11]=0,D[12]=0,D[13]=0,D[14]=0,D[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Cc,A,Pc)}lookAt(A,D,e){let t=this.elements;return xe.subVectors(A,D),xe.lengthSq()===0&&(xe.z=1),xe.normalize(),Pi.crossVectors(e,xe),Pi.lengthSq()===0&&(Math.abs(e.z)===1?xe.x+=1e-4:xe.z+=1e-4,xe.normalize(),Pi.crossVectors(e,xe)),Pi.normalize(),JB.crossVectors(xe,Pi),t[0]=Pi.x,t[4]=JB.x,t[8]=xe.x,t[1]=Pi.y,t[5]=JB.y,t[9]=xe.y,t[2]=Pi.z,t[6]=JB.z,t[10]=xe.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,D){let e=A.elements,t=D.elements,C=this.elements,P=e[0],B=e[4],g=e[8],w=e[12],s=e[1],n=e[5],I=e[9],o=e[13],M=e[2],a=e[6],c=e[10],r=e[14],d=e[3],Q=e[7],E=e[11],u=e[15],l=t[0],O=t[4],U=t[8],j=t[12],z=t[1],G=t[5],x=t[9],Y=t[13],R=t[2],X=t[6],F=t[10],AA=t[14],Z=t[3],PA=t[7],MA=t[11],dA=t[15];return C[0]=P*l+B*z+g*R+w*Z,C[4]=P*O+B*G+g*X+w*PA,C[8]=P*U+B*x+g*F+w*MA,C[12]=P*j+B*Y+g*AA+w*dA,C[1]=s*l+n*z+I*R+o*Z,C[5]=s*O+n*G+I*X+o*PA,C[9]=s*U+n*x+I*F+o*MA,C[13]=s*j+n*Y+I*AA+o*dA,C[2]=M*l+a*z+c*R+r*Z,C[6]=M*O+a*G+c*X+r*PA,C[10]=M*U+a*x+c*F+r*MA,C[14]=M*j+a*Y+c*AA+r*dA,C[3]=d*l+Q*z+E*R+u*Z,C[7]=d*O+Q*G+E*X+u*PA,C[11]=d*U+Q*x+E*F+u*MA,C[15]=d*j+Q*Y+E*AA+u*dA,this}multiplyScalar(A){let D=this.elements;return D[0]*=A,D[4]*=A,D[8]*=A,D[12]*=A,D[1]*=A,D[5]*=A,D[9]*=A,D[13]*=A,D[2]*=A,D[6]*=A,D[10]*=A,D[14]*=A,D[3]*=A,D[7]*=A,D[11]*=A,D[15]*=A,this}determinant(){let A=this.elements,D=A[0],e=A[4],t=A[8],C=A[12],P=A[1],B=A[5],g=A[9],w=A[13],s=A[2],n=A[6],I=A[10],o=A[14],M=A[3],a=A[7],c=A[11],r=A[15];return M*(+C*g*n-t*w*n-C*B*I+e*w*I+t*B*o-e*g*o)+a*(+D*g*o-D*w*I+C*P*I-t*P*o+t*w*s-C*g*s)+c*(+D*w*n-D*B*o-C*P*n+e*P*o+C*B*s-e*w*s)+r*(-t*B*s-D*g*n+D*B*I+t*P*n-e*P*I+e*g*s)}transpose(){let A=this.elements,D;return D=A[1],A[1]=A[4],A[4]=D,D=A[2],A[2]=A[8],A[8]=D,D=A[6],A[6]=A[9],A[9]=D,D=A[3],A[3]=A[12],A[12]=D,D=A[7],A[7]=A[13],A[13]=D,D=A[11],A[11]=A[14],A[14]=D,this}setPosition(A,D,e){let t=this.elements;return A.isVector3?(t[12]=A.x,t[13]=A.y,t[14]=A.z):(t[12]=A,t[13]=D,t[14]=e),this}invert(){let A=this.elements,D=A[0],e=A[1],t=A[2],C=A[3],P=A[4],B=A[5],g=A[6],w=A[7],s=A[8],n=A[9],I=A[10],o=A[11],M=A[12],a=A[13],c=A[14],r=A[15],d=n*c*w-a*I*w+a*g*o-B*c*o-n*g*r+B*I*r,Q=M*I*w-s*c*w-M*g*o+P*c*o+s*g*r-P*I*r,E=s*a*w-M*n*w+M*B*o-P*a*o-s*B*r+P*n*r,u=M*n*g-s*a*g-M*B*I+P*a*I+s*B*c-P*n*c,l=D*d+e*Q+t*E+C*u;if(l===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/l;return A[0]=d*O,A[1]=(a*I*C-n*c*C-a*t*o+e*c*o+n*t*r-e*I*r)*O,A[2]=(B*c*C-a*g*C+a*t*w-e*c*w-B*t*r+e*g*r)*O,A[3]=(n*g*C-B*I*C-n*t*w+e*I*w+B*t*o-e*g*o)*O,A[4]=Q*O,A[5]=(s*c*C-M*I*C+M*t*o-D*c*o-s*t*r+D*I*r)*O,A[6]=(M*g*C-P*c*C-M*t*w+D*c*w+P*t*r-D*g*r)*O,A[7]=(P*I*C-s*g*C+s*t*w-D*I*w-P*t*o+D*g*o)*O,A[8]=E*O,A[9]=(M*n*C-s*a*C-M*e*o+D*a*o+s*e*r-D*n*r)*O,A[10]=(P*a*C-M*B*C+M*e*w-D*a*w-P*e*r+D*B*r)*O,A[11]=(s*B*C-P*n*C-s*e*w+D*n*w+P*e*o-D*B*o)*O,A[12]=u*O,A[13]=(s*a*t-M*n*t+M*e*I-D*a*I-s*e*c+D*n*c)*O,A[14]=(M*B*t-P*a*t-M*e*g+D*a*g+P*e*c-D*B*c)*O,A[15]=(P*n*t-s*B*t+s*e*g-D*n*g-P*e*I+D*B*I)*O,this}scale(A){let D=this.elements,e=A.x,t=A.y,C=A.z;return D[0]*=e,D[4]*=t,D[8]*=C,D[1]*=e,D[5]*=t,D[9]*=C,D[2]*=e,D[6]*=t,D[10]*=C,D[3]*=e,D[7]*=t,D[11]*=C,this}getMaxScaleOnAxis(){let A=this.elements,D=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],t=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(D,e,t))}makeTranslation(A,D,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,D,0,0,1,e,0,0,0,1),this}makeRotationX(A){let D=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,D,-e,0,0,e,D,0,0,0,0,1),this}makeRotationY(A){let D=Math.cos(A),e=Math.sin(A);return this.set(D,0,e,0,0,1,0,0,-e,0,D,0,0,0,0,1),this}makeRotationZ(A){let D=Math.cos(A),e=Math.sin(A);return this.set(D,-e,0,0,e,D,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,D){let e=Math.cos(D),t=Math.sin(D),C=1-e,P=A.x,B=A.y,g=A.z,w=C*P,s=C*B;return this.set(w*P+e,w*B-t*g,w*g+t*B,0,w*B+t*g,s*B+e,s*g-t*P,0,w*g-t*B,s*g+t*P,C*g*g+e,0,0,0,0,1),this}makeScale(A,D,e){return this.set(A,0,0,0,0,D,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,D,e,t,C,P){return this.set(1,e,C,0,A,1,P,0,D,t,1,0,0,0,0,1),this}compose(A,D,e){let t=this.elements,C=D._x,P=D._y,B=D._z,g=D._w,w=C+C,s=P+P,n=B+B,I=C*w,o=C*s,M=C*n,a=P*s,c=P*n,r=B*n,d=g*w,Q=g*s,E=g*n,u=e.x,l=e.y,O=e.z;return t[0]=(1-(a+r))*u,t[1]=(o+E)*u,t[2]=(M-Q)*u,t[3]=0,t[4]=(o-E)*l,t[5]=(1-(I+r))*l,t[6]=(c+d)*l,t[7]=0,t[8]=(M+Q)*O,t[9]=(c-d)*O,t[10]=(1-(I+a))*O,t[11]=0,t[12]=A.x,t[13]=A.y,t[14]=A.z,t[15]=1,this}decompose(A,D,e){let t=this.elements,C=cC.set(t[0],t[1],t[2]).length(),P=cC.set(t[4],t[5],t[6]).length(),B=cC.set(t[8],t[9],t[10]).length();this.determinant()<0&&(C=-C),A.x=t[12],A.y=t[13],A.z=t[14],it.copy(this);let w=1/C,s=1/P,n=1/B;return it.elements[0]*=w,it.elements[1]*=w,it.elements[2]*=w,it.elements[4]*=s,it.elements[5]*=s,it.elements[6]*=s,it.elements[8]*=n,it.elements[9]*=n,it.elements[10]*=n,D.setFromRotationMatrix(it),e.x=C,e.y=P,e.z=B,this}makePerspective(A,D,e,t,C,P,B=Qt){let g=this.elements,w=2*C/(D-A),s=2*C/(e-t),n=(D+A)/(D-A),I=(e+t)/(e-t),o,M;if(B===Qt)o=-(P+C)/(P-C),M=-2*P*C/(P-C);else if(B===NP)o=-P/(P-C),M=-P*C/(P-C);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+B);return g[0]=w,g[4]=0,g[8]=n,g[12]=0,g[1]=0,g[5]=s,g[9]=I,g[13]=0,g[2]=0,g[6]=0,g[10]=o,g[14]=M,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(A,D,e,t,C,P,B=Qt){let g=this.elements,w=1/(D-A),s=1/(e-t),n=1/(P-C),I=(D+A)*w,o=(e+t)*s,M,a;if(B===Qt)M=(P+C)*n,a=-2*n;else if(B===NP)M=C*n,a=-1*n;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+B);return g[0]=2*w,g[4]=0,g[8]=0,g[12]=-I,g[1]=0,g[5]=2*s,g[9]=0,g[13]=-o,g[2]=0,g[6]=0,g[10]=a,g[14]=-M,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(A){let D=this.elements,e=A.elements;for(let t=0;t<16;t++)if(D[t]!==e[t])return!1;return!0}fromArray(A,D=0){for(let e=0;e<16;e++)this.elements[e]=A[e+D];return this}toArray(A=[],D=0){let e=this.elements;return A[D]=e[0],A[D+1]=e[1],A[D+2]=e[2],A[D+3]=e[3],A[D+4]=e[4],A[D+5]=e[5],A[D+6]=e[6],A[D+7]=e[7],A[D+8]=e[8],A[D+9]=e[9],A[D+10]=e[10],A[D+11]=e[11],A[D+12]=e[12],A[D+13]=e[13],A[D+14]=e[14],A[D+15]=e[15],A}},cC=new f,it=new kA,Cc=new f(0,0,0),Pc=new f(1,1,1),Pi=new f,JB=new f,xe=new f,Po=new kA,Bo=new $D,wt=class i{constructor(A=0,D=0,e=0,t=i.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=D,this._z=e,this._order=t}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,D,e,t=this._order){return this._x=A,this._y=D,this._z=e,this._order=t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,D=this._order,e=!0){let t=A.elements,C=t[0],P=t[4],B=t[8],g=t[1],w=t[5],s=t[9],n=t[2],I=t[6],o=t[10];switch(D){case"XYZ":this._y=Math.asin(gD(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-s,o),this._z=Math.atan2(-P,C)):(this._x=Math.atan2(I,w),this._z=0);break;case"YXZ":this._x=Math.asin(-gD(s,-1,1)),Math.abs(s)<.9999999?(this._y=Math.atan2(B,o),this._z=Math.atan2(g,w)):(this._y=Math.atan2(-n,C),this._z=0);break;case"ZXY":this._x=Math.asin(gD(I,-1,1)),Math.abs(I)<.9999999?(this._y=Math.atan2(-n,o),this._z=Math.atan2(-P,w)):(this._y=0,this._z=Math.atan2(g,C));break;case"ZYX":this._y=Math.asin(-gD(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(I,o),this._z=Math.atan2(g,C)):(this._x=0,this._z=Math.atan2(-P,w));break;case"YZX":this._z=Math.asin(gD(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-s,w),this._y=Math.atan2(-n,C)):(this._x=0,this._y=Math.atan2(B,o));break;case"XZY":this._z=Math.asin(-gD(P,-1,1)),Math.abs(P)<.9999999?(this._x=Math.atan2(I,w),this._y=Math.atan2(B,C)):(this._x=Math.atan2(-s,o),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+D)}return this._order=D,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,D,e){return Po.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Po,D,e)}setFromVector3(A,D=this._order){return this.set(A.x,A.y,A.z,D)}reorder(A){return Bo.setFromEuler(this),this.setFromQuaternion(Bo,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],D=0){return A[D]=this._x,A[D+1]=this._y,A[D+2]=this._z,A[D+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wt.DEFAULT_ORDER="XYZ";var mC=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Bc=0,go=new f,aC=new $D,yt=new kA,KB=new f,zP=new f,gc=new f,wc=new $D,wo=new f(1,0,0),so=new f(0,1,0),no=new f(0,0,1),Io={type:"added"},sc={type:"removed"},EC={type:"childadded",child:null},fs={type:"childremoved",child:null},ND=class i extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bc++}),this.uuid=Bt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let A=new f,D=new wt,e=new $D,t=new f(1,1,1);function C(){e.setFromEuler(D,!1)}function P(){D.setFromQuaternion(e,void 0,!1)}D._onChange(C),e._onChange(P),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:D},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:t},modelViewMatrix:{value:new kA},normalMatrix:{value:new DD}}),this.matrix=new kA,this.matrixWorld=new kA,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,D){this.quaternion.setFromAxisAngle(A,D)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,D){return aC.setFromAxisAngle(A,D),this.quaternion.multiply(aC),this}rotateOnWorldAxis(A,D){return aC.setFromAxisAngle(A,D),this.quaternion.premultiply(aC),this}rotateX(A){return this.rotateOnAxis(wo,A)}rotateY(A){return this.rotateOnAxis(so,A)}rotateZ(A){return this.rotateOnAxis(no,A)}translateOnAxis(A,D){return go.copy(A).applyQuaternion(this.quaternion),this.position.add(go.multiplyScalar(D)),this}translateX(A){return this.translateOnAxis(wo,A)}translateY(A){return this.translateOnAxis(so,A)}translateZ(A){return this.translateOnAxis(no,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(yt.copy(this.matrixWorld).invert())}lookAt(A,D,e){A.isVector3?KB.copy(A):KB.set(A,D,e);let t=this.parent;this.updateWorldMatrix(!0,!1),zP.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yt.lookAt(zP,KB,this.up):yt.lookAt(KB,zP,this.up),this.quaternion.setFromRotationMatrix(yt),t&&(yt.extractRotation(t.matrixWorld),aC.setFromRotationMatrix(yt),this.quaternion.premultiply(aC.invert()))}add(A){if(arguments.length>1){for(let D=0;D<arguments.length;D++)this.add(arguments[D]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Io),EC.child=A,this.dispatchEvent(EC),EC.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let D=this.children.indexOf(A);return D!==-1&&(A.parent=null,this.children.splice(D,1),A.dispatchEvent(sc),fs.child=A,this.dispatchEvent(fs),fs.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),yt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),yt.multiply(A.parent.matrixWorld)),A.applyMatrix4(yt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Io),EC.child=A,this.dispatchEvent(EC),EC.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,D){if(this[A]===D)return this;for(let e=0,t=this.children.length;e<t;e++){let P=this.children[e].getObjectByProperty(A,D);if(P!==void 0)return P}}getObjectsByProperty(A,D,e=[]){this[A]===D&&e.push(this);let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].getObjectsByProperty(A,D,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zP,A,gc),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zP,wc,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let D=this.matrixWorld.elements;return A.set(D[8],D[9],D[10]).normalize()}raycast(){}traverse(A){A(this);let D=this.children;for(let e=0,t=D.length;e<t;e++)D[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let D=this.children;for(let e=0,t=D.length;e<t;e++)D[e].traverseVisible(A)}traverseAncestors(A){let D=this.parent;D!==null&&(A(D),D.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let D=this.children;for(let e=0,t=D.length;e<t;e++)D[e].updateMatrixWorld(A)}updateWorldMatrix(A,D){let e=this.parent;if(A===!0&&e!==null&&e.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),D===!0){let t=this.children;for(let C=0,P=t.length;C<P;C++)t[C].updateWorldMatrix(!1,!0)}}toJSON(A){let D=A===void 0||typeof A=="string",e={};D&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let t={};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.castShadow===!0&&(t.castShadow=!0),this.receiveShadow===!0&&(t.receiveShadow=!0),this.visible===!1&&(t.visible=!1),this.frustumCulled===!1&&(t.frustumCulled=!1),this.renderOrder!==0&&(t.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(t.userData=this.userData),t.layers=this.layers.mask,t.matrix=this.matrix.toArray(),t.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(t.matrixAutoUpdate=!1),this.isInstancedMesh&&(t.type="InstancedMesh",t.count=this.count,t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(t.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(t.type="BatchedMesh",t.perObjectFrustumCulled=this.perObjectFrustumCulled,t.sortObjects=this.sortObjects,t.drawRanges=this._drawRanges,t.reservedRanges=this._reservedRanges,t.visibility=this._visibility,t.active=this._active,t.bounds=this._bounds.map(B=>({boxInitialized:B.boxInitialized,boxMin:B.box.min.toArray(),boxMax:B.box.max.toArray(),sphereInitialized:B.sphereInitialized,sphereRadius:B.sphere.radius,sphereCenter:B.sphere.center.toArray()})),t.maxInstanceCount=this._maxInstanceCount,t.maxVertexCount=this._maxVertexCount,t.maxIndexCount=this._maxIndexCount,t.geometryInitialized=this._geometryInitialized,t.geometryCount=this._geometryCount,t.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(t.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(t.boundingSphere={center:t.boundingSphere.center.toArray(),radius:t.boundingSphere.radius}),this.boundingBox!==null&&(t.boundingBox={min:t.boundingBox.min.toArray(),max:t.boundingBox.max.toArray()}));function C(B,g){return B[g.uuid]===void 0&&(B[g.uuid]=g.toJSON(A)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?t.background=this.background.toJSON():this.background.isTexture&&(t.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(t.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){t.geometry=C(A.geometries,this.geometry);let B=this.geometry.parameters;if(B!==void 0&&B.shapes!==void 0){let g=B.shapes;if(Array.isArray(g))for(let w=0,s=g.length;w<s;w++){let n=g[w];C(A.shapes,n)}else C(A.shapes,g)}}if(this.isSkinnedMesh&&(t.bindMode=this.bindMode,t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(C(A.skeletons,this.skeleton),t.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let B=[];for(let g=0,w=this.material.length;g<w;g++)B.push(C(A.materials,this.material[g]));t.material=B}else t.material=C(A.materials,this.material);if(this.children.length>0){t.children=[];for(let B=0;B<this.children.length;B++)t.children.push(this.children[B].toJSON(A).object)}if(this.animations.length>0){t.animations=[];for(let B=0;B<this.animations.length;B++){let g=this.animations[B];t.animations.push(C(A.animations,g))}}if(D){let B=P(A.geometries),g=P(A.materials),w=P(A.textures),s=P(A.images),n=P(A.shapes),I=P(A.skeletons),o=P(A.animations),M=P(A.nodes);B.length>0&&(e.geometries=B),g.length>0&&(e.materials=g),w.length>0&&(e.textures=w),s.length>0&&(e.images=s),n.length>0&&(e.shapes=n),I.length>0&&(e.skeletons=I),o.length>0&&(e.animations=o),M.length>0&&(e.nodes=M)}return e.object=t,e;function P(B){let g=[];for(let w in B){let s=B[w];delete s.metadata,g.push(s)}return g}}clone(A){return new this.constructor().copy(this,A)}copy(A,D=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),D===!0)for(let e=0;e<A.children.length;e++){let t=A.children[e];this.add(t.clone())}return this}};ND.DEFAULT_UP=new f(0,1,0);ND.DEFAULT_MATRIX_AUTO_UPDATE=!0;ND.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ct=new f,xt=new f,Gs=new f,Yt=new f,zC=new f,QC=new f,oo=new f,ms=new f,Ls=new f,Ns=new f,ys=new TD,xs=new TD,Ys=new TD,Rt=class i{constructor(A=new f,D=new f,e=new f){this.a=A,this.b=D,this.c=e}static getNormal(A,D,e,t){t.subVectors(e,D),Ct.subVectors(A,D),t.cross(Ct);let C=t.lengthSq();return C>0?t.multiplyScalar(1/Math.sqrt(C)):t.set(0,0,0)}static getBarycoord(A,D,e,t,C){Ct.subVectors(t,D),xt.subVectors(e,D),Gs.subVectors(A,D);let P=Ct.dot(Ct),B=Ct.dot(xt),g=Ct.dot(Gs),w=xt.dot(xt),s=xt.dot(Gs),n=P*w-B*B;if(n===0)return C.set(0,0,0),null;let I=1/n,o=(w*g-B*s)*I,M=(P*s-B*g)*I;return C.set(1-o-M,M,o)}static containsPoint(A,D,e,t){return this.getBarycoord(A,D,e,t,Yt)===null?!1:Yt.x>=0&&Yt.y>=0&&Yt.x+Yt.y<=1}static getInterpolation(A,D,e,t,C,P,B,g){return this.getBarycoord(A,D,e,t,Yt)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(C,Yt.x),g.addScaledVector(P,Yt.y),g.addScaledVector(B,Yt.z),g)}static getInterpolatedAttribute(A,D,e,t,C,P){return ys.setScalar(0),xs.setScalar(0),Ys.setScalar(0),ys.fromBufferAttribute(A,D),xs.fromBufferAttribute(A,e),Ys.fromBufferAttribute(A,t),P.setScalar(0),P.addScaledVector(ys,C.x),P.addScaledVector(xs,C.y),P.addScaledVector(Ys,C.z),P}static isFrontFacing(A,D,e,t){return Ct.subVectors(e,D),xt.subVectors(A,D),Ct.cross(xt).dot(t)<0}set(A,D,e){return this.a.copy(A),this.b.copy(D),this.c.copy(e),this}setFromPointsAndIndices(A,D,e,t){return this.a.copy(A[D]),this.b.copy(A[e]),this.c.copy(A[t]),this}setFromAttributeAndIndices(A,D,e,t){return this.a.fromBufferAttribute(A,D),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,t),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return Ct.subVectors(this.c,this.b),xt.subVectors(this.a,this.b),Ct.cross(xt).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return i.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,D){return i.getBarycoord(A,this.a,this.b,this.c,D)}getInterpolation(A,D,e,t,C){return i.getInterpolation(A,this.a,this.b,this.c,D,e,t,C)}containsPoint(A){return i.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return i.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,D){let e=this.a,t=this.b,C=this.c,P,B;zC.subVectors(t,e),QC.subVectors(C,e),ms.subVectors(A,e);let g=zC.dot(ms),w=QC.dot(ms);if(g<=0&&w<=0)return D.copy(e);Ls.subVectors(A,t);let s=zC.dot(Ls),n=QC.dot(Ls);if(s>=0&&n<=s)return D.copy(t);let I=g*n-s*w;if(I<=0&&g>=0&&s<=0)return P=g/(g-s),D.copy(e).addScaledVector(zC,P);Ns.subVectors(A,C);let o=zC.dot(Ns),M=QC.dot(Ns);if(M>=0&&o<=M)return D.copy(C);let a=o*w-g*M;if(a<=0&&w>=0&&M<=0)return B=w/(w-M),D.copy(e).addScaledVector(QC,B);let c=s*M-o*n;if(c<=0&&n-s>=0&&o-M>=0)return oo.subVectors(C,t),B=(n-s)/(n-s+(o-M)),D.copy(t).addScaledVector(oo,B);let r=1/(c+a+I);return P=a*r,B=I*r,D.copy(e).addScaledVector(zC,P).addScaledVector(QC,B)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ur={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},XB={h:0,s:0,l:0};function bs(i,A,D){return D<0&&(D+=1),D>1&&(D-=1),D<1/6?i+(A-i)*6*D:D<1/2?A:D<2/3?i+(A-i)*6*(2/3-D):i}var QA=class{constructor(A,D,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,D,e)}set(A,D,e){if(D===void 0&&e===void 0){let t=A;t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t)}else this.setRGB(A,D,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,D=ID){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,nD.toWorkingColorSpace(this,D),this}setRGB(A,D,e,t=nD.workingColorSpace){return this.r=A,this.g=D,this.b=e,nD.toWorkingColorSpace(this,t),this}setHSL(A,D,e,t=nD.workingColorSpace){if(A=un(A,1),D=gD(D,0,1),e=gD(e,0,1),D===0)this.r=this.g=this.b=e;else{let C=e<=.5?e*(1+D):e+D-e*D,P=2*e-C;this.r=bs(P,C,A+1/3),this.g=bs(P,C,A),this.b=bs(P,C,A-1/3)}return nD.toWorkingColorSpace(this,t),this}setStyle(A,D=ID){function e(C){C!==void 0&&parseFloat(C)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let t;if(t=/^(\w+)\(([^\)]*)\)/.exec(A)){let C,P=t[1],B=t[2];switch(P){case"rgb":case"rgba":if(C=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return e(C[4]),this.setRGB(Math.min(255,parseInt(C[1],10))/255,Math.min(255,parseInt(C[2],10))/255,Math.min(255,parseInt(C[3],10))/255,D);if(C=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return e(C[4]),this.setRGB(Math.min(100,parseInt(C[1],10))/100,Math.min(100,parseInt(C[2],10))/100,Math.min(100,parseInt(C[3],10))/100,D);break;case"hsl":case"hsla":if(C=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(B))return e(C[4]),this.setHSL(parseFloat(C[1])/360,parseFloat(C[2])/100,parseFloat(C[3])/100,D);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(A)){let C=t[1],P=C.length;if(P===3)return this.setRGB(parseInt(C.charAt(0),16)/15,parseInt(C.charAt(1),16)/15,parseInt(C.charAt(2),16)/15,D);if(P===6)return this.setHex(parseInt(C,16),D);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,D);return this}setColorName(A,D=ID){let e=Ur[A.toLowerCase()];return e!==void 0?this.setHex(e,D):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=pt(A.r),this.g=pt(A.g),this.b=pt(A.b),this}copyLinearToSRGB(A){return this.r=UC(A.r),this.g=UC(A.g),this.b=UC(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ID){return nD.fromWorkingColorSpace(Ee.copy(this),A),Math.round(gD(Ee.r*255,0,255))*65536+Math.round(gD(Ee.g*255,0,255))*256+Math.round(gD(Ee.b*255,0,255))}getHexString(A=ID){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,D=nD.workingColorSpace){nD.fromWorkingColorSpace(Ee.copy(this),D);let e=Ee.r,t=Ee.g,C=Ee.b,P=Math.max(e,t,C),B=Math.min(e,t,C),g,w,s=(B+P)/2;if(B===P)g=0,w=0;else{let n=P-B;switch(w=s<=.5?n/(P+B):n/(2-P-B),P){case e:g=(t-C)/n+(t<C?6:0);break;case t:g=(C-e)/n+2;break;case C:g=(e-t)/n+4;break}g/=6}return A.h=g,A.s=w,A.l=s,A}getRGB(A,D=nD.workingColorSpace){return nD.fromWorkingColorSpace(Ee.copy(this),D),A.r=Ee.r,A.g=Ee.g,A.b=Ee.b,A}getStyle(A=ID){nD.fromWorkingColorSpace(Ee.copy(this),A);let D=Ee.r,e=Ee.g,t=Ee.b;return A!==ID?`color(${A} ${D.toFixed(3)} ${e.toFixed(3)} ${t.toFixed(3)})`:`rgb(${Math.round(D*255)},${Math.round(e*255)},${Math.round(t*255)})`}offsetHSL(A,D,e){return this.getHSL(Bi),this.setHSL(Bi.h+A,Bi.s+D,Bi.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,D){return this.r=A.r+D.r,this.g=A.g+D.g,this.b=A.b+D.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,D){return this.r+=(A.r-this.r)*D,this.g+=(A.g-this.g)*D,this.b+=(A.b-this.b)*D,this}lerpColors(A,D,e){return this.r=A.r+(D.r-A.r)*e,this.g=A.g+(D.g-A.g)*e,this.b=A.b+(D.b-A.b)*e,this}lerpHSL(A,D){this.getHSL(Bi),A.getHSL(XB);let e=UP(Bi.h,XB.h,D),t=UP(Bi.s,XB.s,D),C=UP(Bi.l,XB.l,D);return this.setHSL(e,t,C),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let D=this.r,e=this.g,t=this.b,C=A.elements;return this.r=C[0]*D+C[3]*e+C[6]*t,this.g=C[1]*D+C[4]*e+C[7]*t,this.b=C[2]*D+C[5]*e+C[8]*t,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,D=0){return this.r=A[D],this.g=A[D+1],this.b=A[D+2],this}toArray(A=[],D=0){return A[D]=this.r,A[D+1]=this.g,A[D+2]=this.b,A}fromBufferAttribute(A,D){return this.r=A.getX(D),this.g=A.getY(D),this.b=A.getZ(D),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new QA;QA.NAMES=Ur;var nc=0,ze=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=Bt(),this.name="",this.type="Material",this.blending=yi,this.side=gt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ag,this.blendDst=Eg,this.blendEquation=be,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new QA(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_s,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let D in A){let e=A[D];if(e===void 0){console.warn(`THREE.Material: parameter '${D}' has value of undefined.`);continue}let t=this[D];if(t===void 0){console.warn(`THREE.Material: '${D}' is not a property of THREE.${this.type}.`);continue}t&&t.isColor?t.set(e):t&&t.isVector3&&e&&e.isVector3?t.copy(e):this[D]=e}}toJSON(A){let D=A===void 0||typeof A=="string";D&&(A={textures:{},images:{}});let e={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(e.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.shadowSide!==null&&(e.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(e.blending=this.blending),this.side!==gt&&(e.side=this.side),this.vertexColors===!0&&(e.vertexColors=!0),this.opacity<1&&(e.opacity=this.opacity),this.transparent===!0&&(e.transparent=!0),this.blendSrc!==ag&&(e.blendSrc=this.blendSrc),this.blendDst!==Eg&&(e.blendDst=this.blendDst),this.blendEquation!==be&&(e.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(e.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(e.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(e.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(e.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(e.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(e.depthFunc=this.depthFunc),this.depthTest===!1&&(e.depthTest=this.depthTest),this.depthWrite===!1&&(e.depthWrite=this.depthWrite),this.colorWrite===!1&&(e.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(e.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_s&&(e.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(e.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(e.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(e.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(e.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(e.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(e.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(e.rotation=this.rotation),this.polygonOffset===!0&&(e.polygonOffset=!0),this.polygonOffsetFactor!==0&&(e.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(e.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(e.linewidth=this.linewidth),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.dithering===!0&&(e.dithering=!0),this.alphaTest>0&&(e.alphaTest=this.alphaTest),this.alphaHash===!0&&(e.alphaHash=!0),this.alphaToCoverage===!0&&(e.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(e.premultipliedAlpha=!0),this.forceSinglePass===!0&&(e.forceSinglePass=!0),this.wireframe===!0&&(e.wireframe=!0),this.wireframeLinewidth>1&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(e.flatShading=!0),this.visible===!1&&(e.visible=!1),this.toneMapped===!1&&(e.toneMapped=!1),this.fog===!1&&(e.fog=!1),Object.keys(this.userData).length>0&&(e.userData=this.userData);function t(C){let P=[];for(let B in C){let g=C[B];delete g.metadata,P.push(g)}return P}if(D){let C=t(A.textures),P=t(A.images);C.length>0&&(e.textures=C),P.length>0&&(e.images=P)}return e}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let D=A.clippingPlanes,e=null;if(D!==null){let t=D.length;e=new Array(t);for(let C=0;C!==t;++C)e[C]=D[C].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},VD=class extends ze{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new QA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.combine=nn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var qD=new f,WB=new nA,UD=class{constructor(A,D,e=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=D,this.count=A!==void 0?A.length/D:0,this.normalized=e,this.usage=zg,this.updateRanges=[],this.gpuType=We,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,D){this.updateRanges.push({start:A,count:D})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,D,e){A*=this.itemSize,e*=D.itemSize;for(let t=0,C=this.itemSize;t<C;t++)this.array[A+t]=D.array[e+t];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let D=0,e=this.count;D<e;D++)WB.fromBufferAttribute(this,D),WB.applyMatrix3(A),this.setXY(D,WB.x,WB.y);else if(this.itemSize===3)for(let D=0,e=this.count;D<e;D++)qD.fromBufferAttribute(this,D),qD.applyMatrix3(A),this.setXYZ(D,qD.x,qD.y,qD.z);return this}applyMatrix4(A){for(let D=0,e=this.count;D<e;D++)qD.fromBufferAttribute(this,D),qD.applyMatrix4(A),this.setXYZ(D,qD.x,qD.y,qD.z);return this}applyNormalMatrix(A){for(let D=0,e=this.count;D<e;D++)qD.fromBufferAttribute(this,D),qD.applyNormalMatrix(A),this.setXYZ(D,qD.x,qD.y,qD.z);return this}transformDirection(A){for(let D=0,e=this.count;D<e;D++)qD.fromBufferAttribute(this,D),qD.transformDirection(A),this.setXYZ(D,qD.x,qD.y,qD.z);return this}set(A,D=0){return this.array.set(A,D),this}getComponent(A,D){let e=this.array[A*this.itemSize+D];return this.normalized&&(e=Pt(e,this.array)),e}setComponent(A,D,e){return this.normalized&&(e=hD(e,this.array)),this.array[A*this.itemSize+D]=e,this}getX(A){let D=this.array[A*this.itemSize];return this.normalized&&(D=Pt(D,this.array)),D}setX(A,D){return this.normalized&&(D=hD(D,this.array)),this.array[A*this.itemSize]=D,this}getY(A){let D=this.array[A*this.itemSize+1];return this.normalized&&(D=Pt(D,this.array)),D}setY(A,D){return this.normalized&&(D=hD(D,this.array)),this.array[A*this.itemSize+1]=D,this}getZ(A){let D=this.array[A*this.itemSize+2];return this.normalized&&(D=Pt(D,this.array)),D}setZ(A,D){return this.normalized&&(D=hD(D,this.array)),this.array[A*this.itemSize+2]=D,this}getW(A){let D=this.array[A*this.itemSize+3];return this.normalized&&(D=Pt(D,this.array)),D}setW(A,D){return this.normalized&&(D=hD(D,this.array)),this.array[A*this.itemSize+3]=D,this}setXY(A,D,e){return A*=this.itemSize,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array)),this.array[A+0]=D,this.array[A+1]=e,this}setXYZ(A,D,e,t){return A*=this.itemSize,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array),t=hD(t,this.array)),this.array[A+0]=D,this.array[A+1]=e,this.array[A+2]=t,this}setXYZW(A,D,e,t,C){return A*=this.itemSize,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array),t=hD(t,this.array),C=hD(C,this.array)),this.array[A+0]=D,this.array[A+1]=e,this.array[A+2]=t,this.array[A+3]=C,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==zg&&(A.usage=this.usage),A}};var YP=class extends UD{constructor(A,D,e){super(new Uint16Array(A),D,e)}};var bP=class extends UD{constructor(A,D,e){super(new Uint32Array(A),D,e)}};var mD=class extends UD{constructor(A,D,e){super(new Float32Array(A),D,e)}},Ic=0,Ke=new kA,Rs=new ND,TC=new f,Ye=new oe,QP=new oe,ge=new f,yD=class i extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=Bt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(On(A)?bP:YP)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,D){return this.attributes[A]=D,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,D,e=0){this.groups.push({start:A,count:D,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,D){this.drawRange.start=A,this.drawRange.count=D}applyMatrix4(A){let D=this.attributes.position;D!==void 0&&(D.applyMatrix4(A),D.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let C=new DD().getNormalMatrix(A);e.applyNormalMatrix(C),e.needsUpdate=!0}let t=this.attributes.tangent;return t!==void 0&&(t.transformDirection(A),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return Ke.makeRotationFromQuaternion(A),this.applyMatrix4(Ke),this}rotateX(A){return Ke.makeRotationX(A),this.applyMatrix4(Ke),this}rotateY(A){return Ke.makeRotationY(A),this.applyMatrix4(Ke),this}rotateZ(A){return Ke.makeRotationZ(A),this.applyMatrix4(Ke),this}translate(A,D,e){return Ke.makeTranslation(A,D,e),this.applyMatrix4(Ke),this}scale(A,D,e){return Ke.makeScale(A,D,e),this.applyMatrix4(Ke),this}lookAt(A){return Rs.lookAt(A),Rs.updateMatrix(),this.applyMatrix4(Rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(TC).negate(),this.translate(TC.x,TC.y,TC.z),this}setFromPoints(A){let D=this.getAttribute("position");if(D===void 0){let e=[];for(let t=0,C=A.length;t<C;t++){let P=A[t];e.push(P.x,P.y,P.z||0)}this.setAttribute("position",new mD(e,3))}else{let e=Math.min(A.length,D.count);for(let t=0;t<e;t++){let C=A[t];D.setXYZ(t,C.x,C.y,C.z||0)}A.length>D.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),D.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oe);let A=this.attributes.position,D=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new f(-1/0,-1/0,-1/0),new f(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),D)for(let e=0,t=D.length;e<t;e++){let C=D[e];Ye.setFromBufferAttribute(C),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne);let A=this.attributes.position,D=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new f,1/0);return}if(A){let e=this.boundingSphere.center;if(Ye.setFromBufferAttribute(A),D)for(let C=0,P=D.length;C<P;C++){let B=D[C];QP.setFromBufferAttribute(B),this.morphTargetsRelative?(ge.addVectors(Ye.min,QP.min),Ye.expandByPoint(ge),ge.addVectors(Ye.max,QP.max),Ye.expandByPoint(ge)):(Ye.expandByPoint(QP.min),Ye.expandByPoint(QP.max))}Ye.getCenter(e);let t=0;for(let C=0,P=A.count;C<P;C++)ge.fromBufferAttribute(A,C),t=Math.max(t,e.distanceToSquared(ge));if(D)for(let C=0,P=D.length;C<P;C++){let B=D[C],g=this.morphTargetsRelative;for(let w=0,s=B.count;w<s;w++)ge.fromBufferAttribute(B,w),g&&(TC.fromBufferAttribute(A,w),ge.add(TC)),t=Math.max(t,e.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(t),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,D=this.attributes;if(A===null||D.position===void 0||D.normal===void 0||D.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=D.position,t=D.normal,C=D.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new UD(new Float32Array(4*e.count),4));let P=this.getAttribute("tangent"),B=[],g=[];for(let U=0;U<e.count;U++)B[U]=new f,g[U]=new f;let w=new f,s=new f,n=new f,I=new nA,o=new nA,M=new nA,a=new f,c=new f;function r(U,j,z){w.fromBufferAttribute(e,U),s.fromBufferAttribute(e,j),n.fromBufferAttribute(e,z),I.fromBufferAttribute(C,U),o.fromBufferAttribute(C,j),M.fromBufferAttribute(C,z),s.sub(w),n.sub(w),o.sub(I),M.sub(I);let G=1/(o.x*M.y-M.x*o.y);isFinite(G)&&(a.copy(s).multiplyScalar(M.y).addScaledVector(n,-o.y).multiplyScalar(G),c.copy(n).multiplyScalar(o.x).addScaledVector(s,-M.x).multiplyScalar(G),B[U].add(a),B[j].add(a),B[z].add(a),g[U].add(c),g[j].add(c),g[z].add(c))}let d=this.groups;d.length===0&&(d=[{start:0,count:A.count}]);for(let U=0,j=d.length;U<j;++U){let z=d[U],G=z.start,x=z.count;for(let Y=G,R=G+x;Y<R;Y+=3)r(A.getX(Y+0),A.getX(Y+1),A.getX(Y+2))}let Q=new f,E=new f,u=new f,l=new f;function O(U){u.fromBufferAttribute(t,U),l.copy(u);let j=B[U];Q.copy(j),Q.sub(u.multiplyScalar(u.dot(j))).normalize(),E.crossVectors(l,j);let G=E.dot(g[U])<0?-1:1;P.setXYZW(U,Q.x,Q.y,Q.z,G)}for(let U=0,j=d.length;U<j;++U){let z=d[U],G=z.start,x=z.count;for(let Y=G,R=G+x;Y<R;Y+=3)O(A.getX(Y+0)),O(A.getX(Y+1)),O(A.getX(Y+2))}}computeVertexNormals(){let A=this.index,D=this.getAttribute("position");if(D!==void 0){let e=this.getAttribute("normal");if(e===void 0)e=new UD(new Float32Array(D.count*3),3),this.setAttribute("normal",e);else for(let I=0,o=e.count;I<o;I++)e.setXYZ(I,0,0,0);let t=new f,C=new f,P=new f,B=new f,g=new f,w=new f,s=new f,n=new f;if(A)for(let I=0,o=A.count;I<o;I+=3){let M=A.getX(I+0),a=A.getX(I+1),c=A.getX(I+2);t.fromBufferAttribute(D,M),C.fromBufferAttribute(D,a),P.fromBufferAttribute(D,c),s.subVectors(P,C),n.subVectors(t,C),s.cross(n),B.fromBufferAttribute(e,M),g.fromBufferAttribute(e,a),w.fromBufferAttribute(e,c),B.add(s),g.add(s),w.add(s),e.setXYZ(M,B.x,B.y,B.z),e.setXYZ(a,g.x,g.y,g.z),e.setXYZ(c,w.x,w.y,w.z)}else for(let I=0,o=D.count;I<o;I+=3)t.fromBufferAttribute(D,I+0),C.fromBufferAttribute(D,I+1),P.fromBufferAttribute(D,I+2),s.subVectors(P,C),n.subVectors(t,C),s.cross(n),e.setXYZ(I+0,s.x,s.y,s.z),e.setXYZ(I+1,s.x,s.y,s.z),e.setXYZ(I+2,s.x,s.y,s.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let D=0,e=A.count;D<e;D++)ge.fromBufferAttribute(A,D),ge.normalize(),A.setXYZ(D,ge.x,ge.y,ge.z)}toNonIndexed(){function A(B,g){let w=B.array,s=B.itemSize,n=B.normalized,I=new w.constructor(g.length*s),o=0,M=0;for(let a=0,c=g.length;a<c;a++){B.isInterleavedBufferAttribute?o=g[a]*B.data.stride+B.offset:o=g[a]*s;for(let r=0;r<s;r++)I[M++]=w[o++]}return new UD(I,s,n)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let D=new i,e=this.index.array,t=this.attributes;for(let B in t){let g=t[B],w=A(g,e);D.setAttribute(B,w)}let C=this.morphAttributes;for(let B in C){let g=[],w=C[B];for(let s=0,n=w.length;s<n;s++){let I=w[s],o=A(I,e);g.push(o)}D.morphAttributes[B]=g}D.morphTargetsRelative=this.morphTargetsRelative;let P=this.groups;for(let B=0,g=P.length;B<g;B++){let w=P[B];D.addGroup(w.start,w.count,w.materialIndex)}return D}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let g=this.parameters;for(let w in g)g[w]!==void 0&&(A[w]=g[w]);return A}A.data={attributes:{}};let D=this.index;D!==null&&(A.data.index={type:D.array.constructor.name,array:Array.prototype.slice.call(D.array)});let e=this.attributes;for(let g in e){let w=e[g];A.data.attributes[g]=w.toJSON(A.data)}let t={},C=!1;for(let g in this.morphAttributes){let w=this.morphAttributes[g],s=[];for(let n=0,I=w.length;n<I;n++){let o=w[n];s.push(o.toJSON(A.data))}s.length>0&&(t[g]=s,C=!0)}C&&(A.data.morphAttributes=t,A.data.morphTargetsRelative=this.morphTargetsRelative);let P=this.groups;P.length>0&&(A.data.groups=JSON.parse(JSON.stringify(P)));let B=this.boundingSphere;return B!==null&&(A.data.boundingSphere={center:B.center.toArray(),radius:B.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let D={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone(D));let t=A.attributes;for(let w in t){let s=t[w];this.setAttribute(w,s.clone(D))}let C=A.morphAttributes;for(let w in C){let s=[],n=C[w];for(let I=0,o=n.length;I<o;I++)s.push(n[I].clone(D));this.morphAttributes[w]=s}this.morphTargetsRelative=A.morphTargetsRelative;let P=A.groups;for(let w=0,s=P.length;w<s;w++){let n=P[w];this.addGroup(n.start,n.count,n.materialIndex)}let B=A.boundingBox;B!==null&&(this.boundingBox=B.clone());let g=A.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ro=new kA,Ui=new wi,qB=new Ne,Mo=new f,_B=new f,$B=new f,Ag=new f,Fs=new f,Dg=new f,co=new f,eg=new f,iA=class extends ND{constructor(A=new yD,D=new VD){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=D,this.updateMorphTargets()}copy(A,D){return super.copy(A,D),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let D=this.geometry.morphAttributes,e=Object.keys(D);if(e.length>0){let t=D[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}getVertexPosition(A,D){let e=this.geometry,t=e.attributes.position,C=e.morphAttributes.position,P=e.morphTargetsRelative;D.fromBufferAttribute(t,A);let B=this.morphTargetInfluences;if(C&&B){Dg.set(0,0,0);for(let g=0,w=C.length;g<w;g++){let s=B[g],n=C[g];s!==0&&(Fs.fromBufferAttribute(n,A),P?Dg.addScaledVector(Fs,s):Dg.addScaledVector(Fs.sub(D),s))}D.add(Dg)}return D}raycast(A,D){let e=this.geometry,t=this.material,C=this.matrixWorld;t!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),qB.copy(e.boundingSphere),qB.applyMatrix4(C),Ui.copy(A.ray).recast(A.near),!(qB.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(qB,Mo)===null||Ui.origin.distanceToSquared(Mo)>(A.far-A.near)**2))&&(ro.copy(C).invert(),Ui.copy(A.ray).applyMatrix4(ro),!(e.boundingBox!==null&&Ui.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,D,Ui)))}_computeIntersections(A,D,e){let t,C=this.geometry,P=this.material,B=C.index,g=C.attributes.position,w=C.attributes.uv,s=C.attributes.uv1,n=C.attributes.normal,I=C.groups,o=C.drawRange;if(B!==null)if(Array.isArray(P))for(let M=0,a=I.length;M<a;M++){let c=I[M],r=P[c.materialIndex],d=Math.max(c.start,o.start),Q=Math.min(B.count,Math.min(c.start+c.count,o.start+o.count));for(let E=d,u=Q;E<u;E+=3){let l=B.getX(E),O=B.getX(E+1),U=B.getX(E+2);t=tg(this,r,A,e,w,s,n,l,O,U),t&&(t.faceIndex=Math.floor(E/3),t.face.materialIndex=c.materialIndex,D.push(t))}}else{let M=Math.max(0,o.start),a=Math.min(B.count,o.start+o.count);for(let c=M,r=a;c<r;c+=3){let d=B.getX(c),Q=B.getX(c+1),E=B.getX(c+2);t=tg(this,P,A,e,w,s,n,d,Q,E),t&&(t.faceIndex=Math.floor(c/3),D.push(t))}}else if(g!==void 0)if(Array.isArray(P))for(let M=0,a=I.length;M<a;M++){let c=I[M],r=P[c.materialIndex],d=Math.max(c.start,o.start),Q=Math.min(g.count,Math.min(c.start+c.count,o.start+o.count));for(let E=d,u=Q;E<u;E+=3){let l=E,O=E+1,U=E+2;t=tg(this,r,A,e,w,s,n,l,O,U),t&&(t.faceIndex=Math.floor(E/3),t.face.materialIndex=c.materialIndex,D.push(t))}}else{let M=Math.max(0,o.start),a=Math.min(g.count,o.start+o.count);for(let c=M,r=a;c<r;c+=3){let d=c,Q=c+1,E=c+2;t=tg(this,P,A,e,w,s,n,d,Q,E),t&&(t.faceIndex=Math.floor(c/3),D.push(t))}}}};function oc(i,A,D,e,t,C,P,B){let g;if(A.side===we?g=e.intersectTriangle(P,C,t,!0,B):g=e.intersectTriangle(t,C,P,A.side===gt,B),g===null)return null;eg.copy(B),eg.applyMatrix4(i.matrixWorld);let w=D.ray.origin.distanceTo(eg);return w<D.near||w>D.far?null:{distance:w,point:eg.clone(),object:i}}function tg(i,A,D,e,t,C,P,B,g,w){i.getVertexPosition(B,_B),i.getVertexPosition(g,$B),i.getVertexPosition(w,Ag);let s=oc(i,A,D,e,_B,$B,Ag,co);if(s){let n=new f;Rt.getBarycoord(co,_B,$B,Ag,n),t&&(s.uv=Rt.getInterpolatedAttribute(t,B,g,w,n,new nA)),C&&(s.uv1=Rt.getInterpolatedAttribute(C,B,g,w,n,new nA)),P&&(s.normal=Rt.getInterpolatedAttribute(P,B,g,w,n,new f),s.normal.dot(e.direction)>0&&s.normal.multiplyScalar(-1));let I={a:B,b:g,c:w,normal:new f,materialIndex:0};Rt.getNormal(_B,$B,Ag,I.normal),s.face=I,s.barycoord=n}return s}var jD=class i extends yD{constructor(A=1,D=1,e=1,t=1,C=1,P=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:D,depth:e,widthSegments:t,heightSegments:C,depthSegments:P};let B=this;t=Math.floor(t),C=Math.floor(C),P=Math.floor(P);let g=[],w=[],s=[],n=[],I=0,o=0;M("z","y","x",-1,-1,e,D,A,P,C,0),M("z","y","x",1,-1,e,D,-A,P,C,1),M("x","z","y",1,1,A,e,D,t,P,2),M("x","z","y",1,-1,A,e,-D,t,P,3),M("x","y","z",1,-1,A,D,e,t,C,4),M("x","y","z",-1,-1,A,D,-e,t,C,5),this.setIndex(g),this.setAttribute("position",new mD(w,3)),this.setAttribute("normal",new mD(s,3)),this.setAttribute("uv",new mD(n,2));function M(a,c,r,d,Q,E,u,l,O,U,j){let z=E/O,G=u/U,x=E/2,Y=u/2,R=l/2,X=O+1,F=U+1,AA=0,Z=0,PA=new f;for(let MA=0;MA<F;MA++){let dA=MA*G-Y;for(let FA=0;FA<X;FA++){let jA=FA*z-x;PA[a]=jA*d,PA[c]=dA*Q,PA[r]=R,w.push(PA.x,PA.y,PA.z),PA[a]=0,PA[c]=0,PA[r]=l>0?1:-1,s.push(PA.x,PA.y,PA.z),n.push(FA/O),n.push(1-MA/U),AA+=1}}for(let MA=0;MA<U;MA++)for(let dA=0;dA<O;dA++){let FA=I+dA+X*MA,jA=I+dA+X*(MA+1),W=I+(dA+1)+X*(MA+1),BA=I+(dA+1)+X*MA;g.push(FA,jA,BA),g.push(jA,W,BA),Z+=6}B.addGroup(o,Z,j),o+=Z,I+=AA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function qi(i){let A={};for(let D in i){A[D]={};for(let e in i[D]){let t=i[D][e];t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)?t.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[D][e]=null):A[D][e]=t.clone():Array.isArray(t)?A[D][e]=t.slice():A[D][e]=t}}return A}function Qe(i){let A={};for(let D=0;D<i.length;D++){let e=qi(i[D]);for(let t in e)A[t]=e[t]}return A}function rc(i){let A=[];for(let D=0;D<i.length;D++)A.push(i[D].clone());return A}function hn(i){let A=i.getRenderTarget();return A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nD.workingColorSpace}var Ue={clone:qi,merge:Qe},Mc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,LD=class extends ze{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mc,this.fragmentShader=cc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=qi(A.uniforms),this.uniformsGroups=rc(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let D=super.toJSON(A);D.glslVersion=this.glslVersion,D.uniforms={};for(let t in this.uniforms){let P=this.uniforms[t].value;P&&P.isTexture?D.uniforms[t]={type:"t",value:P.toJSON(A).uuid}:P&&P.isColor?D.uniforms[t]={type:"c",value:P.getHex()}:P&&P.isVector2?D.uniforms[t]={type:"v2",value:P.toArray()}:P&&P.isVector3?D.uniforms[t]={type:"v3",value:P.toArray()}:P&&P.isVector4?D.uniforms[t]={type:"v4",value:P.toArray()}:P&&P.isMatrix3?D.uniforms[t]={type:"m3",value:P.toArray()}:P&&P.isMatrix4?D.uniforms[t]={type:"m4",value:P.toArray()}:D.uniforms[t]={value:P}}Object.keys(this.defines).length>0&&(D.defines=this.defines),D.vertexShader=this.vertexShader,D.fragmentShader=this.fragmentShader,D.lights=this.lights,D.clipping=this.clipping;let e={};for(let t in this.extensions)this.extensions[t]===!0&&(e[t]=!0);return Object.keys(e).length>0&&(D.extensions=e),D}},RP=class extends ND{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kA,this.projectionMatrix=new kA,this.projectionMatrixInverse=new kA,this.coordinateSystem=Qt}copy(A,D){return super.copy(A,D),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,D){super.updateWorldMatrix(A,D),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new f,ao=new nA,Eo=new nA,_D=class extends RP{constructor(A=50,D=1,e=.1,t=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=t,this.focus=10,this.aspect=D,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,D){return super.copy(A,D),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let D=.5*this.getFilmHeight()/A;this.fov=Ri*2*Math.atan(D),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(hP*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Ri*2*Math.atan(Math.tan(hP*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,D,e){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),D.set(gi.x,gi.y).multiplyScalar(-A/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-A/gi.z)}getViewSize(A,D){return this.getViewBounds(A,ao,Eo),D.subVectors(Eo,ao)}setViewOffset(A,D,e,t,C,P){this.aspect=A/D,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=D,this.view.offsetX=e,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,D=A*Math.tan(hP*.5*this.fov)/this.zoom,e=2*D,t=this.aspect*e,C=-.5*t,P=this.view;if(this.view!==null&&this.view.enabled){let g=P.fullWidth,w=P.fullHeight;C+=P.offsetX*t/g,D-=P.offsetY*e/w,t*=P.width/g,e*=P.height/w}let B=this.filmOffset;B!==0&&(C+=A*B/this.getFilmWidth()),this.projectionMatrix.makePerspective(C,C+t,D,D-e,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let D=super.toJSON(A);return D.object.fov=this.fov,D.object.zoom=this.zoom,D.object.near=this.near,D.object.far=this.far,D.object.focus=this.focus,D.object.aspect=this.aspect,this.view!==null&&(D.object.view=Object.assign({},this.view)),D.object.filmGauge=this.filmGauge,D.object.filmOffset=this.filmOffset,D}},jC=-90,vC=1,vg=class extends ND{constructor(A,D,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let t=new _D(jC,vC,A,D);t.layers=this.layers,this.add(t);let C=new _D(jC,vC,A,D);C.layers=this.layers,this.add(C);let P=new _D(jC,vC,A,D);P.layers=this.layers,this.add(P);let B=new _D(jC,vC,A,D);B.layers=this.layers,this.add(B);let g=new _D(jC,vC,A,D);g.layers=this.layers,this.add(g);let w=new _D(jC,vC,A,D);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){let A=this.coordinateSystem,D=this.children.concat(),[e,t,C,P,B,g]=D;for(let w of D)this.remove(w);if(A===Qt)e.up.set(0,1,0),e.lookAt(1,0,0),t.up.set(0,1,0),t.lookAt(-1,0,0),C.up.set(0,0,-1),C.lookAt(0,1,0),P.up.set(0,0,1),P.lookAt(0,-1,0),B.up.set(0,1,0),B.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(A===NP)e.up.set(0,-1,0),e.lookAt(-1,0,0),t.up.set(0,-1,0),t.lookAt(1,0,0),C.up.set(0,0,1),C.lookAt(0,1,0),P.up.set(0,0,-1),P.lookAt(0,-1,0),B.up.set(0,-1,0),B.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let w of D)this.add(w),w.updateMatrixWorld()}update(A,D){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:t}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[C,P,B,g,w,s]=this.children,n=A.getRenderTarget(),I=A.getActiveCubeFace(),o=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;let a=e.texture.generateMipmaps;e.texture.generateMipmaps=!1,A.setRenderTarget(e,0,t),A.render(D,C),A.setRenderTarget(e,1,t),A.render(D,P),A.setRenderTarget(e,2,t),A.render(D,B),A.setRenderTarget(e,3,t),A.render(D,g),A.setRenderTarget(e,4,t),A.render(D,w),e.texture.generateMipmaps=a,A.setRenderTarget(e,5,t),A.render(D,s),A.setRenderTarget(n,I,o),A.xr.enabled=M,e.texture.needsPMREMUpdate=!0}},FP=class extends ie{constructor(A,D,e,t,C,P,B,g,w,s){A=A!==void 0?A:[],D=D!==void 0?D:Ji,super(A,D,e,t,C,P,B,g,w,s),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},lg=class extends JD{constructor(A=1,D={}){super(A,A,D),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},t=[e,e,e,e,e,e];this.texture=new FP(t,D.mapping,D.wrapS,D.wrapT,D.magFilter,D.minFilter,D.format,D.type,D.anisotropy,D.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=D.generateMipmaps!==void 0?D.generateMipmaps:!1,this.texture.minFilter=D.minFilter!==void 0?D.minFilter:de}fromEquirectangularTexture(A,D){this.texture.type=D.type,this.texture.colorSpace=D.colorSpace,this.texture.generateMipmaps=D.generateMipmaps,this.texture.minFilter=D.minFilter,this.texture.magFilter=D.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},t=new jD(5,5,5),C=new LD({name:"CubemapFromEquirect",uniforms:qi(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:we,blending:De});C.uniforms.tEquirect.value=D;let P=new iA(t,C),B=D.minFilter;return D.minFilter===It&&(D.minFilter=de),new vg(1,10,this).update(A,P),D.minFilter=B,P.geometry.dispose(),P.material.dispose(),this}clear(A,D,e,t){let C=A.getRenderTarget();for(let P=0;P<6;P++)A.setRenderTarget(this,P),A.clear(D,e,t);A.setRenderTarget(C)}};var pP=class i{constructor(A,D=1,e=1e3){this.isFog=!0,this.name="",this.color=new QA(A),this.near=D,this.far=e}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},LC=class extends ND{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wt,this.environmentIntensity=1,this.environmentRotation=new wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,D){return super.copy(A,D),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let D=super.toJSON(A);return this.fog!==null&&(D.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(D.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(D.object.backgroundIntensity=this.backgroundIntensity),D.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(D.object.environmentIntensity=this.environmentIntensity),D.object.environmentRotation=this.environmentRotation.toArray(),D}},Fi=class{constructor(A,D){this.isInterleavedBuffer=!0,this.array=A,this.stride=D,this.count=A!==void 0?A.length/D:0,this.usage=zg,this.updateRanges=[],this.version=0,this.uuid=Bt()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,D){this.updateRanges.push({start:A,count:D})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,D,e){A*=this.stride,e*=D.stride;for(let t=0,C=this.stride;t<C;t++)this.array[A+t]=D.array[e+t];return this}set(A,D=0){return this.array.set(A,D),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let D=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),e=new this.constructor(D,this.stride);return e.setUsage(this.usage),e}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ue=new f,si=class i{constructor(A,D,e,t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=D,this.offset=e,this.normalized=t}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let D=0,e=this.data.count;D<e;D++)ue.fromBufferAttribute(this,D),ue.applyMatrix4(A),this.setXYZ(D,ue.x,ue.y,ue.z);return this}applyNormalMatrix(A){for(let D=0,e=this.count;D<e;D++)ue.fromBufferAttribute(this,D),ue.applyNormalMatrix(A),this.setXYZ(D,ue.x,ue.y,ue.z);return this}transformDirection(A){for(let D=0,e=this.count;D<e;D++)ue.fromBufferAttribute(this,D),ue.transformDirection(A),this.setXYZ(D,ue.x,ue.y,ue.z);return this}getComponent(A,D){let e=this.array[A*this.data.stride+this.offset+D];return this.normalized&&(e=Pt(e,this.array)),e}setComponent(A,D,e){return this.normalized&&(e=hD(e,this.array)),this.data.array[A*this.data.stride+this.offset+D]=e,this}setX(A,D){return this.normalized&&(D=hD(D,this.array)),this.data.array[A*this.data.stride+this.offset]=D,this}setY(A,D){return this.normalized&&(D=hD(D,this.array)),this.data.array[A*this.data.stride+this.offset+1]=D,this}setZ(A,D){return this.normalized&&(D=hD(D,this.array)),this.data.array[A*this.data.stride+this.offset+2]=D,this}setW(A,D){return this.normalized&&(D=hD(D,this.array)),this.data.array[A*this.data.stride+this.offset+3]=D,this}getX(A){let D=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(D=Pt(D,this.array)),D}getY(A){let D=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(D=Pt(D,this.array)),D}getZ(A){let D=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(D=Pt(D,this.array)),D}getW(A){let D=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(D=Pt(D,this.array)),D}setXY(A,D,e){return A=A*this.data.stride+this.offset,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array)),this.data.array[A+0]=D,this.data.array[A+1]=e,this}setXYZ(A,D,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array),t=hD(t,this.array)),this.data.array[A+0]=D,this.data.array[A+1]=e,this.data.array[A+2]=t,this}setXYZW(A,D,e,t,C){return A=A*this.data.stride+this.offset,this.normalized&&(D=hD(D,this.array),e=hD(e,this.array),t=hD(t,this.array),C=hD(C,this.array)),this.data.array[A+0]=D,this.data.array[A+1]=e,this.data.array[A+2]=t,this.data.array[A+3]=C,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let D=[];for(let e=0;e<this.count;e++){let t=e*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)D.push(this.data.array[t+C])}return new UD(new this.array.constructor(D),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new i(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let D=[];for(let e=0;e<this.count;e++){let t=e*this.data.stride+this.offset;for(let C=0;C<this.itemSize;C++)D.push(this.data.array[t+C])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:D,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},NC=class extends ze{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new QA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},lC,TP=new f,uC=new f,dC=new f,OC=new nA,jP=new nA,fr=new kA,ig=new f,vP=new f,Cg=new f,zo=new nA,ps=new nA,Qo=new nA,SP=class extends ND{constructor(A=new NC){if(super(),this.isSprite=!0,this.type="Sprite",lC===void 0){lC=new yD;let D=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),e=new Fi(D,5);lC.setIndex([0,1,2,0,2,3]),lC.setAttribute("position",new si(e,3,0,!1)),lC.setAttribute("uv",new si(e,2,3,!1))}this.geometry=lC,this.material=A,this.center=new nA(.5,.5)}raycast(A,D){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),uC.setFromMatrixScale(this.matrixWorld),fr.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),dC.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&uC.multiplyScalar(-dC.z);let e=this.material.rotation,t,C;e!==0&&(C=Math.cos(e),t=Math.sin(e));let P=this.center;Pg(ig.set(-.5,-.5,0),dC,P,uC,t,C),Pg(vP.set(.5,-.5,0),dC,P,uC,t,C),Pg(Cg.set(.5,.5,0),dC,P,uC,t,C),zo.set(0,0),ps.set(1,0),Qo.set(1,1);let B=A.ray.intersectTriangle(ig,vP,Cg,!1,TP);if(B===null&&(Pg(vP.set(-.5,.5,0),dC,P,uC,t,C),ps.set(0,1),B=A.ray.intersectTriangle(ig,Cg,vP,!1,TP),B===null))return;let g=A.ray.origin.distanceTo(TP);g<A.near||g>A.far||D.push({distance:g,point:TP.clone(),uv:Rt.getInterpolation(TP,ig,vP,Cg,zo,ps,Qo,new nA),face:null,object:this})}copy(A,D){return super.copy(A,D),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function Pg(i,A,D,e,t,C){OC.subVectors(i,D).addScalar(.5).multiply(e),t!==void 0?(jP.x=C*OC.x-t*OC.y,jP.y=t*OC.x+C*OC.y):jP.copy(OC),i.copy(A),i.x+=jP.x,i.y+=jP.y,i.applyMatrix4(fr)}var To=new f,jo=new TD,vo=new TD,ac=new f,lo=new kA,Bg=new f,Ss=new Ne,uo=new kA,ks=new wi,ni=class extends iA{constructor(A,D){super(A,D),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qs,this.bindMatrix=new kA,this.bindMatrixInverse=new kA,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new oe),this.boundingBox.makeEmpty();let D=A.getAttribute("position");for(let e=0;e<D.count;e++)this.getVertexPosition(e,Bg),this.boundingBox.expandByPoint(Bg)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingSphere.makeEmpty();let D=A.getAttribute("position");for(let e=0;e<D.count;e++)this.getVertexPosition(e,Bg),this.boundingSphere.expandByPoint(Bg)}copy(A,D){return super.copy(A,D),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,D){let e=this.material,t=this.matrixWorld;e!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(t),A.ray.intersectsSphere(Ss)!==!1&&(uo.copy(t).invert(),ks.copy(A.ray).applyMatrix4(uo),!(this.boundingBox!==null&&ks.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,D,ks)))}getVertexPosition(A,D){return super.getVertexPosition(A,D),this.applyBoneTransform(A,D),D}bind(A,D){this.skeleton=A,D===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),D=this.matrixWorld),this.bindMatrix.copy(D),this.bindMatrixInverse.copy(D).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new TD,D=this.geometry.attributes.skinWeight;for(let e=0,t=D.count;e<t;e++){A.fromBufferAttribute(D,e);let C=1/A.manhattanLength();C!==1/0?A.multiplyScalar(C):A.set(1,0,0,0),D.setXYZW(e,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===qs?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sr?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,D){let e=this.skeleton,t=this.geometry;jo.fromBufferAttribute(t.attributes.skinIndex,A),vo.fromBufferAttribute(t.attributes.skinWeight,A),To.copy(D).applyMatrix4(this.bindMatrix),D.set(0,0,0);for(let C=0;C<4;C++){let P=vo.getComponent(C);if(P!==0){let B=jo.getComponent(C);lo.multiplyMatrices(e.bones[B].matrixWorld,e.boneInverses[B]),D.addScaledVector(ac.copy(To).applyMatrix4(lo),P)}}return D.applyMatrix4(this.bindMatrixInverse)}},yC=class extends ND{constructor(){super(),this.isBone=!0,this.type="Bone"}},kt=class extends ie{constructor(A=null,D=1,e=1,t,C,P,B,g,w=Ae,s=Ae,n,I){super(null,P,B,g,w,s,t,C,n,I),this.isDataTexture=!0,this.image={data:A,width:D,height:e},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oo=new kA,Ec=new kA,kP=class i{constructor(A=[],D=[]){this.uuid=Bt(),this.bones=A.slice(0),this.boneInverses=D,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,D=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),D.length===0)this.calculateInverses();else if(A.length!==D.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new kA)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,D=this.bones.length;A<D;A++){let e=new kA;this.bones[A]&&e.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(e)}}pose(){for(let A=0,D=this.bones.length;A<D;A++){let e=this.bones[A];e&&e.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,D=this.bones.length;A<D;A++){let e=this.bones[A];e&&(e.parent&&e.parent.isBone?(e.matrix.copy(e.parent.matrixWorld).invert(),e.matrix.multiply(e.matrixWorld)):e.matrix.copy(e.matrixWorld),e.matrix.decompose(e.position,e.quaternion,e.scale))}}update(){let A=this.bones,D=this.boneInverses,e=this.boneMatrices,t=this.boneTexture;for(let C=0,P=A.length;C<P;C++){let B=A[C]?A[C].matrixWorld:Ec;Oo.multiplyMatrices(B,D[C]),Oo.toArray(e,C*16)}t!==null&&(t.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let D=new Float32Array(A*A*4);D.set(this.boneMatrices);let e=new kt(D,A,A,he,We);return e.needsUpdate=!0,this.boneMatrices=D,this.boneTexture=e,this}getBoneByName(A){for(let D=0,e=this.bones.length;D<e;D++){let t=this.bones[D];if(t.name===A)return t}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,D){this.uuid=A.uuid;for(let e=0,t=A.bones.length;e<t;e++){let C=A.bones[e],P=D[C];P===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",C),P=new yC),this.bones.push(P),this.boneInverses.push(new kA().fromArray(A.boneInverses[e]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let D=this.bones,e=this.boneInverses;for(let t=0,C=D.length;t<C;t++){let P=D[t];A.bones.push(P.uuid);let B=e[t];A.boneInverses.push(B.toArray())}return A}},Ii=class extends UD{constructor(A,D,e,t=1){super(A,D,e),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=t}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},hC=new kA,ho=new kA,gg=[],Uo=new oe,zc=new kA,lP=new iA,uP=new Ne,oi=class extends iA{constructor(A,D,e){super(A,D),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(e*16),16),this.instanceColor=null,this.morphTexture=null,this.count=e,this.boundingBox=null,this.boundingSphere=null;for(let t=0;t<e;t++)this.setMatrixAt(t,zc)}computeBoundingBox(){let A=this.geometry,D=this.count;this.boundingBox===null&&(this.boundingBox=new oe),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let e=0;e<D;e++)this.getMatrixAt(e,hC),Uo.copy(A.boundingBox).applyMatrix4(hC),this.boundingBox.union(Uo)}computeBoundingSphere(){let A=this.geometry,D=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ne),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let e=0;e<D;e++)this.getMatrixAt(e,hC),uP.copy(A.boundingSphere).applyMatrix4(hC),this.boundingSphere.union(uP)}copy(A,D){return super.copy(A,D),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,D){D.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,D){D.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,D){let e=D.morphTargetInfluences,t=this.morphTexture.source.data.data,C=e.length+1,P=A*C+1;for(let B=0;B<e.length;B++)e[B]=t[P+B]}raycast(A,D){let e=this.matrixWorld,t=this.count;if(lP.geometry=this.geometry,lP.material=this.material,lP.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uP.copy(this.boundingSphere),uP.applyMatrix4(e),A.ray.intersectsSphere(uP)!==!1))for(let C=0;C<t;C++){this.getMatrixAt(C,hC),ho.multiplyMatrices(e,hC),lP.matrixWorld=ho,lP.raycast(A,gg);for(let P=0,B=gg.length;P<B;P++){let g=gg[P];g.instanceId=C,g.object=this,D.push(g)}gg.length=0}}setColorAt(A,D){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),D.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,D){D.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,D){let e=D.morphTargetInfluences,t=e.length+1;this.morphTexture===null&&(this.morphTexture=new kt(new Float32Array(t*this.count),t,this.count,sw,We));let C=this.morphTexture.source.data.data,P=0;for(let w=0;w<e.length;w++)P+=e[w];let B=this.geometry.morphTargetsRelative?1:1-P,g=t*A;C[g]=B,C.set(e,g+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Vs=new f,Qc=new f,Tc=new DD,Et=class{constructor(A=new f(1,0,0),D=0){this.isPlane=!0,this.normal=A,this.constant=D}set(A,D){return this.normal.copy(A),this.constant=D,this}setComponents(A,D,e,t){return this.normal.set(A,D,e),this.constant=t,this}setFromNormalAndCoplanarPoint(A,D){return this.normal.copy(A),this.constant=-D.dot(this.normal),this}setFromCoplanarPoints(A,D,e){let t=Vs.subVectors(e,D).cross(Qc.subVectors(A,D)).normalize();return this.setFromNormalAndCoplanarPoint(t,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,D){return D.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,D){let e=A.delta(Vs),t=this.normal.dot(e);if(t===0)return this.distanceToPoint(A.start)===0?D.copy(A.start):null;let C=-(A.start.dot(this.normal)+this.constant)/t;return C<0||C>1?null:D.copy(A.start).addScaledVector(e,C)}intersectsLine(A){let D=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return D<0&&e>0||e<0&&D>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,D){let e=D||Tc.getNormalMatrix(A),t=this.coplanarPoint(Vs).applyMatrix4(A),C=this.normal.applyMatrix3(e).normalize();return this.constant=-t.dot(C),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Ne,wg=new f,xC=class{constructor(A=new Et,D=new Et,e=new Et,t=new Et,C=new Et,P=new Et){this.planes=[A,D,e,t,C,P]}set(A,D,e,t,C,P){let B=this.planes;return B[0].copy(A),B[1].copy(D),B[2].copy(e),B[3].copy(t),B[4].copy(C),B[5].copy(P),this}copy(A){let D=this.planes;for(let e=0;e<6;e++)D[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,D=Qt){let e=this.planes,t=A.elements,C=t[0],P=t[1],B=t[2],g=t[3],w=t[4],s=t[5],n=t[6],I=t[7],o=t[8],M=t[9],a=t[10],c=t[11],r=t[12],d=t[13],Q=t[14],E=t[15];if(e[0].setComponents(g-C,I-w,c-o,E-r).normalize(),e[1].setComponents(g+C,I+w,c+o,E+r).normalize(),e[2].setComponents(g+P,I+s,c+M,E+d).normalize(),e[3].setComponents(g-P,I-s,c-M,E-d).normalize(),e[4].setComponents(g-B,I-n,c-a,E-Q).normalize(),D===Qt)e[5].setComponents(g+B,I+n,c+a,E+Q).normalize();else if(D===NP)e[5].setComponents(B,n,a,Q).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+D);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),fi.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let D=A.geometry;D.boundingSphere===null&&D.computeBoundingSphere(),fi.copy(D.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(A){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(A.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(A){let D=this.planes,e=A.center,t=-A.radius;for(let C=0;C<6;C++)if(D[C].distanceToPoint(e)<t)return!1;return!0}intersectsBox(A){let D=this.planes;for(let e=0;e<6;e++){let t=D[e];if(wg.x=t.normal.x>0?A.max.x:A.min.x,wg.y=t.normal.y>0?A.max.y:A.min.y,wg.z=t.normal.z>0?A.max.z:A.min.z,t.distanceToPoint(wg)<0)return!1}return!0}containsPoint(A){let D=this.planes;for(let e=0;e<6;e++)if(D[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var YC=class extends ze{constructor(A){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new QA(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.fog=A.fog,this}},ug=new f,dg=new f,fo=new kA,dP=new wi,sg=new Ne,Zs=new f,Go=new f,pi=class extends ND{constructor(A=new yD,D=new YC){super(),this.isLine=!0,this.type="Line",this.geometry=A,this.material=D,this.updateMorphTargets()}copy(A,D){return super.copy(A,D),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.index===null){let D=A.attributes.position,e=[0];for(let t=1,C=D.count;t<C;t++)ug.fromBufferAttribute(D,t-1),dg.fromBufferAttribute(D,t),e[t]=e[t-1],e[t]+=ug.distanceTo(dg);A.setAttribute("lineDistance",new mD(e,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(A,D){let e=this.geometry,t=this.matrixWorld,C=A.params.Line.threshold,P=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),sg.copy(e.boundingSphere),sg.applyMatrix4(t),sg.radius+=C,A.ray.intersectsSphere(sg)===!1)return;fo.copy(t).invert(),dP.copy(A.ray).applyMatrix4(fo);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),g=B*B,w=this.isLineSegments?2:1,s=e.index,I=e.attributes.position;if(s!==null){let o=Math.max(0,P.start),M=Math.min(s.count,P.start+P.count);for(let a=o,c=M-1;a<c;a+=w){let r=s.getX(a),d=s.getX(a+1),Q=ng(this,A,dP,g,r,d);Q&&D.push(Q)}if(this.isLineLoop){let a=s.getX(M-1),c=s.getX(o),r=ng(this,A,dP,g,a,c);r&&D.push(r)}}else{let o=Math.max(0,P.start),M=Math.min(I.count,P.start+P.count);for(let a=o,c=M-1;a<c;a+=w){let r=ng(this,A,dP,g,a,a+1);r&&D.push(r)}if(this.isLineLoop){let a=ng(this,A,dP,g,M-1,o);a&&D.push(a)}}}updateMorphTargets(){let D=this.geometry.morphAttributes,e=Object.keys(D);if(e.length>0){let t=D[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function ng(i,A,D,e,t,C){let P=i.geometry.attributes.position;if(ug.fromBufferAttribute(P,t),dg.fromBufferAttribute(P,C),D.distanceSqToSegment(ug,dg,Zs,Go)>e)return;Zs.applyMatrix4(i.matrixWorld);let g=A.ray.origin.distanceTo(Zs);if(!(g<A.near||g>A.far))return{distance:g,point:Go.clone().applyMatrix4(i.matrixWorld),index:t,face:null,faceIndex:null,barycoord:null,object:i}}var mo=new f,Lo=new f,VP=class extends pi{constructor(A,D){super(A,D),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.index===null){let D=A.attributes.position,e=[];for(let t=0,C=D.count;t<C;t+=2)mo.fromBufferAttribute(D,t),Lo.fromBufferAttribute(D,t+1),e[t]=t===0?0:e[t-1],e[t+1]=e[t]+mo.distanceTo(Lo);A.setAttribute("lineDistance",new mD(e,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ZP=class extends pi{constructor(A,D){super(A,D),this.isLineLoop=!0,this.type="LineLoop"}},Vt=class extends ze{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new QA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},No=new kA,$s=new wi,Ig=new Ne,og=new f,ri=class extends ND{constructor(A=new yD,D=new Vt){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=D,this.updateMorphTargets()}copy(A,D){return super.copy(A,D),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,D){let e=this.geometry,t=this.matrixWorld,C=A.params.Points.threshold,P=e.drawRange;if(e.boundingSphere===null&&e.computeBoundingSphere(),Ig.copy(e.boundingSphere),Ig.applyMatrix4(t),Ig.radius+=C,A.ray.intersectsSphere(Ig)===!1)return;No.copy(t).invert(),$s.copy(A.ray).applyMatrix4(No);let B=C/((this.scale.x+this.scale.y+this.scale.z)/3),g=B*B,w=e.index,n=e.attributes.position;if(w!==null){let I=Math.max(0,P.start),o=Math.min(w.count,P.start+P.count);for(let M=I,a=o;M<a;M++){let c=w.getX(M);og.fromBufferAttribute(n,c),yo(og,c,g,t,A,D,this)}}else{let I=Math.max(0,P.start),o=Math.min(n.count,P.start+P.count);for(let M=I,a=o;M<a;M++)og.fromBufferAttribute(n,M),yo(og,M,g,t,A,D,this)}}updateMorphTargets(){let D=this.geometry.morphAttributes,e=Object.keys(D);if(e.length>0){let t=D[e[0]];if(t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let C=0,P=t.length;C<P;C++){let B=t[C].name||String(C);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=C}}}}};function yo(i,A,D,e,t,C,P){let B=$s.distanceSqToPoint(i);if(B<D){let g=new f;$s.closestPointToPoint(i,g),g.applyMatrix4(e);let w=t.ray.origin.distanceTo(g);if(w<t.near||w>t.far)return;C.push({distance:w,distanceToRay:Math.sqrt(B),point:g,index:A,face:null,faceIndex:null,barycoord:null,object:P})}}var dD=class extends ND{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ZD=class extends ie{constructor(A,D,e,t,C,P,B,g,w){super(A,D,e,t,C,P,B,g,w),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class extends ie{constructor(A,D,e,t,C,P,B,g,w,s=Ni){if(s!==Ni&&s!==St)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");e===void 0&&s===Ni&&(e=ci),e===void 0&&s===St&&(e=qt),super(null,t,C,P,B,g,s,e,w),this.isDepthTexture=!0,this.image={width:A,height:D},this.magFilter=B!==void 0?B:Ae,this.minFilter=g!==void 0?g:Ae,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let D=super.toJSON(A);return this.compareFunction!==null&&(D.compareFunction=this.compareFunction),D}},Re=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,D){let e=this.getUtoTmapping(A);return this.getPoint(e,D)}getPoints(A=5){let D=[];for(let e=0;e<=A;e++)D.push(this.getPoint(e/A));return D}getSpacedPoints(A=5){let D=[];for(let e=0;e<=A;e++)D.push(this.getPointAt(e/A));return D}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let D=[],e,t=this.getPoint(0),C=0;D.push(0);for(let P=1;P<=A;P++)e=this.getPoint(P/A),C+=e.distanceTo(t),D.push(C),t=e;return this.cacheArcLengths=D,D}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,D){let e=this.getLengths(),t=0,C=e.length,P;D?P=D:P=A*e[C-1];let B=0,g=C-1,w;for(;B<=g;)if(t=Math.floor(B+(g-B)/2),w=e[t]-P,w<0)B=t+1;else if(w>0)g=t-1;else{g=t;break}if(t=g,e[t]===P)return t/(C-1);let s=e[t],I=e[t+1]-s,o=(P-s)/I;return(t+o)/(C-1)}getTangent(A,D){let t=A-1e-4,C=A+1e-4;t<0&&(t=0),C>1&&(C=1);let P=this.getPoint(t),B=this.getPoint(C),g=D||(P.isVector2?new nA:new f);return g.copy(B).sub(P).normalize(),g}getTangentAt(A,D){let e=this.getUtoTmapping(A);return this.getTangent(e,D)}computeFrenetFrames(A,D){let e=new f,t=[],C=[],P=[],B=new f,g=new kA;for(let o=0;o<=A;o++){let M=o/A;t[o]=this.getTangentAt(M,new f)}C[0]=new f,P[0]=new f;let w=Number.MAX_VALUE,s=Math.abs(t[0].x),n=Math.abs(t[0].y),I=Math.abs(t[0].z);s<=w&&(w=s,e.set(1,0,0)),n<=w&&(w=n,e.set(0,1,0)),I<=w&&e.set(0,0,1),B.crossVectors(t[0],e).normalize(),C[0].crossVectors(t[0],B),P[0].crossVectors(t[0],C[0]);for(let o=1;o<=A;o++){if(C[o]=C[o-1].clone(),P[o]=P[o-1].clone(),B.crossVectors(t[o-1],t[o]),B.length()>Number.EPSILON){B.normalize();let M=Math.acos(gD(t[o-1].dot(t[o]),-1,1));C[o].applyMatrix4(g.makeRotationAxis(B,M))}P[o].crossVectors(t[o],C[o])}if(D===!0){let o=Math.acos(gD(C[0].dot(C[A]),-1,1));o/=A,t[0].dot(B.crossVectors(C[0],C[A]))>0&&(o=-o);for(let M=1;M<=A;M++)C[M].applyMatrix4(g.makeRotationAxis(t[M],o*M)),P[M].crossVectors(t[M],C[M])}return{tangents:t,normals:C,binormals:P}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},bC=class extends Re{constructor(A=0,D=0,e=1,t=1,C=0,P=Math.PI*2,B=!1,g=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=D,this.xRadius=e,this.yRadius=t,this.aStartAngle=C,this.aEndAngle=P,this.aClockwise=B,this.aRotation=g}getPoint(A,D=new nA){let e=D,t=Math.PI*2,C=this.aEndAngle-this.aStartAngle,P=Math.abs(C)<Number.EPSILON;for(;C<0;)C+=t;for(;C>t;)C-=t;C<Number.EPSILON&&(P?C=0:C=t),this.aClockwise===!0&&!P&&(C===t?C=-t:C=C-t);let B=this.aStartAngle+A*C,g=this.aX+this.xRadius*Math.cos(B),w=this.aY+this.yRadius*Math.sin(B);if(this.aRotation!==0){let s=Math.cos(this.aRotation),n=Math.sin(this.aRotation),I=g-this.aX,o=w-this.aY;g=I*s-o*n+this.aX,w=I*n+o*s+this.aY}return e.set(g,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}},Og=class extends bC{constructor(A,D,e,t,C,P){super(A,D,e,e,t,C,P),this.isArcCurve=!0,this.type="ArcCurve"}};function Un(){let i=0,A=0,D=0,e=0;function t(C,P,B,g){i=C,A=B,D=-3*C+3*P-2*B-g,e=2*C-2*P+B+g}return{initCatmullRom:function(C,P,B,g,w){t(P,B,w*(B-C),w*(g-P))},initNonuniformCatmullRom:function(C,P,B,g,w,s,n){let I=(P-C)/w-(B-C)/(w+s)+(B-P)/s,o=(B-P)/s-(g-P)/(s+n)+(g-B)/n;I*=s,o*=s,t(P,B,I,o)},calc:function(C){let P=C*C,B=P*C;return i+A*C+D*P+e*B}}}var rg=new f,Hs=new Un,Js=new Un,Ks=new Un,hg=class extends Re{constructor(A=[],D=!1,e="centripetal",t=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=D,this.curveType=e,this.tension=t}getPoint(A,D=new f){let e=D,t=this.points,C=t.length,P=(C-(this.closed?0:1))*A,B=Math.floor(P),g=P-B;this.closed?B+=B>0?0:(Math.floor(Math.abs(B)/C)+1)*C:g===0&&B===C-1&&(B=C-2,g=1);let w,s;this.closed||B>0?w=t[(B-1)%C]:(rg.subVectors(t[0],t[1]).add(t[0]),w=rg);let n=t[B%C],I=t[(B+1)%C];if(this.closed||B+2<C?s=t[(B+2)%C]:(rg.subVectors(t[C-1],t[C-2]).add(t[C-1]),s=rg),this.curveType==="centripetal"||this.curveType==="chordal"){let o=this.curveType==="chordal"?.5:.25,M=Math.pow(w.distanceToSquared(n),o),a=Math.pow(n.distanceToSquared(I),o),c=Math.pow(I.distanceToSquared(s),o);a<1e-4&&(a=1),M<1e-4&&(M=a),c<1e-4&&(c=a),Hs.initNonuniformCatmullRom(w.x,n.x,I.x,s.x,M,a,c),Js.initNonuniformCatmullRom(w.y,n.y,I.y,s.y,M,a,c),Ks.initNonuniformCatmullRom(w.z,n.z,I.z,s.z,M,a,c)}else this.curveType==="catmullrom"&&(Hs.initCatmullRom(w.x,n.x,I.x,s.x,this.tension),Js.initCatmullRom(w.y,n.y,I.y,s.y,this.tension),Ks.initCatmullRom(w.z,n.z,I.z,s.z,this.tension));return e.set(Hs.calc(g),Js.calc(g),Ks.calc(g)),e}copy(A){super.copy(A),this.points=[];for(let D=0,e=A.points.length;D<e;D++){let t=A.points[D];this.points.push(t.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let D=0,e=this.points.length;D<e;D++){let t=this.points[D];A.points.push(t.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let D=0,e=A.points.length;D<e;D++){let t=A.points[D];this.points.push(new f().fromArray(t))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};function xo(i,A,D,e,t){let C=(e-A)*.5,P=(t-D)*.5,B=i*i,g=i*B;return(2*D-2*e+C+P)*g+(-3*D+3*e-2*C-P)*B+C*i+D}function jc(i,A){let D=1-i;return D*D*A}function vc(i,A){return 2*(1-i)*i*A}function lc(i,A){return i*i*A}function fP(i,A,D,e){return jc(i,A)+vc(i,D)+lc(i,e)}function uc(i,A){let D=1-i;return D*D*D*A}function dc(i,A){let D=1-i;return 3*D*D*i*A}function Oc(i,A){return 3*(1-i)*i*i*A}function hc(i,A){return i*i*i*A}function GP(i,A,D,e,t){return uc(i,A)+dc(i,D)+Oc(i,e)+hc(i,t)}var HP=class extends Re{constructor(A=new nA,D=new nA,e=new nA,t=new nA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=D,this.v2=e,this.v3=t}getPoint(A,D=new nA){let e=D,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return e.set(GP(A,t.x,C.x,P.x,B.x),GP(A,t.y,C.y,P.y,B.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},Ug=class extends Re{constructor(A=new f,D=new f,e=new f,t=new f){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=D,this.v2=e,this.v3=t}getPoint(A,D=new f){let e=D,t=this.v0,C=this.v1,P=this.v2,B=this.v3;return e.set(GP(A,t.x,C.x,P.x,B.x),GP(A,t.y,C.y,P.y,B.y),GP(A,t.z,C.z,P.z,B.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}},JP=class extends Re{constructor(A=new nA,D=new nA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=D}getPoint(A,D=new nA){let e=D;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,D){return this.getPoint(A,D)}getTangent(A,D=new nA){return D.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,D){return this.getTangent(A,D)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},fg=class extends Re{constructor(A=new f,D=new f){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=D}getPoint(A,D=new f){let e=D;return A===1?e.copy(this.v2):(e.copy(this.v2).sub(this.v1),e.multiplyScalar(A).add(this.v1)),e}getPointAt(A,D){return this.getPoint(A,D)}getTangent(A,D=new f){return D.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,D){return this.getTangent(A,D)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},KP=class extends Re{constructor(A=new nA,D=new nA,e=new nA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=D,this.v2=e}getPoint(A,D=new nA){let e=D,t=this.v0,C=this.v1,P=this.v2;return e.set(fP(A,t.x,C.x,P.x),fP(A,t.y,C.y,P.y)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},Gg=class extends Re{constructor(A=new f,D=new f,e=new f){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=D,this.v2=e}getPoint(A,D=new f){let e=D,t=this.v0,C=this.v1,P=this.v2;return e.set(fP(A,t.x,C.x,P.x),fP(A,t.y,C.y,P.y),fP(A,t.z,C.z,P.z)),e}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},XP=class extends Re{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,D=new nA){let e=D,t=this.points,C=(t.length-1)*A,P=Math.floor(C),B=C-P,g=t[P===0?P:P-1],w=t[P],s=t[P>t.length-2?t.length-1:P+1],n=t[P>t.length-3?t.length-1:P+2];return e.set(xo(B,g.x,w.x,s.x,n.x),xo(B,g.y,w.y,s.y,n.y)),e}copy(A){super.copy(A),this.points=[];for(let D=0,e=A.points.length;D<e;D++){let t=A.points[D];this.points.push(t.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let D=0,e=this.points.length;D<e;D++){let t=this.points[D];A.points.push(t.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let D=0,e=A.points.length;D<e;D++){let t=A.points[D];this.points.push(new nA().fromArray(t))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Og,CatmullRomCurve3:hg,CubicBezierCurve:HP,CubicBezierCurve3:Ug,EllipseCurve:bC,LineCurve:JP,LineCurve3:fg,QuadraticBezierCurve:KP,QuadraticBezierCurve3:Gg,SplineCurve:XP}),mg=class extends Re{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),D=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(D)){let e=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[e](D,A))}return this}getPoint(A,D){let e=A*this.getLength(),t=this.getCurveLengths(),C=0;for(;C<t.length;){if(t[C]>=e){let P=t[C]-e,B=this.curves[C],g=B.getLength(),w=g===0?0:1-P/g;return B.getPointAt(w,D)}C++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],D=0;for(let e=0,t=this.curves.length;e<t;e++)D+=this.curves[e].getLength(),A.push(D);return this.cacheLengths=A,A}getSpacedPoints(A=40){let D=[];for(let e=0;e<=A;e++)D.push(this.getPoint(e/A));return this.autoClose&&D.push(D[0]),D}getPoints(A=12){let D=[],e;for(let t=0,C=this.curves;t<C.length;t++){let P=C[t],B=P.isEllipseCurve?A*2:P.isLineCurve||P.isLineCurve3?1:P.isSplineCurve?A*P.points.length:A,g=P.getPoints(B);for(let w=0;w<g.length;w++){let s=g[w];e&&e.equals(s)||(D.push(s),e=s)}}return this.autoClose&&D.length>1&&!D[D.length-1].equals(D[0])&&D.push(D[0]),D}copy(A){super.copy(A),this.curves=[];for(let D=0,e=A.curves.length;D<e;D++){let t=A.curves[D];this.curves.push(t.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let D=0,e=this.curves.length;D<e;D++){let t=this.curves[D];A.curves.push(t.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let D=0,e=A.curves.length;D<e;D++){let t=A.curves[D];this.curves.push(new Yo[t.type]().fromJSON(t))}return this}},Lg=class extends mg{constructor(A){super(),this.type="Path",this.currentPoint=new nA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let D=1,e=A.length;D<e;D++)this.lineTo(A[D].x,A[D].y);return this}moveTo(A,D){return this.currentPoint.set(A,D),this}lineTo(A,D){let e=new JP(this.currentPoint.clone(),new nA(A,D));return this.curves.push(e),this.currentPoint.set(A,D),this}quadraticCurveTo(A,D,e,t){let C=new KP(this.currentPoint.clone(),new nA(A,D),new nA(e,t));return this.curves.push(C),this.currentPoint.set(e,t),this}bezierCurveTo(A,D,e,t,C,P){let B=new HP(this.currentPoint.clone(),new nA(A,D),new nA(e,t),new nA(C,P));return this.curves.push(B),this.currentPoint.set(C,P),this}splineThru(A){let D=[this.currentPoint.clone()].concat(A),e=new XP(D);return this.curves.push(e),this.currentPoint.copy(A[A.length-1]),this}arc(A,D,e,t,C,P){let B=this.currentPoint.x,g=this.currentPoint.y;return this.absarc(A+B,D+g,e,t,C,P),this}absarc(A,D,e,t,C,P){return this.absellipse(A,D,e,e,t,C,P),this}ellipse(A,D,e,t,C,P,B,g){let w=this.currentPoint.x,s=this.currentPoint.y;return this.absellipse(A+w,D+s,e,t,C,P,B,g),this}absellipse(A,D,e,t,C,P,B,g){let w=new bC(A,D,e,t,C,P,B,g);if(this.curves.length>0){let n=w.getPoint(0);n.equals(this.currentPoint)||this.lineTo(n.x,n.y)}this.curves.push(w);let s=w.getPoint(1);return this.currentPoint.copy(s),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},RC=class i extends yD{constructor(A=[new nA(0,-.5),new nA(.5,0),new nA(0,.5)],D=12,e=0,t=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:A,segments:D,phiStart:e,phiLength:t},D=Math.floor(D),t=gD(t,0,Math.PI*2);let C=[],P=[],B=[],g=[],w=[],s=1/D,n=new f,I=new nA,o=new f,M=new f,a=new f,c=0,r=0;for(let d=0;d<=A.length-1;d++)switch(d){case 0:c=A[d+1].x-A[d].x,r=A[d+1].y-A[d].y,o.x=r*1,o.y=-c,o.z=r*0,a.copy(o),o.normalize(),g.push(o.x,o.y,o.z);break;case A.length-1:g.push(a.x,a.y,a.z);break;default:c=A[d+1].x-A[d].x,r=A[d+1].y-A[d].y,o.x=r*1,o.y=-c,o.z=r*0,M.copy(o),o.x+=a.x,o.y+=a.y,o.z+=a.z,o.normalize(),g.push(o.x,o.y,o.z),a.copy(M)}for(let d=0;d<=D;d++){let Q=e+d*s*t,E=Math.sin(Q),u=Math.cos(Q);for(let l=0;l<=A.length-1;l++){n.x=A[l].x*E,n.y=A[l].y,n.z=A[l].x*u,P.push(n.x,n.y,n.z),I.x=d/D,I.y=l/(A.length-1),B.push(I.x,I.y);let O=g[3*l+0]*E,U=g[3*l+1],j=g[3*l+0]*u;w.push(O,U,j)}}for(let d=0;d<D;d++)for(let Q=0;Q<A.length-1;Q++){let E=Q+d*A.length,u=E,l=E+A.length,O=E+A.length+1,U=E+1;C.push(u,l,U),C.push(O,U,l)}this.setIndex(C),this.setAttribute("position",new mD(P,3)),this.setAttribute("uv",new mD(B,2)),this.setAttribute("normal",new mD(w,3))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.points,A.segments,A.phiStart,A.phiLength)}},WP=class i extends RC{constructor(A=1,D=1,e=4,t=8){let C=new Lg;C.absarc(0,-D/2,A,Math.PI*1.5,0),C.absarc(0,D/2,A,0,Math.PI*.5),super(C.getPoints(e),t),this.type="CapsuleGeometry",this.parameters={radius:A,length:D,capSegments:e,radialSegments:t}}static fromJSON(A){return new i(A.radius,A.length,A.capSegments,A.radialSegments)}},st=class i extends yD{constructor(A=1,D=32,e=0,t=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:D,thetaStart:e,thetaLength:t},D=Math.max(3,D);let C=[],P=[],B=[],g=[],w=new f,s=new nA;P.push(0,0,0),B.push(0,0,1),g.push(.5,.5);for(let n=0,I=3;n<=D;n++,I+=3){let o=e+n/D*t;w.x=A*Math.cos(o),w.y=A*Math.sin(o),P.push(w.x,w.y,w.z),B.push(0,0,1),s.x=(P[I]/A+1)/2,s.y=(P[I+1]/A+1)/2,g.push(s.x,s.y)}for(let n=1;n<=D;n++)C.push(n,n+1,0);this.setIndex(C),this.setAttribute("position",new mD(P,3)),this.setAttribute("normal",new mD(B,3)),this.setAttribute("uv",new mD(g,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.segments,A.thetaStart,A.thetaLength)}},FD=class i extends yD{constructor(A=1,D=1,e=1,t=32,C=1,P=!1,B=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:D,height:e,radialSegments:t,heightSegments:C,openEnded:P,thetaStart:B,thetaLength:g};let w=this;t=Math.floor(t),C=Math.floor(C);let s=[],n=[],I=[],o=[],M=0,a=[],c=e/2,r=0;d(),P===!1&&(A>0&&Q(!0),D>0&&Q(!1)),this.setIndex(s),this.setAttribute("position",new mD(n,3)),this.setAttribute("normal",new mD(I,3)),this.setAttribute("uv",new mD(o,2));function d(){let E=new f,u=new f,l=0,O=(D-A)/e;for(let U=0;U<=C;U++){let j=[],z=U/C,G=z*(D-A)+A;for(let x=0;x<=t;x++){let Y=x/t,R=Y*g+B,X=Math.sin(R),F=Math.cos(R);u.x=G*X,u.y=-z*e+c,u.z=G*F,n.push(u.x,u.y,u.z),E.set(X,O,F).normalize(),I.push(E.x,E.y,E.z),o.push(Y,1-z),j.push(M++)}a.push(j)}for(let U=0;U<t;U++)for(let j=0;j<C;j++){let z=a[j][U],G=a[j+1][U],x=a[j+1][U+1],Y=a[j][U+1];(A>0||j!==0)&&(s.push(z,G,Y),l+=3),(D>0||j!==C-1)&&(s.push(G,x,Y),l+=3)}w.addGroup(r,l,0),r+=l}function Q(E){let u=M,l=new nA,O=new f,U=0,j=E===!0?A:D,z=E===!0?1:-1;for(let x=1;x<=t;x++)n.push(0,c*z,0),I.push(0,z,0),o.push(.5,.5),M++;let G=M;for(let x=0;x<=t;x++){let R=x/t*g+B,X=Math.cos(R),F=Math.sin(R);O.x=j*F,O.y=c*z,O.z=j*X,n.push(O.x,O.y,O.z),I.push(0,z,0),l.x=X*.5+.5,l.y=F*.5*z+.5,o.push(l.x,l.y),M++}for(let x=0;x<t;x++){let Y=u+x,R=G+x;E===!0?s.push(R,R+1,Y):s.push(R+1,R,Y),U+=3}w.addGroup(r,U,E===!0?1:2),r+=U}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}},FC=class i extends FD{constructor(A=1,D=1,e=32,t=1,C=!1,P=0,B=Math.PI*2){super(0,A,D,e,t,C,P,B),this.type="ConeGeometry",this.parameters={radius:A,height:D,radialSegments:e,heightSegments:t,openEnded:C,thetaStart:P,thetaLength:B}}static fromJSON(A){return new i(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}};var iD=class i extends yD{constructor(A=1,D=1,e=1,t=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:D,widthSegments:e,heightSegments:t};let C=A/2,P=D/2,B=Math.floor(e),g=Math.floor(t),w=B+1,s=g+1,n=A/B,I=D/g,o=[],M=[],a=[],c=[];for(let r=0;r<s;r++){let d=r*I-P;for(let Q=0;Q<w;Q++){let E=Q*n-C;M.push(E,-d,0),a.push(0,0,1),c.push(Q/B),c.push(1-r/g)}}for(let r=0;r<g;r++)for(let d=0;d<B;d++){let Q=d+w*r,E=d+w*(r+1),u=d+1+w*(r+1),l=d+1+w*r;o.push(Q,E,l),o.push(E,u,l)}this.setIndex(o),this.setAttribute("position",new mD(M,3)),this.setAttribute("normal",new mD(a,3)),this.setAttribute("uv",new mD(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.width,A.height,A.widthSegments,A.heightSegments)}};var Ce=class i extends yD{constructor(A=1,D=32,e=16,t=0,C=Math.PI*2,P=0,B=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:D,heightSegments:e,phiStart:t,phiLength:C,thetaStart:P,thetaLength:B},D=Math.max(3,Math.floor(D)),e=Math.max(2,Math.floor(e));let g=Math.min(P+B,Math.PI),w=0,s=[],n=new f,I=new f,o=[],M=[],a=[],c=[];for(let r=0;r<=e;r++){let d=[],Q=r/e,E=0;r===0&&P===0?E=.5/D:r===e&&g===Math.PI&&(E=-.5/D);for(let u=0;u<=D;u++){let l=u/D;n.x=-A*Math.cos(t+l*C)*Math.sin(P+Q*B),n.y=A*Math.cos(P+Q*B),n.z=A*Math.sin(t+l*C)*Math.sin(P+Q*B),M.push(n.x,n.y,n.z),I.copy(n).normalize(),a.push(I.x,I.y,I.z),c.push(l+E,1-Q),d.push(w++)}s.push(d)}for(let r=0;r<e;r++)for(let d=0;d<D;d++){let Q=s[r][d+1],E=s[r][d],u=s[r+1][d],l=s[r+1][d+1];(r!==0||P>0)&&o.push(Q,E,l),(r!==e-1||g<Math.PI)&&o.push(E,u,l)}this.setIndex(o),this.setAttribute("position",new mD(M,3)),this.setAttribute("normal",new mD(a,3)),this.setAttribute("uv",new mD(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new i(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var qP=class extends LD{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gA=class extends ze{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new QA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new QA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pw,this.normalScale=new nA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}},HD=class extends gA{constructor(A){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nA(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gD(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(D){this.ior=(1+.4*D)/(1-.4*D)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new QA(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new QA(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new QA(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(A)}get anisotropy(){return this._anisotropy}set anisotropy(A){this._anisotropy>0!=A>0&&this.version++,this._anisotropy=A}get clearcoat(){return this._clearcoat}set clearcoat(A){this._clearcoat>0!=A>0&&this.version++,this._clearcoat=A}get iridescence(){return this._iridescence}set iridescence(A){this._iridescence>0!=A>0&&this.version++,this._iridescence=A}get dispersion(){return this._dispersion}set dispersion(A){this._dispersion>0!=A>0&&this.version++,this._dispersion=A}get sheen(){return this._sheen}set sheen(A){this._sheen>0!=A>0&&this.version++,this._sheen=A}get transmission(){return this._transmission}set transmission(A){this._transmission>0!=A>0&&this.version++,this._transmission=A}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=A.anisotropy,this.anisotropyRotation=A.anisotropyRotation,this.anisotropyMap=A.anisotropyMap,this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.dispersion=A.dispersion,this.ior=A.ior,this.iridescence=A.iridescence,this.iridescenceMap=A.iridescenceMap,this.iridescenceIOR=A.iridescenceIOR,this.iridescenceThicknessRange=[...A.iridescenceThicknessRange],this.iridescenceThicknessMap=A.iridescenceThicknessMap,this.sheen=A.sheen,this.sheenColor.copy(A.sheenColor),this.sheenColorMap=A.sheenColorMap,this.sheenRoughness=A.sheenRoughness,this.sheenRoughnessMap=A.sheenRoughnessMap,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this.thickness=A.thickness,this.thicknessMap=A.thicknessMap,this.attenuationDistance=A.attenuationDistance,this.attenuationColor.copy(A.attenuationColor),this.specularIntensity=A.specularIntensity,this.specularIntensityMap=A.specularIntensityMap,this.specularColor.copy(A.specularColor),this.specularColorMap=A.specularColorMap,this}};var _P=class extends ze{constructor(A){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pw,this.normalScale=new nA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.flatShading=A.flatShading,this}};var Ng=class extends ze{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},yg=class extends ze{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Mg(i,A,D){return!i||!D&&i.constructor===A?i:typeof A.BYTES_PER_ELEMENT=="number"?new A(i):Array.prototype.slice.call(i)}function Uc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fc(i){function A(t,C){return i[t]-i[C]}let D=i.length,e=new Array(D);for(let t=0;t!==D;++t)e[t]=t;return e.sort(A),e}function bo(i,A,D){let e=i.length,t=new i.constructor(e);for(let C=0,P=0;P!==e;++C){let B=D[C]*A;for(let g=0;g!==A;++g)t[P++]=i[B+g]}return t}function Gr(i,A,D,e){let t=1,C=i[0];for(;C!==void 0&&C[e]===void 0;)C=i[t++];if(C===void 0)return;let P=C[e];if(P!==void 0)if(Array.isArray(P))do P=C[e],P!==void 0&&(A.push(C.time),D.push.apply(D,P)),C=i[t++];while(C!==void 0);else if(P.toArray!==void 0)do P=C[e],P!==void 0&&(A.push(C.time),P.toArray(D,D.length)),C=i[t++];while(C!==void 0);else do P=C[e],P!==void 0&&(A.push(C.time),D.push(P)),C=i[t++];while(C!==void 0)}var Zt=class{constructor(A,D,e,t){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=t!==void 0?t:new D.constructor(e),this.sampleValues=D,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let D=this.parameterPositions,e=this._cachedIndex,t=D[e],C=D[e-1];A:{D:{let P;e:{t:if(!(A<t)){for(let B=e+2;;){if(t===void 0){if(A<C)break t;return e=D.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===B)break;if(C=t,t=D[++e],A<t)break D}P=D.length;break e}if(!(A>=C)){let B=D[1];A<B&&(e=2,C=B);for(let g=e-2;;){if(C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===g)break;if(t=C,C=D[--e-1],A>=C)break D}P=e,e=0;break e}break A}for(;e<P;){let B=e+P>>>1;A<D[B]?P=B:e=B+1}if(t=D[e],C=D[e-1],C===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===void 0)return e=D.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,C,t)}return this.interpolate_(e,C,A,t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let D=this.resultBuffer,e=this.sampleValues,t=this.valueSize,C=A*t;for(let P=0;P!==t;++P)D[P]=e[C+P];return D}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xg=class extends Zt{constructor(A,D,e,t){super(A,D,e,t),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mi,endingEnd:mi}}intervalChanged_(A,D,e){let t=this.parameterPositions,C=A-2,P=A+1,B=t[C],g=t[P];if(B===void 0)switch(this.getSettings_().endingStart){case Li:C=A,B=2*D-e;break;case mP:C=t.length-2,B=D+t[C]-t[C+1];break;default:C=A,B=e}if(g===void 0)switch(this.getSettings_().endingEnd){case Li:P=A,g=2*e-D;break;case mP:P=1,g=e+t[1]-t[0];break;default:P=A-1,g=D}let w=(e-D)*.5,s=this.valueSize;this._weightPrev=w/(D-B),this._weightNext=w/(g-e),this._offsetPrev=C*s,this._offsetNext=P*s}interpolate_(A,D,e,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,g=A*B,w=g-B,s=this._offsetPrev,n=this._offsetNext,I=this._weightPrev,o=this._weightNext,M=(e-D)/(t-D),a=M*M,c=a*M,r=-I*c+2*I*a-I*M,d=(1+I)*c+(-1.5-2*I)*a+(-.5+I)*M+1,Q=(-1-o)*c+(1.5+o)*a+.5*M,E=o*c-o*a;for(let u=0;u!==B;++u)C[u]=r*P[s+u]+d*P[w+u]+Q*P[g+u]+E*P[n+u];return C}},$P=class extends Zt{constructor(A,D,e,t){super(A,D,e,t)}interpolate_(A,D,e,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,g=A*B,w=g-B,s=(e-D)/(t-D),n=1-s;for(let I=0;I!==B;++I)C[I]=P[w+I]*n+P[g+I]*s;return C}},Yg=class extends Zt{constructor(A,D,e,t){super(A,D,e,t)}interpolate_(A){return this.copySampleValue_(A-1)}},Fe=class{constructor(A,D,e,t){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(D===void 0||D.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Mg(D,this.TimeBufferType),this.values=Mg(e,this.ValueBufferType),this.setInterpolation(t||this.DefaultInterpolation)}static toJSON(A){let D=A.constructor,e;if(D.toJSON!==this.toJSON)e=D.toJSON(A);else{e={name:A.name,times:Mg(A.times,Array),values:Mg(A.values,Array)};let t=A.getInterpolation();t!==A.DefaultInterpolation&&(e.interpolation=t)}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new Yg(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new $P(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new xg(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let D;switch(A){case Yi:D=this.InterpolantFactoryMethodDiscrete;break;case bi:D=this.InterpolantFactoryMethodLinear;break;case cg:D=this.InterpolantFactoryMethodSmooth;break}if(D===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=D,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yi;case this.InterpolantFactoryMethodLinear:return bi;case this.InterpolantFactoryMethodSmooth:return cg}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let D=this.times;for(let e=0,t=D.length;e!==t;++e)D[e]+=A}return this}scale(A){if(A!==1){let D=this.times;for(let e=0,t=D.length;e!==t;++e)D[e]*=A}return this}trim(A,D){let e=this.times,t=e.length,C=0,P=t-1;for(;C!==t&&e[C]<A;)++C;for(;P!==-1&&e[P]>D;)--P;if(++P,C!==0||P!==t){C>=P&&(P=Math.max(P,1),C=P-1);let B=this.getValueSize();this.times=e.slice(C,P),this.values=this.values.slice(C*B,P*B)}return this}validate(){let A=!0,D=this.getValueSize();D-Math.floor(D)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,t=this.values,C=e.length;C===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let P=null;for(let B=0;B!==C;B++){let g=e[B];if(typeof g=="number"&&isNaN(g)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,B,g),A=!1;break}if(P!==null&&P>g){console.error("THREE.KeyframeTrack: Out of order keys.",this,B,g,P),A=!1;break}P=g}if(t!==void 0&&Uc(t))for(let B=0,g=t.length;B!==g;++B){let w=t[B];if(isNaN(w)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,B,w),A=!1;break}}return A}optimize(){let A=this.times.slice(),D=this.values.slice(),e=this.getValueSize(),t=this.getInterpolation()===cg,C=A.length-1,P=1;for(let B=1;B<C;++B){let g=!1,w=A[B],s=A[B+1];if(w!==s&&(B!==1||w!==A[0]))if(t)g=!0;else{let n=B*e,I=n-e,o=n+e;for(let M=0;M!==e;++M){let a=D[n+M];if(a!==D[I+M]||a!==D[o+M]){g=!0;break}}}if(g){if(B!==P){A[P]=A[B];let n=B*e,I=P*e;for(let o=0;o!==e;++o)D[I+o]=D[n+o]}++P}}if(C>0){A[P]=A[C];for(let B=C*e,g=P*e,w=0;w!==e;++w)D[g+w]=D[B+w];++P}return P!==A.length?(this.times=A.slice(0,P),this.values=D.slice(0,P*e)):(this.times=A,this.values=D),this}clone(){let A=this.times.slice(),D=this.values.slice(),e=this.constructor,t=new e(this.name,A,D);return t.createInterpolant=this.createInterpolant,t}};Fe.prototype.TimeBufferType=Float32Array;Fe.prototype.ValueBufferType=Float32Array;Fe.prototype.DefaultInterpolation=bi;var Ht=class extends Fe{constructor(A,D,e){super(A,D,e)}};Ht.prototype.ValueTypeName="bool";Ht.prototype.ValueBufferType=Array;Ht.prototype.DefaultInterpolation=Yi;Ht.prototype.InterpolantFactoryMethodLinear=void 0;Ht.prototype.InterpolantFactoryMethodSmooth=void 0;var AB=class extends Fe{};AB.prototype.ValueTypeName="color";var jt=class extends Fe{};jt.prototype.ValueTypeName="number";var bg=class extends Zt{constructor(A,D,e,t){super(A,D,e,t)}interpolate_(A,D,e,t){let C=this.resultBuffer,P=this.sampleValues,B=this.valueSize,g=(e-D)/(t-D),w=A*B;for(let s=w+B;w!==s;w+=4)$D.slerpFlat(C,0,P,w-B,P,w,g);return C}},pe=class extends Fe{InterpolantFactoryMethodLinear(A){return new bg(this.times,this.values,this.getValueSize(),A)}};pe.prototype.ValueTypeName="quaternion";pe.prototype.InterpolantFactoryMethodSmooth=void 0;var Jt=class extends Fe{constructor(A,D,e){super(A,D,e)}};Jt.prototype.ValueTypeName="string";Jt.prototype.ValueBufferType=Array;Jt.prototype.DefaultInterpolation=Yi;Jt.prototype.InterpolantFactoryMethodLinear=void 0;Jt.prototype.InterpolantFactoryMethodSmooth=void 0;var nt=class extends Fe{};nt.prototype.ValueTypeName="vector";var vt=class{constructor(A="",D=-1,e=[],t=Fw){this.name=A,this.tracks=e,this.duration=D,this.blendMode=t,this.uuid=Bt(),this.duration<0&&this.resetDuration()}static parse(A){let D=[],e=A.tracks,t=1/(A.fps||1);for(let P=0,B=e.length;P!==B;++P)D.push(mc(e[P]).scale(t));let C=new this(A.name,A.duration,D,A.blendMode);return C.uuid=A.uuid,C}static toJSON(A){let D=[],e=A.tracks,t={name:A.name,duration:A.duration,tracks:D,uuid:A.uuid,blendMode:A.blendMode};for(let C=0,P=e.length;C!==P;++C)D.push(Fe.toJSON(e[C]));return t}static CreateFromMorphTargetSequence(A,D,e,t){let C=D.length,P=[];for(let B=0;B<C;B++){let g=[],w=[];g.push((B+C-1)%C,B,(B+1)%C),w.push(0,1,0);let s=fc(g);g=bo(g,1,s),w=bo(w,1,s),!t&&g[0]===0&&(g.push(C),w.push(w[0])),P.push(new jt(".morphTargetInfluences["+D[B].name+"]",g,w).scale(1/e))}return new this(A,-1,P)}static findByName(A,D){let e=A;if(!Array.isArray(A)){let t=A;e=t.geometry&&t.geometry.animations||t.animations}for(let t=0;t<e.length;t++)if(e[t].name===D)return e[t];return null}static CreateClipsFromMorphTargetSequences(A,D,e){let t={},C=/^([\w-]*?)([\d]+)$/;for(let B=0,g=A.length;B<g;B++){let w=A[B],s=w.name.match(C);if(s&&s.length>1){let n=s[1],I=t[n];I||(t[n]=I=[]),I.push(w)}}let P=[];for(let B in t)P.push(this.CreateFromMorphTargetSequence(B,t[B],D,e));return P}static parseAnimation(A,D){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let e=function(n,I,o,M,a){if(o.length!==0){let c=[],r=[];Gr(o,c,r,M),c.length!==0&&a.push(new n(I,c,r))}},t=[],C=A.name||"default",P=A.fps||30,B=A.blendMode,g=A.length||-1,w=A.hierarchy||[];for(let n=0;n<w.length;n++){let I=w[n].keys;if(!(!I||I.length===0))if(I[0].morphTargets){let o={},M;for(M=0;M<I.length;M++)if(I[M].morphTargets)for(let a=0;a<I[M].morphTargets.length;a++)o[I[M].morphTargets[a]]=-1;for(let a in o){let c=[],r=[];for(let d=0;d!==I[M].morphTargets.length;++d){let Q=I[M];c.push(Q.time),r.push(Q.morphTarget===a?1:0)}t.push(new jt(".morphTargetInfluence["+a+"]",c,r))}g=o.length*P}else{let o=".bones["+D[n].name+"]";e(nt,o+".position",I,"pos",t),e(pe,o+".quaternion",I,"rot",t),e(nt,o+".scale",I,"scl",t)}}return t.length===0?null:new this(C,g,t,B)}resetDuration(){let A=this.tracks,D=0;for(let e=0,t=A.length;e!==t;++e){let C=this.tracks[e];D=Math.max(D,C.times[C.times.length-1])}return this.duration=D,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let D=0;D<this.tracks.length;D++)A=A&&this.tracks[D].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let D=0;D<this.tracks.length;D++)A.push(this.tracks[D].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Gc(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return jt;case"vector":case"vector2":case"vector3":case"vector4":return nt;case"color":return AB;case"quaternion":return pe;case"bool":case"boolean":return Ht;case"string":return Jt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function mc(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Gc(i.type);if(i.times===void 0){let D=[],e=[];Gr(i.keys,D,e,"value"),i.times=D,i.values=e}return A.parse!==void 0?A.parse(i):new A(i.name,i.times,i.values,i.interpolation)}var Ft={enabled:!1,files:{},add:function(i,A){this.enabled!==!1&&(this.files[i]=A)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Rg=class{constructor(A,D,e){let t=this,C=!1,P=0,B=0,g,w=[];this.onStart=void 0,this.onLoad=A,this.onProgress=D,this.onError=e,this.itemStart=function(s){B++,C===!1&&t.onStart!==void 0&&t.onStart(s,P,B),C=!0},this.itemEnd=function(s){P++,t.onProgress!==void 0&&t.onProgress(s,P,B),P===B&&(C=!1,t.onLoad!==void 0&&t.onLoad())},this.itemError=function(s){t.onError!==void 0&&t.onError(s)},this.resolveURL=function(s){return g?g(s):s},this.setURLModifier=function(s){return g=s,this},this.addHandler=function(s,n){return w.push(s,n),this},this.removeHandler=function(s){let n=w.indexOf(s);return n!==-1&&w.splice(n,2),this},this.getHandler=function(s){for(let n=0,I=w.length;n<I;n+=2){let o=w[n],M=w[n+1];if(o.global&&(o.lastIndex=0),o.test(s))return M}return null}}},mr=new Rg,lt=class{constructor(A){this.manager=A!==void 0?A:mr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,D){let e=this;return new Promise(function(t,C){e.load(A,t,D,C)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};lt.DEFAULT_MATERIAL_NAME="__DEFAULT";var bt={},An=class extends Error{constructor(A,D){super(A),this.response=D}},pC=class extends lt{constructor(A){super(A)}load(A,D,e,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=Ft.get(A);if(C!==void 0)return this.manager.itemStart(A),setTimeout(()=>{D&&D(C),this.manager.itemEnd(A)},0),C;if(bt[A]!==void 0){bt[A].push({onLoad:D,onProgress:e,onError:t});return}bt[A]=[],bt[A].push({onLoad:D,onProgress:e,onError:t});let P=new Request(A,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),B=this.mimeType,g=this.responseType;fetch(P).then(w=>{if(w.status===200||w.status===0){if(w.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||w.body===void 0||w.body.getReader===void 0)return w;let s=bt[A],n=w.body.getReader(),I=w.headers.get("X-File-Size")||w.headers.get("Content-Length"),o=I?parseInt(I):0,M=o!==0,a=0,c=new ReadableStream({start(r){d();function d(){n.read().then(({done:Q,value:E})=>{if(Q)r.close();else{a+=E.byteLength;let u=new ProgressEvent("progress",{lengthComputable:M,loaded:a,total:o});for(let l=0,O=s.length;l<O;l++){let U=s[l];U.onProgress&&U.onProgress(u)}r.enqueue(E),d()}},Q=>{r.error(Q)})}}});return new Response(c)}else throw new An(`fetch for "${w.url}" responded with ${w.status}: ${w.statusText}`,w)}).then(w=>{switch(g){case"arraybuffer":return w.arrayBuffer();case"blob":return w.blob();case"document":return w.text().then(s=>new DOMParser().parseFromString(s,B));case"json":return w.json();default:if(B===void 0)return w.text();{let n=/charset="?([^;"\s]*)"?/i.exec(B),I=n&&n[1]?n[1].toLowerCase():void 0,o=new TextDecoder(I);return w.arrayBuffer().then(M=>o.decode(M))}}}).then(w=>{Ft.add(A,w);let s=bt[A];delete bt[A];for(let n=0,I=s.length;n<I;n++){let o=s[n];o.onLoad&&o.onLoad(w)}}).catch(w=>{let s=bt[A];if(s===void 0)throw this.manager.itemError(A),w;delete bt[A];for(let n=0,I=s.length;n<I;n++){let o=s[n];o.onError&&o.onError(w)}this.manager.itemError(A)}).finally(()=>{this.manager.itemEnd(A)}),this.manager.itemStart(A)}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var Fg=class extends lt{constructor(A){super(A)}load(A,D,e,t){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Ft.get(A);if(P!==void 0)return C.manager.itemStart(A),setTimeout(function(){D&&D(P),C.manager.itemEnd(A)},0),P;let B=GC("img");function g(){s(),Ft.add(A,this),D&&D(this),C.manager.itemEnd(A)}function w(n){s(),t&&t(n),C.manager.itemError(A),C.manager.itemEnd(A)}function s(){B.removeEventListener("load",g,!1),B.removeEventListener("error",w,!1)}return B.addEventListener("load",g,!1),B.addEventListener("error",w,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(B.crossOrigin=this.crossOrigin),C.manager.itemStart(A),B.src=A,B}};var DB=class extends lt{constructor(A){super(A)}load(A,D,e,t){let C=new ie,P=new Fg(this.manager);return P.setCrossOrigin(this.crossOrigin),P.setPath(this.path),P.load(A,function(B){C.image=B,C.needsUpdate=!0,D!==void 0&&D(C)},e,t),C}},ki=class extends ND{constructor(A,D=1){super(),this.isLight=!0,this.type="Light",this.color=new QA(A),this.intensity=D}dispose(){}copy(A,D){return super.copy(A,D),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let D=super.toJSON(A);return D.object.color=this.color.getHex(),D.object.intensity=this.intensity,this.groundColor!==void 0&&(D.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(D.object.distance=this.distance),this.angle!==void 0&&(D.object.angle=this.angle),this.decay!==void 0&&(D.object.decay=this.decay),this.penumbra!==void 0&&(D.object.penumbra=this.penumbra),this.shadow!==void 0&&(D.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(D.object.target=this.target.uuid),D}},eB=class extends ki{constructor(A,D,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ND.DEFAULT_UP),this.updateMatrix(),this.groundColor=new QA(D)}copy(A,D){return super.copy(A,D),this.groundColor.copy(A.groundColor),this}},Xs=new kA,Ro=new f,Fo=new f,tB=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nA(512,512),this.map=null,this.mapPass=null,this.matrix=new kA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xC,this._frameExtents=new nA(1,1),this._viewportCount=1,this._viewports=[new TD(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let D=this.camera,e=this.matrix;Ro.setFromMatrixPosition(A.matrixWorld),D.position.copy(Ro),Fo.setFromMatrixPosition(A.target.matrixWorld),D.lookAt(Fo),D.updateMatrixWorld(),Xs.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xs),e.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.multiply(Xs)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},Dn=class extends tB{constructor(){super(new _D(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(A){let D=this.camera,e=Ri*2*A.angle*this.focus,t=this.mapSize.width/this.mapSize.height,C=A.distance||D.far;(e!==D.fov||t!==D.aspect||C!==D.far)&&(D.fov=e,D.aspect=t,D.far=C,D.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}},iB=class extends ki{constructor(A,D,e=0,t=Math.PI/3,C=0,P=2){super(A,D),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ND.DEFAULT_UP),this.updateMatrix(),this.target=new ND,this.distance=e,this.angle=t,this.penumbra=C,this.decay=P,this.map=null,this.shadow=new Dn}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A,D){return super.copy(A,D),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}},po=new kA,OP=new f,Ws=new f,en=class extends tB{constructor(){super(new _D(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nA(4,2),this._viewportCount=6,this._viewports=[new TD(2,1,1,1),new TD(0,1,1,1),new TD(3,1,1,1),new TD(1,1,1,1),new TD(3,0,1,1),new TD(1,0,1,1)],this._cubeDirections=[new f(1,0,0),new f(-1,0,0),new f(0,0,1),new f(0,0,-1),new f(0,1,0),new f(0,-1,0)],this._cubeUps=[new f(0,1,0),new f(0,1,0),new f(0,1,0),new f(0,1,0),new f(0,0,1),new f(0,0,-1)]}updateMatrices(A,D=0){let e=this.camera,t=this.matrix,C=A.distance||e.far;C!==e.far&&(e.far=C,e.updateProjectionMatrix()),OP.setFromMatrixPosition(A.matrixWorld),e.position.copy(OP),Ws.copy(e.position),Ws.add(this._cubeDirections[D]),e.up.copy(this._cubeUps[D]),e.lookAt(Ws),e.updateMatrixWorld(),t.makeTranslation(-OP.x,-OP.y,-OP.z),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po)}},Oe=class extends ki{constructor(A,D,e=0,t=2){super(A,D),this.isPointLight=!0,this.type="PointLight",this.distance=e,this.decay=t,this.shadow=new en}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A,D){return super.copy(A,D),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}},Kt=class extends RP{constructor(A=-1,D=1,e=1,t=-1,C=.1,P=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=D,this.top=e,this.bottom=t,this.near=C,this.far=P,this.updateProjectionMatrix()}copy(A,D){return super.copy(A,D),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,D,e,t,C,P){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=D,this.view.offsetX=e,this.view.offsetY=t,this.view.width=C,this.view.height=P,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),D=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,t=(this.top+this.bottom)/2,C=e-A,P=e+A,B=t+D,g=t-D;if(this.view!==null&&this.view.enabled){let w=(this.right-this.left)/this.view.fullWidth/this.zoom,s=(this.top-this.bottom)/this.view.fullHeight/this.zoom;C+=w*this.view.offsetX,P=C+w*this.view.width,B-=s*this.view.offsetY,g=B-s*this.view.height}this.projectionMatrix.makeOrthographic(C,P,B,g,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let D=super.toJSON(A);return D.object.zoom=this.zoom,D.object.left=this.left,D.object.right=this.right,D.object.top=this.top,D.object.bottom=this.bottom,D.object.near=this.near,D.object.far=this.far,this.view!==null&&(D.object.view=Object.assign({},this.view)),D}},tn=class extends tB{constructor(){super(new Kt(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends ki{constructor(A,D){super(A,D),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ND.DEFAULT_UP),this.updateMatrix(),this.target=new ND,this.shadow=new tn}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Xt=class{static decodeText(A){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(A);let D="";for(let e=0,t=A.length;e<t;e++)D+=String.fromCharCode(A[e]);try{return decodeURIComponent(escape(D))}catch{return D}}static extractUrlBase(A){let D=A.lastIndexOf("/");return D===-1?"./":A.slice(0,D+1)}static resolveURL(A,D){return typeof A!="string"||A===""?"":(/^https?:\/\//i.test(D)&&/^\//.test(A)&&(D=D.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(A)||/^data:.*,.*$/i.test(A)||/^blob:.*$/i.test(A)?A:D+A)}};var CB=class extends lt{constructor(A){super(A),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,D,e,t){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let C=this,P=Ft.get(A);if(P!==void 0){if(C.manager.itemStart(A),P.then){P.then(w=>{D&&D(w),C.manager.itemEnd(A)}).catch(w=>{t&&t(w)});return}return setTimeout(function(){D&&D(P),C.manager.itemEnd(A)},0),P}let B={};B.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",B.headers=this.requestHeader;let g=fetch(A,B).then(function(w){return w.blob()}).then(function(w){return createImageBitmap(w,Object.assign(C.options,{colorSpaceConversion:"none"}))}).then(function(w){return Ft.add(A,w),D&&D(w),C.manager.itemEnd(A),w}).catch(function(w){t&&t(w),Ft.remove(A),C.manager.itemError(A),C.manager.itemEnd(A)});Ft.add(A,g),C.manager.itemStart(A)}};var pg=class extends _D{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},Zi=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=So(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let D=So();A=(D-this.oldTime)/1e3,this.oldTime=D,this.elapsedTime+=A}return A}};function So(){return performance.now()}var Sg=class{constructor(A,D,e){this.binding=A,this.valueSize=e;let t,C,P;switch(D){case"quaternion":t=this._slerp,C=this._slerpAdditive,P=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(e*6),this._workIndex=5;break;case"string":case"bool":t=this._select,C=this._select,P=this._setAdditiveIdentityOther,this.buffer=new Array(e*5);break;default:t=this._lerp,C=this._lerpAdditive,P=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(e*5)}this._mixBufferRegion=t,this._mixBufferRegionAdditive=C,this._setIdentity=P,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,D){let e=this.buffer,t=this.valueSize,C=A*t+t,P=this.cumulativeWeight;if(P===0){for(let B=0;B!==t;++B)e[C+B]=e[B];P=D}else{P+=D;let B=D/P;this._mixBufferRegion(e,C,0,B,t)}this.cumulativeWeight=P}accumulateAdditive(A){let D=this.buffer,e=this.valueSize,t=e*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(D,t,0,A,e),this.cumulativeWeightAdditive+=A}apply(A){let D=this.valueSize,e=this.buffer,t=A*D+D,C=this.cumulativeWeight,P=this.cumulativeWeightAdditive,B=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,C<1){let g=D*this._origIndex;this._mixBufferRegion(e,t,g,1-C,D)}P>0&&this._mixBufferRegionAdditive(e,t,this._addIndex*D,1,D);for(let g=D,w=D+D;g!==w;++g)if(e[g]!==e[g+D]){B.setValue(e,t);break}}saveOriginalState(){let A=this.binding,D=this.buffer,e=this.valueSize,t=e*this._origIndex;A.getValue(D,t);for(let C=e,P=t;C!==P;++C)D[C]=D[t+C%e];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,D=A+this.valueSize;for(let e=A;e<D;e++)this.buffer[e]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,D=this._addIndex*this.valueSize;for(let e=0;e<this.valueSize;e++)this.buffer[D+e]=this.buffer[A+e]}_select(A,D,e,t,C){if(t>=.5)for(let P=0;P!==C;++P)A[D+P]=A[e+P]}_slerp(A,D,e,t){$D.slerpFlat(A,D,A,D,A,e,t)}_slerpAdditive(A,D,e,t,C){let P=this._workIndex*C;$D.multiplyQuaternionsFlat(A,P,A,D,A,e),$D.slerpFlat(A,D,A,D,A,P,t)}_lerp(A,D,e,t,C){let P=1-t;for(let B=0;B!==C;++B){let g=D+B;A[g]=A[g]*P+A[e+B]*t}}_lerpAdditive(A,D,e,t,C){for(let P=0;P!==C;++P){let B=D+P;A[B]=A[B]+A[e+P]*t}}},fn="\\[\\]\\.:\\/",Lc=new RegExp("["+fn+"]","g"),Gn="[^"+fn+"]",Nc="[^"+fn.replace("\\.","")+"]",yc=/((?:WC+[\/:])*)/.source.replace("WC",Gn),xc=/(WCOD+)?/.source.replace("WCOD",Nc),Yc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gn),bc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gn),Rc=new RegExp("^"+yc+xc+Yc+bc+"$"),Fc=["material","materials","bones","map"],Cn=class{constructor(A,D,e){let t=e||GD.parseTrackName(D);this._targetGroup=A,this._bindings=A.subscribe_(D,t)}getValue(A,D){this.bind();let e=this._targetGroup.nCachedObjects_,t=this._bindings[e];t!==void 0&&t.getValue(A,D)}setValue(A,D){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,C=e.length;t!==C;++t)e[t].setValue(A,D)}bind(){let A=this._bindings;for(let D=this._targetGroup.nCachedObjects_,e=A.length;D!==e;++D)A[D].bind()}unbind(){let A=this._bindings;for(let D=this._targetGroup.nCachedObjects_,e=A.length;D!==e;++D)A[D].unbind()}},GD=class i{constructor(A,D,e){this.path=D,this.parsedPath=e||i.parseTrackName(D),this.node=i.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,D,e){return A&&A.isAnimationObjectGroup?new i.Composite(A,D,e):new i(A,D,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Lc,"")}static parseTrackName(A){let D=Rc.exec(A);if(D===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:D[2],objectName:D[3],objectIndex:D[4],propertyName:D[5],propertyIndex:D[6]},t=e.nodeName&&e.nodeName.lastIndexOf(".");if(t!==void 0&&t!==-1){let C=e.nodeName.substring(t+1);Fc.indexOf(C)!==-1&&(e.nodeName=e.nodeName.substring(0,t),e.objectName=C)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,D){if(D===void 0||D===""||D==="."||D===-1||D===A.name||D===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(D);if(e!==void 0)return e}if(A.children){let e=function(C){for(let P=0;P<C.length;P++){let B=C[P];if(B.name===D||B.uuid===D)return B;let g=e(B.children);if(g)return g}return null},t=e(A.children);if(t)return t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,D){A[D]=this.targetObject[this.propertyName]}_getValue_array(A,D){let e=this.resolvedProperty;for(let t=0,C=e.length;t!==C;++t)A[D++]=e[t]}_getValue_arrayElement(A,D){A[D]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,D){this.resolvedProperty.toArray(A,D)}_setValue_direct(A,D){this.targetObject[this.propertyName]=A[D]}_setValue_direct_setNeedsUpdate(A,D){this.targetObject[this.propertyName]=A[D],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,D){this.targetObject[this.propertyName]=A[D],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,D){let e=this.resolvedProperty;for(let t=0,C=e.length;t!==C;++t)e[t]=A[D++]}_setValue_array_setNeedsUpdate(A,D){let e=this.resolvedProperty;for(let t=0,C=e.length;t!==C;++t)e[t]=A[D++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,D){let e=this.resolvedProperty;for(let t=0,C=e.length;t!==C;++t)e[t]=A[D++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,D){this.resolvedProperty[this.propertyIndex]=A[D]}_setValue_arrayElement_setNeedsUpdate(A,D){this.resolvedProperty[this.propertyIndex]=A[D],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,D){this.resolvedProperty[this.propertyIndex]=A[D],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,D){this.resolvedProperty.fromArray(A,D)}_setValue_fromArray_setNeedsUpdate(A,D){this.resolvedProperty.fromArray(A,D),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,D){this.resolvedProperty.fromArray(A,D),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,D){this.bind(),this.getValue(A,D)}_setValue_unbound(A,D){this.bind(),this.setValue(A,D)}bind(){let A=this.node,D=this.parsedPath,e=D.objectName,t=D.propertyName,C=D.propertyIndex;if(A||(A=i.findNode(this.rootNode,D.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let w=D.objectIndex;switch(e){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let s=0;s<A.length;s++)if(A[s].name===w){w=s;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(w!==void 0){if(A[w]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[w]}}let P=A[t];if(P===void 0){let w=D.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+w+"."+t+" but it wasn't found.",A);return}let B=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?B=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(B=this.Versioning.MatrixWorldNeedsUpdate);let g=this.BindingType.Direct;if(C!==void 0){if(t==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[C]!==void 0&&(C=A.morphTargetDictionary[C])}g=this.BindingType.ArrayElement,this.resolvedProperty=P,this.propertyIndex=C}else P.fromArray!==void 0&&P.toArray!==void 0?(g=this.BindingType.HasFromToArray,this.resolvedProperty=P):Array.isArray(P)?(g=this.BindingType.EntireArray,this.resolvedProperty=P):this.propertyName=t;this.getValue=this.GetterByBindingType[g],this.setValue=this.SetterByBindingTypeAndVersioning[g][B]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};GD.Composite=Cn;GD.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};GD.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};GD.prototype.GetterByBindingType=[GD.prototype._getValue_direct,GD.prototype._getValue_array,GD.prototype._getValue_arrayElement,GD.prototype._getValue_toArray];GD.prototype.SetterByBindingTypeAndVersioning=[[GD.prototype._setValue_direct,GD.prototype._setValue_direct_setNeedsUpdate,GD.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[GD.prototype._setValue_array,GD.prototype._setValue_array_setNeedsUpdate,GD.prototype._setValue_array_setMatrixWorldNeedsUpdate],[GD.prototype._setValue_arrayElement,GD.prototype._setValue_arrayElement_setNeedsUpdate,GD.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[GD.prototype._setValue_fromArray,GD.prototype._setValue_fromArray_setNeedsUpdate,GD.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=class{constructor(A,D,e=null,t=D.blendMode){this._mixer=A,this._clip=D,this._localRoot=e,this.blendMode=t;let C=D.tracks,P=C.length,B=new Array(P),g={endingStart:mi,endingEnd:mi};for(let w=0;w!==P;++w){let s=C[w].createInterpolant(null);B[w]=s,s.settings=g}this._interpolantSettings=g,this._interpolants=B,this._propertyBindings=new Array(P),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ir,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,D){return this.loop=A,this.repetitions=D,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,D,e){if(A.fadeOut(D),this.fadeIn(D),e){let t=this._clip.duration,C=A._clip.duration,P=C/t,B=t/C;A.warp(1,P,D),this.warp(B,1,D)}return this}crossFadeTo(A,D,e){return A.crossFadeFrom(this,D,e)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,D,e){let t=this._mixer,C=t.time,P=this.timeScale,B=this._timeScaleInterpolant;B===null&&(B=t._lendControlInterpolant(),this._timeScaleInterpolant=B);let g=B.parameterPositions,w=B.sampleValues;return g[0]=C,g[1]=C+e,w[0]=A/P,w[1]=D/P,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,D,e,t){if(!this.enabled){this._updateWeight(A);return}let C=this._startTime;if(C!==null){let g=(A-C)*e;g<0||e===0?D=0:(this._startTime=null,D=e*g)}D*=this._updateTimeScale(A);let P=this._updateTime(D),B=this._updateWeight(A);if(B>0){let g=this._interpolants,w=this._propertyBindings;switch(this.blendMode){case rr:for(let s=0,n=g.length;s!==n;++s)g[s].evaluate(P),w[s].accumulateAdditive(B);break;case Fw:default:for(let s=0,n=g.length;s!==n;++s)g[s].evaluate(P),w[s].accumulate(t,B)}}}_updateWeight(A){let D=0;if(this.enabled){D=this.weight;let e=this._weightInterpolant;if(e!==null){let t=e.evaluate(A)[0];D*=t,A>e.parameterPositions[1]&&(this.stopFading(),t===0&&(this.enabled=!1))}}return this._effectiveWeight=D,D}_updateTimeScale(A){let D=0;if(!this.paused){D=this.timeScale;let e=this._timeScaleInterpolant;if(e!==null){let t=e.evaluate(A)[0];D*=t,A>e.parameterPositions[1]&&(this.stopWarping(),D===0?this.paused=!0:this.timeScale=D)}}return this._effectiveTimeScale=D,D}_updateTime(A){let D=this._clip.duration,e=this.loop,t=this.time+A,C=this._loopCount,P=e===or;if(A===0)return C===-1?t:P&&(C&1)===1?D-t:t;if(e===nr){C===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(t>=D)t=D;else if(t<0)t=0;else{this.time=t;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(C===-1&&(A>=0?(C=0,this._setEndings(!0,this.repetitions===0,P)):this._setEndings(this.repetitions===0,!0,P)),t>=D||t<0){let B=Math.floor(t/D);t-=D*B,C+=Math.abs(B);let g=this.repetitions-C;if(g<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,t=A>0?D:0,this.time=t,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(g===1){let w=A<0;this._setEndings(w,!w,P)}else this._setEndings(!1,!1,P);this._loopCount=C,this.time=t,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:B})}}else this.time=t;if(P&&(C&1)===1)return D-t}return t}_setEndings(A,D,e){let t=this._interpolantSettings;e?(t.endingStart=Li,t.endingEnd=Li):(A?t.endingStart=this.zeroSlopeAtStart?Li:mi:t.endingStart=mP,D?t.endingEnd=this.zeroSlopeAtEnd?Li:mi:t.endingEnd=mP)}_scheduleFading(A,D,e){let t=this._mixer,C=t.time,P=this._weightInterpolant;P===null&&(P=t._lendControlInterpolant(),this._weightInterpolant=P);let B=P.parameterPositions,g=P.sampleValues;return B[0]=C,g[0]=D,B[1]=C+A,g[1]=e,this}},pc=new Float32Array(1),Mi=class extends Tt{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,D){let e=A._localRoot||this._root,t=A._clip.tracks,C=t.length,P=A._propertyBindings,B=A._interpolants,g=e.uuid,w=this._bindingsByRootAndName,s=w[g];s===void 0&&(s={},w[g]=s);for(let n=0;n!==C;++n){let I=t[n],o=I.name,M=s[o];if(M!==void 0)++M.referenceCount,P[n]=M;else{if(M=P[n],M!==void 0){M._cacheIndex===null&&(++M.referenceCount,this._addInactiveBinding(M,g,o));continue}let a=D&&D._propertyBindings[n].binding.parsedPath;M=new Sg(GD.create(e,o,a),I.ValueTypeName,I.getValueSize()),++M.referenceCount,this._addInactiveBinding(M,g,o),P[n]=M}B[n].resultBuffer=M.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let e=(A._localRoot||this._root).uuid,t=A._clip.uuid,C=this._actionsByClip[t];this._bindAction(A,C&&C.knownActions[0]),this._addInactiveAction(A,t,e)}let D=A._propertyBindings;for(let e=0,t=D.length;e!==t;++e){let C=D[e];C.useCount++===0&&(this._lendBinding(C),C.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let D=A._propertyBindings;for(let e=0,t=D.length;e!==t;++e){let C=D[e];--C.useCount===0&&(C.restoreOriginalState(),this._takeBackBinding(C))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let D=A._cacheIndex;return D!==null&&D<this._nActiveActions}_addInactiveAction(A,D,e){let t=this._actions,C=this._actionsByClip,P=C[D];if(P===void 0)P={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,C[D]=P;else{let B=P.knownActions;A._byClipCacheIndex=B.length,B.push(A)}A._cacheIndex=t.length,t.push(A),P.actionByRoot[e]=A}_removeInactiveAction(A){let D=this._actions,e=D[D.length-1],t=A._cacheIndex;e._cacheIndex=t,D[t]=e,D.pop(),A._cacheIndex=null;let C=A._clip.uuid,P=this._actionsByClip,B=P[C],g=B.knownActions,w=g[g.length-1],s=A._byClipCacheIndex;w._byClipCacheIndex=s,g[s]=w,g.pop(),A._byClipCacheIndex=null;let n=B.actionByRoot,I=(A._localRoot||this._root).uuid;delete n[I],g.length===0&&delete P[C],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let D=A._propertyBindings;for(let e=0,t=D.length;e!==t;++e){let C=D[e];--C.referenceCount===0&&this._removeInactiveBinding(C)}}_lendAction(A){let D=this._actions,e=A._cacheIndex,t=this._nActiveActions++,C=D[t];A._cacheIndex=t,D[t]=A,C._cacheIndex=e,D[e]=C}_takeBackAction(A){let D=this._actions,e=A._cacheIndex,t=--this._nActiveActions,C=D[t];A._cacheIndex=t,D[t]=A,C._cacheIndex=e,D[e]=C}_addInactiveBinding(A,D,e){let t=this._bindingsByRootAndName,C=this._bindings,P=t[D];P===void 0&&(P={},t[D]=P),P[e]=A,A._cacheIndex=C.length,C.push(A)}_removeInactiveBinding(A){let D=this._bindings,e=A.binding,t=e.rootNode.uuid,C=e.path,P=this._bindingsByRootAndName,B=P[t],g=D[D.length-1],w=A._cacheIndex;g._cacheIndex=w,D[w]=g,D.pop(),delete B[C],Object.keys(B).length===0&&delete P[t]}_lendBinding(A){let D=this._bindings,e=A._cacheIndex,t=this._nActiveBindings++,C=D[t];A._cacheIndex=t,D[t]=A,C._cacheIndex=e,D[e]=C}_takeBackBinding(A){let D=this._bindings,e=A._cacheIndex,t=--this._nActiveBindings,C=D[t];A._cacheIndex=t,D[t]=A,C._cacheIndex=e,D[e]=C}_lendControlInterpolant(){let A=this._controlInterpolants,D=this._nActiveControlInterpolants++,e=A[D];return e===void 0&&(e=new $P(new Float32Array(2),new Float32Array(2),1,pc),e.__cacheIndex=D,A[D]=e),e}_takeBackControlInterpolant(A){let D=this._controlInterpolants,e=A.__cacheIndex,t=--this._nActiveControlInterpolants,C=D[t];A.__cacheIndex=t,D[t]=A,C.__cacheIndex=e,D[e]=C}clipAction(A,D,e){let t=D||this._root,C=t.uuid,P=typeof A=="string"?vt.findByName(t,A):A,B=P!==null?P.uuid:A,g=this._actionsByClip[B],w=null;if(e===void 0&&(P!==null?e=P.blendMode:e=Fw),g!==void 0){let n=g.actionByRoot[C];if(n!==void 0&&n.blendMode===e)return n;w=g.knownActions[0],P===null&&(P=w._clip)}if(P===null)return null;let s=new kg(this,P,D,e);return this._bindAction(s,w),this._addInactiveAction(s,B,C),s}existingAction(A,D){let e=D||this._root,t=e.uuid,C=typeof A=="string"?vt.findByName(e,A):A,P=C?C.uuid:A,B=this._actionsByClip[P];return B!==void 0&&B.actionByRoot[t]||null}stopAllAction(){let A=this._actions,D=this._nActiveActions;for(let e=D-1;e>=0;--e)A[e].stop();return this}update(A){A*=this.timeScale;let D=this._actions,e=this._nActiveActions,t=this.time+=A,C=Math.sign(A),P=this._accuIndex^=1;for(let w=0;w!==e;++w)D[w]._update(t,A,C,P);let B=this._bindings,g=this._nActiveBindings;for(let w=0;w!==g;++w)B[w].apply(P);return this}setTime(A){this.time=0;for(let D=0;D<this._actions.length;D++)this._actions[D].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let D=this._actions,e=A.uuid,t=this._actionsByClip,C=t[e];if(C!==void 0){let P=C.knownActions;for(let B=0,g=P.length;B!==g;++B){let w=P[B];this._deactivateAction(w);let s=w._cacheIndex,n=D[D.length-1];w._cacheIndex=null,w._byClipCacheIndex=null,n._cacheIndex=s,D[s]=n,D.pop(),this._removeInactiveBindingsForAction(w)}delete t[e]}}uncacheRoot(A){let D=A.uuid,e=this._actionsByClip;for(let P in e){let B=e[P].actionByRoot,g=B[D];g!==void 0&&(this._deactivateAction(g),this._removeInactiveAction(g))}let t=this._bindingsByRootAndName,C=t[D];if(C!==void 0)for(let P in C){let B=C[P];B.restoreOriginalState(),this._removeInactiveBinding(B)}}uncacheAction(A,D){let e=this.existingAction(A,D);e!==null&&(this._deactivateAction(e),this._removeInactiveAction(e))}};var ko=new kA,PB=class{constructor(A,D,e=0,t=1/0){this.ray=new wi(A,D),this.near=e,this.far=t,this.camera=null,this.layers=new mC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,D){this.ray.set(A,D)}setFromCamera(A,D){D.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(D.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(D).sub(this.ray.origin).normalize(),this.camera=D):D.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(D.near+D.far)/(D.near-D.far)).unproject(D),this.ray.direction.set(0,0,-1).transformDirection(D.matrixWorld),this.camera=D):console.error("THREE.Raycaster: Unsupported camera type: "+D.type)}setFromXRController(A){return ko.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ko),this}intersectObject(A,D=!0,e=[]){return Pn(A,this,e,D),e.sort(Vo),e}intersectObjects(A,D=!0,e=[]){for(let t=0,C=A.length;t<C;t++)Pn(A[t],this,e,D);return e.sort(Vo),e}};function Vo(i,A){return i.distance-A.distance}function Pn(i,A,D,e){let t=!0;if(i.layers.test(A.layers)&&i.raycast(A,D)===!1&&(t=!1),t===!0&&e===!0){let C=i.children;for(let P=0,B=C.length;P<B;P++)Pn(C[P],A,D,!0)}}function mn(i,A,D,e){let t=Sc(e);switch(D){case cn:return i*A;case En:return i*A;case zn:return i*A*2;case sw:return i*A/t.components*t.byteLength;case nw:return i*A/t.components*t.byteLength;case Qn:return i*A*2/t.components*t.byteLength;case Iw:return i*A*2/t.components*t.byteLength;case an:return i*A*3/t.components*t.byteLength;case he:return i*A*4/t.components*t.byteLength;case ow:return i*A*4/t.components*t.byteLength;case nB:case IB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case oB:case rB:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Mw:case aw:return Math.max(i,16)*Math.max(A,8)/4;case rw:case cw:return Math.max(i,8)*Math.max(A,8)/2;case Ew:case zw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*8;case Qw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case Tw:return Math.floor((i+3)/4)*Math.floor((A+3)/4)*16;case jw:return Math.floor((i+4)/5)*Math.floor((A+3)/4)*16;case vw:return Math.floor((i+4)/5)*Math.floor((A+4)/5)*16;case lw:return Math.floor((i+5)/6)*Math.floor((A+4)/5)*16;case uw:return Math.floor((i+5)/6)*Math.floor((A+5)/6)*16;case dw:return Math.floor((i+7)/8)*Math.floor((A+4)/5)*16;case Ow:return Math.floor((i+7)/8)*Math.floor((A+5)/6)*16;case hw:return Math.floor((i+7)/8)*Math.floor((A+7)/8)*16;case Uw:return Math.floor((i+9)/10)*Math.floor((A+4)/5)*16;case fw:return Math.floor((i+9)/10)*Math.floor((A+5)/6)*16;case Gw:return Math.floor((i+9)/10)*Math.floor((A+7)/8)*16;case mw:return Math.floor((i+9)/10)*Math.floor((A+9)/10)*16;case Lw:return Math.floor((i+11)/12)*Math.floor((A+9)/10)*16;case Nw:return Math.floor((i+11)/12)*Math.floor((A+11)/12)*16;case MB:case yw:case xw:return Math.ceil(i/4)*Math.ceil(A/4)*16;case Tn:case Yw:return Math.ceil(i/4)*Math.ceil(A/4)*8;case bw:case Rw:return Math.ceil(i/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${D} format.`)}function Sc(i){switch(i){case Xe:case on:return{byteLength:1,components:1};case VC:case rn:case re:return{byteLength:2,components:1};case gw:case ww:return{byteLength:2,components:4};case ci:case Bw:case We:return{byteLength:4,components:1};case Mn:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function eM(){let i=null,A=!1,D=null,e=null;function t(C,P){D(C,P),e=i.requestAnimationFrame(t)}return{start:function(){A!==!0&&D!==null&&(e=i.requestAnimationFrame(t),A=!0)},stop:function(){i.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(C){D=C},setContext:function(C){i=C}}}function Zc(i){let A=new WeakMap;function D(B,g){let w=B.array,s=B.usage,n=w.byteLength,I=i.createBuffer();i.bindBuffer(g,I),i.bufferData(g,w,s),B.onUploadCallback();let o;if(w instanceof Float32Array)o=i.FLOAT;else if(w instanceof Uint16Array)B.isFloat16BufferAttribute?o=i.HALF_FLOAT:o=i.UNSIGNED_SHORT;else if(w instanceof Int16Array)o=i.SHORT;else if(w instanceof Uint32Array)o=i.UNSIGNED_INT;else if(w instanceof Int32Array)o=i.INT;else if(w instanceof Int8Array)o=i.BYTE;else if(w instanceof Uint8Array)o=i.UNSIGNED_BYTE;else if(w instanceof Uint8ClampedArray)o=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+w);return{buffer:I,type:o,bytesPerElement:w.BYTES_PER_ELEMENT,version:B.version,size:n}}function e(B,g,w){let s=g.array,n=g.updateRanges;if(i.bindBuffer(w,B),n.length===0)i.bufferSubData(w,0,s);else{n.sort((o,M)=>o.start-M.start);let I=0;for(let o=1;o<n.length;o++){let M=n[I],a=n[o];a.start<=M.start+M.count+1?M.count=Math.max(M.count,a.start+a.count-M.start):(++I,n[I]=a)}n.length=I+1;for(let o=0,M=n.length;o<M;o++){let a=n[o];i.bufferSubData(w,a.start*s.BYTES_PER_ELEMENT,s,a.start,a.count)}g.clearUpdateRanges()}g.onUploadCallback()}function t(B){return B.isInterleavedBufferAttribute&&(B=B.data),A.get(B)}function C(B){B.isInterleavedBufferAttribute&&(B=B.data);let g=A.get(B);g&&(i.deleteBuffer(g.buffer),A.delete(B))}function P(B,g){if(B.isInterleavedBufferAttribute&&(B=B.data),B.isGLBufferAttribute){let s=A.get(B);(!s||s.version<B.version)&&A.set(B,{buffer:B.buffer,type:B.type,bytesPerElement:B.elementSize,version:B.version});return}let w=A.get(B);if(w===void 0)A.set(B,D(B,g));else if(w.version<B.version){if(w.size!==B.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(w.buffer,B,g),w.version=B.version}}return{get:t,remove:C,update:P}}var Hc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jc=`#ifdef USE_ALPHAHASH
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
#endif`,Kc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_c=`#ifdef USE_AOMAP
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
#endif`,$c=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Aa=`#ifdef USE_BATCHING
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
#endif`,Da=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ea=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ta=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ia=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ca=`#ifdef USE_IRIDESCENCE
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
#endif`,Pa=`#ifdef USE_BUMPMAP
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
#endif`,Ba=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ga=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wa=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,na=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ia=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oa=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ra=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ma=`#define PI 3.141592653589793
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
} // validated`,ca=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,aa=`vec3 transformedNormal = objectNormal;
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
#endif`,Ea=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,za=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qa=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ta=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ja="gl_FragColor = linearToOutputTexel( gl_FragColor );",va=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,la=`#ifdef USE_ENVMAP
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
#endif`,ua=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,da=`#ifdef USE_ENVMAP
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
#endif`,Oa=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ha=`#ifdef USE_ENVMAP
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
#endif`,Ua=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fa=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ga=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ma=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,La=`#ifdef USE_GRADIENTMAP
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
}`,Na=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ya=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ya=`uniform bool receiveShadow;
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
#endif`,ba=`#ifdef USE_ENVMAP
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
#endif`,Ra=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ka=`PhysicalMaterial material;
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
#endif`,Va=`struct PhysicalMaterial {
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
}`,Za=`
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
#endif`,Ha=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ja=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ka=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xa=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wa=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qa=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_a=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$a=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,DE=`#if defined( USE_POINTS_UV )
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
#endif`,eE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,PE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BE=`#ifdef USE_MORPHTARGETS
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
#endif`,gE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rE=`#ifdef USE_NORMALMAP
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
#endif`,ME=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,aE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,QE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fE=`float getShadowMask() {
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
}`,GE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mE=`#ifdef USE_SKINNING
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
#endif`,LE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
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
#endif`,yE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,YE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#ifdef USE_TRANSMISSION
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
#endif`,pE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ZE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HE=`uniform sampler2D t2D;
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
}`,JE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KE=`#ifdef ENVMAP_TYPE_CUBE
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
}`,XE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qE=`#include <common>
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
}`,_E=`#if DEPTH_PACKING == 3200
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
}`,$E=`#define DISTANCE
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
}`,Az=`#define DISTANCE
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
}`,Dz=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ez=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tz=`uniform float scale;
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
}`,iz=`uniform vec3 diffuse;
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
}`,Cz=`#include <common>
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
}`,Pz=`uniform vec3 diffuse;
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
}`,Bz=`#define LAMBERT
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
}`,gz=`#define LAMBERT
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
}`,wz=`#define MATCAP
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
}`,sz=`#define MATCAP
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
}`,nz=`#define NORMAL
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
}`,Iz=`#define NORMAL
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
}`,oz=`#define PHONG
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
}`,rz=`#define PHONG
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
}`,Mz=`#define STANDARD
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
}`,cz=`#define STANDARD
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
}`,az=`#define TOON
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
}`,Ez=`#define TOON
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
}`,zz=`uniform float size;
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
}`,Qz=`uniform vec3 diffuse;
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
}`,Tz=`#include <common>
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
}`,jz=`uniform vec3 color;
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
}`,vz=`uniform float rotation;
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
}`,lz=`uniform vec3 diffuse;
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
}`,wD={alphahash_fragment:Hc,alphahash_pars_fragment:Jc,alphamap_fragment:Kc,alphamap_pars_fragment:Xc,alphatest_fragment:Wc,alphatest_pars_fragment:qc,aomap_fragment:_c,aomap_pars_fragment:$c,batching_pars_vertex:Aa,batching_vertex:Da,begin_vertex:ea,beginnormal_vertex:ta,bsdfs:ia,iridescence_fragment:Ca,bumpmap_pars_fragment:Pa,clipping_planes_fragment:Ba,clipping_planes_pars_fragment:ga,clipping_planes_pars_vertex:wa,clipping_planes_vertex:sa,color_fragment:na,color_pars_fragment:Ia,color_pars_vertex:oa,color_vertex:ra,common:Ma,cube_uv_reflection_fragment:ca,defaultnormal_vertex:aa,displacementmap_pars_vertex:Ea,displacementmap_vertex:za,emissivemap_fragment:Qa,emissivemap_pars_fragment:Ta,colorspace_fragment:ja,colorspace_pars_fragment:va,envmap_fragment:la,envmap_common_pars_fragment:ua,envmap_pars_fragment:da,envmap_pars_vertex:Oa,envmap_physical_pars_fragment:ba,envmap_vertex:ha,fog_vertex:Ua,fog_pars_vertex:fa,fog_fragment:Ga,fog_pars_fragment:ma,gradientmap_pars_fragment:La,lightmap_pars_fragment:Na,lights_lambert_fragment:ya,lights_lambert_pars_fragment:xa,lights_pars_begin:Ya,lights_toon_fragment:Ra,lights_toon_pars_fragment:Fa,lights_phong_fragment:pa,lights_phong_pars_fragment:Sa,lights_physical_fragment:ka,lights_physical_pars_fragment:Va,lights_fragment_begin:Za,lights_fragment_maps:Ha,lights_fragment_end:Ja,logdepthbuf_fragment:Ka,logdepthbuf_pars_fragment:Xa,logdepthbuf_pars_vertex:Wa,logdepthbuf_vertex:qa,map_fragment:_a,map_pars_fragment:$a,map_particle_fragment:AE,map_particle_pars_fragment:DE,metalnessmap_fragment:eE,metalnessmap_pars_fragment:tE,morphinstance_vertex:iE,morphcolor_vertex:CE,morphnormal_vertex:PE,morphtarget_pars_vertex:BE,morphtarget_vertex:gE,normal_fragment_begin:wE,normal_fragment_maps:sE,normal_pars_fragment:nE,normal_pars_vertex:IE,normal_vertex:oE,normalmap_pars_fragment:rE,clearcoat_normal_fragment_begin:ME,clearcoat_normal_fragment_maps:cE,clearcoat_pars_fragment:aE,iridescence_pars_fragment:EE,opaque_fragment:zE,packing:QE,premultiplied_alpha_fragment:TE,project_vertex:jE,dithering_fragment:vE,dithering_pars_fragment:lE,roughnessmap_fragment:uE,roughnessmap_pars_fragment:dE,shadowmap_pars_fragment:OE,shadowmap_pars_vertex:hE,shadowmap_vertex:UE,shadowmask_pars_fragment:fE,skinbase_vertex:GE,skinning_pars_vertex:mE,skinning_vertex:LE,skinnormal_vertex:NE,specularmap_fragment:yE,specularmap_pars_fragment:xE,tonemapping_fragment:YE,tonemapping_pars_fragment:bE,transmission_fragment:RE,transmission_pars_fragment:FE,uv_pars_fragment:pE,uv_pars_vertex:SE,uv_vertex:kE,worldpos_vertex:VE,background_vert:ZE,background_frag:HE,backgroundCube_vert:JE,backgroundCube_frag:KE,cube_vert:XE,cube_frag:WE,depth_vert:qE,depth_frag:_E,distanceRGBA_vert:$E,distanceRGBA_frag:Az,equirect_vert:Dz,equirect_frag:ez,linedashed_vert:tz,linedashed_frag:iz,meshbasic_vert:Cz,meshbasic_frag:Pz,meshlambert_vert:Bz,meshlambert_frag:gz,meshmatcap_vert:wz,meshmatcap_frag:sz,meshnormal_vert:nz,meshnormal_frag:Iz,meshphong_vert:oz,meshphong_frag:rz,meshphysical_vert:Mz,meshphysical_frag:cz,meshtoon_vert:az,meshtoon_frag:Ez,points_vert:zz,points_frag:Qz,shadow_vert:Tz,shadow_frag:jz,sprite_vert:vz,sprite_frag:lz},lA={common:{diffuse:{value:new QA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new DD},alphaMap:{value:null},alphaMapTransform:{value:new DD},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new DD}},envmap:{envMap:{value:null},envMapRotation:{value:new DD},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new DD}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new DD}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new DD},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new DD},normalScale:{value:new nA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new DD},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new DD}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new DD}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new DD}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new QA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new QA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new DD},alphaTest:{value:0},uvTransform:{value:new DD}},sprite:{diffuse:{value:new QA(16777215)},opacity:{value:1},center:{value:new nA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new DD},alphaMap:{value:null},alphaMapTransform:{value:new DD},alphaTest:{value:0}}},dt={basic:{uniforms:Qe([lA.common,lA.specularmap,lA.envmap,lA.aomap,lA.lightmap,lA.fog]),vertexShader:wD.meshbasic_vert,fragmentShader:wD.meshbasic_frag},lambert:{uniforms:Qe([lA.common,lA.specularmap,lA.envmap,lA.aomap,lA.lightmap,lA.emissivemap,lA.bumpmap,lA.normalmap,lA.displacementmap,lA.fog,lA.lights,{emissive:{value:new QA(0)}}]),vertexShader:wD.meshlambert_vert,fragmentShader:wD.meshlambert_frag},phong:{uniforms:Qe([lA.common,lA.specularmap,lA.envmap,lA.aomap,lA.lightmap,lA.emissivemap,lA.bumpmap,lA.normalmap,lA.displacementmap,lA.fog,lA.lights,{emissive:{value:new QA(0)},specular:{value:new QA(1118481)},shininess:{value:30}}]),vertexShader:wD.meshphong_vert,fragmentShader:wD.meshphong_frag},standard:{uniforms:Qe([lA.common,lA.envmap,lA.aomap,lA.lightmap,lA.emissivemap,lA.bumpmap,lA.normalmap,lA.displacementmap,lA.roughnessmap,lA.metalnessmap,lA.fog,lA.lights,{emissive:{value:new QA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wD.meshphysical_vert,fragmentShader:wD.meshphysical_frag},toon:{uniforms:Qe([lA.common,lA.aomap,lA.lightmap,lA.emissivemap,lA.bumpmap,lA.normalmap,lA.displacementmap,lA.gradientmap,lA.fog,lA.lights,{emissive:{value:new QA(0)}}]),vertexShader:wD.meshtoon_vert,fragmentShader:wD.meshtoon_frag},matcap:{uniforms:Qe([lA.common,lA.bumpmap,lA.normalmap,lA.displacementmap,lA.fog,{matcap:{value:null}}]),vertexShader:wD.meshmatcap_vert,fragmentShader:wD.meshmatcap_frag},points:{uniforms:Qe([lA.points,lA.fog]),vertexShader:wD.points_vert,fragmentShader:wD.points_frag},dashed:{uniforms:Qe([lA.common,lA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wD.linedashed_vert,fragmentShader:wD.linedashed_frag},depth:{uniforms:Qe([lA.common,lA.displacementmap]),vertexShader:wD.depth_vert,fragmentShader:wD.depth_frag},normal:{uniforms:Qe([lA.common,lA.bumpmap,lA.normalmap,lA.displacementmap,{opacity:{value:1}}]),vertexShader:wD.meshnormal_vert,fragmentShader:wD.meshnormal_frag},sprite:{uniforms:Qe([lA.sprite,lA.fog]),vertexShader:wD.sprite_vert,fragmentShader:wD.sprite_frag},background:{uniforms:{uvTransform:{value:new DD},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wD.background_vert,fragmentShader:wD.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new DD}},vertexShader:wD.backgroundCube_vert,fragmentShader:wD.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wD.cube_vert,fragmentShader:wD.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wD.equirect_vert,fragmentShader:wD.equirect_frag},distanceRGBA:{uniforms:Qe([lA.common,lA.displacementmap,{referencePosition:{value:new f},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wD.distanceRGBA_vert,fragmentShader:wD.distanceRGBA_frag},shadow:{uniforms:Qe([lA.lights,lA.fog,{color:{value:new QA(0)},opacity:{value:1}}]),vertexShader:wD.shadow_vert,fragmentShader:wD.shadow_frag}};dt.physical={uniforms:Qe([dt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new DD},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new DD},clearcoatNormalScale:{value:new nA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new DD},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new DD},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new DD},sheen:{value:0},sheenColor:{value:new QA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new DD},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new DD},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new DD},transmissionSamplerSize:{value:new nA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new DD},attenuationDistance:{value:0},attenuationColor:{value:new QA(0)},specularColor:{value:new QA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new DD},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new DD},anisotropyVector:{value:new nA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new DD}}]),vertexShader:wD.meshphysical_vert,fragmentShader:wD.meshphysical_frag};var Sw={r:0,b:0,g:0},_i=new wt,uz=new kA;function dz(i,A,D,e,t,C,P){let B=new QA(0),g=C===!0?0:1,w,s,n=null,I=0,o=null;function M(Q){let E=Q.isScene===!0?Q.background:null;return E&&E.isTexture&&(E=(Q.backgroundBlurriness>0?D:A).get(E)),E}function a(Q){let E=!1,u=M(Q);u===null?r(B,g):u&&u.isColor&&(r(u,1),E=!0);let l=i.xr.getEnvironmentBlendMode();l==="additive"?e.buffers.color.setClear(0,0,0,1,P):l==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,P),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function c(Q,E){let u=M(E);u&&(u.isCubeTexture||u.mapping===sB)?(s===void 0&&(s=new iA(new jD(1,1,1),new LD({name:"BackgroundCubeMaterial",uniforms:qi(dt.backgroundCube.uniforms),vertexShader:dt.backgroundCube.vertexShader,fragmentShader:dt.backgroundCube.fragmentShader,side:we,depthTest:!1,depthWrite:!1,fog:!1})),s.geometry.deleteAttribute("normal"),s.geometry.deleteAttribute("uv"),s.onBeforeRender=function(l,O,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(s.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),t.update(s)),_i.copy(E.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,u.isCubeTexture&&u.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),s.material.uniforms.envMap.value=u,s.material.uniforms.flipEnvMap.value=u.isCubeTexture&&u.isRenderTargetTexture===!1?-1:1,s.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,s.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,s.material.uniforms.backgroundRotation.value.setFromMatrix4(uz.makeRotationFromEuler(_i)),s.material.toneMapped=nD.getTransfer(u.colorSpace)!==vD,(n!==u||I!==u.version||o!==i.toneMapping)&&(s.material.needsUpdate=!0,n=u,I=u.version,o=i.toneMapping),s.layers.enableAll(),Q.unshift(s,s.geometry,s.material,0,0,null)):u&&u.isTexture&&(w===void 0&&(w=new iA(new iD(2,2),new LD({name:"BackgroundMaterial",uniforms:qi(dt.background.uniforms),vertexShader:dt.background.vertexShader,fragmentShader:dt.background.fragmentShader,side:gt,depthTest:!1,depthWrite:!1,fog:!1})),w.geometry.deleteAttribute("normal"),Object.defineProperty(w.material,"map",{get:function(){return this.uniforms.t2D.value}}),t.update(w)),w.material.uniforms.t2D.value=u,w.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,w.material.toneMapped=nD.getTransfer(u.colorSpace)!==vD,u.matrixAutoUpdate===!0&&u.updateMatrix(),w.material.uniforms.uvTransform.value.copy(u.matrix),(n!==u||I!==u.version||o!==i.toneMapping)&&(w.material.needsUpdate=!0,n=u,I=u.version,o=i.toneMapping),w.layers.enableAll(),Q.unshift(w,w.geometry,w.material,0,0,null))}function r(Q,E){Q.getRGB(Sw,hn(i)),e.buffers.color.setClear(Sw.r,Sw.g,Sw.b,E,P)}function d(){s!==void 0&&(s.geometry.dispose(),s.material.dispose()),w!==void 0&&(w.geometry.dispose(),w.material.dispose())}return{getClearColor:function(){return B},setClearColor:function(Q,E=1){B.set(Q),g=E,r(B,g)},getClearAlpha:function(){return g},setClearAlpha:function(Q){g=Q,r(B,g)},render:a,addToRenderList:c,dispose:d}}function Oz(i,A){let D=i.getParameter(i.MAX_VERTEX_ATTRIBS),e={},t=I(null),C=t,P=!1;function B(z,G,x,Y,R){let X=!1,F=n(Y,x,G);C!==F&&(C=F,w(C.object)),X=o(z,Y,x,R),X&&M(z,Y,x,R),R!==null&&A.update(R,i.ELEMENT_ARRAY_BUFFER),(X||P)&&(P=!1,E(z,G,x,Y),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,A.get(R).buffer))}function g(){return i.createVertexArray()}function w(z){return i.bindVertexArray(z)}function s(z){return i.deleteVertexArray(z)}function n(z,G,x){let Y=x.wireframe===!0,R=e[z.id];R===void 0&&(R={},e[z.id]=R);let X=R[G.id];X===void 0&&(X={},R[G.id]=X);let F=X[Y];return F===void 0&&(F=I(g()),X[Y]=F),F}function I(z){let G=[],x=[],Y=[];for(let R=0;R<D;R++)G[R]=0,x[R]=0,Y[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:x,attributeDivisors:Y,object:z,attributes:{},index:null}}function o(z,G,x,Y){let R=C.attributes,X=G.attributes,F=0,AA=x.getAttributes();for(let Z in AA)if(AA[Z].location>=0){let MA=R[Z],dA=X[Z];if(dA===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(dA=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(dA=z.instanceColor)),MA===void 0||MA.attribute!==dA||dA&&MA.data!==dA.data)return!0;F++}return C.attributesNum!==F||C.index!==Y}function M(z,G,x,Y){let R={},X=G.attributes,F=0,AA=x.getAttributes();for(let Z in AA)if(AA[Z].location>=0){let MA=X[Z];MA===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(MA=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(MA=z.instanceColor));let dA={};dA.attribute=MA,MA&&MA.data&&(dA.data=MA.data),R[Z]=dA,F++}C.attributes=R,C.attributesNum=F,C.index=Y}function a(){let z=C.newAttributes;for(let G=0,x=z.length;G<x;G++)z[G]=0}function c(z){r(z,0)}function r(z,G){let x=C.newAttributes,Y=C.enabledAttributes,R=C.attributeDivisors;x[z]=1,Y[z]===0&&(i.enableVertexAttribArray(z),Y[z]=1),R[z]!==G&&(i.vertexAttribDivisor(z,G),R[z]=G)}function d(){let z=C.newAttributes,G=C.enabledAttributes;for(let x=0,Y=G.length;x<Y;x++)G[x]!==z[x]&&(i.disableVertexAttribArray(x),G[x]=0)}function Q(z,G,x,Y,R,X,F){F===!0?i.vertexAttribIPointer(z,G,x,R,X):i.vertexAttribPointer(z,G,x,Y,R,X)}function E(z,G,x,Y){a();let R=Y.attributes,X=x.getAttributes(),F=G.defaultAttributeValues;for(let AA in X){let Z=X[AA];if(Z.location>=0){let PA=R[AA];if(PA===void 0&&(AA==="instanceMatrix"&&z.instanceMatrix&&(PA=z.instanceMatrix),AA==="instanceColor"&&z.instanceColor&&(PA=z.instanceColor)),PA!==void 0){let MA=PA.normalized,dA=PA.itemSize,FA=A.get(PA);if(FA===void 0)continue;let jA=FA.buffer,W=FA.type,BA=FA.bytesPerElement,vA=W===i.INT||W===i.UNSIGNED_INT||PA.gpuType===Bw;if(PA.isInterleavedBufferAttribute){let aA=PA.data,mA=aA.stride,pA=PA.offset;if(aA.isInstancedInterleavedBuffer){for(let yA=0;yA<Z.locationSize;yA++)r(Z.location+yA,aA.meshPerAttribute);z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=aA.meshPerAttribute*aA.count)}else for(let yA=0;yA<Z.locationSize;yA++)c(Z.location+yA);i.bindBuffer(i.ARRAY_BUFFER,jA);for(let yA=0;yA<Z.locationSize;yA++)Q(Z.location+yA,dA/Z.locationSize,W,MA,mA*BA,(pA+dA/Z.locationSize*yA)*BA,vA)}else{if(PA.isInstancedBufferAttribute){for(let aA=0;aA<Z.locationSize;aA++)r(Z.location+aA,PA.meshPerAttribute);z.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=PA.meshPerAttribute*PA.count)}else for(let aA=0;aA<Z.locationSize;aA++)c(Z.location+aA);i.bindBuffer(i.ARRAY_BUFFER,jA);for(let aA=0;aA<Z.locationSize;aA++)Q(Z.location+aA,dA/Z.locationSize,W,MA,dA*BA,dA/Z.locationSize*aA*BA,vA)}}else if(F!==void 0){let MA=F[AA];if(MA!==void 0)switch(MA.length){case 2:i.vertexAttrib2fv(Z.location,MA);break;case 3:i.vertexAttrib3fv(Z.location,MA);break;case 4:i.vertexAttrib4fv(Z.location,MA);break;default:i.vertexAttrib1fv(Z.location,MA)}}}}d()}function u(){U();for(let z in e){let G=e[z];for(let x in G){let Y=G[x];for(let R in Y)s(Y[R].object),delete Y[R];delete G[x]}delete e[z]}}function l(z){if(e[z.id]===void 0)return;let G=e[z.id];for(let x in G){let Y=G[x];for(let R in Y)s(Y[R].object),delete Y[R];delete G[x]}delete e[z.id]}function O(z){for(let G in e){let x=e[G];if(x[z.id]===void 0)continue;let Y=x[z.id];for(let R in Y)s(Y[R].object),delete Y[R];delete x[z.id]}}function U(){j(),P=!0,C!==t&&(C=t,w(C.object))}function j(){t.geometry=null,t.program=null,t.wireframe=!1}return{setup:B,reset:U,resetDefaultState:j,dispose:u,releaseStatesOfGeometry:l,releaseStatesOfProgram:O,initAttributes:a,enableAttribute:c,disableUnusedAttributes:d}}function hz(i,A,D){let e;function t(w){e=w}function C(w,s){i.drawArrays(e,w,s),D.update(s,e,1)}function P(w,s,n){n!==0&&(i.drawArraysInstanced(e,w,s,n),D.update(s,e,n))}function B(w,s,n){if(n===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,w,0,s,0,n);let o=0;for(let M=0;M<n;M++)o+=s[M];D.update(o,e,1)}function g(w,s,n,I){if(n===0)return;let o=A.get("WEBGL_multi_draw");if(o===null)for(let M=0;M<w.length;M++)P(w[M],s[M],I[M]);else{o.multiDrawArraysInstancedWEBGL(e,w,0,s,0,I,0,n);let M=0;for(let a=0;a<n;a++)M+=s[a]*I[a];D.update(M,e,1)}}this.setMode=t,this.render=C,this.renderInstances=P,this.renderMultiDraw=B,this.renderMultiDrawInstances=g}function Uz(i,A,D,e){let t;function C(){if(t!==void 0)return t;if(A.has("EXT_texture_filter_anisotropic")===!0){let O=A.get("EXT_texture_filter_anisotropic");t=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else t=0;return t}function P(O){return!(O!==he&&e.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function B(O){let U=O===re&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(O!==Xe&&e.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==We&&!U)}function g(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=D.precision!==void 0?D.precision:"highp",s=g(w);s!==w&&(console.warn("THREE.WebGLRenderer:",w,"not supported, using",s,"instead."),w=s);let n=D.logarithmicDepthBuffer===!0,I=D.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),o=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),a=i.getParameter(i.MAX_TEXTURE_SIZE),c=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),r=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),Q=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),u=M>0,l=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:C,getMaxPrecision:g,textureFormatReadable:P,textureTypeReadable:B,precision:w,logarithmicDepthBuffer:n,reverseDepthBuffer:I,maxTextures:o,maxVertexTextures:M,maxTextureSize:a,maxCubemapSize:c,maxAttributes:r,maxVertexUniforms:d,maxVaryings:Q,maxFragmentUniforms:E,vertexTextures:u,maxSamples:l}}function fz(i){let A=this,D=null,e=0,t=!1,C=!1,P=new Et,B=new DD,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(n,I){let o=n.length!==0||I||e!==0||t;return t=I,e=n.length,o},this.beginShadows=function(){C=!0,s(null)},this.endShadows=function(){C=!1},this.setGlobalState=function(n,I){D=s(n,I,0)},this.setState=function(n,I,o){let M=n.clippingPlanes,a=n.clipIntersection,c=n.clipShadows,r=i.get(n);if(!t||M===null||M.length===0||C&&!c)C?s(null):w();else{let d=C?0:e,Q=d*4,E=r.clippingState||null;g.value=E,E=s(M,I,Q,o);for(let u=0;u!==Q;++u)E[u]=D[u];r.clippingState=E,this.numIntersection=a?this.numPlanes:0,this.numPlanes+=d}};function w(){g.value!==D&&(g.value=D,g.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function s(n,I,o,M){let a=n!==null?n.length:0,c=null;if(a!==0){if(c=g.value,M!==!0||c===null){let r=o+a*4,d=I.matrixWorldInverse;B.getNormalMatrix(d),(c===null||c.length<r)&&(c=new Float32Array(r));for(let Q=0,E=o;Q!==a;++Q,E+=4)P.copy(n[Q]).applyMatrix4(d,B),P.normal.toArray(c,E),c[E+3]=P.constant}g.value=c,g.needsUpdate=!0}return A.numPlanes=a,A.numIntersection=0,c}}function Gz(i){let A=new WeakMap;function D(P,B){return B===iw?P.mapping=Ji:B===Cw&&(P.mapping=Ki),P}function e(P){if(P&&P.isTexture){let B=P.mapping;if(B===iw||B===Cw)if(A.has(P)){let g=A.get(P).texture;return D(g,P.mapping)}else{let g=P.image;if(g&&g.height>0){let w=new lg(g.height);return w.fromEquirectangularTexture(i,P),A.set(P,w),P.addEventListener("dispose",t),D(w.texture,P.mapping)}else return null}}return P}function t(P){let B=P.target;B.removeEventListener("dispose",t);let g=A.get(B);g!==void 0&&(A.delete(B),g.dispose())}function C(){A=new WeakMap}return{get:e,dispose:C}}var JC=4,Lr=[.125,.215,.35,.446,.526,.582],DC=20,Ln=new Kt,Nr=new QA,Nn=null,yn=0,xn=0,Yn=!1,AC=(1+Math.sqrt(5))/2,HC=1/AC,yr=[new f(-AC,HC,0),new f(AC,HC,0),new f(-HC,0,AC),new f(HC,0,AC),new f(0,AC,-HC),new f(0,AC,HC),new f(-1,1,-1),new f(1,1,-1),new f(-1,1,1),new f(1,1,1)],XC=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,D=0,e=.1,t=100){Nn=this._renderer.getRenderTarget(),yn=this._renderer.getActiveCubeFace(),xn=this._renderer.getActiveMipmapLevel(),Yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let C=this._allocateTargets();return C.depthBuffer=!0,this._sceneToCubeUV(A,e,t,C),D>0&&this._blur(C,0,0,D),this._applyPMREM(C),this._cleanup(C),C}fromEquirectangular(A,D=null){return this._fromTexture(A,D)}fromCubemap(A,D=null){return this._fromTexture(A,D)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=br(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(Nn,yn,xn),this._renderer.xr.enabled=Yn,A.scissorTest=!1,kw(A,0,0,A.width,A.height)}_fromTexture(A,D){A.mapping===Ji||A.mapping===Ki?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),Nn=this._renderer.getRenderTarget(),yn=this._renderer.getActiveCubeFace(),xn=this._renderer.getActiveMipmapLevel(),Yn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let e=D||this._allocateTargets();return this._textureToCubeUV(A,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),D=4*this._cubeSize,e={magFilter:de,minFilter:de,generateMipmaps:!1,type:re,format:he,colorSpace:Ie,depthBuffer:!1},t=xr(A,D,e);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==D){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xr(A,D,e);let{_lodMax:C}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mz(C)),this._blurMaterial=Lz(C,A,D)}return t}_compileMaterial(A){let D=new iA(this._lodPlanes[0],A);this._renderer.compile(D,Ln)}_sceneToCubeUV(A,D,e,t){let B=new _D(90,1,D,e),g=[1,-1,1,1,1,1],w=[1,1,1,-1,-1,-1],s=this._renderer,n=s.autoClear,I=s.toneMapping;s.getClearColor(Nr),s.toneMapping=Wt,s.autoClear=!1;let o=new VD({name:"PMREM.Background",side:we,depthWrite:!1,depthTest:!1}),M=new iA(new jD,o),a=!1,c=A.background;c?c.isColor&&(o.color.copy(c),A.background=null,a=!0):(o.color.copy(Nr),a=!0);for(let r=0;r<6;r++){let d=r%3;d===0?(B.up.set(0,g[r],0),B.lookAt(w[r],0,0)):d===1?(B.up.set(0,0,g[r]),B.lookAt(0,w[r],0)):(B.up.set(0,g[r],0),B.lookAt(0,0,w[r]));let Q=this._cubeSize;kw(t,d*Q,r>2?Q:0,Q,Q),s.setRenderTarget(t),a&&s.render(M,B),s.render(A,B)}M.geometry.dispose(),M.material.dispose(),s.toneMapping=I,s.autoClear=n,A.background=c}_textureToCubeUV(A,D){let e=this._renderer,t=A.mapping===Ji||A.mapping===Ki;t?(this._cubemapMaterial===null&&(this._cubemapMaterial=br()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yr());let C=t?this._cubemapMaterial:this._equirectMaterial,P=new iA(this._lodPlanes[0],C),B=C.uniforms;B.envMap.value=A;let g=this._cubeSize;kw(D,0,0,3*g,2*g),e.setRenderTarget(D),e.render(P,Ln)}_applyPMREM(A){let D=this._renderer,e=D.autoClear;D.autoClear=!1;let t=this._lodPlanes.length;for(let C=1;C<t;C++){let P=Math.sqrt(this._sigmas[C]*this._sigmas[C]-this._sigmas[C-1]*this._sigmas[C-1]),B=yr[(t-C-1)%yr.length];this._blur(A,C-1,C,P,B)}D.autoClear=e}_blur(A,D,e,t,C){let P=this._pingPongRenderTarget;this._halfBlur(A,P,D,e,t,"latitudinal",C),this._halfBlur(P,A,e,e,t,"longitudinal",C)}_halfBlur(A,D,e,t,C,P,B){let g=this._renderer,w=this._blurMaterial;P!=="latitudinal"&&P!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let s=3,n=new iA(this._lodPlanes[t],w),I=w.uniforms,o=this._sizeLods[e]-1,M=isFinite(C)?Math.PI/(2*o):2*Math.PI/(2*DC-1),a=C/M,c=isFinite(C)?1+Math.floor(s*a):DC;c>DC&&console.warn(`sigmaRadians, ${C}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${DC}`);let r=[],d=0;for(let O=0;O<DC;++O){let U=O/a,j=Math.exp(-U*U/2);r.push(j),O===0?d+=j:O<c&&(d+=2*j)}for(let O=0;O<r.length;O++)r[O]=r[O]/d;I.envMap.value=A.texture,I.samples.value=c,I.weights.value=r,I.latitudinal.value=P==="latitudinal",B&&(I.poleAxis.value=B);let{_lodMax:Q}=this;I.dTheta.value=M,I.mipInt.value=Q-e;let E=this._sizeLods[t],u=3*E*(t>Q-JC?t-Q+JC:0),l=4*(this._cubeSize-E);kw(D,u,l,3*E,2*E),g.setRenderTarget(D),g.render(n,Ln)}};function mz(i){let A=[],D=[],e=[],t=i,C=i-JC+1+Lr.length;for(let P=0;P<C;P++){let B=Math.pow(2,t);D.push(B);let g=1/B;P>i-JC?g=Lr[P-i+JC-1]:P===0&&(g=0),e.push(g);let w=1/(B-2),s=-w,n=1+w,I=[s,s,n,s,n,n,s,s,n,n,s,n],o=6,M=6,a=3,c=2,r=1,d=new Float32Array(a*M*o),Q=new Float32Array(c*M*o),E=new Float32Array(r*M*o);for(let l=0;l<o;l++){let O=l%3*2/3-1,U=l>2?0:-1,j=[O,U,0,O+2/3,U,0,O+2/3,U+1,0,O,U,0,O+2/3,U+1,0,O,U+1,0];d.set(j,a*M*l),Q.set(I,c*M*l);let z=[l,l,l,l,l,l];E.set(z,r*M*l)}let u=new yD;u.setAttribute("position",new UD(d,a)),u.setAttribute("uv",new UD(Q,c)),u.setAttribute("faceIndex",new UD(E,r)),A.push(u),t>JC&&t--}return{lodPlanes:A,sizeLods:D,sigmas:e}}function xr(i,A,D){let e=new JD(i,A,D);return e.texture.mapping=sB,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function kw(i,A,D,e,t){i.viewport.set(A,D,e,t),i.scissor.set(A,D,e,t)}function Lz(i,A,D){let e=new Float32Array(DC),t=new f(0,1,0);return new LD({name:"SphericalGaussianBlur",defines:{n:DC,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/D,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:t}},vertexShader:Jn(),fragmentShader:`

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
		`,blending:De,depthTest:!1,depthWrite:!1})}function Yr(){return new LD({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jn(),fragmentShader:`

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
		`,blending:De,depthTest:!1,depthWrite:!1})}function br(){return new LD({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:De,depthTest:!1,depthWrite:!1})}function Jn(){return`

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
	`}function Nz(i){let A=new WeakMap,D=null;function e(B){if(B&&B.isTexture){let g=B.mapping,w=g===iw||g===Cw,s=g===Ji||g===Ki;if(w||s){let n=A.get(B),I=n!==void 0?n.texture.pmremVersion:0;if(B.isRenderTargetTexture&&B.pmremVersion!==I)return D===null&&(D=new XC(i)),n=w?D.fromEquirectangular(B,n):D.fromCubemap(B,n),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),n.texture;if(n!==void 0)return n.texture;{let o=B.image;return w&&o&&o.height>0||s&&o&&t(o)?(D===null&&(D=new XC(i)),n=w?D.fromEquirectangular(B):D.fromCubemap(B),n.texture.pmremVersion=B.pmremVersion,A.set(B,n),B.addEventListener("dispose",C),n.texture):null}}}return B}function t(B){let g=0,w=6;for(let s=0;s<w;s++)B[s]!==void 0&&g++;return g===w}function C(B){let g=B.target;g.removeEventListener("dispose",C);let w=A.get(g);w!==void 0&&(A.delete(g),w.dispose())}function P(){A=new WeakMap,D!==null&&(D.dispose(),D=null)}return{get:e,dispose:P}}function yz(i){let A={};function D(e){if(A[e]!==void 0)return A[e];let t;switch(e){case"WEBGL_depth_texture":t=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":t=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":t=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":t=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:t=i.getExtension(e)}return A[e]=t,t}return{has:function(e){return D(e)!==null},init:function(){D("EXT_color_buffer_float"),D("WEBGL_clip_cull_distance"),D("OES_texture_float_linear"),D("EXT_color_buffer_half_float"),D("WEBGL_multisampled_render_to_texture"),D("WEBGL_render_shared_exponent")},get:function(e){let t=D(e);return t===null&&Wi("THREE.WebGLRenderer: "+e+" extension not supported."),t}}}function xz(i,A,D,e){let t={},C=new WeakMap;function P(n){let I=n.target;I.index!==null&&A.remove(I.index);for(let M in I.attributes)A.remove(I.attributes[M]);I.removeEventListener("dispose",P),delete t[I.id];let o=C.get(I);o&&(A.remove(o),C.delete(I)),e.releaseStatesOfGeometry(I),I.isInstancedBufferGeometry===!0&&delete I._maxInstanceCount,D.memory.geometries--}function B(n,I){return t[I.id]===!0||(I.addEventListener("dispose",P),t[I.id]=!0,D.memory.geometries++),I}function g(n){let I=n.attributes;for(let o in I)A.update(I[o],i.ARRAY_BUFFER)}function w(n){let I=[],o=n.index,M=n.attributes.position,a=0;if(o!==null){let d=o.array;a=o.version;for(let Q=0,E=d.length;Q<E;Q+=3){let u=d[Q+0],l=d[Q+1],O=d[Q+2];I.push(u,l,l,O,O,u)}}else if(M!==void 0){let d=M.array;a=M.version;for(let Q=0,E=d.length/3-1;Q<E;Q+=3){let u=Q+0,l=Q+1,O=Q+2;I.push(u,l,l,O,O,u)}}else return;let c=new(On(I)?bP:YP)(I,1);c.version=a;let r=C.get(n);r&&A.remove(r),C.set(n,c)}function s(n){let I=C.get(n);if(I){let o=n.index;o!==null&&I.version<o.version&&w(n)}else w(n);return C.get(n)}return{get:B,update:g,getWireframeAttribute:s}}function Yz(i,A,D){let e;function t(I){e=I}let C,P;function B(I){C=I.type,P=I.bytesPerElement}function g(I,o){i.drawElements(e,o,C,I*P),D.update(o,e,1)}function w(I,o,M){M!==0&&(i.drawElementsInstanced(e,o,C,I*P,M),D.update(o,e,M))}function s(I,o,M){if(M===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,o,0,C,I,0,M);let c=0;for(let r=0;r<M;r++)c+=o[r];D.update(c,e,1)}function n(I,o,M,a){if(M===0)return;let c=A.get("WEBGL_multi_draw");if(c===null)for(let r=0;r<I.length;r++)w(I[r]/P,o[r],a[r]);else{c.multiDrawElementsInstancedWEBGL(e,o,0,C,I,0,a,0,M);let r=0;for(let d=0;d<M;d++)r+=o[d]*a[d];D.update(r,e,1)}}this.setMode=t,this.setIndex=B,this.render=g,this.renderInstances=w,this.renderMultiDraw=s,this.renderMultiDrawInstances=n}function bz(i){let A={geometries:0,textures:0},D={frame:0,calls:0,triangles:0,points:0,lines:0};function e(C,P,B){switch(D.calls++,P){case i.TRIANGLES:D.triangles+=B*(C/3);break;case i.LINES:D.lines+=B*(C/2);break;case i.LINE_STRIP:D.lines+=B*(C-1);break;case i.LINE_LOOP:D.lines+=B*C;break;case i.POINTS:D.points+=B*C;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",P);break}}function t(){D.calls=0,D.triangles=0,D.points=0,D.lines=0}return{memory:A,render:D,programs:null,autoReset:!0,reset:t,update:e}}function Rz(i,A,D){let e=new WeakMap,t=new TD;function C(P,B,g){let w=P.morphTargetInfluences,s=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,n=s!==void 0?s.length:0,I=e.get(B);if(I===void 0||I.count!==n){let j=function(){O.dispose(),e.delete(B),B.removeEventListener("dispose",j)};I!==void 0&&I.texture.dispose();let o=B.morphAttributes.position!==void 0,M=B.morphAttributes.normal!==void 0,a=B.morphAttributes.color!==void 0,c=B.morphAttributes.position||[],r=B.morphAttributes.normal||[],d=B.morphAttributes.color||[],Q=0;o===!0&&(Q=1),M===!0&&(Q=2),a===!0&&(Q=3);let E=B.attributes.position.count*Q,u=1;E>A.maxTextureSize&&(u=Math.ceil(E/A.maxTextureSize),E=A.maxTextureSize);let l=new Float32Array(E*u*4*n),O=new xP(l,E,u,n);O.type=We,O.needsUpdate=!0;let U=Q*4;for(let z=0;z<n;z++){let G=c[z],x=r[z],Y=d[z],R=E*u*4*z;for(let X=0;X<G.count;X++){let F=X*U;o===!0&&(t.fromBufferAttribute(G,X),l[R+F+0]=t.x,l[R+F+1]=t.y,l[R+F+2]=t.z,l[R+F+3]=0),M===!0&&(t.fromBufferAttribute(x,X),l[R+F+4]=t.x,l[R+F+5]=t.y,l[R+F+6]=t.z,l[R+F+7]=0),a===!0&&(t.fromBufferAttribute(Y,X),l[R+F+8]=t.x,l[R+F+9]=t.y,l[R+F+10]=t.z,l[R+F+11]=Y.itemSize===4?t.w:1)}}I={count:n,texture:O,size:new nA(E,u)},e.set(B,I),B.addEventListener("dispose",j)}if(P.isInstancedMesh===!0&&P.morphTexture!==null)g.getUniforms().setValue(i,"morphTexture",P.morphTexture,D);else{let o=0;for(let a=0;a<w.length;a++)o+=w[a];let M=B.morphTargetsRelative?1:1-o;g.getUniforms().setValue(i,"morphTargetBaseInfluence",M),g.getUniforms().setValue(i,"morphTargetInfluences",w)}g.getUniforms().setValue(i,"morphTargetsTexture",I.texture,D),g.getUniforms().setValue(i,"morphTargetsTextureSize",I.size)}return{update:C}}function Fz(i,A,D,e){let t=new WeakMap;function C(g){let w=e.render.frame,s=g.geometry,n=A.get(g,s);if(t.get(n)!==w&&(A.update(n),t.set(n,w)),g.isInstancedMesh&&(g.hasEventListener("dispose",B)===!1&&g.addEventListener("dispose",B),t.get(g)!==w&&(D.update(g.instanceMatrix,i.ARRAY_BUFFER),g.instanceColor!==null&&D.update(g.instanceColor,i.ARRAY_BUFFER),t.set(g,w))),g.isSkinnedMesh){let I=g.skeleton;t.get(I)!==w&&(I.update(),t.set(I,w))}return n}function P(){t=new WeakMap}function B(g){let w=g.target;w.removeEventListener("dispose",B),D.remove(w.instanceMatrix),w.instanceColor!==null&&D.remove(w.instanceColor)}return{update:C,dispose:P}}var tM=new ie,Rr=new Si(1,1),iM=new xP,CM=new jg,PM=new FP,Fr=[],pr=[],Sr=new Float32Array(16),kr=new Float32Array(9),Vr=new Float32Array(4);function WC(i,A,D){let e=i[0];if(e<=0||e>0)return i;let t=A*D,C=Fr[t];if(C===void 0&&(C=new Float32Array(t),Fr[t]=C),A!==0){e.toArray(C,0);for(let P=1,B=0;P!==A;++P)B+=D,i[P].toArray(C,B)}return C}function Pe(i,A){if(i.length!==A.length)return!1;for(let D=0,e=i.length;D<e;D++)if(i[D]!==A[D])return!1;return!0}function Be(i,A){for(let D=0,e=A.length;D<e;D++)i[D]=A[D]}function Hw(i,A){let D=pr[A];D===void 0&&(D=new Int32Array(A),pr[A]=D);for(let e=0;e!==A;++e)D[e]=i.allocateTextureUnit();return D}function pz(i,A){let D=this.cache;D[0]!==A&&(i.uniform1f(this.addr,A),D[0]=A)}function Sz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y)&&(i.uniform2f(this.addr,A.x,A.y),D[0]=A.x,D[1]=A.y);else{if(Pe(D,A))return;i.uniform2fv(this.addr,A),Be(D,A)}}function kz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z)&&(i.uniform3f(this.addr,A.x,A.y,A.z),D[0]=A.x,D[1]=A.y,D[2]=A.z);else if(A.r!==void 0)(D[0]!==A.r||D[1]!==A.g||D[2]!==A.b)&&(i.uniform3f(this.addr,A.r,A.g,A.b),D[0]=A.r,D[1]=A.g,D[2]=A.b);else{if(Pe(D,A))return;i.uniform3fv(this.addr,A),Be(D,A)}}function Vz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z||D[3]!==A.w)&&(i.uniform4f(this.addr,A.x,A.y,A.z,A.w),D[0]=A.x,D[1]=A.y,D[2]=A.z,D[3]=A.w);else{if(Pe(D,A))return;i.uniform4fv(this.addr,A),Be(D,A)}}function Zz(i,A){let D=this.cache,e=A.elements;if(e===void 0){if(Pe(D,A))return;i.uniformMatrix2fv(this.addr,!1,A),Be(D,A)}else{if(Pe(D,e))return;Vr.set(e),i.uniformMatrix2fv(this.addr,!1,Vr),Be(D,e)}}function Hz(i,A){let D=this.cache,e=A.elements;if(e===void 0){if(Pe(D,A))return;i.uniformMatrix3fv(this.addr,!1,A),Be(D,A)}else{if(Pe(D,e))return;kr.set(e),i.uniformMatrix3fv(this.addr,!1,kr),Be(D,e)}}function Jz(i,A){let D=this.cache,e=A.elements;if(e===void 0){if(Pe(D,A))return;i.uniformMatrix4fv(this.addr,!1,A),Be(D,A)}else{if(Pe(D,e))return;Sr.set(e),i.uniformMatrix4fv(this.addr,!1,Sr),Be(D,e)}}function Kz(i,A){let D=this.cache;D[0]!==A&&(i.uniform1i(this.addr,A),D[0]=A)}function Xz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y)&&(i.uniform2i(this.addr,A.x,A.y),D[0]=A.x,D[1]=A.y);else{if(Pe(D,A))return;i.uniform2iv(this.addr,A),Be(D,A)}}function Wz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z)&&(i.uniform3i(this.addr,A.x,A.y,A.z),D[0]=A.x,D[1]=A.y,D[2]=A.z);else{if(Pe(D,A))return;i.uniform3iv(this.addr,A),Be(D,A)}}function qz(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z||D[3]!==A.w)&&(i.uniform4i(this.addr,A.x,A.y,A.z,A.w),D[0]=A.x,D[1]=A.y,D[2]=A.z,D[3]=A.w);else{if(Pe(D,A))return;i.uniform4iv(this.addr,A),Be(D,A)}}function _z(i,A){let D=this.cache;D[0]!==A&&(i.uniform1ui(this.addr,A),D[0]=A)}function $z(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y)&&(i.uniform2ui(this.addr,A.x,A.y),D[0]=A.x,D[1]=A.y);else{if(Pe(D,A))return;i.uniform2uiv(this.addr,A),Be(D,A)}}function AQ(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z)&&(i.uniform3ui(this.addr,A.x,A.y,A.z),D[0]=A.x,D[1]=A.y,D[2]=A.z);else{if(Pe(D,A))return;i.uniform3uiv(this.addr,A),Be(D,A)}}function DQ(i,A){let D=this.cache;if(A.x!==void 0)(D[0]!==A.x||D[1]!==A.y||D[2]!==A.z||D[3]!==A.w)&&(i.uniform4ui(this.addr,A.x,A.y,A.z,A.w),D[0]=A.x,D[1]=A.y,D[2]=A.z,D[3]=A.w);else{if(Pe(D,A))return;i.uniform4uiv(this.addr,A),Be(D,A)}}function eQ(i,A,D){let e=this.cache,t=D.allocateTextureUnit();e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t);let C;this.type===i.SAMPLER_2D_SHADOW?(Rr.compareFunction=vn,C=Rr):C=tM,D.setTexture2D(A||C,t)}function tQ(i,A,D){let e=this.cache,t=D.allocateTextureUnit();e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t),D.setTexture3D(A||CM,t)}function iQ(i,A,D){let e=this.cache,t=D.allocateTextureUnit();e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t),D.setTextureCube(A||PM,t)}function CQ(i,A,D){let e=this.cache,t=D.allocateTextureUnit();e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t),D.setTexture2DArray(A||iM,t)}function PQ(i){switch(i){case 5126:return pz;case 35664:return Sz;case 35665:return kz;case 35666:return Vz;case 35674:return Zz;case 35675:return Hz;case 35676:return Jz;case 5124:case 35670:return Kz;case 35667:case 35671:return Xz;case 35668:case 35672:return Wz;case 35669:case 35673:return qz;case 5125:return _z;case 36294:return $z;case 36295:return AQ;case 36296:return DQ;case 35678:case 36198:case 36298:case 36306:case 35682:return eQ;case 35679:case 36299:case 36307:return tQ;case 35680:case 36300:case 36308:case 36293:return iQ;case 36289:case 36303:case 36311:case 36292:return CQ}}function BQ(i,A){i.uniform1fv(this.addr,A)}function gQ(i,A){let D=WC(A,this.size,2);i.uniform2fv(this.addr,D)}function wQ(i,A){let D=WC(A,this.size,3);i.uniform3fv(this.addr,D)}function sQ(i,A){let D=WC(A,this.size,4);i.uniform4fv(this.addr,D)}function nQ(i,A){let D=WC(A,this.size,4);i.uniformMatrix2fv(this.addr,!1,D)}function IQ(i,A){let D=WC(A,this.size,9);i.uniformMatrix3fv(this.addr,!1,D)}function oQ(i,A){let D=WC(A,this.size,16);i.uniformMatrix4fv(this.addr,!1,D)}function rQ(i,A){i.uniform1iv(this.addr,A)}function MQ(i,A){i.uniform2iv(this.addr,A)}function cQ(i,A){i.uniform3iv(this.addr,A)}function aQ(i,A){i.uniform4iv(this.addr,A)}function EQ(i,A){i.uniform1uiv(this.addr,A)}function zQ(i,A){i.uniform2uiv(this.addr,A)}function QQ(i,A){i.uniform3uiv(this.addr,A)}function TQ(i,A){i.uniform4uiv(this.addr,A)}function jQ(i,A,D){let e=this.cache,t=A.length,C=Hw(D,t);Pe(e,C)||(i.uniform1iv(this.addr,C),Be(e,C));for(let P=0;P!==t;++P)D.setTexture2D(A[P]||tM,C[P])}function vQ(i,A,D){let e=this.cache,t=A.length,C=Hw(D,t);Pe(e,C)||(i.uniform1iv(this.addr,C),Be(e,C));for(let P=0;P!==t;++P)D.setTexture3D(A[P]||CM,C[P])}function lQ(i,A,D){let e=this.cache,t=A.length,C=Hw(D,t);Pe(e,C)||(i.uniform1iv(this.addr,C),Be(e,C));for(let P=0;P!==t;++P)D.setTextureCube(A[P]||PM,C[P])}function uQ(i,A,D){let e=this.cache,t=A.length,C=Hw(D,t);Pe(e,C)||(i.uniform1iv(this.addr,C),Be(e,C));for(let P=0;P!==t;++P)D.setTexture2DArray(A[P]||iM,C[P])}function dQ(i){switch(i){case 5126:return BQ;case 35664:return gQ;case 35665:return wQ;case 35666:return sQ;case 35674:return nQ;case 35675:return IQ;case 35676:return oQ;case 5124:case 35670:return rQ;case 35667:case 35671:return MQ;case 35668:case 35672:return cQ;case 35669:case 35673:return aQ;case 5125:return EQ;case 36294:return zQ;case 36295:return QQ;case 36296:return TQ;case 35678:case 36198:case 36298:case 36306:case 35682:return jQ;case 35679:case 36299:case 36307:return vQ;case 35680:case 36300:case 36308:case 36293:return lQ;case 36289:case 36303:case 36311:case 36292:return uQ}}var Rn=class{constructor(A,D,e){this.id=A,this.addr=e,this.cache=[],this.type=D.type,this.setValue=PQ(D.type)}},Fn=class{constructor(A,D,e){this.id=A,this.addr=e,this.cache=[],this.type=D.type,this.size=D.size,this.setValue=dQ(D.type)}},pn=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,D,e){let t=this.seq;for(let C=0,P=t.length;C!==P;++C){let B=t[C];B.setValue(A,D[B.id],e)}}},bn=/(\w+)(\])?(\[|\.)?/g;function Zr(i,A){i.seq.push(A),i.map[A.id]=A}function OQ(i,A,D){let e=i.name,t=e.length;for(bn.lastIndex=0;;){let C=bn.exec(e),P=bn.lastIndex,B=C[1],g=C[2]==="]",w=C[3];if(g&&(B=B|0),w===void 0||w==="["&&P+2===t){Zr(D,w===void 0?new Rn(B,i,A):new Fn(B,i,A));break}else{let n=D.map[B];n===void 0&&(n=new pn(B),Zr(D,n)),D=n}}}var KC=class{constructor(A,D){this.seq=[],this.map={};let e=A.getProgramParameter(D,A.ACTIVE_UNIFORMS);for(let t=0;t<e;++t){let C=A.getActiveUniform(D,t),P=A.getUniformLocation(D,C.name);OQ(C,P,this)}}setValue(A,D,e,t){let C=this.map[D];C!==void 0&&C.setValue(A,e,t)}setOptional(A,D,e){let t=D[e];t!==void 0&&this.setValue(A,e,t)}static upload(A,D,e,t){for(let C=0,P=D.length;C!==P;++C){let B=D[C],g=e[B.id];g.needsUpdate!==!1&&B.setValue(A,g.value,t)}}static seqWithValue(A,D){let e=[];for(let t=0,C=A.length;t!==C;++t){let P=A[t];P.id in D&&e.push(P)}return e}};function Hr(i,A,D){let e=i.createShader(A);return i.shaderSource(e,D),i.compileShader(e),e}var hQ=37297,UQ=0;function fQ(i,A){let D=i.split(`
`),e=[],t=Math.max(A-6,0),C=Math.min(A+6,D.length);for(let P=t;P<C;P++){let B=P+1;e.push(`${B===A?">":" "} ${B}: ${D[P]}`)}return e.join(`
`)}var Jr=new DD;function GQ(i){nD._getMatrix(Jr,nD.workingColorSpace,i);let A=`mat3( ${Jr.elements.map(D=>D.toFixed(4))} )`;switch(nD.getTransfer(i)){case LP:return[A,"LinearTransferOETF"];case vD:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[A,"LinearTransferOETF"]}}function Kr(i,A,D){let e=i.getShaderParameter(A,i.COMPILE_STATUS),t=i.getShaderInfoLog(A).trim();if(e&&t==="")return"";let C=/ERROR: 0:(\d+)/.exec(t);if(C){let P=parseInt(C[1]);return D.toUpperCase()+`

`+t+`

`+fQ(i.getShaderSource(A),P)}else return t}function mQ(i,A){let D=GQ(A);return[`vec4 ${i}( vec4 value ) {`,`	return ${D[1]}( vec4( value.rgb * ${D[0]}, value.a ) );`,"}"].join(`
`)}function LQ(i,A){let D;switch(A){case $g:D="Linear";break;case Aw:D="Reinhard";break;case Dw:D="Cineon";break;case SC:D="ACESFilmic";break;case ew:D="AgX";break;case tw:D="Neutral";break;case wr:D="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),D="Linear"}return"vec3 "+i+"( vec3 color ) { return "+D+"ToneMapping( color ); }"}var Vw=new f;function NQ(){nD.getLuminanceCoefficients(Vw);let i=Vw.x.toFixed(4),A=Vw.y.toFixed(4),D=Vw.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${A}, ${D} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yQ(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aB).join(`
`)}function xQ(i){let A=[];for(let D in i){let e=i[D];e!==!1&&A.push("#define "+D+" "+e)}return A.join(`
`)}function YQ(i,A){let D={},e=i.getProgramParameter(A,i.ACTIVE_ATTRIBUTES);for(let t=0;t<e;t++){let C=i.getActiveAttrib(A,t),P=C.name,B=1;C.type===i.FLOAT_MAT2&&(B=2),C.type===i.FLOAT_MAT3&&(B=3),C.type===i.FLOAT_MAT4&&(B=4),D[P]={type:C.type,location:i.getAttribLocation(A,P),locationSize:B}}return D}function aB(i){return i!==""}function Xr(i,A){let D=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,D).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function Wr(i,A){return i.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var bQ=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sn(i){return i.replace(bQ,FQ)}var RQ=new Map;function FQ(i,A){let D=wD[A];if(D===void 0){let e=RQ.get(A);if(e!==void 0)D=wD[e],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,e);else throw new Error("Can not resolve #include <"+A+">")}return Sn(D)}var pQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qr(i){return i.replace(pQ,SQ)}function SQ(i,A,D,e){let t="";for(let C=parseInt(A);C<parseInt(D);C++)t+=e.replace(/\[\s*i\s*\]/g,"[ "+C+" ]").replace(/UNROLLED_LOOP_INDEX/g,C);return t}function _r(i){let A=`precision ${i.precision} float;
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
#define LOW_PRECISION`),A}function kQ(i){let A="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gn?A="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vg?A="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ut&&(A="SHADOWMAP_TYPE_VSM"),A}function VQ(i){let A="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:A="ENVMAP_TYPE_CUBE";break;case sB:A="ENVMAP_TYPE_CUBE_UV";break}return A}function ZQ(i){let A="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(A="ENVMAP_MODE_REFRACTION"),A}function HQ(i){let A="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nn:A="ENVMAP_BLENDING_MULTIPLY";break;case Br:A="ENVMAP_BLENDING_MIX";break;case gr:A="ENVMAP_BLENDING_ADD";break}return A}function JQ(i){let A=i.envMapCubeUVHeight;if(A===null)return null;let D=Math.log2(A)-2,e=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,D),112)),texelHeight:e,maxMip:D}}function KQ(i,A,D,e){let t=i.getContext(),C=D.defines,P=D.vertexShader,B=D.fragmentShader,g=kQ(D),w=VQ(D),s=ZQ(D),n=HQ(D),I=JQ(D),o=yQ(D),M=xQ(C),a=t.createProgram(),c,r,d=D.glslVersion?"#version "+D.glslVersion+`
`:"";D.isRawShaderMaterial?(c=["#define SHADER_TYPE "+D.shaderType,"#define SHADER_NAME "+D.shaderName,M].filter(aB).join(`
`),c.length>0&&(c+=`
`),r=["#define SHADER_TYPE "+D.shaderType,"#define SHADER_NAME "+D.shaderName,M].filter(aB).join(`
`),r.length>0&&(r+=`
`)):(c=[_r(D),"#define SHADER_TYPE "+D.shaderType,"#define SHADER_NAME "+D.shaderName,M,D.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",D.batching?"#define USE_BATCHING":"",D.batchingColor?"#define USE_BATCHING_COLOR":"",D.instancing?"#define USE_INSTANCING":"",D.instancingColor?"#define USE_INSTANCING_COLOR":"",D.instancingMorph?"#define USE_INSTANCING_MORPH":"",D.useFog&&D.fog?"#define USE_FOG":"",D.useFog&&D.fogExp2?"#define FOG_EXP2":"",D.map?"#define USE_MAP":"",D.envMap?"#define USE_ENVMAP":"",D.envMap?"#define "+s:"",D.lightMap?"#define USE_LIGHTMAP":"",D.aoMap?"#define USE_AOMAP":"",D.bumpMap?"#define USE_BUMPMAP":"",D.normalMap?"#define USE_NORMALMAP":"",D.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",D.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",D.displacementMap?"#define USE_DISPLACEMENTMAP":"",D.emissiveMap?"#define USE_EMISSIVEMAP":"",D.anisotropy?"#define USE_ANISOTROPY":"",D.anisotropyMap?"#define USE_ANISOTROPYMAP":"",D.clearcoatMap?"#define USE_CLEARCOATMAP":"",D.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",D.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",D.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",D.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",D.specularMap?"#define USE_SPECULARMAP":"",D.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",D.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",D.roughnessMap?"#define USE_ROUGHNESSMAP":"",D.metalnessMap?"#define USE_METALNESSMAP":"",D.alphaMap?"#define USE_ALPHAMAP":"",D.alphaHash?"#define USE_ALPHAHASH":"",D.transmission?"#define USE_TRANSMISSION":"",D.transmissionMap?"#define USE_TRANSMISSIONMAP":"",D.thicknessMap?"#define USE_THICKNESSMAP":"",D.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",D.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",D.mapUv?"#define MAP_UV "+D.mapUv:"",D.alphaMapUv?"#define ALPHAMAP_UV "+D.alphaMapUv:"",D.lightMapUv?"#define LIGHTMAP_UV "+D.lightMapUv:"",D.aoMapUv?"#define AOMAP_UV "+D.aoMapUv:"",D.emissiveMapUv?"#define EMISSIVEMAP_UV "+D.emissiveMapUv:"",D.bumpMapUv?"#define BUMPMAP_UV "+D.bumpMapUv:"",D.normalMapUv?"#define NORMALMAP_UV "+D.normalMapUv:"",D.displacementMapUv?"#define DISPLACEMENTMAP_UV "+D.displacementMapUv:"",D.metalnessMapUv?"#define METALNESSMAP_UV "+D.metalnessMapUv:"",D.roughnessMapUv?"#define ROUGHNESSMAP_UV "+D.roughnessMapUv:"",D.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+D.anisotropyMapUv:"",D.clearcoatMapUv?"#define CLEARCOATMAP_UV "+D.clearcoatMapUv:"",D.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+D.clearcoatNormalMapUv:"",D.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+D.clearcoatRoughnessMapUv:"",D.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+D.iridescenceMapUv:"",D.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+D.iridescenceThicknessMapUv:"",D.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+D.sheenColorMapUv:"",D.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+D.sheenRoughnessMapUv:"",D.specularMapUv?"#define SPECULARMAP_UV "+D.specularMapUv:"",D.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+D.specularColorMapUv:"",D.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+D.specularIntensityMapUv:"",D.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+D.transmissionMapUv:"",D.thicknessMapUv?"#define THICKNESSMAP_UV "+D.thicknessMapUv:"",D.vertexTangents&&D.flatShading===!1?"#define USE_TANGENT":"",D.vertexColors?"#define USE_COLOR":"",D.vertexAlphas?"#define USE_COLOR_ALPHA":"",D.vertexUv1s?"#define USE_UV1":"",D.vertexUv2s?"#define USE_UV2":"",D.vertexUv3s?"#define USE_UV3":"",D.pointsUvs?"#define USE_POINTS_UV":"",D.flatShading?"#define FLAT_SHADED":"",D.skinning?"#define USE_SKINNING":"",D.morphTargets?"#define USE_MORPHTARGETS":"",D.morphNormals&&D.flatShading===!1?"#define USE_MORPHNORMALS":"",D.morphColors?"#define USE_MORPHCOLORS":"",D.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+D.morphTextureStride:"",D.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+D.morphTargetsCount:"",D.doubleSided?"#define DOUBLE_SIDED":"",D.flipSided?"#define FLIP_SIDED":"",D.shadowMapEnabled?"#define USE_SHADOWMAP":"",D.shadowMapEnabled?"#define "+g:"",D.sizeAttenuation?"#define USE_SIZEATTENUATION":"",D.numLightProbes>0?"#define USE_LIGHT_PROBES":"",D.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",D.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aB).join(`
`),r=[_r(D),"#define SHADER_TYPE "+D.shaderType,"#define SHADER_NAME "+D.shaderName,M,D.useFog&&D.fog?"#define USE_FOG":"",D.useFog&&D.fogExp2?"#define FOG_EXP2":"",D.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",D.map?"#define USE_MAP":"",D.matcap?"#define USE_MATCAP":"",D.envMap?"#define USE_ENVMAP":"",D.envMap?"#define "+w:"",D.envMap?"#define "+s:"",D.envMap?"#define "+n:"",I?"#define CUBEUV_TEXEL_WIDTH "+I.texelWidth:"",I?"#define CUBEUV_TEXEL_HEIGHT "+I.texelHeight:"",I?"#define CUBEUV_MAX_MIP "+I.maxMip+".0":"",D.lightMap?"#define USE_LIGHTMAP":"",D.aoMap?"#define USE_AOMAP":"",D.bumpMap?"#define USE_BUMPMAP":"",D.normalMap?"#define USE_NORMALMAP":"",D.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",D.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",D.emissiveMap?"#define USE_EMISSIVEMAP":"",D.anisotropy?"#define USE_ANISOTROPY":"",D.anisotropyMap?"#define USE_ANISOTROPYMAP":"",D.clearcoat?"#define USE_CLEARCOAT":"",D.clearcoatMap?"#define USE_CLEARCOATMAP":"",D.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",D.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",D.dispersion?"#define USE_DISPERSION":"",D.iridescence?"#define USE_IRIDESCENCE":"",D.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",D.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",D.specularMap?"#define USE_SPECULARMAP":"",D.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",D.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",D.roughnessMap?"#define USE_ROUGHNESSMAP":"",D.metalnessMap?"#define USE_METALNESSMAP":"",D.alphaMap?"#define USE_ALPHAMAP":"",D.alphaTest?"#define USE_ALPHATEST":"",D.alphaHash?"#define USE_ALPHAHASH":"",D.sheen?"#define USE_SHEEN":"",D.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",D.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",D.transmission?"#define USE_TRANSMISSION":"",D.transmissionMap?"#define USE_TRANSMISSIONMAP":"",D.thicknessMap?"#define USE_THICKNESSMAP":"",D.vertexTangents&&D.flatShading===!1?"#define USE_TANGENT":"",D.vertexColors||D.instancingColor||D.batchingColor?"#define USE_COLOR":"",D.vertexAlphas?"#define USE_COLOR_ALPHA":"",D.vertexUv1s?"#define USE_UV1":"",D.vertexUv2s?"#define USE_UV2":"",D.vertexUv3s?"#define USE_UV3":"",D.pointsUvs?"#define USE_POINTS_UV":"",D.gradientMap?"#define USE_GRADIENTMAP":"",D.flatShading?"#define FLAT_SHADED":"",D.doubleSided?"#define DOUBLE_SIDED":"",D.flipSided?"#define FLIP_SIDED":"",D.shadowMapEnabled?"#define USE_SHADOWMAP":"",D.shadowMapEnabled?"#define "+g:"",D.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",D.numLightProbes>0?"#define USE_LIGHT_PROBES":"",D.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",D.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",D.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",D.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",D.toneMapping!==Wt?"#define TONE_MAPPING":"",D.toneMapping!==Wt?wD.tonemapping_pars_fragment:"",D.toneMapping!==Wt?LQ("toneMapping",D.toneMapping):"",D.dithering?"#define DITHERING":"",D.opaque?"#define OPAQUE":"",wD.colorspace_pars_fragment,mQ("linearToOutputTexel",D.outputColorSpace),NQ(),D.useDepthPacking?"#define DEPTH_PACKING "+D.depthPacking:"",`
`].filter(aB).join(`
`)),P=Sn(P),P=Xr(P,D),P=Wr(P,D),B=Sn(B),B=Xr(B,D),B=Wr(B,D),P=qr(P),B=qr(B),D.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,c=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,r=["#define varying in",D.glslVersion===ln?"":"layout(location = 0) out highp vec4 pc_fragColor;",D.glslVersion===ln?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+r);let Q=d+c+P,E=d+r+B,u=Hr(t,t.VERTEX_SHADER,Q),l=Hr(t,t.FRAGMENT_SHADER,E);t.attachShader(a,u),t.attachShader(a,l),D.index0AttributeName!==void 0?t.bindAttribLocation(a,0,D.index0AttributeName):D.morphTargets===!0&&t.bindAttribLocation(a,0,"position"),t.linkProgram(a);function O(G){if(i.debug.checkShaderErrors){let x=t.getProgramInfoLog(a).trim(),Y=t.getShaderInfoLog(u).trim(),R=t.getShaderInfoLog(l).trim(),X=!0,F=!0;if(t.getProgramParameter(a,t.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(t,a,u,l);else{let AA=Kr(t,u,"vertex"),Z=Kr(t,l,"fragment");console.error("THREE.WebGLProgram: Shader Error "+t.getError()+" - VALIDATE_STATUS "+t.getProgramParameter(a,t.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+x+`
`+AA+`
`+Z)}else x!==""?console.warn("THREE.WebGLProgram: Program Info Log:",x):(Y===""||R==="")&&(F=!1);F&&(G.diagnostics={runnable:X,programLog:x,vertexShader:{log:Y,prefix:c},fragmentShader:{log:R,prefix:r}})}t.deleteShader(u),t.deleteShader(l),U=new KC(t,a),j=YQ(t,a)}let U;this.getUniforms=function(){return U===void 0&&O(this),U};let j;this.getAttributes=function(){return j===void 0&&O(this),j};let z=D.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=t.getProgramParameter(a,hQ)),z},this.destroy=function(){e.releaseStatesOfProgram(this),t.deleteProgram(a),this.program=void 0},this.type=D.shaderType,this.name=D.shaderName,this.id=UQ++,this.cacheKey=A,this.usedTimes=1,this.program=a,this.vertexShader=u,this.fragmentShader=l,this}var XQ=0,kn=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let D=A.vertexShader,e=A.fragmentShader,t=this._getShaderStage(D),C=this._getShaderStage(e),P=this._getShaderCacheForMaterial(A);return P.has(t)===!1&&(P.add(t),t.usedTimes++),P.has(C)===!1&&(P.add(C),C.usedTimes++),this}remove(A){let D=this.materialCache.get(A);for(let e of D)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let D=this.materialCache,e=D.get(A);return e===void 0&&(e=new Set,D.set(A,e)),e}_getShaderStage(A){let D=this.shaderCache,e=D.get(A);return e===void 0&&(e=new Vn(A),D.set(A,e)),e}},Vn=class{constructor(A){this.id=XQ++,this.code=A,this.usedTimes=0}};function WQ(i,A,D,e,t,C,P){let B=new mC,g=new kn,w=new Set,s=[],n=t.logarithmicDepthBuffer,I=t.vertexTextures,o=t.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function a(j){return w.add(j),j===0?"uv":`uv${j}`}function c(j,z,G,x,Y){let R=x.fog,X=Y.geometry,F=j.isMeshStandardMaterial?x.environment:null,AA=(j.isMeshStandardMaterial?D:A).get(j.envMap||F),Z=AA&&AA.mapping===sB?AA.image.height:null,PA=M[j.type];j.precision!==null&&(o=t.getMaxPrecision(j.precision),o!==j.precision&&console.warn("THREE.WebGLProgram.getParameters:",j.precision,"not supported, using",o,"instead."));let MA=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dA=MA!==void 0?MA.length:0,FA=0;X.morphAttributes.position!==void 0&&(FA=1),X.morphAttributes.normal!==void 0&&(FA=2),X.morphAttributes.color!==void 0&&(FA=3);let jA,W,BA,vA;if(PA){let DA=dt[PA];jA=DA.vertexShader,W=DA.fragmentShader}else jA=j.vertexShader,W=j.fragmentShader,g.update(j),BA=g.getVertexShaderID(j),vA=g.getFragmentShaderID(j);let aA=i.getRenderTarget(),mA=i.state.buffers.depth.getReversed(),pA=Y.isInstancedMesh===!0,yA=Y.isBatchedMesh===!0,aD=!!j.map,eD=!!j.matcap,OD=!!AA,m=!!j.aoMap,te=!!j.lightMap,BD=!!j.bumpMap,CD=!!j.normalMap,YA=!!j.displacementMap,ED=!!j.emissiveMap,bA=!!j.metalnessMap,h=!!j.roughnessMap,T=j.anisotropy>0,b=j.clearcoat>0,tA=j.dispersion>0,wA=j.iridescence>0,eA=j.sheen>0,LA=j.transmission>0,EA=T&&!!j.anisotropyMap,OA=b&&!!j.clearcoatMap,_A=b&&!!j.clearcoatNormalMap,oA=b&&!!j.clearcoatRoughnessMap,fA=wA&&!!j.iridescenceMap,RA=wA&&!!j.iridescenceThicknessMap,VA=eA&&!!j.sheenColorMap,GA=eA&&!!j.sheenRoughnessMap,sD=!!j.specularMap,KA=!!j.specularColorMap,rD=!!j.specularIntensityMap,L=LA&&!!j.transmissionMap,zA=LA&&!!j.thicknessMap,q=!!j.gradientMap,CA=!!j.alphaMap,uA=j.alphaTest>0,hA=!!j.alphaHash,tD=!!j.extensions,p=Wt;j.toneMapped&&(aA===null||aA.isXRRenderTarget===!0)&&(p=i.toneMapping);let k={shaderID:PA,shaderType:j.type,shaderName:j.name,vertexShader:jA,fragmentShader:W,defines:j.defines,customVertexShaderID:BA,customFragmentShaderID:vA,isRawShaderMaterial:j.isRawShaderMaterial===!0,glslVersion:j.glslVersion,precision:o,batching:yA,batchingColor:yA&&Y._colorsTexture!==null,instancing:pA,instancingColor:pA&&Y.instanceColor!==null,instancingMorph:pA&&Y.morphTexture!==null,supportsVertexTextures:I,outputColorSpace:aA===null?i.outputColorSpace:aA.isXRRenderTarget===!0?aA.texture.colorSpace:Ie,alphaToCoverage:!!j.alphaToCoverage,map:aD,matcap:eD,envMap:OD,envMapMode:OD&&AA.mapping,envMapCubeUVHeight:Z,aoMap:m,lightMap:te,bumpMap:BD,normalMap:CD,displacementMap:I&&YA,emissiveMap:ED,normalMapObjectSpace:CD&&j.normalMapType===ar,normalMapTangentSpace:CD&&j.normalMapType===pw,metalnessMap:bA,roughnessMap:h,anisotropy:T,anisotropyMap:EA,clearcoat:b,clearcoatMap:OA,clearcoatNormalMap:_A,clearcoatRoughnessMap:oA,dispersion:tA,iridescence:wA,iridescenceMap:fA,iridescenceThicknessMap:RA,sheen:eA,sheenColorMap:VA,sheenRoughnessMap:GA,specularMap:sD,specularColorMap:KA,specularIntensityMap:rD,transmission:LA,transmissionMap:L,thicknessMap:zA,gradientMap:q,opaque:j.transparent===!1&&j.blending===yi&&j.alphaToCoverage===!1,alphaMap:CA,alphaTest:uA,alphaHash:hA,combine:j.combine,mapUv:aD&&a(j.map.channel),aoMapUv:m&&a(j.aoMap.channel),lightMapUv:te&&a(j.lightMap.channel),bumpMapUv:BD&&a(j.bumpMap.channel),normalMapUv:CD&&a(j.normalMap.channel),displacementMapUv:YA&&a(j.displacementMap.channel),emissiveMapUv:ED&&a(j.emissiveMap.channel),metalnessMapUv:bA&&a(j.metalnessMap.channel),roughnessMapUv:h&&a(j.roughnessMap.channel),anisotropyMapUv:EA&&a(j.anisotropyMap.channel),clearcoatMapUv:OA&&a(j.clearcoatMap.channel),clearcoatNormalMapUv:_A&&a(j.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oA&&a(j.clearcoatRoughnessMap.channel),iridescenceMapUv:fA&&a(j.iridescenceMap.channel),iridescenceThicknessMapUv:RA&&a(j.iridescenceThicknessMap.channel),sheenColorMapUv:VA&&a(j.sheenColorMap.channel),sheenRoughnessMapUv:GA&&a(j.sheenRoughnessMap.channel),specularMapUv:sD&&a(j.specularMap.channel),specular
