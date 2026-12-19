(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="170",xh=0,yl=1,yh=2,Qd=1,Sh=2,li=3,zi=0,Be=1,On=2,Ii=0,Us=1,Oe=2,Sl=3,bl=4,bh=5,Ki=100,wh=101,Eh=102,Th=103,Ah=104,Ch=200,Rh=201,Ph=202,Lh=203,qo=204,Yo=205,Ih=206,Dh=207,Uh=208,Nh=209,Fh=210,Oh=211,zh=212,Bh=213,kh=214,jo=0,Zo=1,Ko=2,Os=3,Jo=4,Qo=5,tc=6,ec=7,Xc=0,Gh=1,Hh=2,Di=0,Vh=1,Wh=2,Xh=3,$h=4,qh=5,Yh=6,jh=7,tu=300,zs=301,Bs=302,nc=303,ic=304,Ga=306,_i=1e3,ts=1001,sc=1002,vn=1003,Zh=1004,Br=1005,jn=1006,ro=1007,es=1008,vi=1009,eu=1010,nu=1011,br=1012,$c=1013,is=1014,Zn=1015,Lr=1016,qc=1017,Yc=1018,ks=1020,iu=35902,su=1021,ru=1022,Bn=1023,au=1024,ou=1025,Ns=1026,Gs=1027,jc=1028,Zc=1029,cu=1030,Kc=1031,Jc=1033,xa=33776,ya=33777,Sa=33778,ba=33779,rc=35840,ac=35841,oc=35842,cc=35843,lc=36196,dc=37492,uc=37496,hc=37808,fc=37809,pc=37810,mc=37811,gc=37812,_c=37813,vc=37814,Mc=37815,xc=37816,yc=37817,Sc=37818,bc=37819,wc=37820,Ec=37821,wa=36492,Tc=36494,Ac=36495,lu=36283,Cc=36284,Rc=36285,Pc=36286,Kh=3200,Jh=3201,Qc=0,Qh=1,Li="",Ce="srgb",js="srgb-linear",Ha="linear",Me="srgb",hs=7680,wl=519,tf=512,ef=513,nf=514,du=515,sf=516,rf=517,af=518,of=519,Lc=35044,El="300 es",di=2e3,La=2001;class Zs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tl=1234567;const Mr=Math.PI/180,Hs=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function sn(i,t,e){return Math.max(t,Math.min(e,i))}function tl(i,t){return(i%t+t)%t}function cf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lf(i,t,e){return i!==t?(e-i)/(t-i):0}function xr(i,t,e){return(1-e)*i+e*t}function df(i,t,e,n){return xr(i,t,1-Math.exp(-e*n))}function uf(i,t=1){return t-Math.abs(tl(i,t*2)-t)}function hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mf(i,t){return i+Math.random()*(t-i)}function gf(i){return i*(.5-Math.random())}function _f(i){i!==void 0&&(Tl=i);let t=Tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(i){return i*Mr}function Mf(i){return i*Hs}function xf(i){return(i&i-1)===0&&i!==0}function yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*d,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*d,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pn={DEG2RAD:Mr,RAD2DEG:Hs,generateUUID:hi,clamp:sn,euclideanModulo:tl,mapLinear:cf,inverseLerp:lf,lerp:xr,damp:df,pingpong:uf,smoothstep:hf,smootherstep:ff,randInt:pf,randFloat:mf,randFloatSpread:gf,seededRandom:_f,degToRad:vf,radToDeg:Mf,isPowerOfTwo:xf,ceilPowerOfTwo:yf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:bf,normalize:ge,denormalize:zn};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,r,a,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=s[0],p=s[3],h=s[6],y=s[1],M=s[4],v=s[7],L=s[2],A=s[5],T=s[8];return r[0]=a*_+o*y+l*L,r[3]=a*p+o*M+l*A,r[6]=a*h+o*v+l*T,r[1]=c*_+d*y+u*L,r[4]=c*p+d*M+u*A,r[7]=c*h+d*v+u*T,r[2]=f*_+m*y+g*L,r[5]=f*p+m*M+g*A,r[8]=f*h+m*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*a-o*c,f=o*l-d*r,m=c*r-a*l,g=e*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-d*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Jt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){const i=Ia("canvas");return i.style.display="block",i}const Al={};function _r(i){i in Al||(Al[i]=!0,console.warn(i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Tf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Af(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(i.r=fi(i.r),i.g=fi(i.g),i.b=fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Cl=[.64,.33,.3,.6,.15,.06],Rl=[.2126,.7152,.0722],Pl=[.3127,.329],Ll=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[js]:{primaries:Cl,whitePoint:Pl,transfer:Ha,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:Rl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:Cl,whitePoint:Pl,transfer:Me,toXYZ:Ll,fromXYZ:Il,luminanceCoefficients:Rl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let fs;class Cf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fs===void 0&&(fs=Ia("canvas")),fs.width=t.width,fs.height=t.height;const n=fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ia("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rf=0;class hu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oo(s[a].image)):r.push(oo(s[a]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pf=0;class tn extends Zs{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=ts,s=ts,r=jn,a=es,o=Bn,l=vi,c=tn.DEFAULT_ANISOTROPY,d=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=hi(),this.name="",this.source=new hu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=tu;tn.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(m+1)/2,L=(h+1)/2,A=(d+f)/4,T=(u+_)/4,C=(g+p)/4;return M>v&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=T/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=C/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-d)*(f-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(f-d)/y,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Lf extends Zs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new hu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends Lf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fu extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class If extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==m||d!==g){let p=1-o;const h=l*f+c*m+d*g+u*_,y=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const L=Math.sqrt(M),A=Math.atan2(L,h*y);p=Math.sin(p*A)/L,o=Math.sin(o*A)/L}const v=o*y;if(l=l*p+f*v,c=c*p+m*v,d=d*p+g*v,u=u*p+_*v,p===1-o){const L=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=L,c*=L,d*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+d*u+l*m-c*f,t[e+1]=l*g+d*f+c*u-o*m,t[e+2]=c*g+d*m+o*f-l*u,t[e+3]=d*g-o*u-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*d*u+c*m*g,this._y=c*m*u-f*d*g,this._z=c*d*g+f*m*u,this._w=c*d*u-f*m*g;break;case"YXZ":this._x=f*d*u+c*m*g,this._y=c*m*u-f*d*g,this._z=c*d*g-f*m*u,this._w=c*d*u+f*m*g;break;case"ZXY":this._x=f*d*u-c*m*g,this._y=c*m*u+f*d*g,this._z=c*d*g+f*m*u,this._w=c*d*u-f*m*g;break;case"ZYX":this._x=f*d*u-c*m*g,this._y=c*m*u+f*d*g,this._z=c*d*g-f*m*u,this._w=c*d*u+f*m*g;break;case"YZX":this._x=f*d*u+c*m*g,this._y=c*m*u+f*d*g,this._z=c*d*g-f*m*u,this._w=c*d*u-f*m*g;break;case"XZY":this._x=f*d*u-c*m*g,this._y=c*m*u-f*d*g,this._z=c*d*g+f*m*u,this._w=c*d*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(sn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(sn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new R,Dl=new Gi;class cs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),kr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(t.matrixWorld),this.union(kr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Gr.subVectors(this.max,ir),ps.subVectors(t.a,ir),ms.subVectors(t.b,ir),gs.subVectors(t.c,ir),wi.subVectors(ms,ps),Ei.subVectors(gs,ms),Vi.subVectors(ps,gs);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Vi.z,Vi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Vi.z,0,-Vi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Vi.y,Vi.x,0];return!lo(e,ps,ms,gs,Gr)||(e=[1,0,0,0,1,0,0,0,1],!lo(e,ps,ms,gs,Gr))?!1:(Hr.crossVectors(wi,Ei),e=[Hr.x,Hr.y,Hr.z],lo(e,ps,ms,gs,Gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const si=[new R,new R,new R,new R,new R,new R,new R,new R],Dn=new R,kr=new cs,ps=new R,ms=new R,gs=new R,wi=new R,Ei=new R,Vi=new R,ir=new R,Gr=new R,Hr=new R,Wi=new R;function lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);const o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),d=n.dot(Wi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Df=new cs,sr=new R,uo=new R;class ls{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(uo)),this.expandByPoint(sr.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new R,ho=new R,Vr=new R,Ti=new R,fo=new R,Wr=new R,po=new R;class el{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Ti.dot(this.direction),l=-Ti.dot(Vr),c=Ti.lengthSq(),d=Math.abs(1-a*a);let u,f,m,g;if(d>0)if(u=a*l-o,f=a*o-l,g=r*d,u>=0)if(f>=-g)if(f<=g){const _=1/d;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ho).addScaledVector(Vr,f),m}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){fo.subVectors(e,t),Wr.subVectors(n,t),po.crossVectors(fo,Wr);let a=this.direction.dot(po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ti.subVectors(this.origin,t);const l=o*this.direction.dot(Wr.crossVectors(Ti,Wr));if(l<0)return null;const c=o*this.direction.dot(fo.cross(Ti));if(c<0||l+c>a)return null;const d=-o*Ti.dot(po);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,d,u,f,m,g,_,p){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,u,f,m,g,_,p)}set(t,e,n,s,r,a,o,l,c,d,u,f,m,g,_,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=f,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*d,m=a*u,g=o*d,_=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*d,m=l*u,g=c*d,_=c*u;e[0]=f+_*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*u,e[5]=a*d,e[9]=-o,e[2]=m*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*d,m=l*u,g=c*d,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*d,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*d,m=a*u,g=o*d,_=o*u;e[0]=l*d,e[4]=g*c-m,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*d,e[4]=_-f*u,e[8]=g*u+m,e[1]=u,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=m*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,m=a*c,g=o*l,_=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=f*u+_,e[5]=a*d,e[9]=m*u-g,e[2]=g*u-m,e[6]=o*d,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ai.crossVectors(n,un),Ai.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ai.crossVectors(n,un)),Ai.normalize(),Xr.crossVectors(un,Ai),s[0]=Ai.x,s[4]=Xr.x,s[8]=un.x,s[1]=Ai.y,s[5]=Xr.y,s[9]=un.y,s[2]=Ai.z,s[6]=Xr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],h=n[14],y=n[3],M=n[7],v=n[11],L=n[15],A=s[0],T=s[4],C=s[8],b=s[12],S=s[1],P=s[5],I=s[9],O=s[13],W=s[2],q=s[6],X=s[10],Q=s[14],G=s[3],it=s[7],dt=s[11],wt=s[15];return r[0]=a*A+o*S+l*W+c*G,r[4]=a*T+o*P+l*q+c*it,r[8]=a*C+o*I+l*X+c*dt,r[12]=a*b+o*O+l*Q+c*wt,r[1]=d*A+u*S+f*W+m*G,r[5]=d*T+u*P+f*q+m*it,r[9]=d*C+u*I+f*X+m*dt,r[13]=d*b+u*O+f*Q+m*wt,r[2]=g*A+_*S+p*W+h*G,r[6]=g*T+_*P+p*q+h*it,r[10]=g*C+_*I+p*X+h*dt,r[14]=g*b+_*O+p*Q+h*wt,r[3]=y*A+M*S+v*W+L*G,r[7]=y*T+M*P+v*q+L*it,r[11]=y*C+M*I+v*X+L*dt,r[15]=y*b+M*O+v*Q+L*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],f=t[10],m=t[14],g=t[3],_=t[7],p=t[11],h=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*m-n*l*m)+_*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*d-r*l*d)+p*(+e*c*u-e*o*m-r*a*u+n*a*m+r*o*d-n*c*d)+h*(-s*o*d-e*l*u+e*o*f+s*a*u-n*a*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],f=t[10],m=t[11],g=t[12],_=t[13],p=t[14],h=t[15],y=u*p*c-_*f*c+_*l*m-o*p*m-u*l*h+o*f*h,M=g*f*c-d*p*c-g*l*m+a*p*m+d*l*h-a*f*h,v=d*_*c-g*u*c+g*o*m-a*_*m-d*o*h+a*u*h,L=g*u*l-d*_*l-g*o*f+a*_*f+d*o*p-a*u*p,A=e*y+n*M+s*v+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=y*T,t[1]=(_*f*r-u*p*r-_*s*m+n*p*m+u*s*h-n*f*h)*T,t[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*h+n*l*h)*T,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*m-n*l*m)*T,t[4]=M*T,t[5]=(d*p*r-g*f*r+g*s*m-e*p*m-d*s*h+e*f*h)*T,t[6]=(g*l*r-a*p*r-g*s*c+e*p*c+a*s*h-e*l*h)*T,t[7]=(a*f*r-d*l*r+d*s*c-e*f*c-a*s*m+e*l*m)*T,t[8]=v*T,t[9]=(g*u*r-d*_*r-g*n*m+e*_*m+d*n*h-e*u*h)*T,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*h+e*o*h)*T,t[11]=(d*o*r-a*u*r-d*n*c+e*u*c+a*n*m-e*o*m)*T,t[12]=L*T,t[13]=(d*_*s-g*u*s+g*n*f-e*_*f-d*n*p+e*u*p)*T,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*p-e*o*p)*T,t[15]=(a*u*s-d*o*s+d*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,u=o+o,f=r*c,m=r*d,g=r*u,_=a*d,p=a*u,h=o*u,y=l*c,M=l*d,v=l*u,L=n.x,A=n.y,T=n.z;return s[0]=(1-(_+h))*L,s[1]=(m+v)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(m-v)*A,s[5]=(1-(f+h))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(g+M)*T,s[9]=(p-y)*T,s[10]=(1-(f+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=_s.set(s[0],s[1],s[2]).length();const a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);const c=1/r,d=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=di){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,g;if(o===di)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===La)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(a-r),f=(e+t)*c,m=(n+s)*d;let g,_;if(o===di)g=(a+r)*u,_=-2*u;else if(o===La)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const _s=new R,Un=new le,Uf=new R(0,0,0),Nf=new R(1,1,1),Ai=new R,Xr=new R,un=new R,Ul=new le,Nl=new Gi;class Rn{constructor(t=0,e=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class pu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ff=0;const Fl=new R,vs=new Gi,ai=new le,$r=new R,rr=new R,Of=new R,zf=new Gi,Ol=new R(1,0,0),zl=new R(0,1,0),Bl=new R(0,0,1),kl={type:"added"},Bf={type:"removed"},Ms={type:"childadded",child:null},mo={type:"childremoved",child:null};class Ue extends Zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ue.DEFAULT_UP.clone();const t=new R,e=new Rn,n=new Gi,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Jt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=Ue.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Ol,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(Bl,t)}translateOnAxis(t,e){return Fl.copy(t).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ol,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(Bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$r.copy(t):$r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(rr,$r,this.up):ai.lookAt($r,rr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ai),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kl),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kl),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),u=a(t.shapes),f=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ue.DEFAULT_UP=new R(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Nn=new R,oi=new R,go=new R,ci=new R,xs=new R,ys=new R,Gl=new R,_o=new R,vo=new R,Mo=new R,xo=new xe,yo=new xe,So=new xe;class Tn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Nn.subVectors(t,e),s.cross(Nn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Nn.subVectors(s,e),oi.subVectors(n,e),go.subVectors(t,e);const a=Nn.dot(Nn),o=Nn.dot(oi),l=Nn.dot(go),c=oi.dot(oi),d=oi.dot(go),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(c*l-o*d)*f,g=(a*d-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xo.setScalar(0),yo.setScalar(0),So.setScalar(0),xo.fromBufferAttribute(t,e),yo.fromBufferAttribute(t,n),So.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xo,r.x),a.addScaledVector(yo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(t,e,n,s){return Nn.subVectors(n,e),oi.subVectors(t,e),Nn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Nn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;xs.subVectors(s,n),ys.subVectors(r,n),_o.subVectors(t,n);const l=xs.dot(_o),c=ys.dot(_o);if(l<=0&&c<=0)return e.copy(n);vo.subVectors(t,s);const d=xs.dot(vo),u=ys.dot(vo);if(d>=0&&u<=d)return e.copy(s);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(n).addScaledVector(xs,a);Mo.subVectors(t,r);const m=xs.dot(Mo),g=ys.dot(Mo);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ys,o);const p=d*g-m*u;if(p<=0&&u-d>=0&&m-g>=0)return Gl.subVectors(r,s),o=(u-d)/(u-d+(m-g)),e.copy(s).addScaledVector(Gl,o);const h=1/(p+_+f);return a=_*h,o=f*h,e.copy(n).addScaledVector(xs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},qr={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=tl(t,1),e=sn(e,0,1),n=sn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ce.fromWorkingColorSpace(Je.copy(this),t),Math.round(sn(Je.r*255,0,255))*65536+Math.round(sn(Je.g*255,0,255))*256+Math.round(sn(Je.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Ce){ce.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(qr);const n=xr(Ci.h,qr.h,e),s=xr(Ci.s,qr.s,e),r=xr(Ci.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Wt;Wt.NAMES=mu;let kf=0;class yi extends Zs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=hi(),this.name="",this.blending=Us,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ze extends yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new R,Yr=new Xt;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}}class gu extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class _u extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Gf=0;const Sn=new le,wo=new Ue,Ss=new R,hn=new cs,ar=new cs,Ve=new R;class Pe extends Zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?_u:gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(hn.min,ar.min),hn.expandByPoint(Ve),Ve.addVectors(hn.max,ar.max),hn.expandByPoint(Ve)):(hn.expandByPoint(ar.min),hn.expandByPoint(ar.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ve.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Ve.add(Ss)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new R,l[C]=new R;const c=new R,d=new R,u=new R,f=new Xt,m=new Xt,g=new Xt,_=new R,p=new R;function h(C,b,S){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),d.sub(c),u.sub(c),m.sub(f),g.sub(f);const P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(P),o[C].add(_),o[b].add(_),o[S].add(_),l[C].add(p),l[b].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){const S=y[C],P=S.start,I=S.count;for(let O=P,W=P+I;O<W;O+=3)h(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const M=new R,v=new R,L=new R,A=new R;function T(C){L.fromBufferAttribute(s,C),A.copy(L);const b=o[C];M.copy(b),M.sub(L.multiplyScalar(L.dot(b))).normalize(),v.crossVectors(A,b);const P=v.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,b=y.length;C<b;++C){const S=y[C],P=S.start,I=S.count;for(let O=P,W=P+I;O<W;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,d=new R,u=new R;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*d;for(let h=0;h<d;h++)f[g++]=c[m++]}return new Le(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const m=c[u];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let f=0,m=u.length;f<m;f++)d.push(u[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new le,Xi=new el,jr=new ls,Vl=new R,Zr=new R,Kr=new R,Jr=new R,Eo=new R,Qr=new R,Wl=new R,ta=new R;class K extends Ue{constructor(t=new Pe,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],u=r[l];d!==0&&(Eo.fromBufferAttribute(u,t),a?Qr.addScaledVector(Eo,d):Qr.addScaledVector(Eo.sub(e),d))}e.add(Qr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(jr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(jr,Vl)===null||Xi.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,L=M;v<L;v+=3){const A=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);s=ea(this,h,t,n,c,d,u,A,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=ea(this,a,t,n,c,d,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const p=f[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=y,L=M;v<L;v+=3){const A=v,T=v+1,C=v+2;s=ea(this,h,t,n,c,d,u,A,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=p,M=p+1,v=p+2;s=ea(this,a,t,n,c,d,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Hf(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Zr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,Jr);const d=Hf(i,t,e,n,Zr,Kr,Jr,Wl);if(d){const u=new R;Tn.getBarycoord(Wl,Zr,Kr,Jr,u),s&&(d.uv=Tn.getInterpolatedAttribute(s,o,l,c,u,new Xt)),r&&(d.uv1=Tn.getInterpolatedAttribute(r,o,l,c,u,new Xt)),a&&(d.normal=Tn.getInterpolatedAttribute(a,o,l,c,u,new R),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};Tn.getNormal(Zr,Kr,Jr,f.normal),d.face=f,d.barycoord=u}return d}class Fe extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(u,2));function g(_,p,h,y,M,v,L,A,T,C,b){const S=v/T,P=L/C,I=v/2,O=L/2,W=A/2,q=T+1,X=C+1;let Q=0,G=0;const it=new R;for(let dt=0;dt<X;dt++){const wt=dt*P-O;for(let et=0;et<q;et++){const _t=et*S-I;it[_]=_t*y,it[p]=wt*M,it[h]=W,c.push(it.x,it.y,it.z),it[_]=0,it[p]=0,it[h]=A>0?1:-1,d.push(it.x,it.y,it.z),u.push(et/T),u.push(1-dt/C),Q+=1}}for(let dt=0;dt<C;dt++)for(let wt=0;wt<T;wt++){const et=f+wt+q*dt,_t=f+wt+q*(dt+1),H=f+(wt+1)+q*(dt+1),j=f+(wt+1)+q*dt;l.push(et,_t,j),l.push(_t,H,j),G+=6}o.addGroup(m,G,b),m+=G,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=Vs(i[e]);for(const s in n)t[s]=n[s]}return t}function Vf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Wf={clone:Vs,merge:nn};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mu extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new R,Xl=new Xt,$l=new Xt;class ln extends Mu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Xl,$l),e.subVectors($l,Xl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bs=-90,ws=1;class qf extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(bs,ws,t,e);s.layers=this.layers,this.add(s);const r=new ln(bs,ws,t,e);r.layers=this.layers,this.add(r);const a=new ln(bs,ws,t,e);a.layers=this.layers,this.add(a);const o=new ln(bs,ws,t,e);o.layers=this.layers,this.add(o);const l=new ln(bs,ws,t,e);l.layers=this.layers,this.add(l);const c=new ln(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xu extends tn{constructor(t,e,n,s,r,a,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Yf extends ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Ii});r.uniforms.tEquirect.value=e;const a=new K(s,r),o=e.minFilter;return e.minFilter===es&&(e.minFilter=jn),new qf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const To=new R,jf=new R,Zf=new Jt;class ji{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=To.subVectors(n,e).cross(jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zf.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new ls,na=new R;class nl{constructor(t=new ji,e=new ji,n=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],u=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],h=s[12],y=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,p-m,v-h).normalize(),n[1].setComponents(l+r,f+c,p+m,v+h).normalize(),n[2].setComponents(l+a,f+d,p+g,v+y).normalize(),n[3].setComponents(l-a,f-d,p-g,v-y).normalize(),n[4].setComponents(l-o,f-u,p-_,v-M).normalize(),e===di)n[5].setComponents(l+o,f+u,p+_,v+M).normalize();else if(e===La)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kf(i){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class cn extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=t/o,f=e/l,m=[],g=[],_=[],p=[];for(let h=0;h<d;h++){const y=h*f-a;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(M/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let y=0;y<o;y++){const M=y+c*h,v=y+c*(h+1),L=y+1+c*(h+1),A=y+1+c*h;m.push(M,v,A),m.push(v,L,A)}this.setIndex(m),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,S0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,w0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 color;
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
}`,R0=`uniform float rotation;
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
}`,P0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Jf,alphahash_pars_fragment:Qf,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:cp,beginnormal_vertex:lp,bsdfs:dp,iridescence_fragment:up,bumpmap_pars_fragment:hp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:Mp,color_vertex:xp,common:yp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Cp,colorspace_pars_fragment:Rp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:zp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:kp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:$p,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:jp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Kp,lights_fragment_maps:Jp,lights_fragment_end:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:dm,morphcolor_vertex:um,morphnormal_vertex:hm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:vm,normal_vertex:Mm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:Nm,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:$m,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:jm,worldpos_vertex:Zm,background_vert:Km,background_frag:Jm,backgroundCube_vert:Qm,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distanceRGBA_vert:r0,distanceRGBA_frag:a0,equirect_vert:o0,equirect_frag:c0,linedashed_vert:l0,linedashed_frag:d0,meshbasic_vert:u0,meshbasic_frag:h0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:v0,meshphong_vert:M0,meshphong_frag:x0,meshphysical_vert:y0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:E0,points_frag:T0,shadow_vert:A0,shadow_frag:C0,sprite_vert:R0,sprite_frag:P0},lt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Yn={basic:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:nn([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:nn([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:nn([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:nn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:nn([lt.points,lt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:nn([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:nn([lt.common,lt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:nn([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:nn([lt.sprite,lt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:nn([lt.common,lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:nn([lt.lights,lt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Yn.physical={uniforms:nn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ia={r:0,b:0,g:0},qi=new Rn,L0=new le;function I0(i,t,e,n,s,r,a){const o=new Wt(0);let l=r===!0?0:1,c,d,u=null,f=0,m=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function _(y){let M=!1;const v=g(y);v===null?h(o,l):v&&v.isColor&&(h(v,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===Ga)?(d===void 0&&(d=new K(new Fe(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Vs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(qi)),d.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,(u!==v||f!==v.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=v,f=v.version,m=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new K(new cn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Vs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,M){y.getRGB(ia,vu(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(o,l)},render:_,addToRenderList:p}}function D0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(S,P,I,O,W){let q=!1;const X=u(O,I,P);r!==X&&(r=X,c(r.object)),q=m(S,O,I,W),q&&g(S,O,I,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(S,P,I,O),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function u(S,P,I){const O=I.wireframe===!0;let W=n[S.id];W===void 0&&(W={},n[S.id]=W);let q=W[P.id];q===void 0&&(q={},W[P.id]=q);let X=q[O];return X===void 0&&(X=f(l()),q[O]=X),X}function f(S){const P=[],I=[],O=[];for(let W=0;W<e;W++)P[W]=0,I[W]=0,O[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:O,object:S,attributes:{},index:null}}function m(S,P,I,O){const W=r.attributes,q=P.attributes;let X=0;const Q=I.getAttributes();for(const G in Q)if(Q[G].location>=0){const dt=W[G];let wt=q[G];if(wt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function g(S,P,I,O){const W={},q=P.attributes;let X=0;const Q=I.getAttributes();for(const G in Q)if(Q[G].location>=0){let dt=q[G];dt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));const wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),W[G]=wt,X++}r.attributes=W,r.attributesNum=X,r.index=O}function _(){const S=r.newAttributes;for(let P=0,I=S.length;P<I;P++)S[P]=0}function p(S){h(S,0)}function h(S,P){const I=r.newAttributes,O=r.enabledAttributes,W=r.attributeDivisors;I[S]=1,O[S]===0&&(i.enableVertexAttribArray(S),O[S]=1),W[S]!==P&&(i.vertexAttribDivisor(S,P),W[S]=P)}function y(){const S=r.newAttributes,P=r.enabledAttributes;for(let I=0,O=P.length;I<O;I++)P[I]!==S[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function M(S,P,I,O,W,q,X){X===!0?i.vertexAttribIPointer(S,P,I,W,q):i.vertexAttribPointer(S,P,I,O,W,q)}function v(S,P,I,O){_();const W=O.attributes,q=I.getAttributes(),X=P.defaultAttributeValues;for(const Q in q){const G=q[Q];if(G.location>=0){let it=W[Q];if(it===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const dt=it.normalized,wt=it.itemSize,et=t.get(it);if(et===void 0)continue;const _t=et.buffer,H=et.type,j=et.bytesPerElement,tt=H===i.INT||H===i.UNSIGNED_INT||it.gpuType===$c;if(it.isInterleavedBufferAttribute){const ot=it.data,St=ot.stride,Dt=it.offset;if(ot.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)h(G.location+Gt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)p(G.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Gt=0;Gt<G.locationSize;Gt++)M(G.location+Gt,wt/G.locationSize,H,dt,St*j,(Dt+wt/G.locationSize*Gt)*j,tt)}else{if(it.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)h(G.location+ot,it.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let ot=0;ot<G.locationSize;ot++)M(G.location+ot,wt/G.locationSize,H,dt,wt*j,wt/G.locationSize*ot*j,tt)}}else if(X!==void 0){const dt=X[Q];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(G.location,dt);break;case 3:i.vertexAttrib3fv(G.location,dt);break;case 4:i.vertexAttrib4fv(G.location,dt);break;default:i.vertexAttrib1fv(G.location,dt)}}}}y()}function L(){C();for(const S in n){const P=n[S];for(const I in P){const O=P[I];for(const W in O)d(O[W].object),delete O[W];delete P[I]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const I in P){const O=P[I];for(const W in O)d(O[W].object),delete O[W];delete P[I]}delete n[S.id]}function T(S){for(const P in n){const I=n[P];if(I[S.id]===void 0)continue;const O=I[S.id];for(const W in O)d(O[W].object),delete O[W];delete I[S.id]}}function C(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function U0(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function a(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function o(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=d[g];e.update(m,n,1)}function l(c,d,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],d[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function N0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==vi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Zn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:A}}function F0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ji,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=d(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{const y=r?0:n,M=y*4;let v=h.clippingState||null;l.value=v,v=d(g,f,M,m);for(let L=0;L!==M;++L)v[L]=e[L];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,f,m,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=m+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let M=0,v=m;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function O0(i){let t=new WeakMap;function e(a,o){return o===nc?a.mapping=zs:o===ic&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===nc||o===ic)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Yf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Su extends Mu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ls=4,ql=[.125,.215,.35,.446,.526,.582],Ji=20,Ao=new Su,Yl=new Wt;let Co=null,Ro=0,Po=0,Lo=!1;const Zi=(1+Math.sqrt(5))/2,Es=1/Zi,jl=[new R(-Zi,Es,0),new R(Zi,Es,0),new R(-Es,0,Zi),new R(Es,0,Zi),new R(0,Zi,-Es),new R(0,Zi,Es),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Zl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ql(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Lo,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:Lr,format:Bn,colorSpace:js,depthBuffer:!1},s=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=B0(r,t,e)}return s}_compileMaterial(t){const e=new K(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,s){const o=new ln(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Yl),d.toneMapping=Di,d.autoClear=!1;const m=new ze({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new K(new Fe,m);let _=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,_=!0):(m.color.copy(Yl),_=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):y===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const M=this._cubeSize;sa(s,y*M,h>2?M:0,M,M),d.setRenderTarget(s),_&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ql()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new K(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jl[(s-r-1)%jl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new K(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ji-1),_=r/g,p=isFinite(r)?1+Math.floor(d*_):Ji;p>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ji}`);const h=[];let y=0;for(let T=0;T<Ji;++T){const C=T/_,b=Math.exp(-C*C/2);h.push(b),T===0?y+=b:T<p&&(y+=2*b)}for(let T=0;T<h.length;T++)h[T]=h[T]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[s],L=3*v*(s>M-Ls?s-M+Ls:0),A=4*(this._cubeSize-v);sa(e,L,A,3*v,2*v),l.setRenderTarget(e),l.render(u,Ao)}}function z0(i){const t=[],e=[],n=[];let s=i;const r=i-Ls+1+ql.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ls?l=ql[a-i+Ls-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,u=1+c,f=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,g=6,_=3,p=2,h=1,y=new Float32Array(_*g*m),M=new Float32Array(p*g*m),v=new Float32Array(h*g*m);for(let A=0;A<m;A++){const T=A%3*2/3-1,C=A>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(b,_*g*A),M.set(f,p*g*A);const S=[A,A,A,A,A,A];v.set(S,h*g*A)}const L=new Pe;L.setAttribute("position",new Le(y,_)),L.setAttribute("uv",new Le(M,p)),L.setAttribute("faceIndex",new Le(v,h)),t.push(L),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(i,t,e){const n=new ss(i,t,e);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function B0(i,t,e){const n=new Float32Array(Ji),s=new R(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Jl(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Ql(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function k0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===nc||l===ic,d=l===zs||l===Bs;if(c||d){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Zl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return c&&m&&m.height>0||d&&m&&s(m)?(e===null&&(e=new Zl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function G0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H0(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,h=_.length;p<h;p++)t.remove(_[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const _=m[g];for(let p=0,h=_.length;p<h;p++)t.update(_[p],i.ARRAY_BUFFER)}}function c(u){const f=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let M=0,v=y.length;M<v;M+=3){const L=y[M+0],A=y[M+1],T=y[M+2];f.push(L,A,A,T,T,L)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const L=M+0,A=M+1,T=M+2;f.push(L,A,A,T,T,L)}}else return;const p=new(uu(f)?_u:gu)(f,1);p.version=_;const h=r.get(u);h&&t.remove(h),r.set(u,p)}function d(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function V0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),e.update(m,n,g))}function d(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];e.update(p,n,1)}function u(f,m,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let h=0;for(let y=0;y<g;y++)h+=m[y]*_[y];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function W0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X0(i,t,e){const n=new WeakMap,s=new xe;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var m=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let L=o.attributes.position.count*v,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const T=new Float32Array(L*A*4*u),C=new fu(T,L,A,u);C.type=Zn,C.needsUpdate=!0;const b=v*4;for(let P=0;P<u;P++){const I=h[P],O=y[P],W=M[P],q=L*A*4*P;for(let X=0;X<I.count;X++){const Q=X*b;g===!0&&(s.fromBufferAttribute(I,X),T[q+Q+0]=s.x,T[q+Q+1]=s.y,T[q+Q+2]=s.z,T[q+Q+3]=0),_===!0&&(s.fromBufferAttribute(O,X),T[q+Q+4]=s.x,T[q+Q+5]=s.y,T[q+Q+6]=s.z,T[q+Q+7]=0),p===!0&&(s.fromBufferAttribute(W,X),T[q+Q+8]=s.x,T[q+Q+9]=s.y,T[q+Q+10]=s.z,T[q+Q+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Xt(L,A)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class bu extends tn{constructor(t,e,n,s,r,a,o,l,c,d=Ns){if(d!==Ns&&d!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ns&&(n=is),n===void 0&&d===Gs&&(n=ks),super(null,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const wu=new tn,td=new bu(1,1),Eu=new fu,Tu=new If,Au=new xu,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function K0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Ge(e,n)}}function J0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Ge(e,n)}}function Q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Ge(e,n)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function sg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=du,r=td):r=wu,e.setTexture2D(t||r,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function hg(i){switch(i){case 5126:return q0;case 35664:return Y0;case 35665:return j0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return ug}}function fg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function _g(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vg(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mg(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function Tg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Cg(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||wu,r[a])}function Rg(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tu,r[a])}function Pg(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Au,r[a])}function Lg(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Eu,r[a])}function Ig(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return Mg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}}class Ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function Fg(i,t,e){const n=i.name,s=n.length;for(Io.lastIndex=0;;){const r=Io.exec(n),a=Io.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new Dg(o,i,t):new Ug(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ng(o),ad(e,u)),e=u}}}class Ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Fg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function od(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Og=37297;let zg=0;function Bg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cd=new Jt;function kg(i){ce._getMatrix(cd,ce.workingColorSpace,i);const t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bg(i.getShaderSource(t),a)}else return s}function Gg(i,t){const e=kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hg(i,t){let e;switch(t){case Vh:e="Linear";break;case Wh:e="Reinhard";break;case Xh:e="Cineon";break;case $h:e="ACESFilmic";break;case Yh:e="AgX";break;case jh:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new R;function Vg(){ce.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Xg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function vr(i){return i!==""}function dd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(qg,jg)}const Yg=new Map;function jg(i,t){let e=te[t];if(e===void 0){const n=Yg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(Zg,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Jg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function t_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function e_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function n_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function i_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Jg(e),c=Qg(e),d=t_(e),u=e_(e),f=n_(e),m=Wg(e),g=Xg(r),_=s.createProgram();let p,h,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vr).join(`
`),h.length>0&&(h+=`
`)):(p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),h=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?te.tonemapping_pars_fragment:"",e.toneMapping!==Di?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),a=Ic(a),a=dd(a,e),a=ud(a,e),o=Ic(o),o=dd(o,e),o=ud(o,e),a=hd(a),o=hd(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=y+p+a,v=y+h+o,L=od(s,s.VERTEX_SHADER,M),A=od(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(A).trim();let q=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{const Q=ld(s,L,"vertex"),G=ld(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Q+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||W==="")&&(X=!1);X&&(P.diagnostics={runnable:q,programLog:I,vertexShader:{log:O,prefix:p},fragmentShader:{log:W,prefix:h}})}s.deleteShader(L),s.deleteShader(A),C=new Ea(s,_),b=$g(s,_)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Og)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}let s_=0;class r_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a_(t),e.set(t,n)),n}}class a_{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}}function o_(i,t,e,n,s,r,a){const o=new pu,l=new r_,c=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,P,I,O){const W=I.fog,q=O.geometry,X=b.isMeshStandardMaterial?I.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),G=Q&&Q.mapping===Ga?Q.image.height:null,it=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,wt=dt!==void 0?dt.length:0;let et=0;q.morphAttributes.position!==void 0&&(et=1),q.morphAttributes.normal!==void 0&&(et=2),q.morphAttributes.color!==void 0&&(et=3);let _t,H,j,tt;if(it){const at=Yn[it];_t=at.vertexShader,H=at.fragmentShader}else _t=b.vertexShader,H=b.fragmentShader,l.update(b),j=l.getVertexShaderID(b),tt=l.getFragmentShaderID(b);const ot=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,Gt=O.isBatchedMesh===!0,de=!!b.map,qt=!!b.matcap,Se=!!Q,U=!!b.aoMap,Ie=!!b.lightMap,Qt=!!b.bumpMap,Yt=!!b.normalMap,It=!!b.displacementMap,se=!!b.emissiveMap,Pt=!!b.metalnessMap,E=!!b.roughnessMap,x=b.anisotropy>0,z=b.clearcoat>0,V=b.dispersion>0,Y=b.iridescence>0,Z=b.sheen>0,Et=b.transmission>0,ft=x&&!!b.anisotropyMap,vt=z&&!!b.clearcoatMap,ee=z&&!!b.clearcoatNormalMap,st=z&&!!b.clearcoatRoughnessMap,Mt=Y&&!!b.iridescenceMap,Nt=Y&&!!b.iridescenceThicknessMap,Bt=Z&&!!b.sheenColorMap,xt=Z&&!!b.sheenRoughnessMap,ie=!!b.specularMap,jt=!!b.specularColorMap,_e=!!b.specularIntensityMap,D=Et&&!!b.transmissionMap,ut=Et&&!!b.thicknessMap,$=!!b.gradientMap,J=!!b.alphaMap,pt=b.alphaTest>0,ht=!!b.alphaHash,Zt=!!b.extensions;let Re=Di;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Re=i.toneMapping);const nt={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:_t,fragmentShader:H,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:tt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Gt,batchingColor:Gt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:js,alphaToCoverage:!!b.alphaToCoverage,map:de,matcap:qt,envMap:Se,envMapMode:Se&&Q.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:Ie,bumpMap:Qt,normalMap:Yt,displacementMap:f&&It,emissiveMap:se,normalMapObjectSpace:Yt&&b.normalMapType===Qh,normalMapTangentSpace:Yt&&b.normalMapType===Qc,metalnessMap:Pt,roughnessMap:E,anisotropy:x,anisotropyMap:ft,clearcoat:z,clearcoatMap:vt,clearcoatNormalMap:ee,clearcoatRoughnessMap:st,dispersion:V,iridescence:Y,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:Z,sheenColorMap:Bt,sheenRoughnessMap:xt,specularMap:ie,specularColorMap:jt,specularIntensityMap:_e,transmission:Et,transmissionMap:D,thicknessMap:ut,gradientMap:$,opaque:b.transparent===!1&&b.blending===Us&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:pt,alphaHash:ht,combine:b.combine,mapUv:de&&_(b.map.channel),aoMapUv:U&&_(b.aoMap.channel),lightMapUv:Ie&&_(b.lightMap.channel),bumpMapUv:Qt&&_(b.bumpMap.channel),normalMapUv:Yt&&_(b.normalMap.channel),displacementMapUv:It&&_(b.displacementMap.channel),emissiveMapUv:se&&_(b.emissiveMap.channel),metalnessMapUv:Pt&&_(b.metalnessMap.channel),roughnessMapUv:E&&_(b.roughnessMap.channel),anisotropyMapUv:ft&&_(b.anisotropyMap.channel),clearcoatMapUv:vt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(b.sheenRoughnessMap.channel),specularMapUv:ie&&_(b.specularMap.channel),specularColorMapUv:jt&&_(b.specularColorMap.channel),specularIntensityMapUv:_e&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:ut&&_(b.thicknessMap.channel),alphaMapUv:J&&_(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Yt||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(de||J),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:de&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===Me,decodeVideoTextureEmissive:se&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===Me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===On,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function h(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const S=g[b.type];let P;if(S){const I=Yn[S];P=Wf.clone(I.uniforms)}else P=b.uniforms;return P}function L(b,S){let P;for(let I=0,O=d.length;I<O;I++){const W=d[I];if(W.cacheKey===S){P=W,++P.usedTimes;break}}return P===void 0&&(P=new i_(i,S,b,r),d.push(P)),P}function A(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:v,acquireProgram:L,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:C}}function c_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,m,g,_,p){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=p),t++,h}function o(u,f,m,g,_,p){const h=a(u,f,m,g,_,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(u,f,m,g,_,p){const h=a(u,f,m,g,_,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(u,f){e.length>1&&e.sort(u||l_),n.length>1&&n.sort(f||pd),s.length>1&&s.sort(f||pd)}function d(){for(let u=t,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function d_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function u_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Wt};break;case"SpotLight":e={position:new R,direction:new R,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function h_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f_=0;function p_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m_(i){const t=new u_,e=h_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,r=new le,a=new le;function o(c){let d=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,y=0,M=0,v=0,L=0,A=0,T=0;c.sort(p_);for(let b=0,S=c.length;b<S;b++){const P=c[b],I=P.color,O=P.intensity,W=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=I.r*O,u+=I.g*O,f+=I.b*O;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],O);T++}else if(P.isDirectionalLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Q=P.shadow,G=e.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=P.shadow.matrix,y++}n.directional[m]=X,m++}else if(P.isSpotLight){const X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(I).multiplyScalar(O),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[_]=X;const Q=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,Q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[_]=Q.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,v++}_++}else if(P.isRectAreaLight){const X=t.get(P);X.color.copy(I).multiplyScalar(O),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=X,p++}else if(P.isPointLight){const X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const Q=P.shadow,G=e.get(P);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=X,g++}else if(P.isHemisphereLight){const X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(O),X.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[h]=X,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==h||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==L||C.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=h,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=L,C.numLightProbes=T,n.version=f_++)}function l(c,d){let u=0,f=0,m=0,g=0,_=0;const p=d.matrixWorldInverse;for(let h=0,y=c.length;h<y;h++){const M=c[h];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(M.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function gd(i){const t=new m_(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function a(d){n.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function g_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new gd(i),t.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class __ extends yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class v_ extends yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function y_(i,t,e){let n=new nl;const s=new Xt,r=new Xt,a=new xe,o=new __({depthPacking:Jh}),l=new v_,c={},d=e.maxTextureSize,u={[zi]:Be,[Be]:zi,[On]:On},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:M_,fragmentShader:x_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new K(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qd;let h=this.type;this.render=function(A,T,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ii),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const O=h!==li&&this.type===li,W=h===li&&this.type!==li;for(let q=0,X=A.length;q<X;q++){const Q=A[q],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||O===!0||W===!0){const wt=this.type!==li?{minFilter:vn,magFilter:vn}:{};G.map!==null&&G.map.dispose(),G.map=new ss(s.x,s.y,wt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const dt=G.getViewportCount();for(let wt=0;wt<dt;wt++){const et=G.getViewport(wt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),I.viewport(a),G.updateMatrices(Q,wt),n=G.getFrustum(),v(T,C,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===li&&y(G,C),G.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(b,S,P)};function y(A,T){const C=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ss(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,C,m,_,null)}function M(A,T,C,b){let S=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const I=S.uuid,O=T.uuid;let W=c[I];W===void 0&&(W={},c[I]=W);let q=W[O];q===void 0&&(q=S.clone(),W[O]=q,T.addEventListener("dispose",L)),S=q}if(S.visible=T.visible,S.wireframe=T.wireframe,b===li?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=C}return S}function v(A,T,C,b,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===li)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const O=t.update(A),W=A.material;if(Array.isArray(W)){const q=O.groups;for(let X=0,Q=q.length;X<Q;X++){const G=q[X],it=W[G.materialIndex];if(it&&it.visible){const dt=M(A,it,b,S);A.onBeforeShadow(i,A,T,C,O,dt,G),i.renderBufferDirect(C,null,O,dt,A,G),A.onAfterShadow(i,A,T,C,O,dt,G)}}}else if(W.visible){const q=M(A,W,b,S);A.onBeforeShadow(i,A,T,C,O,q,null),i.renderBufferDirect(C,null,O,q,A,null),A.onAfterShadow(i,A,T,C,O,q,null)}}const I=A.children;for(let O=0,W=I.length;O<W;O++)v(I[O],T,C,b,S)}function L(A){A.target.removeEventListener("dispose",L);for(const C in c){const b=c[C],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const S_={[jo]:Zo,[Ko]:tc,[Jo]:ec,[Os]:Qo,[Zo]:jo,[tc]:Ko,[ec]:Jo,[Qo]:Os};function b_(i,t){function e(){let D=!1;const ut=new xe;let $=null;const J=new xe(0,0,0,0);return{setMask:function(pt){$!==pt&&!D&&(i.colorMask(pt,pt,pt,pt),$=pt)},setLocked:function(pt){D=pt},setClear:function(pt,ht,Zt,Re,nt){nt===!0&&(pt*=Re,ht*=Re,Zt*=Re),ut.set(pt,ht,Zt,Re),J.equals(ut)===!1&&(i.clearColor(pt,ht,Zt,Re),J.copy(ut))},reset:function(){D=!1,$=null,J.set(-1,0,0,0)}}}function n(){let D=!1,ut=!1,$=null,J=null,pt=null;return{setReversed:function(ht){if(ut!==ht){const Zt=t.get("EXT_clip_control");ut?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const Re=pt;pt=null,this.setClear(Re)}ut=ht},getReversed:function(){return ut},setTest:function(ht){ht?ot(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(ht){$!==ht&&!D&&(i.depthMask(ht),$=ht)},setFunc:function(ht){if(ut&&(ht=S_[ht]),J!==ht){switch(ht){case jo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Ko:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Qo:i.depthFunc(i.GEQUAL);break;case tc:i.depthFunc(i.GREATER);break;case ec:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ht}},setLocked:function(ht){D=ht},setClear:function(ht){pt!==ht&&(ut&&(ht=1-ht),i.clearDepth(ht),pt=ht)},reset:function(){D=!1,$=null,J=null,pt=null,ut=!1}}}function s(){let D=!1,ut=null,$=null,J=null,pt=null,ht=null,Zt=null,Re=null,nt=null;return{setTest:function(at){D||(at?ot(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(at){ut!==at&&!D&&(i.stencilMask(at),ut=at)},setFunc:function(at,mt,Vt){($!==at||J!==mt||pt!==Vt)&&(i.stencilFunc(at,mt,Vt),$=at,J=mt,pt=Vt)},setOp:function(at,mt,Vt){(ht!==at||Zt!==mt||Re!==Vt)&&(i.stencilOp(at,mt,Vt),ht=at,Zt=mt,Re=Vt)},setLocked:function(at){D=at},setClear:function(at){nt!==at&&(i.clearStencil(at),nt=at)},reset:function(){D=!1,ut=null,$=null,J=null,pt=null,ht=null,Zt=null,Re=null,nt=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,M=null,v=null,L=null,A=null,T=new Wt(0,0,0),C=0,b=!1,S=null,P=null,I=null,O=null,W=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=Q>=2);let it=null,dt={};const wt=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),_t=new xe().fromArray(wt),H=new xe().fromArray(et);function j(D,ut,$,J){const pt=new Uint8Array(4),ht=i.createTexture();i.bindTexture(D,ht),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<$;Zt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ut+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ht}const tt={};tt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(Os),Qt(!1),Yt(yl),ot(i.CULL_FACE),U(Ii);function ot(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function St(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function Dt(D,ut){return u[D]!==ut?(i.bindFramebuffer(D,ut),u[D]=ut,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Gt(D,ut){let $=m,J=!1;if(D){$=f.get(ut),$===void 0&&($=[],f.set(ut,$));const pt=D.textures;if($.length!==pt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Zt=pt.length;ht<Zt;ht++)$[ht]=i.COLOR_ATTACHMENT0+ht;$.length=pt.length,J=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,J=!0);J&&i.drawBuffers($)}function de(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const qt={[Ki]:i.FUNC_ADD,[wh]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};qt[Th]=i.MIN,qt[Ah]=i.MAX;const Se={[Ch]:i.ZERO,[Rh]:i.ONE,[Ph]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Dh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[zh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(D,ut,$,J,pt,ht,Zt,Re,nt,at){if(D===Ii){_===!0&&(St(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),D!==bh){if(D!==p||at!==b){if((h!==Ki||v!==Ki)&&(i.blendEquation(i.FUNC_ADD),h=Ki,v=Ki),at)switch(D){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,L=null,A=null,T.set(0,0,0),C=0,p=D,b=at}return}pt=pt||ut,ht=ht||$,Zt=Zt||J,(ut!==h||pt!==v)&&(i.blendEquationSeparate(qt[ut],qt[pt]),h=ut,v=pt),($!==y||J!==M||ht!==L||Zt!==A)&&(i.blendFuncSeparate(Se[$],Se[J],Se[ht],Se[Zt]),y=$,M=J,L=ht,A=Zt),(Re.equals(T)===!1||nt!==C)&&(i.blendColor(Re.r,Re.g,Re.b,nt),T.copy(Re),C=nt),p=D,b=!1}function Ie(D,ut){D.side===On?St(i.CULL_FACE):ot(i.CULL_FACE);let $=D.side===Be;ut&&($=!$),Qt($),D.blending===Us&&D.transparent===!1?U(Ii):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Yt(D){D!==xh?(ot(i.CULL_FACE),D!==P&&(D===yl?i.cullFace(i.BACK):D===yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),P=D}function It(D){D!==I&&(X&&i.lineWidth(D),I=D)}function se(D,ut,$){D?(ot(i.POLYGON_OFFSET_FILL),(O!==ut||W!==$)&&(i.polygonOffset(ut,$),O=ut,W=$)):St(i.POLYGON_OFFSET_FILL)}function Pt(D){D?ot(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function E(D){D===void 0&&(D=i.TEXTURE0+q-1),it!==D&&(i.activeTexture(D),it=D)}function x(D,ut,$){$===void 0&&(it===null?$=i.TEXTURE0+q-1:$=it);let J=dt[$];J===void 0&&(J={type:void 0,texture:void 0},dt[$]=J),(J.type!==D||J.texture!==ut)&&(it!==$&&(i.activeTexture($),it=$),i.bindTexture(D,ut||tt[D]),J.type=D,J.texture=ut)}function z(){const D=dt[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(D){_t.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),_t.copy(D))}function xt(D){H.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),H.copy(D))}function ie(D,ut){let $=c.get(ut);$===void 0&&($=new WeakMap,c.set(ut,$));let J=$.get(D);J===void 0&&(J=i.getUniformBlockIndex(ut,D.name),$.set(D,J))}function jt(D,ut){const J=c.get(ut).get(D);l.get(ut)!==J&&(i.uniformBlockBinding(ut,J,D.__bindingPointIndex),l.set(ut,J))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},it=null,dt={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,M=null,v=null,L=null,A=null,T=new Wt(0,0,0),C=0,b=!1,S=null,P=null,I=null,O=null,W=null,_t.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:St,bindFramebuffer:Dt,drawBuffers:Gt,useProgram:de,setBlending:U,setMaterial:Ie,setFlipSided:Qt,setCullFace:Yt,setLineWidth:It,setPolygonOffset:se,setScissorTest:Pt,activeTexture:E,bindTexture:x,unbindTexture:z,compressedTexImage2D:V,compressedTexImage3D:Y,texImage2D:Mt,texImage3D:Nt,updateUBOMapping:ie,uniformBlockBinding:jt,texStorage2D:ee,texStorage3D:st,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ft,compressedTexSubImage3D:vt,scissor:Bt,viewport:xt,reset:_e}}function _d(i,t,e,n){const s=w_(n);switch(e){case su:return i*t;case au:return i*t;case ou:return i*t*2;case jc:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case cu:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(t,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case lc:case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lu:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rc:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w_(i){switch(i){case vi:case eu:return{byteLength:1,components:1};case br:case nu:case Lr:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case is:case $c:case Zn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,d=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return m?new OffscreenCanvas(E,x):Ia("canvas")}function _(E,x,z){let V=1;const Y=Pt(E);if((Y.width>z||Y.height>z)&&(V=z/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Z=Math.floor(V*Y.width),Et=Math.floor(V*Y.height);u===void 0&&(u=g(Z,Et));const ft=x?g(Z,Et):u;return ft.width=Z,ft.height=Et,ft.getContext("2d").drawImage(E,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+Z+"x"+Et+")."),ft}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),E;return E}function p(E){return E.generateMipmaps}function h(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,x,z,V,Y=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Z=x;if(x===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),x===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),x===i.RGBA){const Et=Y?Ha:ce.getTransfer(V);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=Et===Me?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(E,x){let z;return E?x===null||x===is||x===ks?z=i.DEPTH24_STENCIL8:x===Zn?z=i.DEPTH32F_STENCIL8:x===br&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===is||x===ks?z=i.DEPTH_COMPONENT24:x===Zn?z=i.DEPTH_COMPONENT32F:x===br&&(z=i.DEPTH_COMPONENT16),z}function L(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==vn&&E.minFilter!==jn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){const x=E.target;x.removeEventListener("dispose",A),C(x),x.isVideoTexture&&d.delete(x)}function T(E){const x=E.target;x.removeEventListener("dispose",T),S(x)}function C(E){const x=n.get(E);if(x.__webglInit===void 0)return;const z=E.source,V=f.get(z);if(V){const Y=V[x.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(E),Object.keys(V).length===0&&f.delete(z)}n.remove(E)}function b(E){const x=n.get(E);i.deleteTexture(x.__webglTexture);const z=E.source,V=f.get(z);delete V[x.__cacheKey],a.memory.textures--}function S(E){const x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let Y=0;Y<x.__webglFramebuffer[V].length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[V][Y]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=E.textures;for(let V=0,Y=z.length;V<Y;V++){const Z=n.get(z[V]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[V])}n.remove(E)}let P=0;function I(){P=0}function O(){const E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function W(E){const x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){const z=n.get(E);if(E.isVideoTexture&&It(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){const V=E.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(z,E,x);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function X(E,x){const z=n.get(E);if(E.version>0&&z.__version!==E.version){H(z,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Q(E,x){const z=n.get(E);if(E.version>0&&z.__version!==E.version){H(z,E,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function G(E,x){const z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const it={[_i]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},dt={[vn]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[ro]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},wt={[tf]:i.NEVER,[of]:i.ALWAYS,[ef]:i.LESS,[du]:i.LEQUAL,[nf]:i.EQUAL,[af]:i.GEQUAL,[sf]:i.GREATER,[rf]:i.NOTEQUAL};function et(E,x){if(x.type===Zn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===jn||x.magFilter===ro||x.magFilter===Br||x.magFilter===es||x.minFilter===jn||x.minFilter===ro||x.minFilter===Br||x.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,it[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,it[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,it[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,dt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,dt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,wt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===vn||x.minFilter!==Br&&x.minFilter!==es||x.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function _t(E,x){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));const V=x.source;let Y=f.get(V);Y===void 0&&(Y={},f.set(V,Y));const Z=W(x);if(Z!==E.__cacheKey){Y[Z]===void 0&&(Y[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Y[Z].usedTimes++;const Et=Y[E.__cacheKey];Et!==void 0&&(Y[E.__cacheKey].usedTimes--,Et.usedTimes===0&&b(x)),E.__cacheKey=Z,E.__webglTexture=Y[Z].texture}return z}function H(E,x,z){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);const Y=_t(E,x),Z=x.source;e.bindTexture(V,E.__webglTexture,i.TEXTURE0+z);const Et=n.get(Z);if(Z.version!==Et.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const ft=ce.getPrimaries(ce.workingColorSpace),vt=x.colorSpace===Li?null:ce.getPrimaries(x.colorSpace),ee=x.colorSpace===Li||ft===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let st=_(x.image,!1,s.maxTextureSize);st=se(x,st);const Mt=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type);let Bt=M(x.internalFormat,Mt,Nt,x.colorSpace,x.isVideoTexture);et(V,x);let xt;const ie=x.mipmaps,jt=x.isVideoTexture!==!0,_e=Et.__version===void 0||Y===!0,D=Z.dataReady,ut=L(x,st);if(x.isDepthTexture)Bt=v(x.format===Gs,x.type),_e&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Bt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,Mt,Nt,null));else if(x.isDataTexture)if(ie.length>0){jt&&_e&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,ie[0].width,ie[0].height);for(let $=0,J=ie.length;$<J;$++)xt=ie[$],jt?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,Mt,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,$,Bt,xt.width,xt.height,0,Mt,Nt,xt.data);x.generateMipmaps=!1}else jt?(_e&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,st.width,st.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,Mt,Nt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,Mt,Nt,st.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){jt&&_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Bt,ie[0].width,ie[0].height,st.depth);for(let $=0,J=ie.length;$<J;$++)if(xt=ie[$],x.format!==Bn)if(Mt!==null)if(jt){if(D)if(x.layerUpdates.size>0){const pt=_d(xt.width,xt.height,x.format,x.type);for(const ht of x.layerUpdates){const Zt=xt.data.subarray(ht*pt/xt.data.BYTES_PER_ELEMENT,(ht+1)*pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ht,xt.width,xt.height,1,Mt,Zt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,st.depth,Mt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Bt,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,xt.width,xt.height,st.depth,Mt,Nt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Bt,xt.width,xt.height,st.depth,0,Mt,Nt,xt.data)}else{jt&&_e&&e.texStorage2D(i.TEXTURE_2D,ut,Bt,ie[0].width,ie[0].height);for(let $=0,J=ie.length;$<J;$++)xt=ie[$],x.format!==Bn?Mt!==null?jt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,Mt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,xt.width,xt.height,Mt,Nt,xt.data):e.texImage2D(i.TEXTURE_2D,$,Bt,xt.width,xt.height,0,Mt,Nt,xt.data)}else if(x.isDataArrayTexture)if(jt){if(_e&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Bt,st.width,st.height,st.depth),D)if(x.layerUpdates.size>0){const $=_d(st.width,st.height,x.format,x.type);for(const J of x.layerUpdates){const pt=st.data.subarray(J*$/st.data.BYTES_PER_ELEMENT,(J+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,Mt,Nt,pt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(x.isData3DTexture)jt?(_e&&e.texStorage3D(i.TEXTURE_3D,ut,Bt,st.width,st.height,st.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Mt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,st.width,st.height,st.depth,0,Mt,Nt,st.data);else if(x.isFramebufferTexture){if(_e)if(jt)e.texStorage2D(i.TEXTURE_2D,ut,Bt,st.width,st.height);else{let $=st.width,J=st.height;for(let pt=0;pt<ut;pt++)e.texImage2D(i.TEXTURE_2D,pt,Bt,$,J,0,Mt,Nt,null),$>>=1,J>>=1}}else if(ie.length>0){if(jt&&_e){const $=Pt(ie[0]);e.texStorage2D(i.TEXTURE_2D,ut,Bt,$.width,$.height)}for(let $=0,J=ie.length;$<J;$++)xt=ie[$],jt?D&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Mt,Nt,xt):e.texImage2D(i.TEXTURE_2D,$,Bt,Mt,Nt,xt);x.generateMipmaps=!1}else if(jt){if(_e){const $=Pt(st);e.texStorage2D(i.TEXTURE_2D,ut,Bt,$.width,$.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Mt,Nt,st);p(x)&&h(V),Et.__version=Z.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function j(E,x,z){if(x.image.length!==6)return;const V=_t(E,x),Y=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);const Z=n.get(Y);if(Y.version!==Z.__version||V===!0){e.activeTexture(i.TEXTURE0+z);const Et=ce.getPrimaries(ce.workingColorSpace),ft=x.colorSpace===Li?null:ce.getPrimaries(x.colorSpace),vt=x.colorSpace===Li||Et===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const ee=x.isCompressedTexture||x.image[0].isCompressedTexture,st=x.image[0]&&x.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!ee&&!st?Mt[J]=_(x.image[J],!0,s.maxCubemapSize):Mt[J]=st?x.image[J].image:x.image[J],Mt[J]=se(x,Mt[J]);const Nt=Mt[0],Bt=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),ie=M(x.internalFormat,Bt,xt,x.colorSpace),jt=x.isVideoTexture!==!0,_e=Z.__version===void 0||V===!0,D=Y.dataReady;let ut=L(x,Nt);et(i.TEXTURE_CUBE_MAP,x);let $;if(ee){jt&&_e&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ie,Nt.width,Nt.height);for(let J=0;J<6;J++){$=Mt[J].mipmaps;for(let pt=0;pt<$.length;pt++){const ht=$[pt];x.format!==Bn?Bt!==null?jt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,0,0,ht.width,ht.height,Bt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,ie,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,0,0,ht.width,ht.height,Bt,xt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,ie,ht.width,ht.height,0,Bt,xt,ht.data)}}}else{if($=x.mipmaps,jt&&_e){$.length>0&&ut++;const J=Pt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ie,J.width,J.height)}for(let J=0;J<6;J++)if(st){jt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Bt,xt,Mt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,Mt[J].width,Mt[J].height,0,Bt,xt,Mt[J].data);for(let pt=0;pt<$.length;pt++){const Zt=$[pt].image[J].image;jt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,0,0,Zt.width,Zt.height,Bt,xt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,ie,Zt.width,Zt.height,0,Bt,xt,Zt.data)}}else{jt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Bt,xt,Mt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ie,Bt,xt,Mt[J]);for(let pt=0;pt<$.length;pt++){const ht=$[pt];jt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,0,0,Bt,xt,ht.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,ie,Bt,xt,ht.image[J])}}}p(x)&&h(i.TEXTURE_CUBE_MAP),Z.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function tt(E,x,z,V,Y,Z){const Et=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),vt=M(z.internalFormat,Et,ft,z.colorSpace),ee=n.get(x),st=n.get(z);if(st.__renderTarget=x,!ee.__hasExternalTextures){const Mt=Math.max(1,x.width>>Z),Nt=Math.max(1,x.height>>Z);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,Z,vt,Mt,Nt,x.depth,0,Et,ft,null):e.texImage2D(Y,Z,vt,Mt,Nt,0,Et,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Y,st.__webglTexture,0,Qt(x)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Y,st.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(E,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){const V=x.depthTexture,Y=V&&V.isDepthTexture?V.type:null,Z=v(x.stencilBuffer,Y),Et=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Qt(x);Yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Z,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,E)}else{const V=x.textures;for(let Y=0;Y<V.length;Y++){const Z=V[Y],Et=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),vt=M(Z.internalFormat,Et,ft,Z.colorSpace),ee=Qt(x);z&&Yt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,vt,x.width,x.height):Yt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(x.depthTexture);V.__renderTarget=x,(!V.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const Y=V.__webglTexture,Z=Qt(x);if(x.depthTexture.format===Ns)Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(x.depthTexture.format===Gs)Yt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Dt(E){const x=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){const V=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){const Y=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),x.__depthDisposeCallback=Y}x.__boundDepthTexture=V}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");St(x.__webglFramebuffer,E)}else if(z){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),ot(x.__webglDepthbuffer[V],E,!1);else{const Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ot(x.__webglDepthbuffer,E,!1);else{const V=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(E,x,z){const V=n.get(E);x!==void 0&&tt(V.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Dt(E)}function de(E){const x=E.texture,z=n.get(E),V=n.get(x);E.addEventListener("dispose",T);const Y=E.textures,Z=E.isWebGLCubeRenderTarget===!0,Et=Y.length>1;if(Et||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let vt=0;vt<x.mipmaps.length;vt++)z.__webglFramebuffer[ft][vt]=i.createFramebuffer()}else z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)z.__webglFramebuffer[ft]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ft=0,vt=Y.length;ft<vt;ft++){const ee=n.get(Y[ft]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Yt(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<Y.length;ft++){const vt=Y[ft];z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const ee=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),Mt=M(vt.internalFormat,ee,st,vt.colorSpace,E.isXRRenderTarget===!0),Nt=Qt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(z.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),et(i.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)tt(z.__webglFramebuffer[ft][vt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,vt);else tt(z.__webglFramebuffer[ft],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(x)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ft=0,vt=Y.length;ft<vt;ft++){const ee=Y[ft],st=n.get(ee);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),et(i.TEXTURE_2D,ee),tt(z.__webglFramebuffer,E,ee,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),p(ee)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,V.__webglTexture),et(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)tt(z.__webglFramebuffer[vt],E,x,i.COLOR_ATTACHMENT0,ft,vt);else tt(z.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ft,0);p(x)&&h(ft),e.unbindTexture()}E.depthBuffer&&Dt(E)}function qt(E){const x=E.textures;for(let z=0,V=x.length;z<V;z++){const Y=x[z];if(p(Y)){const Z=y(E),Et=n.get(Y).__webglTexture;e.bindTexture(Z,Et),h(Z),e.unbindTexture()}}}const Se=[],U=[];function Ie(E){if(E.samples>0){if(Yt(E)===!1){const x=E.textures,z=E.width,V=E.height;let Y=i.COLOR_BUFFER_BIT;const Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(E),ft=x.length>1;if(ft)for(let vt=0;vt<x.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let vt=0;vt<x.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);const ee=n.get(x[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,z,V,0,0,z,V,Y,i.NEAREST),l===!0&&(Se.length=0,U.length=0,Se.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Se.push(Z),U.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let vt=0;vt<x.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[vt]);const ee=n.get(x[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Qt(E){return Math.min(s.maxSamples,E.samples)}function Yt(E){const x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function It(E){const x=a.render.frame;d.get(E)!==x&&(d.set(E,x),E.update())}function se(E,x){const z=E.colorSpace,V=E.format,Y=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==js&&z!==Li&&(ce.getTransfer(z)===Me?(V!==Bn||Y!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=de,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Yt}function T_(i,t){function e(n,s=Li){let r;const a=ce.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Bn)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===jc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===cu)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===xa||n===ya||n===Sa||n===ba)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===dc||n===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===dc)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===Mc||n===xc||n===yc||n===Sc||n===bc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Tc||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lu||n===Cc||n===Rc||n===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class A_ extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ht extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:R_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class I_ extends Zs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,m=null,g=null;const _=new L_,p=e.getContextAttributes();let h=null,y=null;const M=[],v=[],L=new Xt;let A=null;const T=new ln;T.viewport=new xe;const C=new ln;C.viewport=new xe;const b=[T,C],S=new A_;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=M[H];return j===void 0&&(j=new Do,M[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=M[H];return j===void 0&&(j=new Do,M[H]=j),j.getGripSpace()},this.getHand=function(H){let j=M[H];return j===void 0&&(j=new Do,M[H]=j),j.getHandSpace()};function O(H){const j=v.indexOf(H.inputSource);if(j===-1)return;const tt=M[j];tt!==void 0&&(tt.update(H.inputSource,H.frame,c||a),tt.dispatchEvent({type:H.type,data:H.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let H=0;H<M.length;H++){const j=v[H];j!==null&&(v[H]=null,M[H].disconnect(j))}P=null,I=null,_.reset(),t.setRenderTarget(h),m=null,f=null,u=null,s=null,y=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new ss(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,tt=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Gs:Ns,tt=p.stencil?ks:is);const St={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ss(f.textureWidth,f.textureHeight,{format:Bn,type:vi,depthTexture:new bu(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(H){for(let j=0;j<H.removed.length;j++){const tt=H.removed[j],ot=v.indexOf(tt);ot>=0&&(v[ot]=null,M[ot].disconnect(tt))}for(let j=0;j<H.added.length;j++){const tt=H.added[j];let ot=v.indexOf(tt);if(ot===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=v.length){v.push(tt),ot=Dt;break}else if(v[Dt]===null){v[Dt]=tt,ot=Dt;break}if(ot===-1)break}const St=M[ot];St&&St.connect(tt)}}const X=new R,Q=new R;function G(H,j,tt){X.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(tt.matrixWorld);const ot=X.distanceTo(Q),St=j.projectionMatrix.elements,Dt=tt.projectionMatrix.elements,Gt=St[14]/(St[10]-1),de=St[14]/(St[10]+1),qt=(St[9]+1)/St[5],Se=(St[9]-1)/St[5],U=(St[8]-1)/St[0],Ie=(Dt[8]+1)/Dt[0],Qt=Gt*U,Yt=Gt*Ie,It=ot/(-U+Ie),se=It*-U;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(se),H.translateZ(It),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),St[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Pt=Gt+It,E=de+It,x=Qt-se,z=Yt+(ot-se),V=qt*de/E*Pt,Y=Se*de/E*Pt;H.projectionMatrix.makePerspective(x,z,V,Y,Pt,E),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function it(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let j=H.near,tt=H.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(tt=_.depthFar)),S.near=C.near=T.near=j,S.far=C.far=T.far=tt,(P!==S.near||I!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,I=S.far),T.layers.mask=H.layers.mask|2,C.layers.mask=H.layers.mask|4,S.layers.mask=T.layers.mask|C.layers.mask;const ot=H.parent,St=S.cameras;it(S,ot);for(let Dt=0;Dt<St.length;Dt++)it(St[Dt],ot);St.length===2?G(S,T,C):S.projectionMatrix.copy(T.projectionMatrix),dt(H,S,ot)};function dt(H,j,tt){tt===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(tt.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Hs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let wt=null;function et(H,j){if(d=j.getViewerPose(c||a),g=j,d!==null){const tt=d.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let ot=!1;tt.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let Dt=0;Dt<tt.length;Dt++){const Gt=tt[Dt];let de=null;if(m!==null)de=m.getViewport(Gt);else{const Se=u.getViewSubImage(f,Gt);de=Se.viewport,Dt===0&&(t.setRenderTargetTextures(y,Se.colorTexture,f.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(y))}let qt=b[Dt];qt===void 0&&(qt=new ln,qt.layers.enable(Dt),qt.viewport=new xe,b[Dt]=qt),qt.matrix.fromArray(Gt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Gt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),Dt===0&&(S.matrix.copy(qt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(qt)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){const Dt=u.getDepthInformation(tt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let tt=0;tt<M.length;tt++){const ot=v[tt],St=M[tt];ot!==null&&St!==void 0&&St.update(ot,j,c||a)}wt&&wt(H,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const _t=new yu;_t.setAnimationLoop(et),this.setAnimationLoop=function(H){wt=H},this.dispose=function(){}}}const Yi=new Rn,D_=new le;function U_(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,vu(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,y,M,v){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,v)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,y,M):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Be&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Be&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=t.get(h),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),p.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(Yi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,y,M){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=M*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Be&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const y=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=s[y.id];v===void 0&&(g(y),v=d(y),s[y.id]=v,y.addEventListener("dispose",p));const L=M.program;n.updateUBOMapping(y,L);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function d(y){const M=u();y.__bindingPointIndex=M;const v=i.createBuffer(),L=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const M=s[y.id],v=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,T=v.length;A<T;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,S=C.length;b<S;b++){const P=C[b];if(m(P,A,b,L)===!0){const I=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let W=0;for(let q=0;q<O.length;q++){const X=O[q],Q=_(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,I+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,v,L){const A=y.value,T=M+"_"+v;if(L[T]===void 0)return typeof A=="number"||typeof A=="boolean"?L[T]=A:L[T]=A.clone(),!0;{const C=L[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return L[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(y){const M=y.uniforms;let v=0;const L=16;for(let T=0,C=M.length;T<C;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,P=b.length;S<P;S++){const I=b[S],O=Array.isArray(I.value)?I.value:[I.value];for(let W=0,q=O.length;W<q;W++){const X=O[W],Q=_(X),G=v%L,it=G%Q.boundary,dt=G+it;v+=it,dt!==0&&L-dt<Q.storage&&(v+=L-dt),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Q.storage}}}const A=v%L;return A>0&&(v+=L-A),y.__size=v,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class F_{constructor(t={}){const{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Di,this.toneMappingExposure=1;const v=this;let L=!1,A=0,T=0,C=null,b=-1,S=null;const P=new xe,I=new xe;let O=null;const W=new Wt(0);let q=0,X=e.width,Q=e.height,G=1,it=null,dt=null;const wt=new xe(0,0,X,Q),et=new xe(0,0,X,Q);let _t=!1;const H=new nl;let j=!1,tt=!1;const ot=new le,St=new le,Dt=new R,Gt=new xe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Se(){return C===null?G:1}let U=n;function Ie(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),U===null){const N="webgl2";if(U=Ie(N,w),U===null)throw Ie(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Qt,Yt,It,se,Pt,E,x,z,V,Y,Z,Et,ft,vt,ee,st,Mt,Nt,Bt,xt,ie,jt,_e,D;function ut(){Qt=new G0(U),Qt.init(),jt=new T_(U,Qt),Yt=new N0(U,Qt,t,jt),It=new b_(U,Qt),Yt.reverseDepthBuffer&&f&&It.buffers.depth.setReversed(!0),se=new W0(U),Pt=new c_,E=new E_(U,Qt,It,Pt,Yt,jt,se),x=new O0(v),z=new k0(v),V=new Kf(U),_e=new D0(U,V),Y=new H0(U,V,se,_e),Z=new $0(U,Y,V,se),Bt=new X0(U,Yt,E),st=new F0(Pt),Et=new o_(v,x,z,Qt,Yt,_e,st),ft=new U_(v,Pt),vt=new d_,ee=new g_(Qt),Nt=new I0(v,x,z,It,Z,m,l),Mt=new y_(v,Z,Yt),D=new N_(U,se,Yt,It),xt=new U0(U,Qt,se),ie=new V0(U,Qt,se),se.programs=Et.programs,v.capabilities=Yt,v.extensions=Qt,v.properties=Pt,v.renderLists=vt,v.shadowMap=Mt,v.state=It,v.info=se}ut();const $=new I_(v,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(X,Q,!1))},this.getSize=function(w){return w.set(X,Q)},this.setSize=function(w,N,B=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,Q=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),B===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*G,Q*G).floor()},this.setDrawingBufferSize=function(w,N,B){X=w,Q=N,G=B,e.width=Math.floor(w*B),e.height=Math.floor(N*B),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,N,B,k){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,N,B,k),It.viewport(P.copy(wt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(et)},this.setScissor=function(w,N,B,k){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,N,B,k),It.scissor(I.copy(et).multiplyScalar(G).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(w){It.setScissorTest(_t=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(w=!0,N=!0,B=!0){let k=0;if(w){let F=!1;if(C!==null){const rt=C.texture.format;F=rt===Jc||rt===Kc||rt===Zc}if(F){const rt=C.texture.type,gt=rt===vi||rt===is||rt===br||rt===ks||rt===qc||rt===Yc,Tt=Nt.getClearColor(),At=Nt.getClearAlpha(),$t=Tt.r,Kt=Tt.g,Ct=Tt.b;gt?(g[0]=$t,g[1]=Kt,g[2]=Ct,g[3]=At,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=$t,_[1]=Kt,_[2]=Ct,_[3]=At,U.clearBufferiv(U.COLOR,0,_))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT),B&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),vt.dispose(),ee.dispose(),Pt.dispose(),x.dispose(),z.dispose(),Z.dispose(),_e.dispose(),D.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",ve),$.removeEventListener("sessionend",Ut),me.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=se.autoReset,N=Mt.enabled,B=Mt.autoUpdate,k=Mt.needsUpdate,F=Mt.type;ut(),se.autoReset=w,Mt.enabled=N,Mt.autoUpdate=B,Mt.needsUpdate=k,Mt.type=F}function ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Zt(w){const N=w.target;N.removeEventListener("dispose",Zt),Re(N)}function Re(w){nt(w),Pt.remove(w)}function nt(w){const N=Pt.get(w).programs;N!==void 0&&(N.forEach(function(B){Et.releaseProgram(B)}),w.isShaderMaterial&&Et.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,B,k,F,rt){N===null&&(N=de);const gt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=_h(w,N,B,k,F);It.setMaterial(k,gt);let At=B.index,$t=1;if(k.wireframe===!0){if(At=Y.getWireframeAttribute(B),At===void 0)return;$t=2}const Kt=B.drawRange,Ct=B.attributes.position;let ue=Kt.start*$t,be=(Kt.start+Kt.count)*$t;rt!==null&&(ue=Math.max(ue,rt.start*$t),be=Math.min(be,(rt.start+rt.count)*$t)),At!==null?(ue=Math.max(ue,0),be=Math.min(be,At.count)):Ct!=null&&(ue=Math.max(ue,0),be=Math.min(be,Ct.count));const we=be-ue;if(we<0||we===1/0)return;_e.setup(F,k,Tt,B,At);let an,he=xt;if(At!==null&&(an=V.get(At),he=ie,he.setIndex(an)),F.isMesh)k.wireframe===!0?(It.setLineWidth(k.wireframeLinewidth*Se()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(F.isLine){let Lt=k.linewidth;Lt===void 0&&(Lt=1),It.setLineWidth(Lt*Se()),F.isLineSegments?he.setMode(U.LINES):F.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else F.isPoints?he.setMode(U.POINTS):F.isSprite&&he.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)he.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))he.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Lt=F._multiDrawStarts,ii=F._multiDrawCounts,fe=F._multiDrawCount,In=At?V.get(At).bytesPerElement:1,us=Pt.get(k).currentProgram.getUniforms();for(let dn=0;dn<fe;dn++)us.setValue(U,"_gl_DrawID",dn),he.render(Lt[dn]/In,ii[dn])}else if(F.isInstancedMesh)he.renderInstances(ue,we,F.count);else if(B.isInstancedBufferGeometry){const Lt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ii=Math.min(B.instanceCount,Lt);he.renderInstances(ue,we,ii)}else he.render(ue,we)};function at(w,N,B){w.transparent===!0&&w.side===On&&w.forceSinglePass===!1?(w.side=Be,w.needsUpdate=!0,xn(w,N,B),w.side=zi,w.needsUpdate=!0,xn(w,N,B),w.side=On):xn(w,N,B)}this.compile=function(w,N,B=null){B===null&&(B=w),h=ee.get(B),h.init(N),M.push(h),B.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),w!==B&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();const k=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const rt=F.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){const Tt=rt[gt];at(Tt,B,F),k.add(Tt)}else at(rt,B,F),k.add(rt)}),M.pop(),h=null,k},this.compileAsync=function(w,N,B=null){const k=this.compile(w,N,B);return new Promise(F=>{function rt(){if(k.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&k.delete(gt)}),k.size===0){F(w);return}setTimeout(rt,10)}Qt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let mt=null;function Vt(w){mt&&mt(w)}function ve(){me.stop()}function Ut(){me.start()}const me=new yu;me.setAnimationLoop(Vt),typeof self<"u"&&me.setContext(self),this.setAnimationLoop=function(w){mt=w,$.setAnimationLoop(w),w===null?me.stop():me.start()},$.addEventListener("sessionstart",ve),$.addEventListener("sessionend",Ut),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,C),h=ee.get(w,M.length),h.init(N),M.push(h),St.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H.setFromProjectionMatrix(St),tt=this.localClippingEnabled,j=st.init(this.clippingPlanes,tt),p=vt.get(w,y.length),p.init(),y.push(p),$.enabled===!0&&$.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Ze(rt,N,-1/0,v.sortObjects)}Ze(w,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(it,dt),qt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,qt&&Nt.addToRenderList(p,w),this.info.render.frame++,j===!0&&st.beginShadows();const B=h.state.shadowsArray;Mt.render(B,w,N),j===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=p.opaque,F=p.transmissive;if(h.setupLights(),N.isArrayCamera){const rt=N.cameras;if(F.length>0)for(let gt=0,Tt=rt.length;gt<Tt;gt++){const At=rt[gt];ei(k,F,w,At)}qt&&Nt.render(w);for(let gt=0,Tt=rt.length;gt<Tt;gt++){const At=rt[gt];He(p,w,At,At.viewport)}}else F.length>0&&ei(k,F,w,N),qt&&Nt.render(w),He(p,w,N);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,N),_e.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(h=M[M.length-1],j===!0&&st.setGlobalState(v.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ze(w,N,B,k){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||H.intersectsSprite(w)){k&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);const gt=Z.update(w),Tt=w.material;Tt.visible&&p.push(w,gt,Tt,B,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||H.intersectsObject(w))){const gt=Z.update(w),Tt=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Gt.copy(gt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Tt)){const At=gt.groups;for(let $t=0,Kt=At.length;$t<Kt;$t++){const Ct=At[$t],ue=Tt[Ct.materialIndex];ue&&ue.visible&&p.push(w,gt,ue,B,Gt.z,Ct)}}else Tt.visible&&p.push(w,gt,Tt,B,Gt.z,null)}}const rt=w.children;for(let gt=0,Tt=rt.length;gt<Tt;gt++)Ze(rt[gt],N,B,k)}function He(w,N,B,k){const F=w.opaque,rt=w.transmissive,gt=w.transparent;h.setupLightsView(B),j===!0&&st.setGlobalState(v.clippingPlanes,B),k&&It.viewport(P.copy(k)),F.length>0&&Ln(F,N,B),rt.length>0&&Ln(rt,N,B),gt.length>0&&Ln(gt,N,B),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function ei(w,N,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[k.id]===void 0&&(h.state.transmissionRenderTarget[k.id]=new ss(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?Lr:vi,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const rt=h.state.transmissionRenderTarget[k.id],gt=k.viewport||P;rt.setSize(gt.z,gt.w);const Tt=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(W),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Nt.render(B);const At=v.toneMapping;v.toneMapping=Di;const $t=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),h.setupLightsView(k),j===!0&&st.setGlobalState(v.clippingPlanes,k),Ln(w,B,k),E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ct=0,ue=N.length;Ct<ue;Ct++){const be=N[Ct],we=be.object,an=be.geometry,he=be.material,Lt=be.group;if(he.side===On&&we.layers.test(k.layers)){const ii=he.side;he.side=Be,he.needsUpdate=!0,ds(we,B,k,an,he,Lt),he.side=ii,he.needsUpdate=!0,Kt=!0}}Kt===!0&&(E.updateMultisampleRenderTarget(rt),E.updateRenderTargetMipmap(rt))}v.setRenderTarget(Tt),v.setClearColor(W,q),$t!==void 0&&(k.viewport=$t),v.toneMapping=At}function Ln(w,N,B){const k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,rt=w.length;F<rt;F++){const gt=w[F],Tt=gt.object,At=gt.geometry,$t=k===null?gt.material:k,Kt=gt.group;Tt.layers.test(B.layers)&&ds(Tt,N,B,At,$t,Kt)}}function ds(w,N,B,k,F,rt){w.onBeforeRender(v,N,B,k,F,rt),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(v,N,B,k,w,rt),F.transparent===!0&&F.side===On&&F.forceSinglePass===!1?(F.side=Be,F.needsUpdate=!0,v.renderBufferDirect(B,N,k,F,w,rt),F.side=zi,F.needsUpdate=!0,v.renderBufferDirect(B,N,k,F,w,rt),F.side=On):v.renderBufferDirect(B,N,k,F,w,rt),w.onAfterRender(v,N,B,k,F,rt)}function xn(w,N,B){N.isScene!==!0&&(N=de);const k=Pt.get(w),F=h.state.lights,rt=h.state.shadowsArray,gt=F.state.version,Tt=Et.getParameters(w,F.state,rt,N,B),At=Et.getProgramCacheKey(Tt);let $t=k.programs;k.environment=w.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(w.isMeshStandardMaterial?z:x).get(w.envMap||k.environment),k.envMapRotation=k.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",Zt),$t=new Map,k.programs=$t);let Kt=$t.get(At);if(Kt!==void 0){if(k.currentProgram===Kt&&k.lightsStateVersion===gt)return $e(w,Tt),Kt}else Tt.uniforms=Et.getUniforms(w),w.onBeforeCompile(Tt,v),Kt=Et.acquireProgram(Tt,At),$t.set(At,Kt),k.uniforms=Tt.uniforms;const Ct=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=st.uniform),$e(w,Tt),k.needsLights=Mh(w),k.lightsStateVersion=gt,k.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Kt,k.uniformsList=null,Kt}function ni(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Ea.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function $e(w,N){const B=Pt.get(w);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function _h(w,N,B,k,F){N.isScene!==!0&&(N=de),E.resetTextureUnits();const rt=N.fog,gt=k.isMeshStandardMaterial?N.environment:null,Tt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:js,At=(k.isMeshStandardMaterial?z:x).get(k.envMap||gt),$t=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Kt=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ct=!!B.morphAttributes.position,ue=!!B.morphAttributes.normal,be=!!B.morphAttributes.color;let we=Di;k.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=v.toneMapping);const an=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=an!==void 0?an.length:0,Lt=Pt.get(k),ii=h.state.lights;if(j===!0&&(tt===!0||w!==S)){const yn=w===S&&k.id===b;st.setState(k,w,yn)}let fe=!1;k.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ii.state.version||Lt.outputColorSpace!==Tt||F.isBatchedMesh&&Lt.batching===!1||!F.isBatchedMesh&&Lt.batching===!0||F.isBatchedMesh&&Lt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Lt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Lt.instancing===!1||!F.isInstancedMesh&&Lt.instancing===!0||F.isSkinnedMesh&&Lt.skinning===!1||!F.isSkinnedMesh&&Lt.skinning===!0||F.isInstancedMesh&&Lt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Lt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Lt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Lt.instancingMorph===!1&&F.morphTexture!==null||Lt.envMap!==At||k.fog===!0&&Lt.fog!==rt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==Kt||Lt.morphTargets!==Ct||Lt.morphNormals!==ue||Lt.morphColors!==be||Lt.toneMapping!==we||Lt.morphTargetsCount!==he)&&(fe=!0):(fe=!0,Lt.__version=k.version);let In=Lt.currentProgram;fe===!0&&(In=xn(k,N,F));let us=!1,dn=!1,er=!1;const Ee=In.getUniforms(),$n=Lt.uniforms;if(It.useProgram(In.program)&&(us=!0,dn=!0,er=!0),k.id!==b&&(b=k.id,dn=!0),us||S!==w){It.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),Tf(ot),Af(ot),Ee.setValue(U,"projectionMatrix",ot)):Ee.setValue(U,"projectionMatrix",w.projectionMatrix),Ee.setValue(U,"viewMatrix",w.matrixWorldInverse);const Si=Ee.map.cameraPosition;Si!==void 0&&Si.setValue(U,Dt.setFromMatrixPosition(w.matrixWorld)),Yt.logarithmicDepthBuffer&&Ee.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ee.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,dn=!0,er=!0)}if(F.isSkinnedMesh){Ee.setOptional(U,F,"bindMatrix"),Ee.setOptional(U,F,"bindMatrixInverse");const yn=F.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ee.setValue(U,"boneTexture",yn.boneTexture,E))}F.isBatchedMesh&&(Ee.setOptional(U,F,"batchingTexture"),Ee.setValue(U,"batchingTexture",F._matricesTexture,E),Ee.setOptional(U,F,"batchingIdTexture"),Ee.setValue(U,"batchingIdTexture",F._indirectTexture,E),Ee.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&Ee.setValue(U,"batchingColorTexture",F._colorsTexture,E));const nr=B.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Bt.update(F,B,In),(dn||Lt.receiveShadow!==F.receiveShadow)&&(Lt.receiveShadow=F.receiveShadow,Ee.setValue(U,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&($n.envMap.value=At,$n.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&($n.envMapIntensity.value=N.environmentIntensity),dn&&(Ee.setValue(U,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&vh($n,er),rt&&k.fog===!0&&ft.refreshFogUniforms($n,rt),ft.refreshMaterialUniforms($n,k,G,Q,h.state.transmissionRenderTarget[w.id]),Ea.upload(U,ni(Lt),$n,E)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ea.upload(U,ni(Lt),$n,E),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ee.setValue(U,"center",F.center),Ee.setValue(U,"modelViewMatrix",F.modelViewMatrix),Ee.setValue(U,"normalMatrix",F.normalMatrix),Ee.setValue(U,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const yn=k.uniformsGroups;for(let Si=0,bi=yn.length;Si<bi;Si++){const xl=yn[Si];D.update(xl,In),D.bind(xl,In)}}return In}function vh(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Mh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,N,B){Pt.get(w.texture).__webglTexture=N,Pt.get(w.depthTexture).__webglTexture=B;const k=Pt.get(w);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,N){const B=Pt.get(w);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,B=0){C=w,A=N,T=B;let k=!0,F=null,rt=!1,gt=!1;if(w){const At=Pt.get(w);if(At.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(At.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(At.__hasExternalTextures)E.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&Pt.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(gt=!0);const Kt=Pt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Kt[N])?F=Kt[N][B]:F=Kt[N],rt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=Pt.get(w).__webglMultisampledFramebuffer:Array.isArray(Kt)?F=Kt[B]:F=Kt,P.copy(w.viewport),I.copy(w.scissor),O=w.scissorTest}else P.copy(wt).multiplyScalar(G).floor(),I.copy(et).multiplyScalar(G).floor(),O=_t;if(It.bindFramebuffer(U.FRAMEBUFFER,F)&&k&&It.drawBuffers(w,F),It.viewport(P),It.scissor(I),It.setScissorTest(O),rt){const At=Pt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,At.__webglTexture,B)}else if(gt){const At=Pt.get(w.texture),$t=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,At.__webglTexture,B||0,$t)}b=-1},this.readRenderTargetPixels=function(w,N,B,k,F,rt,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){It.bindFramebuffer(U.FRAMEBUFFER,Tt);try{const At=w.texture,$t=At.format,Kt=At.type;if(!Yt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-k&&B>=0&&B<=w.height-F&&U.readPixels(N,B,k,F,jt.convert($t),jt.convert(Kt),rt)}finally{const At=C!==null?Pt.get(C).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,N,B,k,F,rt,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(Tt=Tt[gt]),Tt){const At=w.texture,$t=At.format,Kt=At.type;if(!Yt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=w.width-k&&B>=0&&B<=w.height-F){It.bindFramebuffer(U.FRAMEBUFFER,Tt);const Ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(N,B,k,F,jt.convert($t),jt.convert(Kt),0);const ue=C!==null?Pt.get(C).__webglFramebuffer:null;It.bindFramebuffer(U.FRAMEBUFFER,ue);const be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ef(U,be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(Ct),U.deleteSync(be),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,N=null,B=0){w.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,w=arguments[1]);const k=Math.pow(2,-B),F=Math.floor(w.image.width*k),rt=Math.floor(w.image.height*k),gt=N!==null?N.x:0,Tt=N!==null?N.y:0;E.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,gt,Tt,F,rt),It.unbindTexture()},this.copyTextureToTexture=function(w,N,B=null,k=null,F=0){w.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1],N=arguments[2],F=arguments[3]||0,B=null);let rt,gt,Tt,At,$t,Kt,Ct,ue,be;const we=w.isCompressedTexture?w.mipmaps[F]:w.image;B!==null?(rt=B.max.x-B.min.x,gt=B.max.y-B.min.y,Tt=B.isBox3?B.max.z-B.min.z:1,At=B.min.x,$t=B.min.y,Kt=B.isBox3?B.min.z:0):(rt=we.width,gt=we.height,Tt=we.depth||1,At=0,$t=0,Kt=0),k!==null?(Ct=k.x,ue=k.y,be=k.z):(Ct=0,ue=0,be=0);const an=jt.convert(N.format),he=jt.convert(N.type);let Lt;N.isData3DTexture?(E.setTexture3D(N,0),Lt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),Lt=U.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),Lt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const ii=U.getParameter(U.UNPACK_ROW_LENGTH),fe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),In=U.getParameter(U.UNPACK_SKIP_PIXELS),us=U.getParameter(U.UNPACK_SKIP_ROWS),dn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,At),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt);const er=w.isDataArrayTexture||w.isData3DTexture,Ee=N.isDataArrayTexture||N.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const $n=Pt.get(w),nr=Pt.get(N),yn=Pt.get($n.__renderTarget),Si=Pt.get(nr.__renderTarget);It.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let bi=0;bi<Tt;bi++)er&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,F,Kt+bi),w.isDepthTexture?(Ee&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,F,be+bi),U.blitFramebuffer(At,$t,rt,gt,Ct,ue,rt,gt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ee?U.copyTexSubImage3D(Lt,F,Ct,ue,be+bi,At,$t,rt,gt):U.copyTexSubImage2D(Lt,F,Ct,ue,be+bi,At,$t,rt,gt);It.bindFramebuffer(U.READ_FRAMEBUFFER,null),It.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ee?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Lt,F,Ct,ue,be,rt,gt,Tt,an,he,we.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,F,Ct,ue,be,rt,gt,Tt,an,we.data):U.texSubImage3D(Lt,F,Ct,ue,be,rt,gt,Tt,an,he,we):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,Ct,ue,rt,gt,an,he,we.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,Ct,ue,we.width,we.height,an,we.data):U.texSubImage2D(U.TEXTURE_2D,F,Ct,ue,rt,gt,an,he,we);U.pixelStorei(U.UNPACK_ROW_LENGTH,ii),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,In),U.pixelStorei(U.UNPACK_SKIP_ROWS,us),U.pixelStorei(U.UNPACK_SKIP_IMAGES,dn),F===0&&N.generateMipmaps&&U.generateMipmap(Lt),It.unbindTexture()},this.copyTextureToTexture3D=function(w,N,B=null,k=null,F=0){return w.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,k=arguments[1]||null,w=arguments[2],N=arguments[3],F=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,N,B,k,F)},this.initRenderTarget=function(w){Pt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,It.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class O_ extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class z_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new R;class Da{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),s=ge(s,this.array),r=ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Da(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mi extends yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ts;const or=new R,As=new R,Cs=new R,Rs=new Xt,cr=new Xt,Cu=new le,aa=new R,lr=new R,oa=new R,vd=new Xt,Uo=new Xt,Md=new Xt;class Bi extends Ue{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z_(e,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Da(n,3,0,!1)),Ts.setAttribute("uv",new Da(n,2,3,!1))}this.geometry=Ts,this.material=t,this.center=new Xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),As.setFromMatrixScale(this.matrixWorld),Cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&As.multiplyScalar(-Cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ca(aa.set(-.5,-.5,0),Cs,a,As,s,r),ca(lr.set(.5,-.5,0),Cs,a,As,s,r),ca(oa.set(.5,.5,0),Cs,a,As,s,r),vd.set(0,0),Uo.set(1,0),Md.set(1,1);let o=t.ray.intersectTriangle(aa,lr,oa,!1,or);if(o===null&&(ca(lr.set(-.5,.5,0),Cs,a,As,s,r),Uo.set(0,1),o=t.ray.intersectTriangle(aa,oa,lr,!1,or),o===null))return;const l=t.ray.origin.distanceTo(or);l<t.near||l>t.far||e.push({distance:l,point:or.clone(),uv:Tn.getInterpolation(or,aa,lr,oa,vd,Uo,Md,new Xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ca(i,t,e,n,s,r){Rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*Rs.x-s*Rs.y,cr.y=s*Rs.x+r*Rs.y):cr.copy(Rs),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(Cu)}class B_ extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=vn,d=vn,u,f){super(null,a,o,l,c,d,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xd extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ps=new le,yd=new le,la=[],Sd=new cs,k_=new le,dr=new K,ur=new ls;class sl extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,k_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),Sd.copy(t.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Sd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ps),ur.copy(t.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),yd.multiplyMatrices(n,Ps),dr.matrixWorld=yd,dr.raycast(t,la);for(let a=0,o=la.length;a<o;a++){const l=la[a];l.instanceId=r,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new B_(new Float32Array(s*this.count),s,this.count,jc,Zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class yr extends yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ua=new R,Na=new R,bd=new le,hr=new el,da=new ls,No=new R,wd=new R;class Dc extends Ue{constructor(t=new Pe,e=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ua.fromBufferAttribute(e,s-1),Na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ua.distanceTo(Na);t.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;bd.copy(s).invert(),hr.copy(t.ray).applyMatrix4(bd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const h=d.getX(_),y=d.getX(_+1),M=ua(this,t,hr,l,h,y);M&&e.push(M)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(m),h=ua(this,t,hr,l,_,p);h&&e.push(h)}}else{const m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=m,p=g-1;_<p;_+=c){const h=ua(this,t,hr,l,_,_+1);h&&e.push(h)}if(this.isLineLoop){const _=ua(this,t,hr,l,g-1,m);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ua(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Ua.fromBufferAttribute(a,s),Na.fromBufferAttribute(a,r),e.distanceSqToSegment(Ua,Na,No,wd)>n)return;No.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(No);if(!(l<t.near||l>t.far))return{distance:l,point:wd.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Ru extends yi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ed=new le,Uc=new el,ha=new ls,fa=new R;class rl extends Ue{constructor(t=new Pe,e=new Ru){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Ed.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(Ed);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,_=m;g<_;g++){const p=c.getX(g);fa.fromBufferAttribute(u,p),Td(fa,p,l,s,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,_=m;g<_;g++)fa.fromBufferAttribute(u,g),Td(fa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Td(i,t,e,n,s,r,a){const o=Uc.distanceSqToPoint(i);if(o<e){const l=new R;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Wn extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rs extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,d=new Xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/t+1)/2,d.y=(a[f+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],m=[];let g=0;const _=[],p=n/2;let h=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(m,2));function y(){const v=new R,L=new R;let A=0;const T=(e-t)/n;for(let C=0;C<=r;C++){const b=[],S=C/r,P=S*(e-t)+t;for(let I=0;I<=s;I++){const O=I/s,W=O*l+o,q=Math.sin(W),X=Math.cos(W);L.x=P*q,L.y=-S*n+p,L.z=P*X,u.push(L.x,L.y,L.z),v.set(q,T,X).normalize(),f.push(v.x,v.y,v.z),m.push(O,1-S),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){const S=_[b][C],P=_[b+1][C],I=_[b+1][C+1],O=_[b][C+1];(t>0||b!==0)&&(d.push(S,P,O),A+=3),(e>0||b!==r-1)&&(d.push(P,I,O),A+=3)}c.addGroup(h,A,0),h+=A}function M(v){const L=g,A=new Xt,T=new R;let C=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*S,0),f.push(0,S,0),m.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const W=I/s*l+o,q=Math.cos(W),X=Math.sin(W);T.x=b*X,T.y=p*S,T.z=b*q,u.push(T.x,T.y,T.z),f.push(0,S,0),A.x=q*.5+.5,A.y=X*.5*S+.5,m.push(A.x,A.y),g++}for(let I=0;I<s;I++){const O=L+I,W=P+I;v===!0?d.push(W,W+1,O):d.push(W+1,W,O),C+=3}c.addGroup(h,C,v===!0?1:2),h+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class al extends Rt{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new al(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wa extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new R,v=new R,L=new R;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],v),m(e[A+2],L),l(M,v,L,y)}function l(y,M,v,L){const A=L+1,T=[];for(let C=0;C<=A;C++){T[C]=[];const b=y.clone().lerp(v,C/A),S=M.clone().lerp(v,C/A),P=A-C;for(let I=0;I<=P;I++)I===0&&C===A?T[C][I]=b:T[C][I]=b.clone().lerp(S,I/P)}for(let C=0;C<A;C++)for(let b=0;b<2*(A-C)-1;b++){const S=Math.floor(b/2);b%2===0?(f(T[C][S+1]),f(T[C+1][S]),f(T[C][S])):(f(T[C][S+1]),f(T[C+1][S+1]),f(T[C+1][S]))}}function c(y){const M=new R;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function d(){const y=new R;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const v=p(y)/2/Math.PI+.5,L=h(y)/Math.PI+.5;a.push(v,1-L)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const M=a[y+0],v=a[y+2],L=a[y+4],A=Math.max(M,v,L),T=Math.min(M,v,L);A>.9&&T<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),L<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,M){const v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const y=new R,M=new R,v=new R,L=new R,A=new Xt,T=new Xt,C=new Xt;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),A.set(a[S+0],a[S+1]),T.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),L.copy(y).add(M).add(v).divideScalar(3);const P=p(L);_(A,S+0,y,P),_(T,S+2,M,P),_(C,S+4,v,P)}}function _(y,M,v,L){L<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.vertices,t.indices,t.radius,t.details)}}class ol extends Wa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class cl extends Wa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class ll extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=t;const f=(e-t)/s,m=new R,g=new Xt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const h=r+p/n*a;m.x=u*Math.cos(h),m.y=u*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,d.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const p=_*(n+1);for(let h=0;h<n;h++){const y=h+p,M=y,v=y+n+1,L=y+n+2,A=y+1;o.push(M,v,A),o.push(v,L,A)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mn extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new R,f=new R,m=[],g=[],_=[],p=[];for(let h=0;h<=n;h++){const y=[],M=h/n;let v=0;h===0&&a===0?v=.5/e:h===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+v,1-M),y.push(c++)}d.push(y)}for(let h=0;h<n;h++)for(let y=0;y<e;y++){const M=d[h][y+1],v=d[h][y],L=d[h+1][y],A=d[h+1][y+1];(h!==0||a>0)&&m.push(M,v,A),(h!==n-1||l<Math.PI)&&m.push(v,L,A)}this.setIndex(m),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Qi extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],d=new R,u=new R,f=new R;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(_,p,y),a.push(p,h,y)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ne extends yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G_ extends yi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xa extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Fo=new le,Ad=new R,Cd=new R;class dl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class H_ extends dl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class V_ extends Xa{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new H_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Rd=new le,fr=new R,Oo=new R;class W_ extends dl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(fr),Oo.copy(n.position),Oo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oo),n.updateMatrixWorld(),s.makeTranslation(-fr.x,-fr.y,-fr.z),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd)}}class Ta extends Xa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new W_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class X_ extends dl{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nc extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new X_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Pu extends Xa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class $_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Pd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Pd(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);const bt=Math.PI/180,je=180/Math.PI;function rn(i,t,e){return i<t?t:i>e?e:i}function kn(i){return(i%360+360)%360}function Ir(i){return i.getTime()/864e5+24405875e-1}function q_(i){const t=i-2451545,e=t/36525,n=280.46061837+360.98564736629*t+387933e-9*e*e-e*e*e/3871e4;return kn(n)}function Xn(i,t){return kn(q_(i)+t)}function Ye(i,t,e,n){const s=kn(e-i)*bt,r=t*bt,a=n*bt,o=Math.sin(r)*Math.sin(a)+Math.cos(r)*Math.cos(a)*Math.cos(s),l=Math.asin(rn(o,-1,1))*je,c=kn(Math.atan2(-Math.cos(r)*Math.sin(s),Math.sin(r)*Math.cos(a)-Math.cos(r)*Math.sin(a)*Math.cos(s))*je);return{altitude:l,azimuth:c}}function Y_(i,t,e,n){const s=i*bt,r=t*bt,a=n*bt,o=Math.sin(s)*Math.sin(a)+Math.cos(s)*Math.cos(a)*Math.cos(r),l=Math.asin(rn(o,-1,1))*je,c=Math.atan2(-Math.sin(r)*Math.cos(s),Math.sin(s)*Math.cos(a)-Math.cos(s)*Math.sin(a)*Math.cos(r))*je;return{ra:kn(e-c),dec:l}}const j_=827475795;async function Z_(i){const t=await fetch(i);if(!t.ok)throw new Error(`星表加载失败：${t.status} ${t.statusText}`);const e=await t.arrayBuffer();if(e.byteLength<8)throw new Error("星表文件不完整");const n=new DataView(e);if(n.getUint32(0,!0)!==j_)throw new Error("星表格式不正确");const s=n.getUint32(4,!0);if(e.byteLength<8+s*16)throw new Error("星表数据被截断");const r=new Array(s);for(let a=0;a<s;a+=1){const o=8+a*16;r[a]={ra:n.getFloat32(o,!0),dec:n.getFloat32(o+4,!0),mag:n.getFloat32(o+8,!0),bv:n.getFloat32(o+12,!0)}}return r}function K_(i){return i<=-.2?[.64,.73,1]:i<=.3?[.74,.81,1]:i<=.6?[.96,.97,1]:i<=.9?[1,.96,.9]:i<=1.3?[1,.82,.64]:[1,.72,.44]}function ul(i,t){return i.focalLengthMm/t.focalLengthMm}function J_(i,t){return t.apparentFovDeg/ul(i,t)}function Q_(i,t){return i.apertureMm/ul(i,t)}function tv(i){return 2.7+5*Math.log10(Math.max(i,1))}function ev(i){return 116/Math.max(i,1)}function nv(i,t=7){return Math.pow(i/t,2)}function Lu(i,t){return{magnification:ul(i,t),trueFovDeg:J_(i,t),exitPupilMm:Q_(i,t),limitingMagnitude:tv(i.apertureMm),dawesLimitArcsec:ev(i.apertureMm),lightGrasp:nv(i.apertureMm)}}const re=Math.sin,ui=Math.cos;function $a(i){const t=i-2451545,e=kn(280.46+.9856474*t),n=kn(357.528+.9856003*t)*bt,s=(e+1.915*re(n)+.02*re(2*n))*bt,r=(23.439-4e-7*t)*bt;return{ra:kn(Math.atan2(ui(r)*re(s),ui(s))*je),dec:Math.asin(re(r)*re(s))*je}}function qa(i){const t=(i-2451545)/36525,e=kn(218.3164477+481267.88123421*t),n=(297.8501921+445267.1114034*t)*bt,s=(357.5291092+35999.0502909*t)*bt,r=(134.9633964+477198.8675055*t)*bt,a=(93.272095+483202.0175233*t)*bt,o=(e+6.289*re(r)+1.274*re(2*n-r)+.658*re(2*n)+.214*re(2*r)-.186*re(s)-.114*re(2*a)+.059*re(2*n-2*r)+.057*re(2*n-s-r)+.053*re(2*n+r)+.046*re(2*n-s)-.041*re(s-r)-.035*re(n))*bt,l=(5.128*re(a)+.281*re(r+a)-.278*re(a-r)-.173*re(a-2*n)-.055*re(r-a-2*n)-.046*re(r+a-2*n)+.033*re(a+2*n)+.017*re(2*r+a))*bt,c=(23.4392911-.0130042*t)*bt,d=ui(l),u=d*ui(o),f=d*re(o)*ui(c)-re(l)*re(c),m=d*re(o)*re(c)+re(l)*ui(c),g=kn(Math.atan2(f,u)*je),_=Math.asin(m)*je,p=385000.56+20905*re(r)+3698*re(2*n-r),h=Math.asin(1737.4/p)*je,y=$a(i),M=(1-iv(g,_,y.ra,y.dec)/180)/2;return{ra:g,dec:_,phase:M,angularRadiusDeg:h,distanceKm:p}}function iv(i,t,e,n){const s=t*bt,r=n*bt,a=(i-e)*bt,o=re(s)*re(r)+ui(s)*ui(r)*ui(a);return Math.acos(Math.max(-1,Math.min(1,o)))*je}const sv={mars:{n:[49.5574,211081e-10],i:[1.8497,-178e-10],w:[286.5016,292961e-10],a:1.523688,e:[.093405,2516e-12],m:[18.6021,.5240207766]},jupiter:{n:[100.4542,276854e-10],i:[1.303,-1557e-10],w:[273.8777,164505e-10],a:5.20256,e:[.048498,4469e-12],m:[19.895,.0830853001]},saturn:{n:[113.6634,23898e-9],i:[2.4886,-1081e-10],w:[339.3939,297661e-10],a:9.55475,e:[.055546,-9499e-12],m:[316.967,.0334442282]}},rv={n:[0,0],i:[0,0],w:[282.9404,470935e-10],a:1,e:[.016709,-1151e-12],m:[356.047,.9856002585]};function Ld(i,t){const e=(i.n[0]+i.n[1]*t)*bt,n=(i.i[0]+i.i[1]*t)*bt,s=(i.w[0]+i.w[1]*t)*bt,r=i.e[0]+i.e[1]*t,a=(i.m[0]+i.m[1]*t)*bt;let o=a;for(let y=0;y<3;y+=1)o=a+r*Math.sin(o);const l=i.a*(Math.cos(o)-r),c=i.a*Math.sqrt(1-r*r)*Math.sin(o),d=Math.atan2(c,l),u=Math.hypot(l,c),f=d+s,m=Math.cos(f),g=Math.sin(f),_=Math.cos(e),p=Math.sin(e),h=Math.cos(n);return{x:u*(_*m-p*g*h),y:u*(p*m+_*g*h),z:u*(g*Math.sin(n))}}function hl(i,t){const e=t-24515435e-1,n=Ld(sv[i],e),s=Ld(rv,e),r=n.x-s.x,a=n.y-s.y,o=n.z-s.z,l=(23.4393-3563e-10*e)*bt,c=a*Math.cos(l)-o*Math.sin(l),d=a*Math.sin(l)+o*Math.cos(l);return{ra:kn(Math.atan2(c,r)*je),dec:Math.atan2(d,Math.hypot(r,c))*je}}const qn=100,Id={ra:192.85948,dec:27.12825},Dd={ra:266.405,dec:-28.936},av=`
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = clamp((uLimitMagnitude - aMag) / 6.5, 0.0, 1.0);
    float brightness = pow(t, 0.8);
    // 极轻的闪烁，靠位置错开相位，像有薄薄一层大气在抖
    float twinkle = 0.94 + 0.06 * sin(uTime * 1.3 + position.x * 0.7 + position.y * 1.1 + position.z * 0.9);

    // 整片星空作为一个刚体旋转，地平线以下按高度淡出，不再逐帧重算坐标
    vec4 world = modelMatrix * vec4(position, 1.0);
    float altitude = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.01, 0.05, altitude);
    vAlpha = brightness * twinkle * horizonFade;
    vColor = aColor;

    // 暗星保持一个像素左右的锐点，只有真正的亮星才长出光晕和星芒
    float sizeBoost = 0.9 + 2.2 * brightness + 3.0 * pow(brightness, 5.0);
    gl_PointSize = brightness < 0.01 ? 0.0 : sizeBoost * aSize * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Iu=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float distance = length(offset) * 2.0;
    if (distance > 1.0) discard;

    float core = 1.0 - smoothstep(0.0, 0.56, distance);
    float halo = 1.0 - smoothstep(0.0, 1.0, distance);

    // 最亮的几颗星带一点十字星芒，口径越小越像肉眼看到的样子
    float spikeH = exp(-abs(offset.y) * 26.0) * exp(-abs(offset.x) * 4.0);
    float spikeV = exp(-abs(offset.x) * 26.0) * exp(-abs(offset.y) * 4.0);
    float spikes = (spikeH + spikeV) * pow(vAlpha, 3.0) * 0.5;

    float alpha = clamp(core + halo * halo * 0.24 + spikes, 0.0, 1.0) * vAlpha;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;function ov(){const i=document.createElement("canvas");i.width=2,i.height=512;const t=i.getContext("2d");if(t){const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#04070e"),n.addColorStop(.3,"#070c15"),n.addColorStop(.44,"#0c1421"),n.addColorStop(.492,"#172433"),n.addColorStop(.52,"#181b1e"),n.addColorStop(.62,"#0f1317"),n.addColorStop(.74,"#0a0c10"),n.addColorStop(1,"#050608"),t.fillStyle=n,t.fillRect(0,0,2,512)}const e=new Wn(i);return e.colorSpace=Ce,e}function cv(){const i=document.createElement("canvas");i.width=2,i.height=512;const t=i.getContext("2d");if(t){const n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#1f52a8"),n.addColorStop(.22,"#2e6cc0"),n.addColorStop(.38,"#4f8cd6"),n.addColorStop(.47,"#8db4e2"),n.addColorStop(.5,"#d6e6f2"),n.addColorStop(.62,"#c9d8e2"),n.addColorStop(1,"#9aa8b2"),t.fillStyle=n,t.fillRect(0,0,2,512)}const e=new Wn(i);return e.colorSpace=Ce,e}function lv(){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d"),s=new Wn(e);if(s.colorSpace=Ce,s.wrapS=_i,!n)return s;const r=n.createImageData(512,128),a=r.data,o=[[.14,.055,1],[.47,.045,.65],[.79,.075,.85]];for(let l=0;l<128;l+=1){const c=1-(l+.5)/128,d=Math.pow(c,3.4);for(let u=0;u<512;u+=1){const f=u/512;let m=.18;for(const[h,y,M]of o){const v=Math.min(Math.abs(f-h),1-Math.abs(f-h));m+=M*.8*Math.exp(-(v*v)/(2*y*y))}const g=Math.min(1,d*m),_=.45+.55*(.5+.5*Math.sin(f*Math.PI*2+1.1)),p=(l*512+u)*4;a[p]=255*_+110*(1-_),a[p+1]=176*_+205*(1-_),a[p+2]=122*_+150*(1-_),a[p+3]=g*255}}return n.putImageData(r,0,0),s}function dv(){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),s=new Wn(e);if(s.colorSpace=Ce,s.wrapS=_i,!n)return s;const r=n.createImageData(1024,512),a=r.data;for(let o=0;o<512;o+=1){const l=(.5-(o+.5)/512)*Math.PI;for(let c=0;c<1024;c+=1){const d=c/1024*Math.PI*2,u=Math.max(0,Math.cos(d)),f=Math.pow(u,5),m=.075*Math.sin(d*2+.5)+.03*Math.sin(d*5+1.9),g=.08+.045*u,_=l-m,p=Math.exp(-(_*_)/(2*g*g)),h=Math.exp(-(_*_)/(2*(g*2.7)**2))*.34,y=Math.exp(-(_*_)/(2*.075*.075))*f*1.15,M=.55+.28*Math.sin(d*4.3+1.1)*Math.sin(d*7.7+2.3)+.17*Math.sin(d*13.1+.4);let v=(p*.6+h+y)*(.55+.45*M);v*=.55+.45*u;const L=Math.sin(d*37+l*21+.7)*Math.sin(d*19-l*33+1.9);v*=.9+.1*L;const A=.032*Math.sin(d*3+.9)+.018*Math.sin(d*8+2.2),T=.035+.055*Math.sin(d*2+2.4);v*=1-.68*Math.exp(-Math.pow((_-A)/.024,2)),v*=1-.3*Math.exp(-Math.pow((_-T)/.04,2));const C=Math.max(0,Math.min(1,v))*.62,b=(o*1024+c)*4;a[b]=206+46*f,a[b+1]=214+24*f,a[b+2]=244-28*f,a[b+3]=C*255}}return n.putImageData(r,0,0),s}function uv(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.4,"rgba(255, 255, 255, 0.55)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=s,e.fillRect(0,0,32,32)}const n=new Wn(t);return n.colorSpace=Ce,n}function hv(){const t=new Float32Array(216e3),e=new Float32Array(72e3*3);let n=8091973;const s=()=>(n=(n*1103515245+12345)%2147483648,n/2147483648);let r=0,a=0;for(;r<72e3&&a<72e3*24;){a+=1;const d=s()*Math.PI*2,u=Math.cos(d),f=Math.pow(Math.max(0,u),5),m=.075*Math.sin(d*2+.5)+.03*Math.sin(d*5+1.9),g=.085+.05*Math.max(0,u)+.02*f,_=(s()+s()+s()-1.5)*g,p=m+_,h=.032*Math.sin(d*3+.9)+.018*Math.sin(d*8+2.2);if(Math.abs(p-h)<.026&&s()<.9)continue;const y=.035+.055*Math.sin(d*2+2.4);if(Math.abs(p-y)<.012&&s()<.55)continue;const M=.5+.5*Math.sin(d*2+1.1)*Math.sin(d*5+2.3),v=.5+.5*Math.sin(d*9+.7),L=.2+.42*M+.18*v+.55*f;if(s()>L)continue;const A=Math.cos(p),T=96.5,C=r*3;t[C]=A*Math.cos(d)*T,t[C+1]=A*Math.sin(d)*T,t[C+2]=Math.sin(p)*T;const b=Math.max(0,u),S=(.16+.84*Math.pow(s(),1.9))*(.62+.38*M);e[C]=(.88+.12*b)*S,e[C+1]=(.9+.06*b)*S,e[C+2]=(1-.22*b)*S,r+=1}const o=new Pe;o.setAttribute("position",new Le(t,3)),o.setAttribute("color",new Le(e,3));const l=new Ru({size:1.9,sizeAttenuation:!1,map:uv(),vertexColors:!0,transparent:!0,opacity:.82,depthWrite:!1,blending:Oe}),c=new rl(o,l);return c.frustumCulled=!1,c}const fv=`
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // 贴着极限星等的星刚刚能看见，低于极限越多越亮
    float t = clamp((uLimitMagnitude - aMag) / 2.2, 0.0, 1.0);
    float brightness = pow(t, 0.85);

    vec4 world = modelMatrix * vec4(position, 1.0);
    float altitude = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.04, 0.16, altitude);

    // 暗星闪烁更明显，越靠近地平线抖得越厉害
    float low = 1.0 - smoothstep(0.02, 0.5, altitude);
    float twinkle = 1.0 - (0.06 + 0.12 * low) * (0.5 + 0.5 * sin(uTime * 2.3 + position.x * 0.4 + position.y * 0.7 + position.z * 0.5));

    vAlpha = brightness * horizonFade * 0.75 * twinkle;
    vColor = aColor;
    gl_PointSize = brightness < 0.01 ? 0.0 : (0.9 + 1.7 * brightness) * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function pv(i=38e4){const t=new Float32Array(i*3),e=new Float32Array(i),n=new Float32Array(i*3);let s=57341;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let c=0;c<i;c+=1){const d=r()*Math.PI*2,u=r()*2-1,f=Math.asin(u),m=Math.cos(f),g=qn-1;t[c*3]=m*Math.cos(d)*g,t[c*3+1]=m*Math.sin(d)*g,t[c*3+2]=u*g,e[c]=11.8+r()*3.6;const _=r();let p=.92,h=.94,y=1;_<.2?(p=.74,h=.83,y=1):_>.82&&(p=1,h=.87,y=.7);const M=.84+r()*.16;n[c*3]=p*M,n[c*3+1]=h*M,n[c*3+2]=y*M}const a=new Pe;a.setAttribute("position",new Le(t,3)),a.setAttribute("aMag",new Le(e,1)),a.setAttribute("aColor",new Le(n,3));const o=new Hn({uniforms:{uPixelRatio:{value:1},uLimitMagnitude:{value:7},uTime:{value:0}},vertexShader:fv,fragmentShader:Iu,transparent:!0,depthWrite:!1,blending:Oe}),l=new rl(a,o);return l.frustumCulled=!1,l}class mv{group=new Ht;geometry=new Pe;material;starField=new Ht;milkyWay=new Ht;milkyWayPoints;milkyWayGlow;faintStars=new Ht;faintPoints;faintMaterial;domeMaterial;dayMaterial;glowMaterial;moonlight=0;daylight=0;milkyWayOpacity=.8;e1=new R;e2=new R;e3=new R;eqE1=new R;eqE2=new R;eqE3=new R;basis=new le;constructor(t){const e=t.length,n=new Float32Array(e*3),s=new Float32Array(e),r=new Float32Array(e*3),a=new Float32Array(e);t.forEach((u,f)=>{a[f]=u.mag,s[f]=.92+f*37%17/17*.22;const[m,g,_]=K_(u.bv);r[f*3]=m,r[f*3+1]=g,r[f*3+2]=_;const p=u.ra*bt,h=u.dec*bt,y=Math.cos(h);n[f*3]=y*Math.cos(p)*qn,n[f*3+1]=y*Math.sin(p)*qn,n[f*3+2]=Math.sin(h)*qn}),this.geometry.setAttribute("position",new Le(n,3)),this.geometry.setAttribute("aMag",new Le(a,1)),this.geometry.setAttribute("aSize",new Le(s,1)),this.geometry.setAttribute("aColor",new Le(r,3)),this.material=new Hn({uniforms:{uPixelRatio:{value:1},uLimitMagnitude:{value:6},uTime:{value:0}},vertexShader:av,fragmentShader:Iu,transparent:!0,depthWrite:!1,blending:Oe}),this.domeMaterial=new ze({map:ov(),side:Be,depthWrite:!1});const o=new K(new Mn(qn-1,32,24),this.domeMaterial);o.renderOrder=-100,o.frustumCulled=!1,this.group.add(o),this.dayMaterial=new ze({map:cv(),side:Be,transparent:!0,opacity:0,depthWrite:!1});const l=new K(new Mn(qn-1.5,32,24),this.dayMaterial);l.renderOrder=-99,l.frustumCulled=!1,this.group.add(l),this.glowMaterial=new ze({map:lv(),side:Be,transparent:!0,opacity:.55,depthWrite:!1,blending:Oe});const c=new K(new Rt(qn-3,qn-3,46,96,1,!0),this.glowMaterial);c.position.y=21,c.renderOrder=-90,c.frustumCulled=!1,this.group.add(c),this.milkyWayGlow=new K(new Mn(qn-2,48,32),new ze({map:dv(),transparent:!0,opacity:.6,depthWrite:!1,blending:Oe,side:Be})),this.milkyWayGlow.frustumCulled=!1,this.milkyWayGlow.renderOrder=-80,this.milkyWayPoints=hv(),this.milkyWayPoints.renderOrder=-80,this.milkyWay.add(this.milkyWayGlow,this.milkyWayPoints),this.group.add(this.milkyWay),this.faintPoints=pv(),this.faintMaterial=this.faintPoints.material,this.faintStars.add(this.faintPoints),this.group.add(this.faintStars);const d=new rl(this.geometry,this.material);d.frustumCulled=!1,this.starField.add(d),this.group.add(this.starField),this.group.add(gv())}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t,this.faintMaterial.uniforms.uPixelRatio.value=t,this.milkyWayPoints.material.size=1.9*t}setLimitMagnitude(t){this.material.uniforms.uLimitMagnitude.value=t,this.faintMaterial.uniforms.uLimitMagnitude.value=t,this.faintPoints.visible=t>8.6}setMoonlight(t){this.moonlight=Math.max(0,Math.min(1,t));const e=1+this.moonlight*2.1;this.domeMaterial.color.setRGB(e*.92,e*.96,e),this.syncGlow(),this.setMilkyWayOpacity(this.milkyWayOpacity)}setDaylight(t){this.daylight=Math.max(0,Math.min(1,t)),this.dayMaterial.opacity=this.daylight,this.syncGlow(),this.setMilkyWayOpacity(this.milkyWayOpacity)}syncGlow(){this.glowMaterial.opacity=(.55+this.moonlight*.3)*(1-this.daylight*.85)}setMilkyWayOpacity(t){this.milkyWayOpacity=t;const e=(1-this.moonlight*.78)*(1-this.daylight*.96);this.milkyWayGlow.material.opacity=t*.75*e,this.milkyWayPoints.material.opacity=t*.97*e}update(t,e,n){const s=performance.now()*.001;this.material.uniforms.uTime.value=s,this.faintMaterial.uniforms.uTime.value=s;const r=Xn(t,n),a=Ye(Id.ra,Id.dec,r,e),o=Ye(Dd.ra,Dd.dec,r,e),l=a.altitude*bt,c=a.azimuth*bt;this.e3.set(Math.cos(l)*Math.sin(c),Math.sin(l),-Math.cos(l)*Math.cos(c));const d=o.altitude*bt,u=o.azimuth*bt;this.e1.set(Math.cos(d)*Math.sin(u),Math.sin(d),-Math.cos(d)*Math.cos(u)),this.e2.crossVectors(this.e3,this.e1).normalize(),this.basis.makeBasis(this.e1,this.e2,this.e3),this.milkyWay.quaternion.setFromRotationMatrix(this.basis);const f=Ye(0,0,r,e),m=Ye(90,0,r,e),g=Ye(0,90,r,e);this.eqE1.set(Math.cos(f.altitude*bt)*Math.sin(f.azimuth*bt),Math.sin(f.altitude*bt),-Math.cos(f.altitude*bt)*Math.cos(f.azimuth*bt)),this.eqE2.set(Math.cos(m.altitude*bt)*Math.sin(m.azimuth*bt),Math.sin(m.altitude*bt),-Math.cos(m.altitude*bt)*Math.cos(m.azimuth*bt)),this.eqE3.set(Math.cos(g.altitude*bt)*Math.sin(g.azimuth*bt),Math.sin(g.altitude*bt),-Math.cos(g.altitude*bt)*Math.cos(g.azimuth*bt)),this.basis.makeBasis(this.eqE1,this.eqE2,this.eqE3),this.faintStars.quaternion.setFromRotationMatrix(this.basis),this.starField.quaternion.setFromRotationMatrix(this.basis)}}function gv(){const i=new Ht,t=new K(new rs(qn,96),new ze({color:263690}));return t.rotation.x=-Math.PI/2,t.position.y=-.15,i.add(t),i}const Is=[{focalLengthMm:25,apparentFovDeg:52},{focalLengthMm:10,apparentFovDeg:52}],_v=6;function Ws(i,t){const e=i*bt,n=t*bt,s=Math.cos(e);return[s*Math.sin(n),Math.sin(e),-s*Math.cos(n)]}function Du(i,t,e){const n=Math.hypot(i,t,e)||1,s=Math.asin(rn(t/n,-1,1))*je,r=(Math.atan2(i,-e)*je%360+360)%360;return{altitude:s,azimuth:r}}function vv(i,t){const e=i*bt,n=t*bt,s=Math.cos(n);return[-Math.sin(e)*s,Math.sin(n),-Math.cos(e)*s]}function Ya(i,t,e){const n=Math.hypot(i,t,e)||1;return{yaw:Math.atan2(-i,-e)*je,pitch:Math.asin(rn(t/n,-1,1))*je}}function Uu(i,t){const e=i[0]*t[0]+i[1]*t[1]+i[2]*t[2];return Math.acos(rn(e,-1,1))*je}class Nu{setup={level:0,balance:0,polar:0,finder:0};aimYaw=0;aimPitch=35;errorYaw=0;errorPitch=0;driftYaw=0;driftPitch=0;constructor(t=Math.random){this.refresh(t)}refresh(t=Math.random){const e=this.pointingErrorDeg(),n=t()*Math.PI*2,s=Math.max(Math.cos(this.aimPitch*bt),.25);this.errorYaw=e*Math.sin(n)/s,this.errorPitch=e*Math.cos(n);const r=this.driftDegPerSec(),a=t()*Math.PI*2;this.driftYaw=r*Math.sin(a),this.driftPitch=r*Math.cos(a)}pointingErrorDeg(){return 2.6*(1-this.setup.polar)+1.1*(1-this.setup.finder)+.6*(1-this.setup.level)}driftDegPerSec(){return .05*(1-this.setup.balance)}pointing(){return vv(this.aimYaw+this.errorYaw,this.aimPitch+this.errorPitch)}aimingAt(t,e){this.aimYaw=-e,this.aimPitch=rn(t,-10,89)}slew(t,e){this.aimYaw+=t,this.aimPitch=rn(this.aimPitch+e,-8,89.5)}tick(t){this.aimYaw+=this.driftYaw*t,this.aimPitch=rn(this.aimPitch+this.driftPitch*t,-8,89.5)}errorArcmin(){return this.pointingErrorDeg()*60}get assembled(){return this.setup.level>.85&&this.setup.polar>.85&&this.setup.finder>.85}get calibrated(){return this.assembled&&this.setup.balance>.75}}const Qe=100;function Js(i,t){const e=document.createElement("canvas");e.width=i,e.height=i;const n=e.getContext("2d");n&&t(n,i);const s=new Wn(e);return s.colorSpace=Ce,s}function Mv(){return Js(1024,(i,t)=>{const e=i.createLinearGradient(0,0,t,t);e.addColorStop(0,"#cfcabd"),e.addColorStop(.5,"#b8b3a6"),e.addColorStop(1,"#a29d92"),i.fillStyle=e,i.fillRect(0,0,t,t),i.fillStyle="rgba(92, 96, 104, 0.55)";const n=[[.3,.3,.16,.1],[.46,.24,.12,.08],[.6,.36,.1,.09],[.22,.5,.13,.08],[.68,.22,.08,.06]];for(const[a,o,l,c]of n)i.beginPath(),i.ellipse(a*t,o*t,l*t,c*t,0,0,Math.PI*2),i.fill();let s=20231;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let a=0;a<220;a+=1){const o=r()*t,l=r()*t,c=2+r()*r()*26;i.beginPath(),i.arc(o,l,c,0,Math.PI*2),i.fillStyle=`rgba(72, 76, 84, ${.12+r()*.2})`,i.fill(),i.beginPath(),i.arc(o-c*.12,l-c*.12,c*.82,0,Math.PI*2),i.strokeStyle=`rgba(226, 222, 210, ${.1+r()*.22})`,i.lineWidth=Math.max(1,c*.16),i.stroke()}})}function xv(){return Js(256,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(200, 214, 255, 0.5)"),e.addColorStop(.35,"rgba(150, 175, 235, 0.16)"),e.addColorStop(1,"rgba(90, 120, 190, 0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}class yv{group=new Ht;mesh;glow;sunlight=new Nc(16774885,2.1);daylight=0;constructor(){this.mesh=new K(new Mn(1,48,32),new G_({map:Mv(),transparent:!0})),this.mesh.layers.set(1),this.group.add(this.mesh),this.glow=new Bi(new Mi({map:xv(),transparent:!0,depthWrite:!1,blending:Oe})),this.group.add(this.glow),this.group.add(this.sunlight),this.sunlight.layers.set(1),this.group.add(this.sunlight.target)}setDaylight(t){this.daylight=Math.max(0,Math.min(1,t)),this.mesh.material.opacity=1-this.daylight*.85,this.glow.material.opacity=Math.max(0,1-this.daylight*1.2)}update(t,e,n){const s=Xn(t,n),r=qa(t),a=Ye(r.ra,r.dec,s,e),[o,l,c]=Ws(a.altitude,a.azimuth),d=Qe*Math.tan(r.angularRadiusDeg*bt);this.mesh.position.set(o*Qe,l*Qe,c*Qe),this.mesh.scale.setScalar(d),this.glow.position.copy(this.mesh.position),this.glow.scale.setScalar(d*7),this.group.visible=a.altitude>-2;const u=$a(t),f=Ye(u.ra,u.dec,s,e),[m,g,_]=Ws(f.altitude,f.azimuth);this.sunlight.position.set(m*Qe*1.6,g*Qe*1.6,_*Qe*1.6),this.sunlight.target.position.set(0,0,0)}}const Sv={galaxy:"#b9c0cf",nebula:"#c9a4ab",cluster:"#c6cfdd",planetary:"#a8c8c0"};function Ud(i,t,e){return Js(128,(n,s)=>{const r=Sv[i]??"#dfe6f5",a=s/2,o=(d,u,f,m)=>{const g=n.createRadialGradient(d,u,0,d,u,f);g.addColorStop(0,`rgba(226, 230, 238, ${m})`),g.addColorStop(.4,`rgba(190, 198, 214, ${m*.42})`),g.addColorStop(1,"rgba(150, 160, 190, 0)"),n.fillStyle=g,n.beginPath(),n.arc(d,u,f,0,Math.PI*2),n.fill()};if(!e){if(i==="galaxy")n.save(),n.translate(a,a),n.rotate(-.45),n.scale(1,.55),o(0,0,a*.92,.4),n.restore(),o(a,a,a*.16,.3);else if(i==="nebula")o(a*.8,a*.92,s*.3,.32),o(a*1.18,a*.84,s*.24,.24);else if(i==="planetary")o(a,a,s*.3,.34);else{o(a,a,s*.34,.28);for(let d=0;d<16;d+=1)n.fillStyle="rgba(220, 226, 240, 0.35)",n.beginPath(),n.arc(a+(Math.random()-.5)*s*.4,a+(Math.random()-.5)*s*.4,.9,0,Math.PI*2),n.fill()}return}let l=t;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);if(i==="galaxy"){n.save(),n.translate(a,a),n.rotate(-.5);const d=n.createRadialGradient(0,0,0,0,0,a);d.addColorStop(0,"rgba(226, 230, 238, 0.6)"),d.addColorStop(.25,"rgba(190, 198, 214, 0.3)"),d.addColorStop(.6,"rgba(160, 172, 200, 0.1)"),d.addColorStop(1,"rgba(140, 155, 190, 0)"),n.fillStyle=d,n.scale(1,.5),n.beginPath(),n.arc(0,0,a,0,Math.PI*2),n.fill(),n.restore()}else if(i==="cluster"){for(let d=0;d<90;d+=1){const u=c()*Math.PI*2,f=Math.pow(c(),.7)*a*.92,m=a+Math.cos(u)*f,g=a+Math.sin(u)*f,_=.6+c()*1.6;n.fillStyle=r,n.globalAlpha=.2+c()*.45,n.beginPath(),n.arc(m,g,_,0,Math.PI*2),n.fill()}n.globalAlpha=1}else if(i==="planetary")n.strokeStyle=r,n.globalAlpha=.55,n.lineWidth=s*.12,n.beginPath(),n.arc(a,a,a*.55,0,Math.PI*2),n.stroke(),n.globalAlpha=.18,n.fillStyle=r,n.beginPath(),n.arc(a,a,a*.42,0,Math.PI*2),n.fill(),n.globalAlpha=1;else{for(let d=0;d<7;d+=1){const u=a+(c()-.5)*s*.5,f=a+(c()-.5)*s*.5,m=s*(.12+c()*.22),g=n.createRadialGradient(u,f,0,u,f,m);g.addColorStop(0,"rgba(228, 196, 200, 0.3)"),g.addColorStop(.4,"rgba(196, 148, 158, 0.14)"),g.addColorStop(1,"rgba(150, 110, 130, 0)"),n.fillStyle=g,n.fillRect(0,0,s,s)}for(let d=0;d<5;d+=1)n.fillStyle="rgba(255, 255, 255, 0.85)",n.beginPath(),n.arc(a+(c()-.5)*s*.4,a+(c()-.5)*s*.4,1.4,0,Math.PI*2),n.fill()}})}function bv(){return Js(256,(i,t)=>{const e=t/2,n=i.createRadialGradient(e,e,0,e,e,e);n.addColorStop(0,"rgba(255, 255, 255, 1)"),n.addColorStop(.1,"rgba(255, 252, 236, 1)"),n.addColorStop(.16,"rgba(255, 238, 190, 0.85)"),n.addColorStop(.32,"rgba(255, 208, 130, 0.28)"),n.addColorStop(.6,"rgba(255, 186, 105, 0.1)"),n.addColorStop(1,"rgba(255, 170, 90, 0)"),i.fillStyle=n,i.fillRect(0,0,t,t)})}class wv{group=new Ht;material;sprite;constructor(){this.material=new Mi({map:bv(),transparent:!0,opacity:0,depthWrite:!1,blending:Oe}),this.sprite=new Bi(this.material),this.sprite.scale.setScalar(9),this.group.add(this.sprite),this.group.visible=!1}update(t,e,n){const s=Xn(t,n),r=$a(t),a=Ye(r.ra,r.dec,s,e),[o,l,c]=Ws(a.altitude,a.azimuth),d=Qe-3;this.sprite.position.set(o*d,l*d,c*d);const u=Math.max(0,Math.min(1,(a.altitude+5)/6));this.material.opacity=u,this.group.visible=u>.01;const f=Math.max(0,Math.min(1,1-a.altitude/20));this.material.color.setRGB(1,.95-f*.35,.82-f*.55)}}function Ev(i){const t=Math.max(1,Math.PI*Math.pow(i.sizeArcmin*60/2,2));return i.magnitude+2.5*Math.log10(t)}class Tv{group=new Ht;sprites=[];constructor(t){t.filter(e=>e.kind==="galaxy"||e.kind==="nebula"||e.kind==="cluster"||e.kind==="planetary").forEach((e,n)=>{const s=e.sizeArcmin/60,r=Math.max(.35,Qe*Math.tan(s*bt)),a=new Bi(new Mi({map:Ud(e.kind,1013+n*37,!1),transparent:!0,opacity:0,depthWrite:!1,blending:Oe}));a.scale.setScalar(r*1.2),a.visible=!1;const o=new Bi(new Mi({map:Ud(e.kind,1013+n*37,!0),transparent:!0,opacity:0,depthWrite:!1,blending:Oe}));o.scale.setScalar(r),o.visible=!1,this.group.add(a,o),this.sprites.push({target:e,blur:a,sharp:o,brightness:Ev(e)})})}setVisible(t){this.group.visible=t}setContrast(t){const e=Math.max(0,Math.min(1,(t.apertureMm-55)/170));for(const n of this.sprites){const s=n.target.kind==="nebula"||n.target.kind==="planetary",r=t.filter&&s?.9:0,a=23.4+2.5*Math.log10(Math.max(t.apertureMm,40)/80)+r-t.skyBrightness*2.1-t.daylight*12,l=.1+.82*Math.max(0,Math.min(1,(a-n.brightness)/2.2));n.blur.material.opacity=l*(1-.5*e),n.sharp.material.opacity=l*(.12+.88*e)}}update(t,e,n){const s=Xn(t,n);for(const{target:r,blur:a,sharp:o}of this.sprites){const l=Ye(r.ra,r.dec,s,e),[c,d,u]=Ws(l.altitude,l.azimuth),f=this.group.visible&&l.altitude>0;a.position.set(c*Qe,d*Qe,u*Qe),o.position.copy(a.position),a.visible=f,o.visible=f}}}const Av=new Set(["mars","jupiter","saturn"]);function Cv(i){return Js(512,(t,e)=>{const n=e/2,s=(r,a,o,l)=>{const c=t.createRadialGradient(n-r*.32,n-r*.32,r*.08,n,n,r);c.addColorStop(0,a),c.addColorStop(.6,o),c.addColorStop(1,l),t.fillStyle=c,t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fill()};if(i==="saturn"){t.save(),t.translate(n,n),t.rotate(-.16),t.scale(1,.3),t.strokeStyle="rgba(214, 198, 158, 0.88)",t.lineWidth=e*.075,t.beginPath(),t.arc(0,0,e*.46,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(110, 96, 70, 0.55)",t.lineWidth=e*.018,t.beginPath(),t.arc(0,0,e*.39,0,Math.PI*2),t.stroke(),t.restore(),s(e*.26,"#f2e7c6","#d9c79a","#8e7a52"),t.save(),t.beginPath(),t.arc(n,n,e*.26,0,Math.PI*2),t.clip(),t.fillStyle="rgba(160, 138, 96, 0.22)";for(let r=0;r<6;r+=1)t.beginPath(),t.ellipse(n,n+(r-2.5)*e*.055,e*.3,e*.022,0,0,Math.PI*2),t.fill();t.restore();return}if(i==="jupiter"){s(e*.3,"#f5ecd2","#dcc9a1","#8b7854"),t.save(),t.beginPath(),t.arc(n,n,e*.3,0,Math.PI*2),t.clip();const r=[[-.2,.07,"rgba(150, 118, 80, 0.3)"],[-.05,.055,"rgba(176, 146, 108, 0.28)"],[.09,.06,"rgba(140, 108, 74, 0.3)"],[.22,.05,"rgba(166, 138, 100, 0.24)"]];for(const[a,o,l]of r)t.fillStyle=l,t.beginPath(),t.ellipse(n,n+a*e,e*.32,o*e,0,0,Math.PI*2),t.fill();t.fillStyle="rgba(184, 96, 62, 0.75)",t.beginPath(),t.ellipse(n+e*.1,n+e*.11,e*.055,e*.032,.1,0,Math.PI*2),t.fill(),t.restore();return}s(e*.32,"#e08a5a","#c05a32","#7d301c"),t.save(),t.beginPath(),t.arc(n,n,e*.32,0,Math.PI*2),t.clip(),t.fillStyle="rgba(78, 44, 34, 0.35)";for(const[r,a,o,l,c]of[[-.12,-.04,.16,.06,.3],[.1,.1,.12,.05,-.4],[-.04,.19,.09,.035,.1]])t.beginPath(),t.ellipse(n+r*e,n+a*e,o*e,l*e,c,0,Math.PI*2),t.fill();t.fillStyle="rgba(246, 240, 226, 0.9)",t.beginPath(),t.ellipse(n,n-e*.29,e*.1,e*.035,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(n,n+e*.31,e*.08,e*.028,0,0,Math.PI*2),t.fill(),t.restore()})}function Rv(){return Js(32,(i,t)=>{const e=i.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.35,"rgba(220, 228, 245, 0.7)"),e.addColorStop(1,"rgba(180, 200, 235, 0)"),i.fillStyle=e,i.fillRect(0,0,t,t)})}class Pv{group=new Ht;bodies=[];constructor(t){const e=Rv(),n=[-2.6,2.2,-4.3,5.1];for(const s of t){if(s.kind!=="planet"||!Av.has(s.id))continue;const r=new Bi(new Mi({map:Cv(s.id),transparent:!0,depthWrite:!1}));r.visible=!1,this.group.add(r);const a=[];if(s.id==="jupiter")for(let o=0;o<n.length;o+=1){const l=new Bi(new Mi({map:e,transparent:!0,depthWrite:!1,blending:Oe}));l.visible=!1,this.group.add(l),a.push(l)}this.bodies.push({id:s.id,sprite:r,sizeArcmin:s.sizeArcmin,moons:a})}this.offsets=n}offsets;update(t,e,n,s,r,a){const o=Xn(t,n),l=new R(1,0,0).applyQuaternion(s.quaternion),c=Math.max(0,Math.min(1,1-a*1.2));for(const d of this.bodies){const u=hl(d.id,t),f=Ye(u.ra,u.dec,o,e),[m,g,_]=Ws(f.altitude,f.azimuth),p=this.group.visible&&f.altitude>-1,h=Math.max(.01,Qe*Math.tan(d.sizeArcmin/60*bt)),y=Math.max(h,r);d.sprite.position.set(m*Qe,g*Qe,_*Qe),d.sprite.scale.setScalar(y),d.sprite.material.opacity=c,d.sprite.visible=p;for(let M=0;M<d.moons.length;M+=1){const v=d.moons[M];v.position.copy(d.sprite.position).addScaledVector(l,this.offsets[M]*y*.5),v.scale.setScalar(y*.16),v.material.opacity=c,v.visible=p&&r===0}}}}function Lv(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255, 250, 235, 1)"),s.addColorStop(.25,"rgba(255, 226, 170, 0.85)"),s.addColorStop(.55,"rgba(255, 170, 90, 0.32)"),s.addColorStop(1,"rgba(255, 140, 60, 0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}const n=new Wn(t);return n.colorSpace=Ce,n}class Iv{group=new Ht;streaks=[];frozen=[];frozenMaterial=new yr({color:14083327,transparent:!0,opacity:.38,depthWrite:!1,blending:Oe});frozenFireballMaterial=new yr({color:16769707,transparent:!0,opacity:.7,depthWrite:!1,blending:Oe});glowTexture=Lv();recording=!1;constructor(t=2){for(let e=0;e<t;e+=1){const n=new Pe;n.setAttribute("position",new Le(new Float32Array(6),3));const s=new yr({color:14477567,transparent:!0,opacity:0,depthWrite:!1,blending:Oe}),r=new Dc(n,s);r.frustumCulled=!1,this.group.add(r);const a=new Mi({map:this.glowTexture,transparent:!0,opacity:0,depthWrite:!1,blending:Oe}),o=new Bi(a);o.visible=!1,o.scale.setScalar(2.6),this.group.add(o);const l={geometry:n,material:s,glow:o,glowMaterial:a,origin:new R,direction:new R,length:1,age:0,duration:.6,cooldown:12+e*14,fireball:!1};this.streaks.push(l)}}update(t){for(const e of this.streaks){if(e.material.opacity<=0){e.cooldown-=t,e.cooldown<=0&&this.launch(e);continue}e.age+=t;const n=e.age/e.duration;if(n>=1){this.recording&&this.freeze(e),e.material.opacity=0,e.glowMaterial.opacity=0,e.glow.visible=!1,e.cooldown=26+Math.random()*30;continue}const s=Math.min(1,n*2.4),a=Math.max(0,n*2.4-1)*e.length,o=s*e.length,l=e.geometry.getAttribute("position");l.setXYZ(0,e.origin.x+e.direction.x*a,e.origin.y+e.direction.y*a,e.origin.z+e.direction.z*a),l.setXYZ(1,e.origin.x+e.direction.x*o,e.origin.y+e.direction.y*o,e.origin.z+e.direction.z*o),l.needsUpdate=!0;const c=Math.sin(Math.PI*n);e.material.opacity=c*(e.fireball?1:.85),e.fireball&&(e.glow.visible=!0,e.glow.position.set(e.origin.x+e.direction.x*o,e.origin.y+e.direction.y*o,e.origin.z+e.direction.z*o),e.glowMaterial.opacity=c,e.glow.scale.setScalar(2.2+1.6*c))}}get trailCount(){return this.frozen.length}get fireballCount(){return this.frozen.filter(t=>t.fireball).length}startRecording(){this.recording=!0}stopRecording(){this.recording=!1}clearTrails(){for(const t of this.frozen)this.group.remove(t.line),t.line.geometry.dispose();this.frozen.length=0}freeze(t){const e=t.geometry.getAttribute("position"),n=new Pe;n.setAttribute("position",e.clone());const s=new Dc(n,t.fireball?this.frozenFireballMaterial:this.frozenMaterial);if(s.frustumCulled=!1,this.group.add(s),this.frozen.push({line:s,fireball:t.fireball}),this.frozen.length>26){const r=this.frozen.shift();r&&(this.group.remove(r.line),r.line.geometry.dispose())}}launch(t){const e=Math.random()*Math.PI*2,n=(25+Math.random()*55)*(Math.PI/180),s=96,r=Math.cos(n);t.origin.set(r*Math.sin(e)*s,Math.sin(n)*s,-r*Math.cos(e)*s);const a=new R().randomDirection();t.direction.crossVectors(t.origin,a).normalize(),t.fireball=Math.random()<.09,t.fireball?(t.length=30+Math.random()*26,t.age=0,t.duration=1+Math.random()*.6,t.material.color.setHex(16771522),t.material.opacity=1e-4,t.glow.visible=!0,t.glowMaterial.opacity=1e-4,t.glow.position.copy(t.origin)):(t.length=10+Math.random()*24,t.age=0,t.duration=.45+Math.random()*.5,t.material.color.setHex(14477567),t.material.opacity=1e-4,t.glow.visible=!1,t.glowMaterial.opacity=0)}}const Dv=`
  varying vec3 vDirection;

  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Uv=`
  uniform float uTime;
  uniform float uIntensity;
  varying vec3 vDirection;

  void main() {
    vec3 dir = normalize(vDirection);
    float altitude = asin(clamp(dir.y, -1.0, 1.0));
    float azimuth = atan(dir.x, -dir.z);

    // 北侧最亮，南边只留一点余光
    float north = smoothstep(-0.4, 0.62, cos(azimuth));
    float band = smoothstep(0.03, 0.17, altitude) * (1.0 - smoothstep(0.72, 1.08, altitude));

    // 帘幕的竖向条纹，缓慢漂移
    float drift = uTime * 0.06;
    float longWave = sin(azimuth * 3.0 - drift * 1.4 + sin(azimuth * 1.7 + drift) * 1.2);
    float rays = 0.5 + 0.5 * sin(azimuth * 16.0 + drift * 3.0 + longWave * 2.4);
    rays = pow(rays, 1.7);
    float ripple = 0.72 + 0.28 * sin(altitude * 11.0 - uTime * 0.45 + azimuth * 5.0);

    float curtain = band * north * (0.35 + 0.85 * rays) * ripple;
    float horizonFade = smoothstep(0.02, 0.09, altitude);

    vec3 green = vec3(0.16, 0.95, 0.46);
    vec3 teal = vec3(0.32, 0.9, 0.72);
    vec3 magenta = vec3(0.82, 0.28, 0.72);
    vec3 color = mix(green, teal, 0.4);
    color = mix(color, magenta, smoothstep(0.55, 0.95, altitude) * 0.45);

    gl_FragColor = vec4(color, curtain * horizonFade * uIntensity);
  }
`;class Nv{group=new Ht;material;enabled=!1;constructor(){this.material=new Hn({vertexShader:Dv,fragmentShader:Uv,uniforms:{uTime:{value:0},uIntensity:{value:0}},side:Be,transparent:!0,depthWrite:!1,blending:Oe});const t=new K(new Mn(87,96,48),this.material);t.frustumCulled=!1,t.renderOrder=-60,this.group.add(t),this.group.visible=!1}setEnabled(t){this.enabled=t,t||(this.group.visible=!1)}update(t,e){if(!this.enabled){this.group.visible=!1;return}const n=Math.max(0,1-e*1.15),s=.72+.28*Math.sin(t*.09),r=n*s;this.material.uniforms.uIntensity.value=r,this.material.uniforms.uTime.value=t,this.group.visible=r>.02}}class Fv{context=null;master=null;windGain=null;cricketGain=null;cricketTimer=0;enabled=!0;started=!1;start(){if(this.started){this.context?.resume();return}if(typeof window.AudioContext!="function")return;const t=new window.AudioContext,e=t.createGain();e.gain.value=this.enabled?.55:0,e.connect(t.destination);const n=this.makeNoise(t,3),s=t.createBufferSource();s.buffer=n,s.loop=!0;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=420,r.Q.value=.6;const a=t.createGain();a.gain.value=.055,s.connect(r).connect(a).connect(e),s.start();const o=t.createOscillator();o.frequency.value=.07;const l=t.createGain();l.gain.value=180,o.connect(l).connect(r.frequency),o.start();const c=t.createOscillator();c.frequency.value=.13;const d=t.createGain();d.gain.value=.022,c.connect(d).connect(a.gain),c.start();const u=t.createGain();u.gain.value=.02,u.connect(e),this.context=t,this.master=e,this.windGain=a,this.cricketGain=u,this.started=!0,this.scheduleCricket()}setIndoor(t){if(!this.context||!this.windGain||!this.cricketGain)return;const e=this.context.currentTime;this.windGain.gain.setTargetAtTime(t?.018:.055,e,.4),this.cricketGain.gain.setTargetAtTime(t?.002:.02,e,.4)}shutter(){const t=this.context,e=this.master;if(!t||!e||!this.enabled)return;const n=t.currentTime,s=t.createOscillator();s.type="square",s.frequency.setValueAtTime(2400,n),s.frequency.exponentialRampToValueAtTime(760,n+.045);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.16,n+.004),r.gain.exponentialRampToValueAtTime(1e-4,n+.075),s.connect(r).connect(e),s.start(n),s.stop(n+.09);const a=t.createBufferSource();a.buffer=this.makeNoise(t,.09);const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=1600;const l=t.createGain();l.gain.setValueAtTime(.12,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.06),a.connect(o).connect(l).connect(e),a.start(n)}toggleMute(){return this.enabled=!this.enabled,this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?.55:0,this.context.currentTime,.05),!this.enabled}get muted(){return!this.enabled}makeNoise(t,e){const n=Math.max(1,Math.floor(t.sampleRate*e)),s=t.createBuffer(1,n,t.sampleRate),r=s.getChannelData(0);for(let a=0;a<n;a+=1)r[a]=Math.random()*2-1;return s}scheduleCricket=()=>{const t=this.context,e=this.cricketGain;if(!t||!e)return;const n=t.currentTime,s=2+Math.floor(Math.random()*3),r=3800+Math.random()*900;for(let o=0;o<s;o+=1){const l=n+o*.055,c=t.createOscillator();c.type="triangle",c.frequency.value=r;const d=t.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.7,l+.008),d.gain.exponentialRampToValueAtTime(1e-4,l+.042),c.connect(d).connect(e),c.start(l),c.stop(l+.05)}const a=420+Math.random()*900;this.cricketTimer=window.setTimeout(this.scheduleCricket,a)};dispose(){window.clearTimeout(this.cricketTimer),this.context?.close()}}const Fu=1.65,Ov=2.4,zv=4.2,pr=.34,Bv=17;class kv{position=new R(.4,0,5.2);yaw=.12;pitch=-.05;velocity=new R;bobPhase=0;bobAmount=0;bounds={kind:"circle",radius:Bv};setCircleBounds(t){this.bounds={kind:"circle",radius:t}}setRectBounds(t){this.bounds={kind:"rect",rect:t}}look(t,e,n=.0022){this.yaw-=t*n,this.pitch=rn(this.pitch-e*n,-1.15,1.15)}update(t,e,n,s=[]){const r=new R(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),a=new R(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=new R;e.forward&&o.add(r),e.back&&o.sub(r),e.right&&o.add(a),e.left&&o.sub(a);const l=e.run?zv:Ov;o.lengthSq()>0&&o.normalize().multiplyScalar(l);const c=1-Math.exp(-12*t);this.velocity.lerp(o,c),this.position.addScaledVector(this.velocity,t),this.position.y=0,this.resolveCollisions(n,s);const d=this.velocity.length();this.bobPhase+=d*t*2.2,this.bobAmount+=((d>.2?1:0)-this.bobAmount)*c}resolveCollisions(t,e){for(const n of t){const s=this.position.x-n.x,r=this.position.z-n.z,a=n.radius+pr,o=Math.hypot(s,r);if(o<a&&o>1e-4){const l=(a-o)/o;this.position.x+=s*l,this.position.z+=r*l}else o<=1e-4&&(this.position.x+=a)}for(const n of e){const s=n.minX-pr,r=n.maxX+pr,a=n.minZ-pr,o=n.maxZ+pr,{x:l,z:c}=this.position;if(l<=s||l>=r||c<=a||c>=o)continue;const d=l-s,u=r-l,f=c-a,m=o-c,g=Math.min(d,u,f,m);g===d?this.position.x=s:g===u?this.position.x=r:g===f?this.position.z=a:this.position.z=o}if(this.bounds.kind==="circle"){const n=Math.hypot(this.position.x,this.position.z);if(n>this.bounds.radius){const s=this.bounds.radius/n;this.position.x*=s,this.position.z*=s}}else{const{minX:n,maxX:s,minZ:r,maxZ:a}=this.bounds.rect;this.position.x=rn(this.position.x,n,s),this.position.z=rn(this.position.z,r,a)}}applyTo(t){const e=Math.sin(this.bobPhase*2)*.022*this.bobAmount;t.position.set(this.position.x,Fu+e,this.position.z),t.rotation.set(this.pitch,this.yaw,Math.sin(this.bobPhase)*.006*this.bobAmount,"YXZ")}viewDirection(){return new R(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}}const Dr=[{id:"newton150",name:"150 mm 牛顿反射镜",subtitle:"f/8 · 赤道仪",type:"newton",apertureMm:150,focalLengthMm:1200,price:0,tubeColor:14673650,accentColor:12618302,tubeRadius:.115,tubeLength:.86,description:"社团传下来的老镜子，口径够用、焦距长，配 25 mm 目镜就是 48 倍。"},{id:"travel80",name:"80 mm 折射旅行镜",subtitle:"f/6.25 · 赤道仪",type:"refractor",apertureMm:80,focalLengthMm:500,price:1200,tubeColor:3752527,accentColor:10135480,tubeRadius:.07,tubeLength:.46,description:"轻便好带，视场宽，拍大星座和银河段最顺手，但分辨行星细节就不行了。"},{id:"apo102",name:"102 mm ED 折射镜",subtitle:"f/7 · 赤道仪",type:"refractor",apertureMm:102,focalLengthMm:714,price:2600,tubeColor:15659768,accentColor:13672522,tubeRadius:.082,tubeLength:.62,description:"ED 玻璃消色差，星点干净锐利，是目视和拍月面的甜点口径。"},{id:"newton200",name:"200 mm 牛顿反射镜",subtitle:"f/5 · 赤道仪",type:"newton",apertureMm:200,focalLengthMm:1e3,price:4200,tubeColor:1975342,accentColor:7310261,tubeRadius:.14,tubeLength:.8,description:"八寸口径配 f/5，深空天体亮度明显上一个台阶，也是摄影党的主力镜。"},{id:"sct203",name:"203 mm 施密特-卡塞格林",subtitle:"f/10 · 折返",type:"sct",apertureMm:203,focalLengthMm:2032,price:6e3,tubeColor:14252842,accentColor:1382429,tubeRadius:.145,tubeLength:.4,description:"短胖的折返镜，同口径下体积最小、焦距最长，天生适合打行星和小视场天体。"},{id:"dob254",name:"254 mm 道布森",subtitle:"f/4.9 · 地平式",type:"dob",apertureMm:254,focalLengthMm:1250,price:8400,tubeColor:2898517,accentColor:14275264,tubeRadius:.17,tubeLength:.98,description:'十寸"光桶"，集光力最强，目视深空天体的终极答案，只是得自己手动推着找星。'}],Gv=Dr[0];function Hv(i){return Dr.find(t=>t.id===i)??Gv}function Ou(i){switch(i){case"newton":return"反射式";case"refractor":return"折射式";case"sct":return"折返式";case"dob":return"道布森"}}function Vv(i,t,e,n){const s=new R().subVectors(t,i),r=s.length(),a=new K(new Rt(e,e,r,10),n);return a.position.copy(i).addScaledVector(s,.5),a.quaternion.setFromUnitVectors(new R(0,1,0),s.normalize()),a}function bn(i,t,e,n){return new K(new Fe(i,t,e),n)}function Wv(i){const t=new Ht,e=new ne({color:2831428,roughness:.55,metalness:.7}),n=new ne({color:1383206,roughness:.7,metalness:.5}),s=new ne({color:5323302,roughness:.9}),r=new ne({color:i.tubeColor,roughness:i.type==="refractor"?.32:.45,metalness:.3}),a=new ne({color:i.accentColor,roughness:.4,metalness:.8}),o=new ne({color:662062,roughness:.08,metalness:.9,emissive:663608,emissiveIntensity:.3}),l=new ne({color:724241,roughness:.95}),c=i.tubeRadius,d=i.tubeLength,u=et=>{et.userData.baseX=et.position.x,et.userData.baseY=et.position.y,et.userData.baseZ=et.position.z,et.userData.baseRotY=et.rotation.y},f=(et,_t,H,j)=>{const tt=new Ht;tt.position.set(_t,H,j);const ot=bn(.06,.05,.14,n);ot.position.z=.06,tt.add(ot);const St=new K(new Rt(.02,.02,.025,12),a);St.rotation.x=Math.PI/2,St.position.z=-.02,tt.add(St);const Dt=58,Gt=new K(new Rt(.032,.018,Dt,8),new ze({color:3735402,transparent:!0,opacity:.42,blending:Oe,depthWrite:!1,toneMapped:!1}));Gt.rotation.x=-Math.PI/2,Gt.position.z=-.03-Dt/2,tt.add(Gt);const de=new K(new Mn(.14,10,8),new ze({color:11075516,transparent:!0,opacity:.85,blending:Oe,depthWrite:!1,toneMapped:!1}));return de.position.z=-.03-Dt,tt.add(de),et.add(tt),tt};if(i.type==="dob"){const et=new Ht,_t=bn(.78,.42,.78,s);_t.position.y=.21,et.add(_t);const H=bn(.78,.05,.06,n);H.position.set(0,.42,.36),et.add(H);for(const z of[-.32,.32])for(const V of[-.32,.32]){const Y=new K(new Rt(.045,.05,.03,10),l);Y.position.set(z,.015,V),et.add(Y)}for(const z of[-.44,.44]){const V=bn(.05,.62,.74,s);V.position.set(z,.66,0),et.add(V);const Y=new K(new Rt(.17,.17,.012,24),a);Y.rotation.z=Math.PI/2,Y.position.set(z*1.02,.98,0),et.add(Y)}t.add(et);const j=1,tt=new Ht,ot=new K(new Rt(c,c,d,28),r);ot.rotation.x=Math.PI/2,ot.position.set(0,j,0),tt.add(ot);const St=new K(new Rt(c+.006,c+.006,.05,28),n);St.rotation.x=Math.PI/2,St.position.set(0,j,-d/2),tt.add(St);const Dt=new K(new Rt(c+.004,c+.004,.07,24),n);Dt.rotation.x=Math.PI/2,Dt.position.set(0,j,d/2+.02),tt.add(Dt);for(let z=0;z<3;z+=1){const V=z/3*Math.PI*2,Y=new K(new Rt(.018,.018,.03,10),a);Y.rotation.x=Math.PI/2,Y.position.set(Math.cos(V)*c*.7,j+Math.sin(V)*c*.7,d/2+.06),tt.add(Y)}for(const z of[-d*.2,d*.2]){const V=new K(new Qi(c+.004,.014,8,24),n);V.position.set(0,j,z),tt.add(V);const Y=new K(new Rt(.011,.011,.045,8),a);Y.position.set(0,j+c+.02,z),tt.add(Y)}const Gt=bn(.09,.045,.14,n);Gt.position.set(0,j+c+.01,-d*.16),tt.add(Gt);const de=new K(new Rt(.038,.038,.12,12),n);de.position.set(0,j+c+.06,-d*.16),tt.add(de);for(const z of[-.05,.05]){const V=new K(new Rt(.022,.022,.025,12),a);V.rotation.z=Math.PI/2,V.position.set(z,j+c+.03,-d*.16),tt.add(V)}const qt=new Ht;qt.position.set(0,j+c+.16,-d*.16);const Se=new K(new Rt(.043,.043,.1,14),a);qt.add(Se);const U=new K(new Qi(.043,.009,8,16),l);U.rotation.x=Math.PI/2,U.position.y=.055,qt.add(U),tt.add(qt);const Ie=bn(.2,.025,.05,e);Ie.position.set(0,j+c+.03,d*.33),tt.add(Ie);const Qt=f(tt,0,j+c+.05,-d/2-.01);t.add(tt);const Yt=new Ht;for(const z of[-(c+.05),c+.05]){const V=new K(new Rt(.1,.1,.04,20),n);V.rotation.z=Math.PI/2,V.position.set(z,j-.08,0),Yt.add(V);const Y=new K(new Rt(.02,.02,.05,8),a);Y.rotation.z=Math.PI/2,Y.position.set(z*1.12,j-.08,0),Yt.add(Y)}t.add(Yt);const It=new Ht;t.add(It);const se=new Ht,Pt=new K(new Rt(.028,.028,.26,12),n);Pt.rotation.x=Math.PI/2,Pt.position.set(.12,j+c+.05,d*.2),se.add(Pt);const E=new K(new Rt(.024,.024,.008,16),o);E.rotation.x=Math.PI/2,E.position.set(.12,j+c+.05,d*.2-.135),se.add(E);for(const z of[-.03,.03]){const V=new K(new Rt(.006,.006,.02,8),a);V.position.set(.12+z,j+c+.08,d*.2),se.add(V)}const x=bn(.05,.08,.03,e);x.position.set(.12,j+c-.02,d*.18),se.add(x),t.add(se);for(const z of[et,tt,Yt,It,se,qt,Qt])u(z);return{group:t,parts:{mount:et,tube:tt,counterweight:Yt,weights:It,finder:se,eyepiece:qt,laser:Qt,pivotY:j}}}const m=new R(0,1.02,0);for(let et=0;et<3;et+=1){const _t=et/3*Math.PI*2+Math.PI/6,H=new R(Math.cos(_t)*.66,0,Math.sin(_t)*.66);t.add(Vv(m,H,.028,e));const j=new K(new Rt(.055,.065,.04,10),n);j.position.copy(H).setY(.02),t.add(j)}const g=new K(new Rt(.11,.13,.05,16),n);g.position.set(0,1.02,0),t.add(g);const _=new K(new Rt(.27,.3,.018,3),n);_.position.y=.5,t.add(_);for(let et=0;et<3;et+=1){const _t=et/3*Math.PI*2+Math.PI/6,H=new K(new Rt(.012,.012,.03,8),a);H.position.set(Math.cos(_t)*.18,.52,Math.sin(_t)*.18),t.add(H)}const p=new Ht,h=bn(.16,.2,.14,e);h.position.set(0,1.16,0),p.add(h);const y=new K(new Rt(.012,.012,.11,8),a);y.rotation.x=Math.PI/2,y.position.set(0,1.08,.1),p.add(y);for(const et of[-.095,.095]){const _t=new K(new Rt(.02,.02,.03,10),n);_t.rotation.z=Math.PI/2,_t.position.set(et,1.16,.02),p.add(_t)}const M=new K(new Rt(.045,.045,.26,12),e);M.position.set(0,1.22,-.02),M.rotation.x=pn.degToRad(32),p.add(M);const v=new K(new Rt(.022,.022,.1,10),n);v.rotation.x=pn.degToRad(32),v.position.set(0,1.32,.03),p.add(v);const L=bn(.13,.07,.2,n);L.position.set(0,1.28,0),p.add(L);const A=new K(new Rt(.018,.018,.04,8),a);A.rotation.z=Math.PI/2,A.position.set(.075,1.29,.05),p.add(A),t.add(p);const T=1.34,C=new Ht,b=new K(new Rt(c,c,d,26),r);b.rotation.x=Math.PI/2,b.position.set(0,T,.02),C.add(b);const S=new K(new Rt(c+.006,c+.006,i.type==="refractor"?.1:.05,26),n);if(S.rotation.x=Math.PI/2,S.position.set(0,T,-d/2-(i.type==="refractor"?.04:0)),C.add(S),i.type!=="newton"){const et=new K(new Rt(c*.92,c*.92,.008,24),o);et.rotation.x=Math.PI/2,et.position.set(0,T,-d/2+.005),C.add(et)}else{const et=new K(new Rt(c+.004,c+.004,.06,24),n);et.rotation.x=Math.PI/2,et.position.set(0,T,d/2+.015),C.add(et);for(let _t=0;_t<3;_t+=1){const H=_t/3*Math.PI*2,j=new K(new Rt(.016,.016,.028,8),a);j.rotation.x=Math.PI/2,j.position.set(Math.cos(H)*c*.7,T+Math.sin(H)*c*.7,d/2+.055),C.add(j)}}for(const et of[-d*.22,d*.22]){const _t=new K(new Qi(c+.004,.014,8,24),n);_t.position.set(0,T,et),C.add(_t);const H=new K(new Rt(.011,.011,.045,8),a);H.position.set(0,T+c+.02,et),C.add(H)}const P=bn(.1,.024,Math.min(.36,d*.6),e);P.position.set(0,T-c-.028,.02),C.add(P);let I;if(i.type==="newton"){const et=bn(.1,.03,.15,n);et.position.set(0,T+c+.005,-d*.16),C.add(et);const _t=new K(new Rt(.038,.038,.14,12),n);_t.position.set(0,T+c+.07,-d*.16),C.add(_t);const H=new K(new Rt(.03,.03,.08,12),e);H.position.set(0,T+c+.16,-d*.16),C.add(H);for(const ot of[-.052,.052]){const St=new K(new Rt(.02,.02,.022,12),a);St.rotation.z=Math.PI/2,St.position.set(ot,T+c+.07,-d*.16),C.add(St)}I=new Ht,I.position.set(0,T+c+.21,-d*.16);const j=new K(new Rt(.043,.043,.1,14),a);I.add(j);const tt=new K(new Qi(.043,.009,8,16),l);tt.rotation.x=Math.PI/2,tt.position.y=.055,I.add(tt),C.add(I)}else{const et=new K(new Rt(c+.012,c+.012,.04,24),n);et.rotation.x=Math.PI/2,et.position.set(0,T,d/2+.02),C.add(et);const _t=new K(new Rt(.036,.036,.14,12),n);_t.rotation.x=Math.PI/2,_t.position.set(0,T,d/2+.1),C.add(_t);const H=new K(new Rt(.02,.02,.022,12),a);H.rotation.z=Math.PI/2,H.position.set(.05,T,d/2+.09),C.add(H),I=new Ht,I.position.set(0,T,d/2+.2);const j=new K(new Rt(.043,.043,.1,14),a);j.rotation.x=Math.PI/2,I.add(j);const tt=new K(new Qi(.043,.009,8,16),l);tt.position.z=.055,I.add(tt),C.add(I)}const O=f(C,0,T+c+.03,-d/2-.01);t.add(C);const W=new Ht,q=new K(new Rt(.02,.02,.34,8),e);q.position.set(0,1.05,0),q.rotation.x=pn.degToRad(32),W.add(q);const X=new Ht;X.position.set(0,1.05,0);const Q=new Rt(.075+c*.25,.075+c*.25,.07,16);for(const et of[.09,.17]){const _t=new K(Q,n);_t.rotation.x=pn.degToRad(32),_t.position.set(0,-Math.cos(pn.degToRad(32))*et,Math.sin(pn.degToRad(32))*et),X.add(_t)}W.add(X);const G=new K(new Rt(.026,.026,.03,10),a);G.rotation.x=pn.degToRad(32),G.position.set(0,1.05-Math.cos(pn.degToRad(32))*.2,Math.sin(pn.degToRad(32))*.2),W.add(G),t.add(W);const it=new Ht,dt=new K(new Rt(.028,.028,.26,12),n);dt.rotation.x=Math.PI/2,dt.position.set(c*.8,T+c+.12,-d*.1),it.add(dt);const wt=new K(new Rt(.024,.024,.008,16),o);wt.rotation.x=Math.PI/2,wt.position.set(c*.8,T+c+.12,-d*.1-.135),it.add(wt);for(const et of[-.03,.03]){const _t=new K(new Rt(.006,.006,.02,8),a);_t.position.set(c*.8+et,T+c+.15,-d*.1),it.add(_t)}for(const et of[-.15,.05]){const _t=bn(.05,.14,.02,e);_t.position.set(c*.8,T+c+.06,et-d*.1),it.add(_t)}t.add(it);for(const et of[p,C,W,X,it,I,O])u(et);return{group:t,parts:{mount:p,tube:C,counterweight:W,weights:X,finder:it,eyepiece:I,laser:O,pivotY:T}}}const Nd=[{x:6.4,z:-3.4,rotation:.6},{x:-2,z:5.4,rotation:-.75},{x:-4.8,z:-5.6,rotation:2.3}],Xv=new ne({color:2831428,roughness:.55,metalness:.7}),zo=new ne({color:1383206,roughness:.7,metalness:.5}),pa=new ne({color:5323302,roughness:.9});function $v(i,t,e,n){const s=new R().subVectors(t,i),r=s.length(),a=new K(new Rt(e,e,r,10),n);return a.position.copy(i).addScaledVector(s,.5),a.quaternion.setFromUnitVectors(new R(0,1,0),s.normalize()),a}function qe(i,t,e,n){return new K(new Fe(i,t,e),n)}function ma(i,t,e){const s=[],r=[];for(let l=0;l<=220;l+=1){const c=l/220*Math.PI*2,d=Math.sin(c)*i,u=-Math.cos(c)*i,f=.55*Math.abs(Math.sin(c*3.1+.4))+.3*Math.abs(Math.sin(c*7.7+1.3))+.15*Math.abs(Math.sin(c*13.3+2.1)),m=t*(.35+f);s.push(d,-.5,u,d,m,u)}for(let l=0;l<220;l+=1){const c=l*2,d=l*2+1,u=(l+1)*2,f=(l+1)*2+1;r.push(c,u,d,d,u,f)}const a=new Pe;a.setAttribute("position",new ye(s,3)),a.setIndex(r);const o=new K(a,new ze({color:e,side:On}));return o.frustumCulled=!1,o}function qv(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){let s=12345;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);e.fillStyle="#25261c",e.fillRect(0,0,512,512);for(let a=0;a<240;a+=1){const o=r()*512,l=r()*512,c=10+r()*52,d=e.createRadialGradient(o,l,0,o,l,c),u=.05+r()*.1,f=34+r()*34,m=38+r()*36,g=20+r()*22;d.addColorStop(0,`rgba(${f}, ${m}, ${g}, ${u})`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let a=0;a<5200;a+=1){const o=r()*512,l=r()*512,c=r();e.strokeStyle=c>.75?`rgba(${96+r()*50}, ${104+r()*46}, ${58+r()*30}, ${.16+r()*.2})`:`rgba(${44+r()*30}, ${50+r()*30}, ${28+r()*18}, ${.1+r()*.14})`,e.lineWidth=.6+r()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+(r()-.5)*4,l-2-r()*5),e.stroke()}for(let a=0;a<420;a+=1)e.fillStyle=`rgba(${70+r()*50}, ${70+r()*46}, ${64+r()*40}, ${.2+r()*.3})`,e.beginPath(),e.arc(r()*512,r()*512,.6+r()*1.5,0,Math.PI*2),e.fill()}const n=new Wn(t);return n.colorSpace=Ce,n.wrapS=_i,n.wrapT=_i,n.repeat.set(24,24),n}function Yv(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){let s=24681;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);e.fillStyle="#4a4842",e.fillRect(0,0,512,512);for(let a=0;a<260;a+=1){const o=r()*512,l=r()*512,c=8+r()*46,d=e.createRadialGradient(o,l,0,o,l,c),u=.06+r()*.12,f=52+r()*44;d.addColorStop(0,`rgba(${f}, ${f-3}, ${f-9}, ${u})`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let a=0;a<70;a+=1){const o=r()*512,l=r()*512,c=5+r()*22,d=e.createRadialGradient(o,l,0,o,l,c);d.addColorStop(0,`rgba(232, 240, 245, ${.5+r()*.35})`),d.addColorStop(.7,"rgba(210, 222, 230, 0.2)"),d.addColorStop(1,"rgba(200, 215, 225, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let a=0;a<900;a+=1){const o=70+r()*60;e.fillStyle=`rgba(${o}, ${o}, ${o-5}, ${.25+r()*.35})`,e.beginPath(),e.arc(r()*512,r()*512,.5+r()*1.4,0,Math.PI*2),e.fill()}}const n=new Wn(t);return n.colorSpace=Ce,n.wrapS=_i,n.wrapT=_i,n.repeat.set(20,20),n}function jv(i=36){const t=new Ht,e=new rs(1,18),n=new ne({color:14543087,roughness:.95});let s=3919;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let a=0;a<i;a+=1){const o=r()*Math.PI*2,l=5+Math.sqrt(r())*30,c=Math.cos(o)*l,d=Math.sin(o)*l;if(c>-12&&c<-5&&d>5.5&&d<11)continue;const u=new K(e,n),f=1.2+r()*3.6;u.position.set(c,.012,d),u.rotation.x=-Math.PI/2,u.rotation.z=r()*Math.PI,u.scale.set(f,f*(.45+r()*.5),1),t.add(u)}return t}function Zv(i=70){const t=new ol(.55,0);t.scale(1,.62,.86);const e=new ne({color:7369848,roughness:.95}),n=new sl(t,e,i);n.frustumCulled=!1;let s=8137;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648),a=new le,o=new R,l=new Gi,c=new R;let d=0,u=0;for(;d<i&&u<i*8;){u+=1;const f=r()*Math.PI*2,m=4+Math.sqrt(r())*31,g=Math.cos(f)*m,_=Math.sin(f)*m;if(g>-12&&g<-5&&_>5.5&&_<11)continue;o.set(g,.12+r()*.1,_),l.setFromEuler(new Rn(r()*.6,r()*Math.PI*2,r()*.6));const p=.35+r()*1.1;c.set(p,p*(.6+r()*.6),p),a.compose(o,l,c),n.setMatrixAt(d,a),d+=1}return n.instanceMatrix.needsUpdate=!0,n}function Kv(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){e.clearRect(0,0,128,128);let s=7711;const r=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let a=0;a<22;a+=1){const o=14+r()*100,l=40+r()*78,c=(r()-.5)*30,d=.55+r()*.45;e.strokeStyle=`rgba(${150*d}, ${168*d}, ${108*d}, 0.95)`,e.lineWidth=1.6+r()*1.6,e.beginPath(),e.moveTo(o,128),e.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),e.stroke()}}const n=new Wn(t);return n.colorSpace=Ce,n}function Jv(i=1400){const t=new cn(.26,.2);t.translate(0,.1,0);const e=new ne({map:Kv(),transparent:!1,alphaTest:.4,side:On,roughness:1,color:13161130}),n=new sl(t,e,i);n.frustumCulled=!1;const s=new le,r=new R,a=new Gi,o=new R;let l=4231;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);let d=0,u=0;for(;d<i&&u<i*6;){u+=1;const f=c()*Math.PI*2,m=2.4+Math.sqrt(c())*32,g=Math.cos(f)*m,_=Math.sin(f)*m;if(g>-11.6&&g<-5.4&&_>5.4&&_<11)continue;r.set(g,0,_),a.setFromAxisAngle(new R(0,1,0),c()*Math.PI*2);const p=.7+c()*.9;o.set(p,p*(.8+c()*.6),p),s.compose(r,a,o),n.setMatrixAt(d,s),d+=1}return n.count=d,n.instanceMatrix.needsUpdate=!0,n}function Qv(){const i=new al(1,5,6),t=new ze({color:395792}),e=70,n=new sl(i,t,e);n.frustumCulled=!1;const s=new le,r=new R,a=new Gi,o=new R;let l=90217;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);for(let d=0;d<e;d+=1){const u=c()*Math.PI*2,f=44+c()*14;r.set(Math.cos(u)*f,2.2+c()*.6,Math.sin(u)*f),a.setFromAxisAngle(new R(0,1,0),c()*Math.PI*2);const m=.7+c()*.9;o.set(m,m*(1.1+c()*.9),m),s.compose(r,a,o),n.setMatrixAt(d,s)}return n.instanceMatrix.needsUpdate=!0,n}function tM(){const i=new Ht,t=new K(new Rt(.026,.03,.2,14),new ne({color:2303790,roughness:.45,metalness:.75}));t.rotation.x=Math.PI/2,i.add(t);const e=new K(new Rt(.04,.028,.055,16),new ne({color:3159615,roughness:.35,metalness:.85}));e.rotation.x=Math.PI/2,e.position.z=-.115,i.add(e);const n=new K(new rs(.034,16),new ze({color:16773846}));n.position.z=-.143,n.rotation.y=Math.PI,i.add(n),i.position.set(.27,-.25,-.45),i.rotation.set(.05,-.1,0);const s=new V_(16771272,0,38,.62,.6,1.6);return s.position.set(.27,-.2,-.44),s.target.position.set(0,-1.1,-6),{group:i,spot:s}}function Fd(i="lijiang"){const t=new Ht,e=i==="greenland",n=e?Yv():qv(),s=new K(new rs(60,128),new ne({color:e?12830917:12567728,map:n,bumpMap:n,bumpScale:.05,roughness:1}));s.rotation.x=-Math.PI/2,t.add(s);const r=e?ma(54,7.2,1779507):ma(54,4.6,461587),a=e?ma(40,3.4,2569539):ma(40,2.2,659480);t.add(r,a);const o=new K(new ll(16.85,17.1,96),new ze({color:3817528,transparent:!0,opacity:.22}));o.rotation.x=-Math.PI/2,o.position.y=.006,t.add(o),e?t.add(jv(),Zv()):t.add(Jv());const l=e?null:Qv();l&&t.add(l);const c=[],d=new Map,u=new Map,f=new Map,m=nt=>{nt.parts.mount.visible=nt.spec.type==="dob"||nt.stage>=1,nt.parts.counterweight.visible=nt.stage>=2,nt.parts.weights.visible=nt.stage>=2,nt.parts.tube.visible=nt.stage>=3,nt.parts.finder.visible=nt.stage>=4,nt.parts.eyepiece.visible=nt.stage>=5,nt.parts.laser.visible=nt.stage>=6},g=[.15,.85,1.25,1.75,2.7,3.15,3.6],_=.55,p=g[g.length-1]+_+.4,h=(nt,at,mt,Vt)=>{const ve=Wv(nt),Ut=new Ht;Ut.position.set(at,0,mt),Ut.rotation.y=Vt,Ut.add(ve.group),t.add(Ut);const me={id:nt.id,spec:nt,group:Ut,parts:ve.parts,stage:0,x:at,z:mt,assembling:!1,setAim(He,ei){const Ln=pn.degToRad(He)-this.group.rotation.y,ds=pn.degToRad(ei),xn=new R(0,this.parts.pivotY,0);for(const ni of[this.parts.tube,this.parts.finder]){ni.rotation.order="YXZ",ni.rotation.set(ds,Ln,0);const $e=xn.clone().applyEuler(ni.rotation);ni.position.set(xn.x-$e.x,xn.y-$e.y,xn.z-$e.z)}},startAssembly(){this.assembling=!0,this.stage=0,m(this);for(const He of[this.parts.mount,this.parts.counterweight,this.parts.weights,this.parts.tube,this.parts.finder,this.parts.eyepiece,this.parts.laser])He.scale.setScalar(1),He.position.set(Number(He.userData.baseX??0),Number(He.userData.baseY??0),Number(He.userData.baseZ??0)),He.rotation.y=Number(He.userData.baseRotY??0);f.set(this.id,0)}};d.set(nt.id,me);const Ze={x:at,z:mt,radius:.9};return c.push(Ze),u.set(nt.id,Ze),m(me),me},y=nt=>{const at=d.get(nt);if(!at)return;t.remove(at.group),at.group.traverse(Vt=>{if(!(Vt instanceof K))return;Vt.geometry.dispose();const ve=Vt.material;Array.isArray(ve)?ve.forEach(Ut=>Ut.dispose()):ve.dispose()}),d.delete(nt),f.delete(nt);const mt=u.get(nt);if(mt){const Vt=c.indexOf(mt);Vt>=0&&c.splice(Vt,1),u.delete(nt)}},M=new Ht;M.position.set(3.1,0,2.2);const v=qe(1.35,.07,.95,pa);v.position.y=.76,M.add(v);for(const nt of[-.55,.55])for(const at of[-.35,.35]){const mt=qe(.07,.76,.07,pa);mt.position.set(nt,.38,at),M.add(mt)}const L=new K(new cn(1.1,.72),new ze({color:6969936,transparent:!0,opacity:.9}));L.rotation.x=-Math.PI/2,L.position.set(0,.805,0),M.add(L);const A=new Ta(16726831,6.5,8,2);A.position.set(.35,1.05,-.2),M.add(A);const T=new K(new Mn(.06,12,10),new ze({color:16734792}));T.position.copy(A.position),M.add(T),t.add(M);const C=new Ht;C.position.set(-8.6,0,8.2);const b=new ne({color:3356479,roughness:.95}),S=new ne({color:1908774,roughness:.9}),P=2.6,I=2.2,O=2.9;for(const nt of[-I,I]){const at=qe(P*2,O,.12,b);at.position.set(0,O/2,nt),C.add(at)}const W=qe(.12,O,I*2,b);W.position.set(-P,O/2,0),C.add(W);const X=I-.55;for(const nt of[-1,1]){const at=qe(.12,O,X,b);at.position.set(P,O/2,nt*(I-X/2)),C.add(at)}const Q=qe(.12,O-2.1,1.1,b);Q.position.set(P,2.1+(O-2.1)/2,0),C.add(Q);const G=qe(.08,2.06,1.04,pa);G.position.set(P+.02,1.03,0),C.add(G);const it=qe(.1,.1,1.24,pa);it.position.set(P+.04,2.12,0),C.add(it);const dt=pn.degToRad(34);for(const nt of[-1,1]){const at=qe(P*2+.5,.12,I/Math.cos(dt)+.3,S);at.position.set(0,O+.62,nt*I/2),at.rotation.x=nt*dt,C.add(at)}const wt=new Ta(16756838,6,9,2);wt.position.set(P-.1,1.7,0),C.add(wt);const et=new K(new Mn(.07,10,8),new ze({color:16763274}));et.position.set(P-.1,2.2,0),C.add(et);const _t=new K(new cn(.9,.7),new ze({color:9067060}));_t.position.set(.9,1.75,I+.03),C.add(_t),t.add(C);const H=new ne({color:1778478,roughness:1}),j=[[7.5,.25,-4.5,.5],[-8.2,.3,-2.4,.62],[5.4,.2,8.4,.4],[-4.6,.22,7.8,.46],[10.4,.35,3.2,.7]];for(const[nt,at,mt,Vt]of j){const ve=new K(new cl(Vt,0),H);ve.position.set(nt,at*.6,mt),ve.rotation.set(nt,mt,at),ve.scale.y=.65,t.add(ve)}const tt=new Ht,ot=new ne({color:11975876,roughness:.34,metalness:.7}),St=new ne({color:7304831,roughness:.45,metalness:.8}),Dt=new ne({color:1711395,roughness:1}),Gt=new ne({color:526861,roughness:1}),de=qe(.92,.28,.58,ot);de.position.y=.14,tt.add(de);const qt=qe(.95,.04,.61,St);qt.position.y=.29,tt.add(qt);const Se=qe(.86,.05,.52,Dt);Se.position.y=.275,tt.add(Se);const U=[[.62,.14,-.1,.01],[.26,.2,.17,.015],[.1,.1,-.2,.16]];for(const[nt,at,mt,Vt]of U){const ve=qe(nt,.035,at,Gt);ve.position.set(mt,.287,Vt),tt.add(ve)}for(const nt of[-.29,.29]){const at=qe(.8,.035,.05,St);at.position.set(0,.018,nt),tt.add(at)}for(const nt of[-.28,.28]){const at=qe(.1,.075,.03,St);at.position.set(nt,.255,.3),tt.add(at)}const Ie=new Ht;Ie.position.set(0,.3,-.29);const Qt=qe(.92,.055,.58,ot);Qt.position.z=.29,Ie.add(Qt);const Yt=qe(.84,.03,.5,Dt);Yt.position.set(0,.04,.29),Ie.add(Yt),Ie.rotation.x=-1.62,tt.add(Ie),tt.visible=!1,t.add(tt);const It=nt=>{tt.position.set(nt.x,0,nt.z),tt.rotation.y=nt.rotation,tt.visible=!0},se=()=>{tt.visible=!1},Pt=nt=>{const at=new Ht;at.position.set(nt.x,0,nt.z),at.rotation.y=nt.rotation;for(let Ze=0;Ze<3;Ze+=1){const He=Ze/3*Math.PI*2+Math.PI/6,ei=new R(Math.cos(He)*.42,0,Math.sin(He)*.42);at.add($v(new R(0,1.04,0),ei,.017,Xv))}const mt=new K(new Mn(.055,12,10),zo);mt.position.y=1.06,at.add(mt);const Vt=new Ht;Vt.position.set(0,1.14,0),Vt.rotation.x=-.75;const ve=new K(new Fe(.17,.13,.1),zo);Vt.add(ve);const Ut=new K(new Rt(.046,.052,.17,16),zo);Ut.rotation.x=Math.PI/2,Ut.position.z=-.13,Vt.add(Ut);const me=new K(new rs(.042,16),new ze({color:2771562}));return me.position.set(0,0,-.216),me.rotation.y=Math.PI,Vt.add(me),at.add(Vt),at},E=document.createElement("canvas");E.width=64,E.height=64;const x=E.getContext("2d");if(x){const nt=x.createRadialGradient(32,32,0,32,32,32);nt.addColorStop(0,"rgba(255, 90, 70, 1)"),nt.addColorStop(.35,"rgba(255, 60, 45, 0.8)"),nt.addColorStop(.7,"rgba(220, 30, 20, 0.22)"),nt.addColorStop(1,"rgba(200, 20, 10, 0)"),x.fillStyle=nt,x.fillRect(0,0,64,64)}const z=new Wn(E);z.colorSpace=Ce;const V=new Map,Y=new Set,Z=nt=>{let at=0;for(;Y.has(at);)at+=1;Y.add(at);const mt=Nd[at%Nd.length],Vt=Pt(mt);t.add(Vt);const ve=new Mi({map:z,transparent:!0,depthWrite:!1,blending:Oe}),Ut=new Bi(ve);Ut.position.set(mt.x,2.42,mt.z),Ut.scale.setScalar(.24),Ut.visible=!1,t.add(Ut);const me={x:mt.x,z:mt.z,radius:.6};c.push(me);const Ze={id:nt,group:Vt,x:mt.x,z:mt.z,rotation:mt.rotation,sprite:Ut,material:ve,obstacle:me,mode:"off"};return V.set(nt,Ze),Ze},Et=()=>{for(const nt of V.values()){t.remove(nt.group),t.remove(nt.sprite);const at=c.indexOf(nt.obstacle);at>=0&&c.splice(at,1)}V.clear(),Y.clear()},ft=(nt,at)=>{const mt=V.get(nt);mt&&(mt.mode=at,mt.sprite.visible=at!=="off")},vt=new Pu(4856856,.7);t.add(vt);const ee=new Nc(3030104,.35);ee.position.set(-30,40,-20),t.add(ee);const st=new Nc(16773854,0);t.add(st);const Mt=new Wt(4856856),Nt=new Wt(14674162),Bt=new Wt(e?1779507:461587),xt=new Wt(e?10992845:6518412),ie=new Wt(e?2569539:659480),jt=new Wt(e?12570844:7832975),_e=new Wt(395792),D=new Wt(3360047),ut=r.material,$=a.material,J=l?l.material:null,pt=(nt,at,mt)=>{const Vt=Math.max(0,Math.min(1,nt)),ve=at*bt,Ut=mt*bt,me=Math.max(.1,Math.cos(ve));st.position.set(Math.sin(Ut)*me*70,Math.max(.12,Math.sin(ve))*70+8,-Math.cos(Ut)*me*70),st.intensity=Vt*2.8,ee.intensity=.35*(1-Vt),vt.intensity=.7+Vt*.75,vt.color.copy(Mt).lerp(Nt,Vt),ut.color.copy(Bt).lerp(xt,Vt),$.color.copy(ie).lerp(jt,Vt),J&&J.color.copy(_e).lerp(D,Vt)},ht=new Ta(16728374,4.2,9,2);return ht.position.set(0,1.7,5),t.add(ht),c.push({x:3.1,z:2.2,radius:.95}),{group:t,obstacles:c,boxes:[{minX:-11.2,maxX:-6,minZ:6,maxZ:10.4}],headlamp:ht,addCameraRig:Z,addTelescope:h,removeTelescope:y,showCase:It,hideCase:se,setRigStage:(nt,at)=>{const mt=d.get(nt);mt&&(mt.stage=at,m(mt))},setCameraAlert:ft,resetCameraRigs:Et,setDaylight:pt,update(nt,at){A.intensity=6.2+Math.sin(nt*7.3)*.35+Math.sin(nt*2.1)*.2;for(const mt of V.values())mt.mode==="busy"?(mt.material.opacity=.22+.2*Math.sin(nt*2.4),mt.sprite.scale.setScalar(.2)):mt.mode==="ready"&&(mt.material.opacity=.72+.28*Math.sin(nt*5.4),mt.sprite.scale.setScalar(.3));for(const mt of d.values()){if(!mt.assembling)continue;const Vt=(f.get(mt.id)??0)+at;f.set(mt.id,Vt);const ve=[mt.parts.mount,mt.parts.counterweight,mt.parts.weights,mt.parts.tube,mt.parts.finder,mt.parts.eyepiece,mt.parts.laser];if(ve.forEach((Ut,me)=>{const Ze=g[me],He=me===0&&mt.spec.type==="dob",ei=Number(Ut.userData.baseX??0),Ln=Number(Ut.userData.baseY??0),ds=Number(Ut.userData.baseZ??0),xn=Number(Ut.userData.baseRotY??0);if(Vt<Ze){Ut.visible=He,Ut.position.set(ei,Ln,ds),Ut.scale.setScalar(1),Ut.rotation.y=xn;return}const ni=Math.min(1,(Vt-Ze)/_),$e=1-Math.pow(1-ni,3);Ut.visible=!0,me===0?He||(Ut.position.y=Ln+(1-$e)*.32,Ut.rotation.y=xn+(1-$e)*.8):me===1?(Ut.position.y=Ln+(1-$e)*.28,Ut.scale.setScalar(.7+.3*$e)):me===2?Ut.scale.setScalar(.05+.95*$e):me===3?(Ut.position.y=Ln+(1-$e)*.36,Ut.scale.setScalar(.8+.2*$e)):me===4?(Ut.position.x=ei+(1-$e)*.2,Ut.scale.setScalar(.6+.4*$e)):Ut.scale.setScalar(Math.max(.02,$e))}),Vt>=p){for(const Ut of ve)Ut.position.set(Number(Ut.userData.baseX??0),Number(Ut.userData.baseY??0),Number(Ut.userData.baseZ??0)),Ut.rotation.y=Number(Ut.userData.baseRotY??0),Ut.scale.setScalar(1);mt.assembling=!1,mt.stage=6,m(mt),f.delete(mt.id)}}}}}const wn={case:{x:0,z:.1},door:{x:0,z:-3.5},board:{x:3,z:.6},notebook:{x:1.8,z:2.7},spawn:{x:0,z:-2.1}},mr=new ne({color:8148534,roughness:.85}),eM=new ne({color:4604991,roughness:1}),nM=new ne({color:2894375,roughness:1}),ga=new ne({color:9277849,roughness:.5,metalness:.7}),Od=new ne({color:10133672,roughness:.45,metalness:.8}),iM=new ne({color:1711136,roughness:1}),sM=new ne({color:15133426,roughness:.4,metalness:.2});function rM(){const i=new Ht,t=3.6,e=3.1,n=new K(new cn(t*2,t*2),mr);n.rotation.x=-Math.PI/2,i.add(n);const s=new yr({color:4861976,transparent:!0,opacity:.55});for(let I=-3;I<=3;I+=1){const O=new Pe().setFromPoints([new R(-t,.004,I),new R(t,.004,I)]);i.add(new Dc(O,s))}const r=new K(new cn(t*2,t*2),nM);r.rotation.x=Math.PI/2,r.position.y=e,i.add(r);const a=(I,O,W)=>{const q=new K(new cn(t*2,e),eM);q.position.set(I,e/2,O),q.rotation.y=W,i.add(q)};a(0,-t,0),a(0,t,Math.PI),a(-t,0,Math.PI/2),a(t,0,-Math.PI/2);const o=new K(new cn(1.08,2.16),new ne({color:2830132,roughness:.8}));o.position.set(0,1.08,-t+.02),i.add(o);for(const[I,O,W,q]of[[0,2.2,1.28,.1],[-.59,1.08,.1,2.3],[.59,1.08,.1,2.3]]){const X=new K(new Fe(W,q,.08),mr);X.position.set(I,O,-t+.06),i.add(X)}const l=new K(new Mn(.045,10,8),new ne({color:13214554,roughness:.35,metalness:.85}));l.position.set(.42,1.05,-t+.08),i.add(l);const c=(I,O,W)=>{const q=new Ht;q.position.set(I,0,O),q.rotation.y=W;for(const G of[-.9,.9])for(const it of[-.22,.22]){const dt=new K(new Fe(.05,2.3,.05),ga);dt.position.set(G,1.15,it),q.add(dt)}for(let G=0;G<4;G+=1){const it=new K(new Fe(1.9,.04,.5),ga);it.position.set(0,.35+G*.65,0),q.add(it)}let X=31;const Q=()=>(X=(X*1103515245+12345)%2147483648,X/2147483648);for(let G=0;G<5;G+=1){const it=new K(new Fe(.34+Q()*.2,.16+Q()*.1,.34),new ne({color:12172998,roughness:.7}));it.position.set(-.7+Q()*1.4,.46+Math.floor(Q()*3)*.65,0),q.add(it)}i.add(q)};c(-2.6,-t+.32,0),c(2.6,-t+.32,0),c(-t+.32,.8,Math.PI/2);const d=new Ht;d.position.set(0,0,.1);const u=new K(new Fe(1.3,.34,.76),Od);u.position.y=.17,d.add(u);const f=new K(new Fe(1.18,.05,.64),iM);f.position.y=.31,d.add(f);const m=new K(new Rt(.075,.075,.86,16),sM);m.rotation.z=Math.PI/2,m.position.set(-.05,.36,.02),d.add(m);for(let I=0;I<3;I+=1){const O=new K(new Rt(.035,.035,.1,12),ga);O.position.set(.34+I*.1,.36,-.2+I*.06),d.add(O)}const g=new Ht;g.position.set(0,.34,-.38);const _=new K(new Fe(1.3,.12,.76),Od);_.position.set(0,.06,.38),g.add(_),d.add(g);let p=0,h=0;for(const I of[-.42,0,.42]){const O=new K(new Fe(.1,.05,.04),ga);O.position.set(I,.2,.39),d.add(O)}i.add(d);const y=new Ht;y.position.set(t-.06,0,.6),y.rotation.y=-Math.PI/2;const M=new K(new Fe(1.72,1.2,.07),mr);M.position.y=1.6,y.add(M);const v=new K(new cn(1.52,1.02),new ne({color:7159846,roughness:1}));v.position.set(0,1.6,.045),y.add(v);for(let I=0;I<6;I+=1){const O=new K(new cn(.3,.22),new ne({color:I%3===0?14274478:14998724,roughness:1}));O.position.set(-.5+I%3*.5,1.82-Math.floor(I/3)*.42,.055),O.rotation.z=(I%5-2)*.04,y.add(O)}i.add(y);const L=new Ht;L.position.set(1.8,0,2.95);const A=new K(new Fe(1,.06,.55),mr);A.position.y=.74,L.add(A);for(const I of[-.42,.42])for(const O of[-.2,.2]){const W=new K(new Fe(.06,.74,.06),mr);W.position.set(I,.37,O),L.add(W)}const T=new K(new Fe(.36,.04,.28),new ne({color:4864556,roughness:.9}));T.position.set(0,.79,0),L.add(T);const C=new K(new cn(.3,.24),new ne({color:14604226,roughness:1}));C.rotation.x=-Math.PI/2,C.position.set(0,.812,0),L.add(C),i.add(L);const b=new Pu(16768176,.55);i.add(b);const S=new Ta(16761466,14,14,2);S.position.set(0,2.85,.6),i.add(S);const P=new K(new Mn(.08,12,10),new ze({color:16767400}));return P.position.copy(S.position),i.add(P),{group:i,obstacles:[{x:0,z:.1,radius:.82},{x:1.8,z:2.95,radius:.42}],bounds:{minX:-3.1,maxX:3.1,minZ:-3.1,maxZ:3.1},isCaseOpen:()=>p<-1,openCase(){h=-1.95},update(I,O){S.intensity=13+Math.sin(I*3.1)*.35,p+=(h-p)*Math.min(1,O*5),g.rotation.x=p}}}const xi={lijiang:{id:"lijiang",name:"丽江高美古",region:"云南",latitude:26.7,longitude:100.03,altitudeM:3190,travelCost:13e3,aurora:!1,description:"海拔 3190 米的社团老站点，空气干透，银河核心从南天升起。你的主场，装备都在这儿。"},greenland:{id:"greenland",name:"康克鲁斯瓦格",region:"格陵兰",latitude:67.0087,longitude:-50.7093,altitudeM:50,travelCost:17e3,aurora:!0,description:"北极圈内、冰盖边缘的苔原小镇。没有树，没有光污染，冬天整夜都是天文夜；运气好时北天会挂起绿色极光。"}},aM="lijiang",wr=[{id:"stock",name:"社团的入门微单",price:0,exposureScale:1,tipBonus:1,description:"凑合能用，高感噪点明显，长曝光得多等一会儿。"},{id:"aps",name:"APS-C 星野相机",price:1500,exposureScale:.7,tipBonus:1.3,description:"高感更好，同样的曝光能省三成时间，出片也干净些。"},{id:"full",name:"全画幅天文改机",price:3600,exposureScale:.45,tipBonus:1.7,description:"拆掉红外截止滤镜，Hα 星云一片红，社区最爱看这种。"}];function oM(i){return wr.find(t=>t.id===i)??wr[0]}const zu=[{id:"bounty-moon",title:"月面特写",targetId:"moon",reward:350,detail:"社区编辑部想要一张清晰的月面：把月球放进主镜，按 R 记录后上传。"},{id:"bounty-ring",title:"环状星云专题",targetId:"m57",reward:480,detail:"行星状星云专题：在目镜里对准 M57 环状星云，记录一张上传。"},{id:"bounty-hercules",title:"武仙座球状星团",targetId:"m13",reward:430,detail:"夏季深空专题：M13 是北天最亮的球状星团，记录一张就够。"}];function Bu(i,t){return zu.find(e=>!t.has(e.id)&&e.targetId===i.targetId)}const cM=[{name:"ORION",stars:[[88.79,7.41],[81.28,6.35],[83,-.3],[84.05,-1.2],[85.19,-1.94],[86.94,-9.67],[78.63,-8.2]],lines:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,6],[4,5],[5,6]]},{name:"TAURUS",stars:[[68.98,16.51],[81.57,28.61],[56.87,24.11],[67.15,15.87],[84.41,21.14]],lines:[[1,0],[0,2],[0,4]]},{name:"GEMINI",stars:[[113.65,31.89],[116.33,28.03],[110.03,21.98],[99.43,16.4],[101,25.13],[95.74,22.51]],lines:[[0,1],[1,2],[2,3],[0,4],[4,5]]},{name:"CANIS MAJOR",stars:[[101.29,-16.72],[95.67,-17.96],[107.1,-26.39],[104.66,-28.97],[111.02,-29.3]],lines:[[1,0],[0,2],[2,4],[2,3]]},{name:"AURIGA",stars:[[79.17,46],[89.88,44.95],[89.93,37.21],[74.25,33.17]],lines:[[0,1],[1,2],[2,3],[3,0]]},{name:"PERSEUS",stars:[[51.08,49.86],[47.04,40.96],[58.53,31.88],[59.46,40.01]],lines:[[0,1],[1,2],[0,3]]},{name:"ANDROMEDA",stars:[[2.1,29.09],[9.83,30.86],[17.43,35.62],[30.97,42.33]],lines:[[0,1],[1,2],[2,3]]},{name:"CASSIOPEIA",stars:[[2.29,59.15],[10.13,56.54],[14.18,60.72],[21.45,60.24],[28.6,63.67]],lines:[[0,1],[1,2],[2,3],[3,4]]},{name:"URSA MAJOR",stars:[[165.93,61.75],[165.46,56.38],[178.46,53.69],[183.86,57.03],[193.51,55.96],[200.98,54.93],[206.89,49.31]],lines:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},{name:"CYGNUS",stars:[[310.36,45.28],[305.56,40.26],[292.68,27.96],[311.55,33.97],[296.24,45.13]],lines:[[0,1],[1,2],[1,3],[1,4]]},{name:"LYRA",stars:[[279.23,38.78],[282.52,33.36],[284.74,32.69],[283.6,36.9]],lines:[[0,3],[3,1],[1,2],[2,3]]},{name:"AQUILA",stars:[[297.7,8.87],[296.56,10.61],[298.83,6.41]],lines:[[1,0],[0,2]]},{name:"BOOTES",stars:[[213.92,19.18],[208.67,18.4],[221.25,27.07],[218.02,38.31],[225.49,40.39]],lines:[[1,0],[0,2],[2,3],[3,4]]},{name:"SCORPIUS",stars:[[247.35,-26.43],[240.08,-22.62],[241.36,-19.81],[264.33,-42.99],[263.4,-37.1],[262.69,-37.3]],lines:[[2,1],[1,0],[0,3],[3,4],[4,5]]}],Fc=[{id:"setup",title:"架好望远镜",detail:"按 3 放下铝箱，取出三脚架，看着赤道仪与镜筒自动装好。"},{id:"star",title:"把一颗亮星放进主镜",detail:"用寻星镜粗对准，再切到主镜，把一颗亮星调到视场中心并按 R 记录下来。"},{id:"moon",title:"记录一次月球",detail:"把月球放进目镜，在观测日志里留下一条记录，看看月相和环形山。"},{id:"deepsky",title:"第一次深空天体",detail:"记录任意一个星系、星云或星团。这类目标表面亮度低，需要低倍率和大视场。"},{id:"photo",title:"拍一张星空照片",detail:"场地里有一台架在三脚架上的相机。换一支镜头，长曝光一段时间，把流星轨迹叠进同一张照片。"}],zd="stargazer.log.v1",lM=200;function dM(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`}class uM{constructor(t=hM()){this.storage=t,this.load()}entries=[];completed=new Set;money=lM;owned=new Set(["newton150"]);published=new Set;assembled=new Set;deployments=new Map;claimedBounties=new Set;location=aM;load(){if(this.storage)try{const t=this.storage.getItem(zd);if(!t)return;const e=JSON.parse(t);this.entries=Array.isArray(e.entries)?e.entries:[];for(const n of e.completed??[])this.completed.add(n);typeof e.money=="number"&&Number.isFinite(e.money)&&(this.money=Math.max(0,e.money));for(const n of e.owned??[])this.owned.add(n);for(const n of e.published??[])this.published.add(n);for(const n of e.assembled??[])this.assembled.add(n);for(const n of e.bounties??[])this.claimedBounties.add(n);typeof e.location=="string"&&Object.prototype.hasOwnProperty.call(xi,e.location)&&(this.location=e.location);for(const[n,s]of Object.entries(e.deployments??{}))s&&this.deployments.set(n,{x:Number(s.x)||0,z:Number(s.z)||0,rotation:Number(s.rotation)||0,state:s.state==="assembled"||s.state==="placed"?s.state:"packed",aimYaw:Number.isFinite(s.aimYaw)?Number(s.aimYaw):void 0,aimPitch:Number.isFinite(s.aimPitch)?Number(s.aimPitch):void 0})}catch{this.entries=[],this.completed.clear()}}save(){if(!this.storage)return;const t={entries:this.entries,completed:[...this.completed],money:this.money,owned:[...this.owned],published:[...this.published],assembled:[...this.assembled],deployments:Object.fromEntries(this.deployments),bounties:[...this.claimedBounties],location:this.location};try{this.storage.setItem(zd,JSON.stringify(t))}catch{}}addMoney(t){this.money=Math.max(0,this.money+t),this.save()}spend(t){return this.money<t?!1:(this.money-=t,this.save(),!0)}setLocation(t){this.location!==t&&(this.location=t,this.save())}own(t){this.owned.add(t),this.save()}isOwned(t){return this.owned.has(t)}publish(t){return this.published.has(t)?!1:(this.published.add(t),this.save(),!0)}isPublished(t){return this.published.has(t)}markAssembled(t){this.assembled.add(t),this.save()}isAssembled(t){return this.assembled.has(t)}getDeployment(t){return this.deployments.get(t)}setDeployment(t,e){this.deployments.set(t,e),this.save()}packDeployment(t){this.deployments.set(t,{x:0,z:0,rotation:0,state:"packed"}),this.save()}isBountyClaimed(t){return this.claimedBounties.has(t)}claimBounty(t){return this.claimedBounties.has(t)?!1:(this.claimedBounties.add(t),this.save(),!0)}complete(t){return this.completed.has(t)?!1:(this.completed.add(t),this.save(),!0)}isComplete(t){return this.completed.has(t)}addEntry(t){const e={...t,id:dM()};return this.entries.unshift(e),this.entries.length>60&&(this.entries.length=60),this.save(),e}clearEntries(){this.entries=[],this.save()}get completedCount(){return this.completed.size}}function hM(){try{return window.localStorage}catch{return null}}const as=[{id:"vega",name:"织女星",catalog:"α Lyr",kind:"star",ra:279.2347,dec:38.7837,magnitude:.03,sizeArcmin:0,description:"天琴座最亮星，夏季大三角的直角顶点，是校准寻星镜最方便的目标。"},{id:"sirius",name:"天狼星",catalog:"α CMa",kind:"star",ra:101.2872,dec:-16.7161,magnitude:-1.46,sizeArcmin:0,description:"全天最亮的恒星，冬季夜空的主角，低空时闪烁得厉害。"},{id:"arcturus",name:"大角星",catalog:"α Boo",kind:"star",ra:213.9153,dec:19.1824,magnitude:-.05,sizeArcmin:0,description:"橙色巨星，沿北斗七星斗柄的弧线延长即可找到。"},{id:"altair",name:"牛郎星",catalog:"α Aql",kind:"star",ra:297.6958,dec:8.8683,magnitude:.76,sizeArcmin:0,description:"夏季大三角的另一角，两侧各有一颗暗星相伴。"},{id:"deneb",name:"天津四",catalog:"α Cyg",kind:"star",ra:310.358,dec:45.2803,magnitude:1.25,sizeArcmin:0,description:"天鹅座尾部的蓝白色超巨星，银河光带中的路标。"},{id:"polaris",name:"北极星",catalog:"α UMi",kind:"star",ra:37.9546,dec:89.2641,magnitude:1.98,sizeArcmin:0,description:"几乎就在天球北极上，极轴对准就是把它放进取景器的十字中心。"},{id:"capella",name:"五车二",catalog:"α Aur",kind:"star",ra:79.1723,dec:45.998,magnitude:.08,sizeArcmin:0,description:"御夫座的黄色巨星，秋季傍晚从东北方升起。"},{id:"antares",name:"心宿二",catalog:"α Sco",kind:"star",ra:247.3519,dec:-26.432,magnitude:1.06,sizeArcmin:0,description:"天蝎座心脏，明显的橙红色，低空时颜色更容易看出。"},{id:"m31",name:"仙女座星系",catalog:"M31 / NGC 224",kind:"galaxy",ra:10.6847,dec:41.2692,magnitude:3.4,sizeArcmin:178,description:"距离我们最近的大型旋涡星系。视直径比满月还大，但表面亮度低，必须用低倍率目镜。"},{id:"m42",name:"猎户座大星云",catalog:"M42 / NGC 1976",kind:"nebula",ra:83.8221,dec:-5.3911,magnitude:4,sizeArcmin:85,description:"猎户座腰带下方那团朦胧的光，是恒星正在诞生的地方。"},{id:"m45",name:"昴星团",catalog:"M45",kind:"cluster",ra:56.75,dec:24.1167,magnitude:1.6,sizeArcmin:110,description:"七姊妹星团，裸眼就能看到六颗以上，望远镜里会挤满整个视场。"},{id:"m13",name:"武仙座球状星团",catalog:"M13 / NGC 6205",kind:"cluster",ra:250.4233,dec:36.4613,magnitude:5.8,sizeArcmin:20,description:"北天最壮观的球状星团，约三十万颗恒星紧紧聚在一起。"},{id:"m57",name:"环状星云",catalog:"M57 / NGC 6720",kind:"planetary",ra:283.396,dec:33.029,magnitude:8.8,sizeArcmin:1.4,description:"天琴座的小烟圈，需要高倍率才能看清环的形状，是考验视宁度的目标。"},{id:"m51",name:"涡状星系",catalog:"M51 / NGC 5194",kind:"galaxy",ra:202.4696,dec:47.1952,magnitude:8.4,sizeArcmin:11,description:"正对着我们的旋涡星系，在暗夜里能看到两条旋臂的轮廓。"},{id:"m81",name:"波德星系",catalog:"M81 / NGC 3031",kind:"galaxy",ra:148.8882,dec:69.0653,magnitude:6.9,sizeArcmin:27,description:"大熊座里的亮星系，与 M82 组成一对，适合练习星桥法寻星。"},{id:"m44",name:"蜂巢星团",catalog:"M44 / NGC 2632",kind:"cluster",ra:130.1,dec:19.98,magnitude:3.7,sizeArcmin:95,description:"巨蟹座中心的疏散星团，肉眼看上去是一小片模糊的光斑。"},{id:"betelgeuse",name:"参宿四",catalog:"α Ori",kind:"star",ra:88.7929,dec:7.4071,magnitude:.5,sizeArcmin:0,description:"猎户座肩上的红超巨星，颜色明显偏橙，亮度还会有缓慢变化。"},{id:"rigel",name:"参宿七",catalog:"β Ori",kind:"star",ra:78.6345,dec:-8.2016,magnitude:.13,sizeArcmin:0,description:"猎户座脚上的蓝白色超巨星，和参宿四一冷一暖，是冬天最好认的一对。"},{id:"procyon",name:"南河三",catalog:"α CMi",kind:"star",ra:114.8255,dec:5.225,magnitude:.34,sizeArcmin:0,description:"冬季大三角的一角，离天狼星很近，常被拿来当寻星的中转站。"},{id:"aldebaran",name:"毕宿五",catalog:"α Tau",kind:"star",ra:68.9802,dec:16.5093,magnitude:.85,sizeArcmin:0,description:"金牛座的眼睛，橙色非常醒目，旁边就是 V 形的毕星团。"},{id:"spica",name:"角宿一",catalog:"α Vir",kind:"star",ra:201.2983,dec:-11.1614,magnitude:.97,sizeArcmin:0,description:"室女座最亮星，沿北斗斗柄的弧线继续延伸就能找到。"},{id:"regulus",name:"轩辕十四",catalog:"α Leo",kind:"star",ra:152.093,dec:11.9672,magnitude:1.36,sizeArcmin:0,description:"狮子座的心脏，几乎就在黄道上，行星经过时离它很近。"},{id:"pollux",name:"北河三",catalog:"β Gem",kind:"star",ra:116.329,dec:28.0262,magnitude:1.14,sizeArcmin:0,description:'双子座里偏橙的一颗，和北河二组成一对明亮的"双生子"。'},{id:"fomalhaut",name:"北落师门",catalog:"α PsA",kind:"star",ra:344.4127,dec:-29.6222,magnitude:1.16,sizeArcmin:0,description:"秋季南天孤零零的一颗亮星，周围大片空域没有别的亮星。"},{id:"albireo",name:"辇道增七",catalog:"β Cyg",kind:"star",ra:292.6804,dec:27.9597,magnitude:3.05,sizeArcmin:0,description:"天鹅座的头，望远镜里能拆成金黄与蓝色两颗，是最有名的双星之一。"},{id:"alkaid",name:"摇光",catalog:"η UMa",kind:"star",ra:206.8852,dec:49.3133,magnitude:1.86,sizeArcmin:0,description:"北斗七星斗柄末端，顺着斗柄弧线就能找回大角星和角宿一。"},{id:"dubhe",name:"天枢",catalog:"α UMa",kind:"star",ra:165.932,dec:61.751,magnitude:1.79,sizeArcmin:0,description:"北斗七星斗口的指极星，和天璇连线延长五倍就是北极星。"},{id:"alnilam",name:"参宿二",catalog:"ε Ori",kind:"star",ra:84.0534,dec:-1.2019,magnitude:1.69,sizeArcmin:0,description:"猎户座腰带正中间那颗，腰带三星在目镜里能一次装下。"},{id:"sadr",name:"天津一",catalog:"γ Cyg",kind:"star",ra:305.5571,dec:40.2567,magnitude:2.23,sizeArcmin:0,description:"天鹅十字的交叉点，就浸在银河最浓的一段里，周围星云很多。"},{id:"rasalhague",name:"侯",catalog:"α Oph",kind:"star",ra:263.7336,dec:12.56,magnitude:2.08,sizeArcmin:0,description:"蛇夫座最亮星，夏天晚上从南方升起，附近是密集的银河星场。"},{id:"m8",name:"礁湖星云",catalog:"M8 / NGC 6523",kind:"nebula",ra:270.9042,dec:-24.3867,magnitude:6,sizeArcmin:90,description:"人马座方向一大片发光气体，中间被暗尘带切开，低倍率下最壮观。"},{id:"m20",name:"三叶星云",catalog:"M20 / NGC 6514",kind:"nebula",ra:270.675,dec:-22.9717,magnitude:6.3,sizeArcmin:28,description:"被三道暗尘带分成三瓣的发射星云，和礁湖星云只隔一个视场。"},{id:"m16",name:"鹰状星云",catalog:"M16 / NGC 6611",kind:"nebula",ra:274.7,dec:-13.7833,magnitude:6,sizeArcmin:35,description:'包含"创生之柱"的星云，目视只能看到一小团雾气和嵌入的星团。'},{id:"m17",name:"欧米伽星云",catalog:"M17 / NGC 6618",kind:"nebula",ra:275.1962,dec:-16.1717,magnitude:6,sizeArcmin:46,description:"形状像一只展翅的天鹅，人马座银河段里表面亮度最高的星云之一。"},{id:"m22",name:"人马座球状星团",catalog:"M22 / NGC 6656",kind:"cluster",ra:279.0997,dec:-23.9047,magnitude:5.1,sizeArcmin:32,description:"全天最亮的球状星团之一，视直径很大，低倍率下像一团散开的星尘。"},{id:"m11",name:"野鸭星团",catalog:"M11 / NGC 6705",kind:"cluster",ra:282.7662,dec:-6.2717,magnitude:5.8,sizeArcmin:14,description:"盾牌座里非常密集的疏散星团，形状像一群飞起的野鸭。"},{id:"m27",name:"哑铃星云",catalog:"M27 / NGC 6853",kind:"planetary",ra:299.9016,dec:22.7211,magnitude:7.4,sizeArcmin:8,description:"狐狸座的行星状星云，两个亮瓣连成哑铃形，小口径也能看出形状。"},{id:"m15",name:"飞马座球状星团",catalog:"M15 / NGC 7078",kind:"cluster",ra:322.493,dec:12.167,magnitude:6.2,sizeArcmin:18,description:"核心极其致密的球状星团，高倍率下中心几乎糊成一个亮点。"},{id:"m2",name:"宝瓶座球状星团",catalog:"M2 / NGC 7089",kind:"cluster",ra:323.3625,dec:-.8233,magnitude:6.5,sizeArcmin:16,description:"秋季南方天空里的球状星团，边缘的星点能一颗颗分辨出来。"},{id:"m3",name:"猎犬座球状星团",catalog:"M3 / NGC 5272",kind:"cluster",ra:205.5483,dec:28.3773,magnitude:6.2,sizeArcmin:18,description:"北天最漂亮的球状星团之一，六寸以上口径能解析出大量单星。"},{id:"m5",name:"巨蛇座球状星团",catalog:"M5 / NGC 5904",kind:"cluster",ra:229.6383,dec:2.081,magnitude:5.6,sizeArcmin:23,description:"被很多爱好者认为比 M13 更好看的球状星团，核心很亮。"},{id:"m92",name:"武仙座第二星团",catalog:"M92 / NGC 6341",kind:"cluster",ra:259.2808,dec:43.1359,magnitude:6.4,sizeArcmin:14,description:"和 M13 同在武仙座，但更紧凑，核心在低倍率下更亮。"},{id:"m6",name:"蝴蝶星团",catalog:"M6 / NGC 6405",kind:"cluster",ra:265.0833,dec:-32.2167,magnitude:4.2,sizeArcmin:25,description:"天蝎座尾部张开翅膀的疏散星团，和 M7 一起用低倍率扫过最舒服。"},{id:"m7",name:"托勒密星团",catalog:"M7 / NGC 6475",kind:"cluster",ra:268.4625,dec:-34.7933,magnitude:3.3,sizeArcmin:80,description:"日记时代就有记录的亮星团，肉眼像一小片牛奶，视场里能铺满亮星。"},{id:"m35",name:"双子座疏散星团",catalog:"M35 / NGC 2168",kind:"cluster",ra:92.2717,dec:24.3333,magnitude:5.3,sizeArcmin:28,description:"双子座脚边的大星团，和旁边更远的 NGC 2158 同框很有层次。"},{id:"m82",name:"雪茄星系",catalog:"M82 / NGC 3034",kind:"galaxy",ra:148.9685,dec:69.6797,magnitude:8.4,sizeArcmin:11,description:"侧对着我们的星暴星系，形状细长，和 M81 出现在同一个低倍视场里。"},{id:"m104",name:"草帽星系",catalog:"M104 / NGC 4594",kind:"galaxy",ra:189.9976,dec:-11.6231,magnitude:8,sizeArcmin:9,description:"侧向旋涡星系，暗尘带横穿亮核，像一顶墨西哥草帽。"},{id:"m33",name:"三角座星系",catalog:"M33 / NGC 598",kind:"galaxy",ra:23.4621,dec:30.6599,magnitude:5.7,sizeArcmin:73,description:"本星系群第三大星系，视直径很大但表面亮度极低，最好用寻星镜扫。"},{id:"m1",name:"蟹状星云",catalog:"M1 / NGC 1952",kind:"nebula",ra:83.6324,dec:22.0145,magnitude:8.4,sizeArcmin:6,description:"公元 1054 年超新星的遗迹，金牛座里一片细长的模糊光斑。"},{id:"m97",name:"猫头鹰星云",catalog:"M97 / NGC 3587",kind:"planetary",ra:168.6988,dec:55.019,magnitude:9.9,sizeArcmin:3.4,description:"大熊座里的行星状星云，两个暗斑像猫头鹰的眼睛，需要较高倍率。"},{id:"m101",name:"风车星系",catalog:"M101 / NGC 5457",kind:"galaxy",ra:210.8024,dec:54.3487,magnitude:7.9,sizeArcmin:29,description:"正面对着我们的大旋涡星系，表面亮度低，适合在极暗的夜里挑战。"},{id:"m4",name:"天蝎座球状星团",catalog:"M4 / NGC 6121",kind:"cluster",ra:245.8967,dec:-26.5253,magnitude:5.9,sizeArcmin:26,description:"离我们最近的球状星团之一，结构很松，心宿二旁边就能找到。"},{id:"m10",name:"蛇夫座球状星团",catalog:"M10 / NGC 6254",kind:"cluster",ra:254.2877,dec:-4.1003,magnitude:6.6,sizeArcmin:20,description:"夏夜蛇夫座里一团温柔的星光，和 M12 相距不到一个视场。"},{id:"m12",name:"蛇夫座第二星团",catalog:"M12 / NGC 6218",kind:"cluster",ra:255.3025,dec:-1.949,magnitude:6.7,sizeArcmin:16,description:"结构比 M10 更松散，核心不那么集中，看起来像一片浓缩的星云。"},{id:"m23",name:"人马座疏散星团",catalog:"M23 / NGC 6494",kind:"cluster",ra:269.2667,dec:-19.0167,magnitude:5.5,sizeArcmin:27,description:"银河背景前的一片亮星，和周围的星场混在一起，需要仔细分辨。"},{id:"m25",name:"人马座亮星团",catalog:"M25 / IC 4725",kind:"cluster",ra:277.8583,dec:-19.25,magnitude:4.6,sizeArcmin:32,description:"视直径大、亮星多，低倍率下像一撮撒在银河上的白糖。"},{id:"m55",name:"人马座大球状星团",catalog:"M55 / NGC 6809",kind:"cluster",ra:294.9988,dec:-30.9647,magnitude:6.3,sizeArcmin:19,description:"南方低空的大球状星团，星点松散，适合低倍率整体欣赏。"},{id:"m56",name:"天琴座球状星团",catalog:"M56 / NGC 6779",kind:"cluster",ra:289.1483,dec:30.1833,magnitude:8.3,sizeArcmin:8.8,description:"夹在天琴座与天鹅座之间的小球状星团，要仔细在银河里找。"},{id:"m71",name:"天箭座星团",catalog:"M71 / NGC 6838",kind:"cluster",ra:298.4437,dec:18.7792,magnitude:8.2,sizeArcmin:7.2,description:"介于疏散与球状之间的星团，看起来像一小团很松的星雾。"},{id:"m76",name:"小哑铃星云",catalog:"M76 / NGC 650",kind:"planetary",ra:25.5817,dec:51.5753,magnitude:10.1,sizeArcmin:2.7,description:"英仙座里最小的梅西耶天体之一，形状像一只很小的哑铃。"},{id:"m34",name:"英仙座疏散星团",catalog:"M34 / NGC 1039",kind:"cluster",ra:40.525,dec:42.7167,magnitude:5.5,sizeArcmin:35,description:"英仙座里一大片松散的亮星，双筒镜里最漂亮，望远镜反而装不下。"},{id:"m103",name:"仙后座疏散星团",catalog:"M103 / NGC 581",kind:"cluster",ra:23.34,dec:60.6583,magnitude:7.4,sizeArcmin:6,description:"仙后座 W 形旁边的小星团，几颗亮星排成很紧凑的一小簇。"},{id:"m39",name:"天鹅座疏散星团",catalog:"M39 / NGC 7092",kind:"cluster",ra:323.05,dec:48.4333,magnitude:4.6,sizeArcmin:32,description:"天鹅座尾部一大片稀疏亮星，用最低倍率或寻星镜看最合适。"},{id:"m47",name:"船尾座疏散星团",catalog:"M47 / NGC 2422",kind:"cluster",ra:114.15,dec:-14.4833,magnitude:4.4,sizeArcmin:30,description:"冬季银河里非常亮的疏散星团，和 M46 几乎贴在一起。"},{id:"m46",name:"船尾座星云团",catalog:"M46 / NGC 2437",kind:"cluster",ra:115.4167,dec:-14.8167,magnitude:6.1,sizeArcmin:27,description:'星团里嵌着一枚行星状星云，是少见的"星团加星云"组合。'},{id:"m78",name:"猎户座反射星云",catalog:"M78 / NGC 2068",kind:"nebula",ra:86.6908,dec:.0792,magnitude:8.3,sizeArcmin:8,description:"猎户座里最亮的反射星云，两团蓝色雾气夹着几颗年轻恒星。"},{id:"m63",name:"向日葵星系",catalog:"M63 / NGC 5055",kind:"galaxy",ra:198.9555,dec:42.0293,magnitude:8.6,sizeArcmin:12,description:"猎犬座里的旋涡星系，细长的旋臂像向日葵的花瓣。"},{id:"m87",name:"室女座 A 星系",catalog:"M87 / NGC 4486",kind:"galaxy",ra:187.7059,dec:12.3911,magnitude:8.6,sizeArcmin:8,description:"室女座星系团中心的大椭圆星系，也是第一张黑洞照片的主角。"},{id:"mars",name:"火星",catalog:"Mars",kind:"planet",ra:0,dec:0,magnitude:.6,sizeArcmin:.22,description:"橙红色的圆面，暗色斑块与白色极冠在好天气里能看出来，颜色是它最好认的特征。"},{id:"jupiter",name:"木星",catalog:"Jupiter",kind:"planet",ra:0,dec:0,magnitude:-2.2,sizeArcmin:.67,description:"四颗伽利略卫星排成一排挂在木星两侧，云带与大红斑要等视宁度好的时候才看得清。"},{id:"saturn",name:"土星",catalog:"Saturn",kind:"planet",ra:0,dec:0,magnitude:.7,sizeArcmin:.75,description:"小望远镜里也能看到环，只是口径越大，卡西尼环缝和环面细节才越清楚。"},{id:"moon",name:"月球",catalog:"Luna",kind:"moon",ra:0,dec:0,magnitude:-12.7,sizeArcmin:31,description:"离我们最近的天体，也是唯一能用小望远镜看清地形的目标。"}],fM=new Set(as.filter(i=>i.kind==="galaxy"||i.kind==="nebula"||i.kind==="cluster"||i.kind==="planetary").map(i=>i.id));function ku(i){return as.find(t=>t.id===i)}function Aa(i){switch(i){case"star":return"恒星";case"moon":return"月球";case"planet":return"行星";case"galaxy":return"星系";case"nebula":return"星云";case"cluster":return"星团";case"planetary":return"行星状星云"}}function ja(i){const t=document.getElementById(i);if(!t)throw new Error(`缺少界面元素 #${i}`);return t}const Fa=ja("dialog"),pM=ja("dialog-title"),Oc=ja("dialog-body");let Oa=!1,fl=()=>{};function mM(i){fl=i}function Xs(){return Oa}function Za(){Oa&&(Oa=!1,Fa.hidden=!0,Oc.replaceChildren(),fl(!1))}function Ka(i,t){pM.textContent=i,Oc.replaceChildren(),t(Oc),Fa.hidden=!1,Oa=!0,fl(!0)}ja("dialog-close").addEventListener("click",()=>Za());Fa.addEventListener("pointerdown",i=>{i.target===Fa&&Za()});function Ft(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function gM(i){const t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())} ${t(i.getHours())}:${t(i.getMinutes())}:${t(i.getSeconds())}`}function Bd(i){const t=e=>String(e).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}T${t(i.getHours())}:${t(i.getMinutes())}:${t(i.getSeconds())}`}function _M(i,t){Ka("观测设置",e=>{const n=Ft("section","field-group");n.append(Ft("h3",void 0,"观测点（已锁定）"));const s=Ft("div","field-row"),r=Ft("label",void 0,"纬度 °"),a=Ft("input");a.type="number",a.step="0.01",a.value=i.latitude.toFixed(2),a.disabled=!0,r.append(a);const o=Ft("label",void 0,"经度 °"),l=Ft("input");l.type="number",l.step="0.01",l.value=i.longitude.toFixed(2),l.disabled=!0,o.append(l),s.append(r,o),n.append(s),n.append(Ft("p","muted","坐标随所在地变化。可以在电脑的「地点」里买机票换站点；出发前所有望远镜会自动装箱。"));const c=Ft("section","field-group");c.append(Ft("h3",void 0,"观测时间"));const d=Ft("input");d.type="datetime-local",d.step="1",d.value=Bd(i.time),d.addEventListener("change",()=>{const v=new Date(d.value);Number.isNaN(v.getTime())||t.onTimeChange(v)}),c.append(d);const u=Ft("button","chip wide","回到此刻");u.type="button",u.addEventListener("click",()=>{const v=new Date;d.value=Bd(v),t.onTimeChange(v)}),c.append(u);const f=Ft("section","field-group");f.append(Ft("h3",void 0,"望远镜"));const m=Ft("p","muted",`${i.telescopeName} · 口径 ${i.apertureMm} mm · 焦距 ${i.focalLengthMm} mm`);f.append(m);const g=Ft("div","chip-row"),_=[],p=Ft("p","readout-line",""),h=()=>{const v=Is.find(A=>A.focalLengthMm===i.eyepieceMm)??Is[0],L=Lu({apertureMm:i.apertureMm,focalLengthMm:i.focalLengthMm},v);p.textContent=`${L.magnification.toFixed(0)}× · 视场 ${L.trueFovDeg.toFixed(2)}° · 出瞳 ${L.exitPupilMm.toFixed(1)} mm · 极限星等 ${L.limitingMagnitude.toFixed(1)}`,_.forEach((A,T)=>{A.classList.toggle("active",Is[T].focalLengthMm===i.eyepieceMm)})};Is.forEach(v=>{const L=Ft("button","chip",`${v.focalLengthMm} mm 目镜`);L.type="button",L.addEventListener("click",()=>{i.eyepieceMm=v.focalLengthMm,t.onEyepieceChange(v.focalLengthMm),h()}),_.push(L),g.append(L)}),f.append(g,p),h();const y=Ft("section","field-group");y.append(Ft("h3",void 0,"观测数据"));const M=Ft("button","chip danger","清空观测日志");M.type="button",M.addEventListener("click",()=>{t.onResetLog(),M.textContent="已清空",M.disabled=!0}),y.append(M),e.append(n,c,f,y)})}function Gu(i){Ka("社团任务",t=>{const e=Ft("p","muted","天文社今晚的入门清单。完成后会自动打勾，记录保存在本机。");t.append(e);const n=Ft("div","mission-list");for(const r of Fc){const a=i.isComplete(r.id),o=Ft("div",`mission${a?" done":""}`),l=Ft("span","mission-check",a?"✓":""),c=Ft("div","mission-text");c.append(Ft("strong",void 0,r.title),Ft("p",void 0,r.detail)),o.append(l,c),n.append(o)}t.append(n);const s=Ft("p","readout-line",`进度 ${i.completedCount} / ${Fc.length}`);t.append(s)})}function Hu(i){let t=2166136261;for(let e=0;e<i.length;e+=1)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Vu(i,t){const s=Math.min(window.devicePixelRatio||1,2);i.width=132*s,i.height=168*s,i.style.width="132px",i.style.height="168px";const r=i.getContext("2d");if(!r)return;r.setTransform(s,0,0,s,0,0);let a=Hu(t.id)%1e5+1;const o=()=>(a=(a*1103515245+12345)%2147483648,a/2147483648);r.fillStyle="#e0d9c4",r.fillRect(0,0,132,168);const l=r.createRadialGradient(132/2,168*.45,10,132/2,168*.45,168*.7);l.addColorStop(0,"rgba(255, 253, 244, 0.35)"),l.addColorStop(1,"rgba(120, 106, 84, 0.22)"),r.fillStyle=l,r.fillRect(0,0,132,168);const c=132/2,d=68,u=42;r.strokeStyle="rgba(96, 82, 62, 0.45)",r.lineWidth=.9,r.beginPath(),r.arc(c,d,u,0,Math.PI*2),r.stroke(),r.strokeStyle="rgba(96, 82, 62, 0.18)",r.beginPath(),r.arc(c,d,u-3.5,0,Math.PI*2),r.stroke(),r.save(),r.beginPath(),r.arc(c,d,u-2,0,Math.PI*2),r.clip();const f=(_,p,h,y)=>{const M=r.createRadialGradient(_,p,0,_,p,h);M.addColorStop(0,`rgba(58, 50, 40, ${y})`),M.addColorStop(.45,`rgba(58, 50, 40, ${y*.45})`),M.addColorStop(1,"rgba(58, 50, 40, 0)"),r.fillStyle=M,r.beginPath(),r.arc(_,p,h,0,Math.PI*2),r.fill()};if(t.kind==="星系")r.save(),r.translate(c,d),r.rotate((o()-.5)*1.4),r.scale(1,.42+o()*.2),f(0,0,u*.8,.5),r.restore(),f(c,d,5,.6);else if(t.kind==="星云")for(let _=0;_<5;_+=1)f(c+(o()-.5)*34,d+(o()-.5)*30,12+o()*14,.3);else if(t.kind==="星团"||t.kind==="球状星团")for(let _=0;_<46;_+=1){const p=o()*Math.PI*2,h=Math.pow(o(),.6)*u*.85;r.fillStyle=`rgba(48, 42, 34, ${.3+o()*.5})`,r.beginPath(),r.arc(c+Math.cos(p)*h,d+Math.sin(p)*h,.7+o()*.9,0,Math.PI*2),r.fill()}else if(t.kind==="行星状星云")r.strokeStyle="rgba(58, 50, 40, 0.5)",r.lineWidth=3.5,r.beginPath(),r.arc(c,d,u*.34,0,Math.PI*2),r.stroke(),f(c,d,8,.2);else if(t.kind==="星空照片"){r.fillStyle="rgba(36, 42, 56, 0.9)",r.beginPath(),r.arc(c,d,u,0,Math.PI*2),r.fill();for(let _=0;_<110;_+=1){const p=o()*Math.PI*2,h=Math.sqrt(o())*u;r.fillStyle=`rgba(226, 233, 245, ${.25+o()*.6})`,r.beginPath(),r.arc(c+Math.cos(p)*h,d+Math.sin(p)*h,.4+o()*.7,0,Math.PI*2),r.fill()}for(let _=0;_<4;_+=1){const p=o()*Math.PI*2,h=c+(o()-.5)*u*1.2,y=d+(o()-.5)*u*1.2,M=14+o()*16;r.strokeStyle=`rgba(236, 242, 255, ${.5+o()*.35})`,r.lineWidth=.9,r.beginPath(),r.moveTo(h,y),r.lineTo(h+Math.cos(p)*M,y+Math.sin(p)*M),r.stroke()}}else if(t.kind==="月球"){r.fillStyle="rgba(58, 50, 40, 0.5)",r.beginPath(),r.arc(c,d,u*.62,0,Math.PI*2),r.fill();for(let _=0;_<12;_+=1)r.fillStyle=`rgba(210, 202, 182, ${.25+o()*.35})`,r.beginPath(),r.arc(c+(o()-.5)*u,d+(o()-.5)*u,1+o()*3,0,Math.PI*2),r.fill()}else{f(c,d,16,.4),r.strokeStyle="rgba(58, 50, 40, 0.45)",r.lineWidth=.8;for(const[_,p]of[[1,0],[-1,0],[0,1],[0,-1]])r.beginPath(),r.moveTo(c+_*3,d+p*3),r.lineTo(c+_*(10+o()*12),d+p*(10+o()*12)),r.stroke()}for(let _=0;_<6;_+=1)r.fillStyle=`rgba(48, 42, 34, ${.25+o()*.35})`,r.beginPath(),r.arc(c+(o()-.5)*u*1.7,d+(o()-.5)*u*1.7,.8,0,Math.PI*2),r.fill();r.restore();const m=new Date(t.isoTime);r.fillStyle="rgba(62, 54, 42, 0.9)",r.textAlign="center",r.font="600 9px system-ui, sans-serif",r.fillText(t.targetName,132/2,126),r.font="8px system-ui, sans-serif",r.fillStyle="rgba(92, 80, 62, 0.85)",r.fillText(t.catalog,132/2,138);const g=_=>String(_).padStart(2,"0");r.fillText(`${g(m.getMonth()+1)}.${g(m.getDate())} ${g(m.getHours())}:${g(m.getMinutes())}`,132/2,152)}function vM(i,t){const e=n=>String(n).padStart(2,"0");i.toBlob(n=>{if(!n)return;const s=new Date(t.isoTime),r=URL.createObjectURL(n),a=document.createElement("a");a.href=r,a.download=`${t.targetName}-${s.getFullYear()}${e(s.getMonth()+1)}${e(s.getDate())}-${e(s.getHours())}${e(s.getMinutes())}.png`,document.body.append(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1e3)},"image/png")}function Wu(i){Ka("观测日志",t=>{if(i.entries.length===0){t.append(Ft("p","muted","软木板上还空着。把目标放进目镜视场后按 R 键，就会钉上一张手绘卡片。"));return}t.append(Ft("p","muted","每记录一次目标，墙上就多一张观测草图。"));const e=Ft("div","sketch-board");for(const n of i.entries){const s=Ft("div","sketch-card"),r=(Hu(n.id)%7-3)*.7;s.style.transform=`rotate(${r.toFixed(2)}deg)`,s.title=`${gM(new Date(n.isoTime))} · ${n.site} · ${n.gear}`;const a=Ft("span","sketch-pin"),o=Ft("canvas","sketch-canvas");Vu(o,n);const l=Ft("p","sketch-note",n.note),c=Ft("button","sketch-save","存成图片");c.type="button",c.addEventListener("click",()=>vM(o,n)),s.append(a,o,l,c),e.append(s)}t.append(e)})}const mn=420,MM="rgba(52, 45, 36, 0.92)",kd="rgba(94, 84, 68, 0.9)",Gd="rgba(150, 58, 46, 0.92)";function xM(i,t){const e=i.getContext("2d");if(!e)return;const n=mn/2,s=n-30,r=Xn(t.jd,t.longitude);e.fillStyle="#d8d2c1",e.fillRect(0,0,mn,mn);const a=e.createRadialGradient(n,n,s*.4,n,n,mn*.75);a.addColorStop(0,"rgba(255, 252, 240, 0.25)"),a.addColorStop(1,"rgba(120, 108, 88, 0.22)"),e.fillStyle=a,e.fillRect(0,0,mn,mn);let o=7919;const l=()=>(o=(o*1103515245+12345)%2147483648,o/2147483648);e.fillStyle="rgba(110, 96, 74, 0.05)";for(let p=0;p<700;p+=1)e.fillRect(l()*mn,l()*mn,1,1);const c=(p,h)=>{const y=(90-p)/90*s,M=h*bt;return[n+y*Math.sin(M),n-y*Math.cos(M)]};e.save(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.clip(),e.strokeStyle="rgba(96, 86, 70, 0.22)",e.lineWidth=.8,e.setLineDash([2,4]);for(const p of[30,60])e.beginPath(),e.arc(n,n,(90-p)/90*s,0,Math.PI*2),e.stroke();e.setLineDash([]);const d=[];e.strokeStyle="rgba(78, 66, 50, 0.6)",e.lineWidth=1;for(const p of cM){const h=p.stars.map(([M,v])=>{const L=Ye(M,v,r,t.latitude);return L.altitude>0?c(L.altitude,L.azimuth):null});for(const[M,v]of p.lines){const L=h[M],A=h[v];!L||!A||(e.beginPath(),e.moveTo(L[0],L[1]),e.lineTo(A[0],A[1]),e.stroke())}const y=h.filter(M=>M!==null);y.length>0&&d.push({name:p.name,x:y.reduce((M,v)=>M+v[0],0)/y.length,y:y.reduce((M,v)=>M+v[1],0)/y.length})}for(const p of t.stars){if(p.mag>5.2)continue;const h=Ye(p.ra,p.dec,r,t.latitude);if(h.altitude<0)continue;const[y,M]=c(h.altitude,h.azimuth),v=Math.max(0,6.4-p.mag);e.globalAlpha=Math.min(.96,.42+v*.11),e.fillStyle="#221e18",e.beginPath(),e.arc(y,M,.5+v*.26,0,Math.PI*2),e.fill()}e.globalAlpha=1;const[u,f]=c(t.aim.altitude,t.aim.azimuth);e.strokeStyle="rgba(58, 88, 128, 0.75)",e.lineWidth=1.2,e.setLineDash([3,3]),e.beginPath(),e.arc(u,f,13,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.beginPath(),e.moveTo(u-18,f),e.lineTo(u-8,f),e.moveTo(u+8,f),e.lineTo(u+18,f),e.moveTo(u,f-18),e.lineTo(u,f-8),e.moveTo(u,f+8),e.lineTo(u,f+18),e.stroke();const m=[];for(const p of t.targets){const h=p.kind==="moon"&&t.moon?t.moon:p.kind==="planet"&&t.planets[p.id]?t.planets[p.id]:{ra:p.ra,dec:p.dec},y=Ye(h.ra,h.dec,r,t.latitude);if(y.altitude<0)continue;const[M,v]=c(y.altitude,y.azimuth),L=p.id===t.selectedId;e.strokeStyle=L?Gd:"rgba(96, 74, 58, 0.85)",e.lineWidth=L?1.6:1,e.beginPath(),e.arc(M,v,L?6:3.4,0,Math.PI*2),e.stroke(),L&&(e.beginPath(),e.arc(M,v,10,0,Math.PI*2),e.stroke());const A=v-(L?14:8),T=p.name.length*9,C=m.some(([b,S,P,I])=>Math.abs(M-b)<(T+P)/2+2&&Math.abs(A-S)<(8+I)/2+1);m.push([M,A,T,8]),!(C&&!L)&&(e.fillStyle=L?Gd:"rgba(80, 68, 54, 0.9)",e.font=L?"600 9px system-ui, sans-serif":"9px system-ui, sans-serif",e.textAlign="center",e.fillText(p.name,M,A))}e.fillStyle=kd,e.font="600 8px system-ui, sans-serif",e.textAlign="center";for(const p of d){const h=p.name.length*5.2;m.some(([M,v,L,A])=>Math.abs(p.x-M)<(h+L)/2+2&&Math.abs(p.y-v)<(8+A)/2+1)||(e.fillText(p.name,p.x,p.y),m.push([p.x,p.y,h,8]))}e.restore(),e.strokeStyle="rgba(84, 72, 56, 0.5)",e.lineWidth=1,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.stroke(),e.fillStyle=MM,e.font="10px system-ui, sans-serif",e.textAlign="center",e.fillText("北",n,n-s+12),e.fillText("南",n,n+s-4),e.textAlign="left",e.fillText("东",n+s-14,n+4),e.textAlign="right",e.fillText("西",n-s+14,n+4);const g=new Date((t.jd-24405875e-1)*864e5),_=p=>String(p).padStart(2,"0");e.fillStyle=kd,e.font="600 10px system-ui, sans-serif",e.textAlign="left",e.fillText("全天星图 · J2000",22,22),e.textAlign="right",e.fillText(`${_(g.getHours())}:${_(g.getMinutes())} · ${t.latitude.toFixed(1)}°N`,mn-22,22)}function yM(i){Ka("星图",t=>{const e=Ft("div","chart-layout"),n=Ft("canvas","chart-canvas"),s=Math.min(window.devicePixelRatio||1,2);n.width=mn*s,n.height=mn*s,n.style.width=`${mn}px`,n.style.height=`${mn}px`,n.getContext("2d")?.setTransform(s,0,0,s,0,0);const a=Ft("div","target-list"),o=Ft("h3",void 0,"今晚可选目标"),l=Ft("div","chip-row"),c=Ft("div","target-items"),d=h=>{xM(n,{...i,selectedId:h})},u=Xn(i.jd,i.longitude),f=i.targets.map(h=>{const y=h.kind==="moon"&&i.moon?i.moon:h.kind==="planet"&&i.planets[h.id]?i.planets[h.id]:{ra:h.ra,dec:h.dec},M=Ye(y.ra,y.dec,u,i.latitude);return{target:h,horizontal:M,visible:M.altitude>0}}).sort((h,y)=>Number(y.visible)-Number(h.visible)||y.horizontal.altitude-h.horizontal.altitude);o.textContent=`今晚可选目标 · ${f.filter(h=>h.visible).length}`;let m=i.selectedId,g="all";const _=()=>{c.replaceChildren();const h=f.filter(y=>g==="all"||y.target.kind===g);if(h.length===0){c.append(Ft("p","muted","这个分类今晚没有可显示的目标"));return}for(const y of h){const{target:M,horizontal:v,visible:L}=y,A=Ft("button",`target${L?"":" below"}${M.id===m?" active":""}`);A.type="button";const T=Ft("span","target-name",M.name),C=Ft("span","target-meta",L?`${Aa(M.kind)} · ${v.altitude.toFixed(0)}° 高度 · ${M.magnitude.toFixed(1)} 等`:`${Aa(M.kind)} · 在地平线下`);A.append(T,C),A.addEventListener("click",()=>{m=M.id,i.onSelect(M.id),c.querySelectorAll(".target").forEach(b=>b.classList.remove("active")),A.classList.add("active"),d(m)}),c.append(A)}},p=["all","star","planet","nebula","cluster","galaxy","planetary","moon"];for(const h of p){const y=Ft("button",`chip${g===h?" active":""}`,h==="all"?"全部":Aa(h));y.type="button",y.addEventListener("click",()=>{g=h,l.querySelectorAll(".chip").forEach(M=>M.classList.remove("active")),y.classList.add("active"),_()}),l.append(y)}_(),d(m),a.append(o,l,c),e.append(n,a),t.append(e),t.append(Ft("p","muted","蓝圈是望远镜当前指向。选好目标后，进目镜模式用鼠标拖动镜筒，让它靠近目标标记。"))})}const Fn={id:"uhc",name:"UHC 星云滤镜",price:900,description:"压掉城市光与天光，只让氧 III 和氢 β 的谱线通过。星云和行星状星云的对比度明显提升，小镜子也能看出和不开滤镜的差别。"},SM={星系:340,星云:290,星团:170,行星状星云:240,月球:110,恒星:60,行星:180,星空照片:130};function Xu(i){let t=2166136261;for(let e=0;e<i.length;e+=1)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function zc(i){let t=SM[i.kind]??110;i.kind==="星空照片"&&(t+=Math.min(8,i.meteors??0)*110,t+=(i.fireballs??0)*520);const e=Xu(i.id)%41/100,n=i.valueBonus??1;return Math.round(t*(.85+e)*n/5)*5}function $u(i){return 8+Xu(i.id)%61}function ct(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function fn(i){return`¥ ${i.toLocaleString("zh-CN")}`}function bM(i){const t=new Date(i),e=n=>String(n).padStart(2,"0");return`${e(t.getMonth()+1)}.${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}class wM{constructor(t,e){this.session=t,this.handlers=e,this.element=ct("div","laptop"),this.element.hidden=!0;const n=ct("div","laptop-frame"),s=ct("div","laptop-bar");s.append(ct("span","laptop-brand","STARGAZER OS"),this.moneyLabel);const r=ct("button","laptop-close","×");r.type="button",r.addEventListener("click",()=>this.close()),s.append(r);const a=ct("div","laptop-main"),o=ct("nav","laptop-dock"),l=[["shop","商店"],["community","天文社区"],["locations","地点"]];for(const[c,d]of l){const u=ct("button","dock-button",d);u.type="button",u.dataset.app=c,u.addEventListener("click",()=>this.switchTo(c)),this.dockButtons.push(u),o.append(u)}a.append(o,this.content),n.append(s,a),this.element.append(n)}element;moneyLabel=ct("span","laptop-money");content=ct("div","laptop-content");dockButtons=[];app="shop";open=!1;isOpen(){return this.open}openWith(t="shop"){this.app=t,this.element.hidden=!1,this.open=!0,this.render()}close(){this.open&&(this.open=!1,this.element.hidden=!0,this.handlers.onClose())}switchTo(t){this.app=t,this.render()}render(){this.moneyLabel.textContent=fn(this.session.money),this.dockButtons.forEach(t=>{t.classList.toggle("active",t.dataset.app===this.app)}),this.content.replaceChildren(),this.app==="shop"?this.renderShop():this.app==="community"?this.renderCommunity():this.renderLocations()}renderShop(){this.content.append(ct("h3","laptop-title","望远镜"),ct("p","laptop-note","全部整套出售：三脚架（道布森为木底座）、赤道仪和镜筒一起带走，买回来就摆在场地上。用社区打赏攒钱，别指望几张照片就能换一台。"));const t=ct("div","shop-grid");Dr.forEach(e=>{const n=this.session.isOwned(e.id),s=ct("article",`scope-card${n?" equipped":""}`),r=ct("div","scope-head");r.append(ct("strong","scope-name",e.name),ct("span","scope-type",Ou(e.type)));const a=ct("span","scope-bundle",e.type==="dob"?"整套 · 木质底座 + 镜筒":"整套 · 三脚架 + 赤道仪 + 镜筒"),o=ct("div","scope-specs"),l=[["口径",`${e.apertureMm} mm`],["焦距",`${e.focalLengthMm} mm`],["焦比",`f/${(e.focalLengthMm/e.apertureMm).toFixed(1)}`]];for(const[u,f]of l){const m=ct("div","scope-row");m.append(ct("span",void 0,u),ct("span",void 0,f)),o.append(m)}const c=ct("p","scope-desc",e.description),d=ct("button","scope-action");if(d.type="button",n)d.textContent="已摆放在观测场",d.disabled=!0,d.classList.add("done");else{const u=this.session.money>=e.price;d.textContent=u?`购买 ${fn(e.price)}`:`${fn(e.price)} · 余额不足`,d.disabled=!u,d.classList.toggle("buy",u),d.addEventListener("click",()=>{this.handlers.onBuy(e)&&this.render()})}s.append(r,a,o,c,d),t.append(s)}),this.content.append(t),this.renderCameras(),this.renderFilters()}renderCameras(){this.content.append(ct("h3","laptop-title","相机"),ct("p","laptop-note","每台相机都会单独架在三脚架上摆在观测场，买回来就能走过去用；越好的相机曝光越短、出片打赏越高。"));const t=ct("div","shop-grid");for(const e of wr){const n=this.session.isOwned(e.id),s=ct("article",`scope-card${n?" equipped":""}`),r=ct("div","scope-head");r.append(ct("strong","scope-name",e.name),ct("span","scope-type",`打赏 ×${e.tipBonus.toFixed(1)}`));const a=ct("div","scope-specs"),o=[["曝光时间",`×${e.exposureScale.toFixed(2)}`],["照片打赏",`×${e.tipBonus.toFixed(1)}`]];for(const[d,u]of o){const f=ct("div","scope-row");f.append(ct("span",void 0,d),ct("span",void 0,u)),a.append(f)}const l=ct("p","scope-desc",e.description),c=ct("button","scope-action");if(c.type="button",n)c.textContent="已架在场地上",c.disabled=!0,c.classList.add("done");else{const d=this.session.money>=e.price;c.textContent=d?`购买 ${fn(e.price)}`:`${fn(e.price)} · 余额不足`,c.disabled=!d,c.classList.toggle("buy",d),c.addEventListener("click",()=>{this.handlers.onBuyCamera(e)&&this.render()})}s.append(r,a,l,c),t.append(s)}this.content.append(t)}renderFilters(){this.content.append(ct("h3","laptop-title","配件"),ct("p","laptop-note","滤镜拧在目镜前端，目镜里按 G 开关，只影响目视观察。"));const t=ct("div","shop-grid"),e=this.session.isOwned(Fn.id),n=ct("article",`scope-card${e?" equipped":""}`),s=ct("div","scope-head");s.append(ct("strong","scope-name",Fn.name),ct("span","scope-type","目镜滤镜"));const r=ct("div","scope-specs");for(const[l,c]of[["安装","25 / 10 mm 目镜通用"],["效果","星云对比度 +0.9 等"]]){const d=ct("div","scope-row");d.append(ct("span",void 0,l),ct("span",void 0,c)),r.append(d)}const a=ct("p","scope-desc",Fn.description),o=ct("button","scope-action");if(o.type="button",e)o.textContent="已拥有 · 目镜里按 G 使用",o.disabled=!0,o.classList.add("done");else{const l=this.session.money>=Fn.price;o.textContent=l?`购买 ${fn(Fn.price)}`:`${fn(Fn.price)} · 余额不足`,o.disabled=!l,o.classList.toggle("buy",l),o.addEventListener("click",()=>{this.handlers.onBuyFilter()&&this.render()})}n.append(s,r,a,o),t.append(n),this.content.append(t)}renderLocations(){const t=this.handlers.getLocation();this.content.append(ct("h3","laptop-title","地点"),ct("p","laptop-note","机票从余额里扣。出发前场地上的望远镜会全部拆回铝箱，相机也一起收走，到了新地方再重新架。"));const e=ct("div","shop-grid");for(const n of Object.values(xi)){const s=n.id===t,r=ct("article",`scope-card${s?" equipped":""}`),a=ct("div","scope-head");a.append(ct("strong","scope-name",n.name),ct("span","scope-type",n.region));const o=ct("span","scope-bundle",`${n.latitude.toFixed(2)}°${n.latitude>=0?"N":"S"} · ${Math.abs(n.longitude).toFixed(2)}°${n.longitude>=0?"E":"W"} · 海拔 ${n.altitudeM} m`),l=ct("p","scope-desc",n.description),c=ct("p","laptop-note",n.aurora?"夜够黑时，北天会挂起极光；把观测时间调到当地深夜（约比北京时间晚 10 小时）最容易看到。":"看不到极光，但银河和深空目标条件很好。"),d=ct("button","scope-action");if(d.type="button",s)d.textContent="当前所在地",d.disabled=!0,d.classList.add("done");else{const u=this.session.money>=n.travelCost,f=n.id==="lijiang";d.textContent=u?`${f?"返回":"飞往"} · ${fn(n.travelCost)}`:`${fn(n.travelCost)} · 余额不足`,d.disabled=!u,d.classList.toggle("buy",u),d.addEventListener("click",()=>{this.handlers.onTravel(n.id)&&this.render()})}r.append(a,o,l,c,d),e.append(r)}this.content.append(e)}renderCommunity(){if(this.content.append(ct("h3","laptop-title","天文社区"),ct("p","laptop-note","把你的观测草图发到社区，其他爱好者会点赞并打赏。同一张草图只能发一次；拍到悬赏目标还能额外领一笔赏金。")),this.session.entries.length===0){this.renderBounties(),this.content.append(ct("p","laptop-empty","还没有观测记录。先去目镜里按 R 记录一个目标，再回来发帖。"));return}this.renderBounties();const t=ct("div","post-list");for(const e of this.session.entries){const n=this.session.isPublished(e.id),s=n?void 0:Bu(e,this.session.claimedBounties),r=ct("div",`post-row${n?" published":""}`),a=ct("canvas","post-thumb");Vu(a,e),a.style.width="64px",a.style.height="82px";const o=ct("div","post-info");o.append(ct("strong",void 0,e.targetName),ct("span","post-meta",`${e.kind} · ${bM(e.isoTime)}`));const l=ct("button","post-action");l.type="button",n?(l.textContent=`已发布 · ${$u(e)} 赞`,l.disabled=!0,l.classList.add("done")):(l.textContent=s?`上传 · 预计 ${fn(zc(e))} + 悬赏 ${fn(s.reward)}`:`上传草图 · 预计 ${fn(zc(e))}`,l.classList.add("buy"),l.addEventListener("click",()=>{this.handlers.onPublish(e)&&this.render()})),r.append(a,o,l),t.append(r)}this.content.append(t)}renderBounties(){this.content.append(ct("h4","bounty-title","社区悬赏"));const t=ct("div","bounty-list");for(const e of zu){const n=this.session.isBountyClaimed(e.id),s=ct("div",`bounty${n?" done":""}`),r=ct("div","bounty-head");r.append(ct("strong",void 0,e.title),ct("span","bounty-reward",fn(e.reward))),s.append(r,ct("p","bounty-detail",e.detail),ct("span","bounty-status",n?"已完成":"待完成 · 上传对应观测记录即可领取")),t.append(s)}this.content.append(t)}}function pe(i){const t=document.getElementById(i);if(!t)throw new Error(`缺少界面元素 #${i}`);return t}const Ur=pe("scene"),EM=pe("start"),qu=pe("resume"),TM=pe("start-sub"),Er=pe("prompt"),Hd=pe("prompt-text"),_a=pe("toast"),AM=pe("mission-text"),CM=pe("wallet-value"),Ja=pe("crosshair"),Yu=pe("scope"),RM=pe("scope-mode"),Vd=pe("scope-title"),PM=pe("scope-distance"),LM=pe("scope-meta"),va=pe("scope-guide"),za=pe("photo"),IM=pe("photo-lens"),DM=pe("photo-exif"),Bo=pe("photo-status"),ko=pe("photo-trails"),Go=pe("photo-fill"),gr=pe("camera-status"),Wd=pe("camera-status-text"),$s=pe("fade"),Sr=pe("loader"),Pn=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.matchMedia("(hover: none)").matches;Pn&&document.body.classList.add("touch");document.body.dataset.mode="walk";let Nr;try{Nr=new F_({canvas:Ur,antialias:!0,powerPreference:"high-performance"})}catch(i){const t=Sr.querySelector(".loader-ring");t&&(t.style.display="none");const e=Sr.querySelector(".loader-title");e&&(e.textContent="浏览器没有可用的 3D 画面");const n=Sr.querySelector(".loader-sub");throw n&&(n.textContent="请换用最新版 Chrome / Safari，并关闭省电模式或隐私限制后刷新重试"),i}Nr.setPixelRatio(Math.min(window.devicePixelRatio,Pn?1.5:2));Nr.outputColorSpace=Ce;const En=new O_;En.background=new Wt(198156);const Ae=new ln(62,1,.05,400);Ae.rotation.order="YXZ";const Ui=tM();Ui.group.visible=!1;Ui.spot.visible=!1;Ae.add(Ui.group,Ui.spot,Ui.spot.target);En.add(Ae);const Ot=new uM,os={lijiang:Fd("lijiang"),greenland:Fd("greenland")};let Qn=Ot.location,Te=os[Qn];En.add(os.lijiang.group,os.greenland.group);for(const i of Object.keys(os))os[i].group.visible=!1;const Kn=rM();En.add(Kn.group);Kn.group.visible=!0;const oe=new kv;oe.position.set(wn.spawn.x,0,wn.spawn.z);oe.yaw=Math.PI;oe.pitch=-.08;oe.setRectBounds(Kn.bounds);const ti=[];let Jn=null;const pl=new Nu;Object.assign(pl.setup,{level:1,balance:1,polar:1,finder:1});pl.refresh();function Qa(){return Jn?.mount??ti[0]?.mount??pl}function Bc(i,t,e,n,s,r){const a=Te.addTelescope(i,t,e,n),o=new Nu,l={id:i.id,spec:i,view:a,mount:o,state:s?"assembled":"placed",x:t,z:e,rotation:n,assembling:!1};if(s){const c=r?.yaw??0,d=r?.pitch??35;o.aimYaw=c,o.aimPitch=d,Object.assign(o.setup,{level:1,balance:1,polar:1,finder:1}),o.refresh(),Te.setRigStage(i.id,6),a.setAim(c,d)}return ti.push(l),l}function ju(i){const[t,e,n]=i.mount.pointing(),{yaw:s,pitch:r}=Ya(t,e,n);i.view.setAim(s,r)}function Zu(i){const[t,e,n]=i.mount.pointing(),{yaw:s,pitch:r}=Ya(t,e,n);Ot.setDeployment(i.id,{x:i.x,z:i.z,rotation:i.rotation,state:i.state,aimYaw:s,aimPitch:r})}function kc(){return Dr.filter(i=>{if(!Ot.isOwned(i.id))return!1;const t=Ot.getDeployment(i.id);return!t||t.state==="packed"})}const We={visible:!1,x:0,z:0,rotation:0};function UM(){return new Date}const zt={latitude:xi[Qn].latitude,longitude:xi[Qn].longitude,time:UM(),eyepieceMm:25,telescopeId:"newton150",cameraId:"stock"};let ae="walk",An="room",Ni=!1,Tr=null,De=null,pi=null,Fi=null,Oi=null,ns=null,Xe=null,mi=null,Ca=[],Ba=!1,Ar=0,Ho=0,gn=0,Vo=-90,Xd=0,Ra=!1;const qs=new Fv,Gc={opened:!1},NM=6.8,FM=15.2,ki=[{mm:8,fov:112,label:"8 mm 全天",seconds:30},{mm:25,fov:51,label:"25 mm",seconds:45},{mm:50,fov:27,label:"50 mm",seconds:60},{mm:85,fov:16,label:"85 mm",seconds:90}],to=[];let Cn=null;function ml(i){const t=Te.addCameraRig(i.id),e={id:i.id,spec:i,view:t,x:t.x,z:t.z,rotation:t.rotation,yaw:pn.radToDeg(t.rotation),pitch:40};return to.push(e),e}const yt={lens:2,state:"idle",elapsed:0,unit:null};let $d=0;function kt(i,t=!1){_a.textContent=i,_a.classList.toggle("good",t),_a.classList.add("show"),window.clearTimeout($d),$d=window.setTimeout(()=>_a.classList.remove("show"),3400)}function eo(){const i=Fc.find(t=>!Ot.isComplete(t.id));AM.textContent=i?i.title:"今晚的清单全部完成，继续自由观测吧"}function Ds(){CM.textContent=`¥ ${Ot.money.toLocaleString("zh-CN")}`}let Pa=!1;function Fr(){const i=Pa&&ae==="walk";Ui.group.visible=i,Ui.spot.visible=i,Ui.spot.intensity=i?160:0}function Ku(){Pa=!Pa,Fr(),kt(Pa?"打开手电筒":"关掉手电筒")}function OM(){return Is.find(i=>i.focalLengthMm===zt.eyepieceMm)??Is[0]}function no(){return Hv(zt.telescopeId)}function Ju(){return oM(zt.cameraId)}function gi(){return Math.max(8,Math.round(ki[yt.lens].seconds*Ju().exposureScale))}function io(){return Lu(no(),OM())}function Or(){return Ni?_v:io().trueFovDeg}function zr(){return Ra&&Ot.isOwned(Fn.id)}function zM(){const i=Ir(zt.time),t=qa(i),e=Xn(i,zt.longitude),n=Ye(t.ra,t.dec,e,zt.latitude),s=rn((n.altitude+2)/30,0,1);return Math.pow(t.phase,2.2)*s*(1-gn)}function ka(){return Math.max(-3,NM-Ar*2.8-gn*16)}function BM(){const i=Math.min(io().limitingMagnitude,FM);return Math.max(-3,i-Ar*2.2-(zr()?.4:0)-gn*16)}function Qs(){if(De)if(ae==="scope")De.setLimitMagnitude(BM());else if(ae==="camera"&&yt.state==="exposing"){const i=Math.min(1,yt.elapsed/gi());De.setLimitMagnitude(ka()+i*.7)}else De.setLimitMagnitude(ka())}function gl(){ns?.setContrast({apertureMm:no().apertureMm,skyBrightness:Ar,daylight:gn,filter:zr()})}function Qu(){if(!Ot.isOwned(Fn.id)){kt("还没有星云滤镜：按 1 打开电脑，在商店的「配件」里买一支");return}Ra=!Ra,Qs(),gl(),Ml(),kt(Ra?"装上 UHC 星云滤镜：星云对比度更高，恒星稍暗":"取下星云滤镜")}function kM(){kt(qs.toggleMute()?"环境音已静音":"恢复环境音")}const Gn=new wM(Ot,{onBuy(i){return Ot.isOwned(i.id)||!Ot.spend(i.price)?!1:(Ot.own(i.id),Ot.packDeployment(i.id),Ds(),kt(`买下 ${i.name}，已经装进铝箱；按 3 放下箱子再取出来`,!0),!0)},onBuyCamera(i){return Ot.isOwned(i.id)||!Ot.spend(i.price)?!1:(Ot.own(i.id),ml(i),Ds(),kt(`买下 ${i.name}，已经单独架在观测场的三脚架上，走过去按 E 使用`,!0),!0)},onBuyFilter(){return Ot.isOwned(Fn.id)||!Ot.spend(Fn.price)?!1:(Ot.own(Fn.id),Ds(),kt("买下 UHC 星云滤镜，进目镜后按 G 开关",!0),!0)},getLocation(){return Qn},onTravel(i){return ax(i)},onPublish(i){if(!Ot.publish(i.id))return null;const t=zc(i),e=$u(i);Ot.addMoney(t);const n=Bu(i,Ot.claimedBounties);let s;return n&&Ot.claimBounty(n.id)&&(Ot.addMoney(n.reward),s={title:n.title,reward:n.reward}),Ds(),kt(s?`《${i.targetName}》打赏 ${t} 元，完成悬赏《${s.title}》再得 ${s.reward} 元`:`《${i.targetName}》收到 ${e} 个赞，打赏 ${t} 元`,!0),{likes:e,tips:t,bounty:s}},onClose(){Hi()}});document.body.append(Gn.element);const qd=[{x:0,z:-1.6,rotation:0},{x:-3.4,z:-2.4,rotation:.5},{x:3.4,z:-4.2,rotation:-.4},{x:-4.4,z:2.3,rotation:.9},{x:4.9,z:1.4,rotation:-.8},{x:-6.2,z:-.8,rotation:.2}];let Yd=0;for(const i of Dr){if(!Ot.isOwned(i.id))continue;const t=Ot.getDeployment(i.id);if(t&&t.state!=="packed"){Bc(i,t.x,t.z,t.rotation,t.state==="assembled",{yaw:t.aimYaw??0,pitch:t.aimPitch??35});continue}if(!t&&Ot.isAssembled(i.id)){const e=qd[Yd%qd.length];Yd+=1,Bc(i,e.x,e.z,e.rotation,!0,{yaw:0,pitch:35}),Ot.setDeployment(i.id,{...e,state:"assembled",aimYaw:0,aimPitch:35})}}for(const i of wr)(i.price===0||Ot.isOwned(i.id))&&ml(i);function th(i){const t=Ir(zt.time),e=Xn(t,zt.longitude);let n=i.ra,s=i.dec;if(i.kind==="moon"){const a=qa(t);n=a.ra,s=a.dec}else if(i.kind==="planet"){const a=hl(i.id,t);n=a.ra,s=a.dec}const r=Ye(n,s,e,zt.latitude);return r.altitude<-.5?null:{direction:Ws(r.altitude,r.azimuth),altitude:r.altitude,azimuth:r.azimuth}}function GM(i){const t=(i%360+360)%360/15,e=Math.floor(t),n=Math.floor((t-e)*60);return`RA ${String(e).padStart(2,"0")}h ${String(n).padStart(2,"0")}m`}function HM(i){const t=i>=0?"+":"−",e=Math.abs(i),n=Math.floor(e),s=Math.round((e-n)*60);return`Dec ${t}${String(n).padStart(2,"0")}° ${String(s).padStart(2,"0")}′`}function VM(i){return i.assembling?`${i.spec.name} 正在装配…`:i.state==="placed"?`装配 ${i.spec.name}`:`用 ${i.spec.name} 观测`}function WM(){const i=kc()[0];return i?`从铝箱取出 ${i.name}`:"铝箱已经空了"}function XM(i){if(yt.unit===i){if(yt.state==="ready")return`取照片 · ${i.spec.name}`;if(yt.state==="exposing")return`${i.spec.name} 曝光中 ${yt.elapsed.toFixed(0)} s`}return`用 ${i.spec.name} 拍星野`}function $M(){const i=ti.map(t=>({kind:"telescope",x:t.x,z:t.z,rig:t,label:()=>VM(t)}));return We.visible&&i.push({kind:"case",x:We.x,z:We.z,label:WM}),i.push({kind:"table",x:3.1,z:2.2,label:()=>"查看星图"},...to.map(t=>({kind:"camera",x:t.x,z:t.z,camera:t,label:()=>XM(t)})),{kind:"houseDoor",x:-5.9,z:8.2,label:()=>"回到装备间"}),i}const qM=[{kind:"case",x:wn.case.x,z:wn.case.z,label:()=>Gc.opened?"铝箱（望远镜已经带在身上）":"打开铝箱"},{kind:"board",x:wn.board.x,z:wn.board.z,label:()=>"查看社团任务"},{kind:"notebook",x:wn.notebook.x,z:wn.notebook.z,label:()=>"翻阅观测日志"},{kind:"door",x:wn.door.x,z:wn.door.z,label:()=>"推门出去，到观测点"}];let _n=null;function YM(){return An==="room"?qM:$M()}function jM(){const i=oe.viewDirection();let t=null,e=1/0;for(const n of YM()){const s=n.x-oe.position.x,r=n.z-oe.position.z,a=Math.hypot(s,r);a>2.4||a>=e||(i.x*s+i.z*r)/(a||1)<.25||(t=n,e=a)}return t}function ZM(){if(!(!_n||!Vn()))switch(_n.kind){case"telescope":{const i=_n.rig;if(!i)break;i.assembling?kt("正在自动装配，看着就好"):i.state==="assembled"?cx(i):QM(i);break}case"table":ox();break;case"board":Gu(Ot);break;case"notebook":Wu(Ot);break;case"camera":_n.camera&&dx(_n.camera);break;case"case":An==="room"?Gc.opened?kt("出门以后按 3，把铝箱摆到脚边再取出三脚架"):(Gc.opened=!0,Kn.openCase(),kt("社团留下的铝箱：150 mm 镜筒、赤道仪和两只目镜")):JM();break;case"door":nx();break;case"houseDoor":ix();break}}function KM(){const i=new R(-Math.sin(oe.yaw),0,-Math.cos(oe.yaw));for(const t of[1.7,2.2,2.7]){const e=oe.position.x+i.x*t,n=oe.position.z+i.z*t;if(Math.hypot(e,n)>15.5||e>-12&&e<-5&&n>5.4&&n<11||Math.hypot(e-3.1,n-2.2)<1.5||Math.hypot(e-6.4,n+3.4)<1.2||We.visible&&Math.hypot(e-We.x,n-We.z)<1)continue;let s=!1;for(const r of ti)Math.hypot(e-r.x,n-r.z)<1.9&&(s=!0);for(const r of to)Math.hypot(e-r.x,n-r.z)<1.8&&(s=!0);if(!s)return{x:e,z:n,rotation:oe.yaw}}return null}function JM(){const i=kc()[0];if(!i){kt("铝箱已经空了，所有望远镜都在场上");return}const t=kc().length===1;t&&We.visible&&(Te.hideCase(),We.visible=!1);const e=KM();if(!e){t&&_l(),kt("前面太挤了，退后一步找块空地把箱子放下再取");return}Bc(i,e.x,e.z,e.rotation,!1),Ot.setDeployment(i.id,{x:e.x,z:e.z,rotation:e.rotation,state:"placed"}),kt(`取出 ${i.name} 的三脚架，走近按 E 自动装配`,!0)}function QM(i){i.assembling||(i.assembling=!0,i.view.startAssembly(),kt("自动装配中：赤道仪 → 配重 → 镜筒 → 寻星镜 → 目镜 → 激光",!0))}function tx(i){i.assembling=!1,i.state="assembled",Object.assign(i.mount.setup,{level:1,balance:1,polar:1,finder:1}),i.mount.refresh(),ju(i),Ot.markAssembled(i.id),Zu(i),Ot.complete("setup")?(eo(),kt("任务完成：望远镜架好了，走近按 E 进目镜",!0)):kt(`${i.spec.name} 装好了，按 E 进目镜`,!0)}function _l(){const i=new R(-Math.sin(oe.yaw),0,-Math.cos(oe.yaw)),t=oe.position.x+i.x*1.15,e=oe.position.z+i.z*1.15,n=Math.hypot(t,e),s=n>16.5?16.5/n:1;We.x=t*s,We.z=e*s,We.rotation=oe.yaw,We.visible=!0,Te.showCase(We)}function ex(i){Te.removeTelescope(i.id);const t=ti.indexOf(i);t>=0&&ti.splice(t,1),Jn===i&&(Jn=null),_n?.rig===i&&(_n=null),Ot.packDeployment(i.id),We.visible||_l(),kt(`把 ${i.spec.name} 拆开装进铝箱`,!0)}function eh(){if(An!=="field"){kt("出门到观测点再摆铝箱");return}let i=null,t=2.4;for(const e of ti){const n=Math.hypot(e.x-oe.position.x,e.z-oe.position.z);n<t&&(t=n,i=e)}if(i&&!i.assembling){ex(i);return}if(We.visible){Te.hideCase(),We.visible=!1,kt("收起铝箱");return}_l(),kt("铝箱放在脚边了，走近按 E 取出三脚架")}function nx(){$s.classList.add("on"),window.setTimeout(()=>{An="field",Kn.group.visible=!1,Te.group.visible=!0,De&&(De.group.visible=!0),pi&&(pi.group.visible=!0),Fi&&(Fi.group.visible=!0),Oi&&(Oi.group.visible=!0),Xe&&(Xe.group.visible=!0),mi&&(mi.group.visible=xi[Qn].aurora),oe.position.set(-5.3,0,8.2),oe.yaw=-Math.PI/2,oe.pitch=.12,oe.setCircleBounds(17),$s.classList.remove("on"),qs.setIndoor(!1),kt("按 3 把铝箱放在脚边，按 E 取出三脚架；装好后按 E 进目镜")},420)}function ix(){$s.classList.add("on"),window.setTimeout(()=>{nh(),$s.classList.remove("on")},420)}function nh(){An="room",Kn.group.visible=!0,Te.group.visible=!1,De&&(De.group.visible=!1),pi&&(pi.group.visible=!1),Fi&&(Fi.group.visible=!1),Oi&&(Oi.group.visible=!1),Xe&&(Xe.group.visible=!1),mi&&(mi.group.visible=!1),Kn.openCase(),oe.position.set(wn.spawn.x,0,wn.spawn.z),oe.yaw=Math.PI,oe.pitch=-.05,oe.setRectBounds(Kn.bounds),qs.setIndoor(!0)}function sx(){for(const i of[...ti])Te.removeTelescope(i.id),Ot.packDeployment(i.id);ti.length=0,Jn=null,_n=null,We.visible&&(Te.hideCase(),We.visible=!1),Te.resetCameraRigs(),to.length=0,Cn=null,yt.state="idle",yt.elapsed=0,yt.unit=null}function rx(i){os[Qn].group.visible=!1,Qn=i;const t=xi[i];zt.latitude=t.latitude,zt.longitude=t.longitude,Te=os[i],Te.group.visible=An==="field",mi?.setEnabled(t.aurora);for(const e of wr)(e.price===0||Ot.isOwned(e.id))&&ml(e);ih()}function ih(){const i=xi[Qn];TM.textContent=`天文爱好者模拟器 · ${i.region}${i.name}观测点 · 当前北京时间实时星空`}function ax(i){if(i===Qn)return kt("你已经在这里了"),!1;if(yt.state==="exposing")return kt("相机正在曝光，等曝光结束再出发"),!1;const t=xi[i];return Ot.spend(t.travelCost)?(sx(),Ot.setLocation(i),Ds(),Cr(),$s.classList.add("on"),window.setTimeout(()=>{rx(i),nh(),$s.classList.remove("on"),kt(`飞抵${t.region} · ${t.name}：望远镜已全部装箱，相机也收好了`,!0)},420),!0):(kt(`余额不足：去${t.region}的机票要 ${t.travelCost.toLocaleString("zh-CN")} 元`),!1)}function ox(){const i=Ir(zt.time),t=Qa().pointing(),e=Du(t[0],t[1],t[2]),n=qa(i),s={};for(const r of as)r.kind==="planet"&&(s[r.id]=hl(r.id,i));yM({latitude:zt.latitude,longitude:zt.longitude,jd:i,stars:Ca,targets:as,moon:{ra:n.ra,dec:n.dec},planets:s,aim:{altitude:e.altitude,azimuth:e.azimuth},selectedId:Tr,onSelect(r){Tr=r;const a=ku(r);a&&kt(`已选中 ${a.name}，进目镜后按提示把它对准中心`)}})}function cx(i){ae!=="scope"&&(ae="scope",Ni=!1,Jn=i,zt.telescopeId=i.spec.id,i.view.group.visible=!1,Yu.hidden=!1,Ja.hidden=!0,Er.hidden=!0,ns?.setVisible(!0),Qs(),gl(),Fr(),so())}function lx(){if(ae==="walk")return;const i=Jn;if(ae="walk",i&&(i.view.group.visible=!0),Yu.hidden=!0,Ja.hidden=!1,ns?.setVisible(!1),Qs(),i){const[t,e,n]=i.mount.pointing(),{yaw:s,pitch:r}=Ya(t,e,n);oe.yaw=s*bt,oe.pitch=rn(r*bt,-1.15,1.15),i.view.setAim(s,r),Zu(i)}Fr()}function sh(i){if(!(i<0||i>=ki.length||i===yt.lens)){if(yt.state!=="idle"){kt("等这次曝光结束再换镜头");return}yt.lens=i,za.classList.toggle("fisheye",ki[i].mm===8)}}function dx(i){if(ae!=="camera"){if(yt.state==="exposing"&&yt.unit&&yt.unit!==i){kt(`${yt.unit.spec.name} 还在曝光，等它拍完再来`);return}if(yt.state==="ready"&&yt.unit&&yt.unit!==i){kt("另一台相机上有拍好的照片，先回去取");return}yt.state==="ready"&&yt.unit===i&&(ah(),kt("照片已经存进观测日志")),ae="camera",Cn=i,zt.cameraId=i.id,i.view.group.visible=!1,za.hidden=!1,za.classList.toggle("fisheye",ki[yt.lens].mm===8),Ja.hidden=!0,Er.hidden=!0,Fr(),so()}}function ux(){ae==="camera"&&(ae="walk",Cn&&(Cn.view.group.visible=!0),Cn=null,za.hidden=!0,Ja.hidden=!1,Qs(),De?.setMilkyWayOpacity(.8),Fr())}function rh(){yt.state!=="idle"||!Cn||(yt.unit=Cn,yt.state="exposing",yt.elapsed=0,Xe?.clearTrails(),Xe?.startRecording(),Te.setCameraAlert(yt.unit.id,"busy"),qs.shutter(),kt(`开始曝光 ${gi()} 秒，可以先去干别的`))}function ah(){yt.state==="ready"&&(yt.state="idle",yt.elapsed=0,yt.unit&&Te.setCameraAlert(yt.unit.id,"off"),yt.unit=null,Xe?.clearTrails())}function hx(){if(yt.state!=="exposing")return;yt.state="ready",Xe?.stopRecording(),yt.unit&&Te.setCameraAlert(yt.unit.id,"ready");const i=ki[yt.lens],t=gi(),e=yt.unit?.spec??Ju(),n=Xe?.trailCount??0,s=Xe?.fireballCount??0;ae==="camera"&&(Qs(),De?.setMilkyWayOpacity(.8)),Ot.addEntry({targetId:`photo-${i.mm}`,targetName:`${i.mm} mm 星空`,catalog:`ISO 1600 · ${t} s`,kind:"星空照片",isoTime:zt.time.toISOString(),site:`${zt.latitude.toFixed(1)}°N ${zt.longitude.toFixed(1)}°E`,gear:`三脚架相机 · ${i.label} · ${e.name}`,magnitude:0,note:`长曝光 ${t} 秒，记录到 ${n} 条流星轨迹`+(s>0?`，其中 ${s} 颗火流星。`:"。"),meteors:n,fireballs:s,valueBonus:e.tipBonus}),Ot.complete("photo")?(eo(),kt("相机曝光完成，第一张星空照片已存进日志",!0)):s>0?kt(`拍到 ${s} 颗火流星！照片已存进日志，社区打赏会高不少`,!0):kt(`相机曝光完成，照片已存进观测日志（${n} 条流星）`,!0)}let Wo=0;function fx(i){if(Wo-=i,Wo>0)return;Wo=.08;const t=ki[yt.lens];if(IM.textContent=t.label,DM.textContent=`f/2.8 · ISO 1600 · 视场 ${t.fov}°`,yt.state==="exposing"){const e=gi(),n=Math.min(1,yt.elapsed/e);Bo.textContent=`曝光中 ${yt.elapsed.toFixed(0)} / ${e} s`,Go.style.width=`${(n*100).toFixed(1)}%`;const s=Xe?.fireballCount??0;ko.textContent=`流星 ${Xe?.trailCount??0} 条`+(s>0?` · 火流星 ${s}`:"")}else yt.state==="ready"?(Bo.textContent="拍摄完成 · 按 E 收起相机",Go.style.width="100%",ko.textContent="照片已存入日志"):(Bo.textContent=Pn?`点右下快门开始曝光（约 ${gi()} s）`:`按 空格 开始曝光（约 ${gi()} s）`,Go.style.width="0%",ko.textContent="")}let Xo=0;function px(i){Xo-=i,!(Xo>0)&&(Xo=.2,yt.state==="exposing"?(gr.hidden=!1,Wd.textContent=`相机曝光中 ${yt.elapsed.toFixed(0)} / ${gi()} s`,gr.classList.remove("ready")):yt.state==="ready"?(gr.hidden=!1,Wd.textContent="相机拍摄完成，回相机处按 E 取照片",gr.classList.add("ready")):gr.hidden=!0)}function oh(){Ni=!Ni,kt(Ni?"切换到寻星镜：视场 6°，用来粗对准":`切换到主镜：视场 ${Or().toFixed(2)}°`)}function ch(){if(Ni){kt("寻星镜视场太宽，切回主镜（F）再记录观测");return}const i=Or(),t=Math.max(.12,i*.32),e=Qa().pointing();let n=null;for(const o of as){const l=th(o);if(!l)continue;const c=Uu(e,l.direction);if(!(c>t)){if(Tr===o.id){n={target:o,distance:c};break}(!n||c<n.distance)&&(n={target:o,distance:c})}}if(!n){kt("视场里没有可记录的目标，先把天体调到中心再按 R");return}const s=io(),r=no();Ot.addEntry({targetId:n.target.id,targetName:n.target.name,catalog:n.target.catalog,kind:Aa(n.target.kind),isoTime:zt.time.toISOString(),site:`${zt.latitude.toFixed(1)}°N ${zt.longitude.toFixed(1)}°E`,gear:`${r.apertureMm} mm ${Ou(r.type)} · ${zt.eyepieceMm} mm 目镜 · ${s.magnification.toFixed(0)}×`,magnitude:n.target.magnitude,note:`天体位于视场中心，与视野中心角距 ${n.distance.toFixed(2)}°。${n.target.description}`});const a=[];n.target.kind==="star"&&Ot.complete("star")&&a.push("任务完成：把一颗亮星放进主镜"),n.target.kind==="moon"&&Ot.complete("moon")&&a.push("任务完成：记录一次月球"),fM.has(n.target.id)&&Ot.complete("deepsky")&&a.push("任务完成：第一次深空天体"),kt(a.length>0?a.join("；"):`已记录 ${n.target.name}`,!0),eo()}let $o=0;function mx(i){if($o-=i,$o>0)return;$o=.1;const t=io();RM.textContent=Ni?"寻星镜":`主镜 ${zt.eyepieceMm} mm${zr()?" · UHC":""}`,LM.textContent=Ni?"视场 6.00° · 粗对准用":`${t.magnification.toFixed(0)}× · 视场 ${t.trueFovDeg.toFixed(2)}°`,gl();const e=Qa().pointing(),n=Du(e[0],e[1],e[2]),s=Ir(zt.time),r=Xn(s,zt.longitude),a=Y_(n.altitude,n.azimuth,r,zt.latitude);PM.textContent=`${GM(a.ra)} · ${HM(a.dec)}`;const o=Tr?ku(Tr):null;if(!o){Vd.textContent="自由观测",va.textContent="在星图里选一个目标";return}Vd.textContent=o.name;const l=th(o);if(!l){va.textContent="目标在地平线下";return}const c=Uu(e,l.direction),d=(l.azimuth-n.azimuth+540)%360-180,u=l.altitude-n.altitude;if(c<Math.max(.1,Or()*.25)){va.textContent="目标已在视场中心 · 按 R 记录";return}const f=[];Math.abs(d)>.03&&f.push(`${d>0?"右":"左"} ${Math.abs(d).toFixed(2)}°`),Math.abs(u)>.03&&f.push(`${u>0?"上":"下"} ${Math.abs(u).toFixed(2)}°`),va.textContent=`角距 ${c.toFixed(2)}° · ${f.join(" ")}`}const on=new Set;let vl=!1;function Vn(){return Pn?vl&&!Xs()&&!Gn.isOpen():document.pointerLockElement===Ur}function so(){if(Vn())return;if(qs.start(),qs.setIndoor(An==="room"),Pn){vl=!0,Hi();return}const i=Ur.requestPointerLock();i&&typeof i.catch=="function"&&i.catch(()=>{})}function Hi(){const i=Vn();EM.hidden=i||Xs()||Gn.isOpen(),qu.textContent=Ba?"继续观测":"进入观测点"}function gx(){ae==="walk"&&(Gn.openWith("shop"),Vn()&&document.exitPointerLock(),Er.hidden=!0,_n=null)}function Cr(){Gn.close(),Hi()}function lh(){Gn.isOpen()?Cr():gx()}document.addEventListener("pointerlockchange",()=>{Vn()?Ba=!0:on.clear(),Hi()});function dh(i,t,e=!1){if(ae==="walk")oe.look(i*(e?1.6:1),t*(e?1.6:1));else if(ae==="scope"){const s=Or()/Math.max(window.innerHeight,1)*2,r=e?12:1;Jn?.mount.slew(-i*s*r,-t*s*r)}else{if(yt.state==="exposing"||!Cn)return;const s=ki[yt.lens].fov/Math.max(window.innerHeight,1)*2,r=e?2.5:1;Cn.yaw-=i*s*r,Cn.pitch=rn(Cn.pitch-t*s*r,-3,88)}}window.addEventListener("mousemove",i=>{Vn()&&dh(i.movementX,i.movementY)});let Rr=null,Hc=0,Vc=0;function _x(i){return i instanceof Element&&!!i.closest("button, input, select, textarea, #joystick, #start, #dialog, .laptop")}document.addEventListener("pointerdown",i=>{!Pn||i.pointerType==="mouse"||!Vn()||_x(i.target)||Rr!==null||(Rr=i.pointerId,Hc=i.clientX,Vc=i.clientY)},{passive:!0});document.addEventListener("pointermove",i=>{if(i.pointerId!==Rr)return;const t=i.clientX-Hc,e=i.clientY-Vc;Hc=i.clientX,Vc=i.clientY,dh(t,e,!0)},{passive:!0});const uh=i=>{i.pointerId===Rr&&(Rr=null)};document.addEventListener("pointerup",uh);document.addEventListener("pointercancel",uh);Ur.addEventListener("contextmenu",i=>{Pn&&i.preventDefault()});function hh(){ae==="scope"?lx():ae==="camera"?ux():ZM()}window.addEventListener("keydown",i=>{if(i.code==="Escape"){if(Xs()){Za();return}if(Gn.isOpen()){Cr();return}}if(Xs()||Gn.isOpen()||i.repeat){i.code==="Digit1"&&Gn.isOpen()&&Cr();return}on.add(i.code),i.code==="KeyE"?(hh(),i.preventDefault()):i.code==="KeyF"&&ae==="scope"?oh():i.code==="KeyG"&&ae==="scope"?Qu():i.code==="KeyR"&&ae==="scope"?ch():i.code==="KeyM"?kM():i.code==="Space"&&ae==="camera"?(yt.state==="idle"?rh():yt.state==="exposing"?kt("曝光进行中，可以先离开相机去干别的"):kt("这张已经拍完了，按 E 收起相机"),i.preventDefault()):ae==="camera"&&/^Digit[1-4]$/.test(i.code)?sh(Number(i.code.slice(5))-1):i.code==="Digit1"&&ae==="walk"?lh():i.code==="Digit2"&&ae==="walk"?Ku():i.code==="Digit3"&&ae==="walk"&&eh()});window.addEventListener("keyup",i=>{on.delete(i.code)});window.addEventListener("blur",()=>{on.clear(),tr(0,0)});const Ys=pe("joystick"),vx=pe("joystick-knob"),Pi={x:0,y:0},Ma=42;let Pr=null;function tr(i,t){const e=Math.hypot(i,t),n=e>Ma?Ma/e:1,s=i*n,r=t*n;vx.style.transform=`translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`,Pi.x=s/Ma,Pi.y=r/Ma}function fh(){const i=Ys.getBoundingClientRect();return{x:i.left+i.width/2,y:i.top+i.height/2}}Ys.addEventListener("pointerdown",i=>{if(Pr!==null)return;Pr=i.pointerId,Ys.setPointerCapture(i.pointerId);const t=fh();tr(i.clientX-t.x,i.clientY-t.y),i.preventDefault()});Ys.addEventListener("pointermove",i=>{if(i.pointerId!==Pr)return;const t=fh();tr(i.clientX-t.x,i.clientY-t.y)});const ph=i=>{i.pointerId===Pr&&(Pr=null,tr(0,0))};Ys.addEventListener("pointerup",ph);Ys.addEventListener("pointercancel",ph);const jd=pe("touch-interact"),Zd=pe("touch-shutter");document.querySelectorAll("[data-touch]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.touch;if(t==="menu"){Gn.isOpen()&&Cr(),Xs()&&Za(),vl=!1,tr(0,0),Hi();return}if(Vn())switch(t){case"interact":hh();break;case"laptop":lh();break;case"light":Ku();break;case"case":eh();break;case"finder":oh();break;case"record":ch();break;case"filter":Qu();break;case"lens":sh(Number(i.dataset.lens??0));break;case"shutter":yt.state==="idle"?rh():yt.state==="exposing"?kt("曝光进行中，可以先离开相机去干别的"):(ah(),kt("照片已经存进观测日志",!0));break}})});let Kd="";function Ml(){if(!Pn)return;document.body.dataset.mode=ae,ae!=="walk"&&tr(0,0);const i=ae==="walk"?"互动":ae==="scope"?"退出目镜":"退出相机";jd.textContent!==i&&(jd.textContent=i);const t=yt.state==="ready"?"取照片":yt.state==="exposing"?"曝光中…":"开始曝光";Zd.textContent!==t&&(Zd.textContent=t),document.querySelectorAll('[data-touch="lens"]').forEach(e=>{e.classList.toggle("active",Number(e.dataset.lens)===yt.lens)}),document.querySelectorAll('[data-touch="filter"]').forEach(e=>{e.classList.toggle("active",zr())})}Ur.addEventListener("click",()=>{!Xs()&&!Gn.isOpen()&&so()});qu.addEventListener("click",()=>{const i=!Ba;so(),i&&(Ba=!0,window.setTimeout(()=>kt(Pn?"推门出去，点右下角「铝箱」放下箱子，再点「互动」取出三脚架":"推门出去，按 3 把铝箱放在脚边再取出三脚架"),500)),Hi()});document.querySelectorAll("[data-panel]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.panel;t==="settings"&&Mx(),t==="missions"&&Gu(Ot),t==="log"&&Wu(Ot)})});function Mx(){const i=no();_M({latitude:zt.latitude,longitude:zt.longitude,time:zt.time,eyepieceMm:zt.eyepieceMm,telescopeName:i.name,apertureMm:i.apertureMm,focalLengthMm:i.focalLengthMm},{onTimeChange(t){zt.time=t},onEyepieceChange(t){zt.eyepieceMm=t},onResetLog(){Ot.clearEntries(),kt("观测日志已清空")}})}mM(i=>{i&&Vn()&&document.exitPointerLock(),Hi()});function mh(){const i=window.innerWidth,t=window.innerHeight;Nr.setSize(i,t,!1),Ae.aspect=i/Math.max(t,1),Ae.updateProjectionMatrix(),De?.setPixelRatio(Math.min(window.devicePixelRatio,Pn?1.5:2))}window.addEventListener("resize",mh);const Jd=new $_;function gh(){requestAnimationFrame(gh);const i=Math.min(Jd.getDelta(),.05),t=Jd.elapsedTime;if(yt.state==="exposing"){if(yt.elapsed+=i,ae==="camera"){const s=Math.min(1,yt.elapsed/gi());De?.setLimitMagnitude(ka()+s*.7),De?.setMilkyWayOpacity(Math.min(1,.8+s*.2))}yt.elapsed>=gi()&&hx()}px(i),zt.time=new Date(zt.time.getTime()+i*1e3);const e=Ir(zt.time);if(An==="field"){if(Ho-=i,Ho<=0){Ho=.3;const s=$a(e),r=Ye(s.ra,s.dec,Xn(e,zt.longitude),zt.latitude);Vo=r.altitude,Xd=r.azimuth,gn=rn((Vo+6)/10,0,1),Ar=zM(),De?.setDaylight(gn),De?.setMoonlight(Ar),Fi?.update(e,zt.latitude,zt.longitude),pi?.setDaylight(gn),Te.setDaylight(gn,Vo,Xd),Qs()}De?.update(e,zt.latitude,zt.longitude),pi?.update(e,zt.latitude,zt.longitude),Oi?.update(e,zt.latitude,zt.longitude,Ae,ae==="scope"?0:.6,gn),ns?.update(e,zt.latitude,zt.longitude),Xe&&(Xe.group.visible=gn<.45,gn<.45&&Xe.update(i)),mi?.update(t,gn)}Te.update(t,i),Kn.update(t,i);for(const s of ti)s.assembling&&!s.view.assembling&&tx(s),s.view.parts.laser.visible=ae==="walk"&&An==="field"&&s.state==="assembled"&&!s.assembling;if(ae==="walk"){const s=Vn();oe.update(i,{forward:s&&(on.has("KeyW")||on.has("ArrowUp")||Pi.y<-.3),back:s&&(on.has("KeyS")||on.has("ArrowDown")||Pi.y>.3),left:s&&(on.has("KeyA")||on.has("ArrowLeft")||Pi.x<-.3),right:s&&(on.has("KeyD")||on.has("ArrowRight")||Pi.x>.3),run:s&&(on.has("ShiftLeft")||on.has("ShiftRight")||Math.hypot(Pi.x,Pi.y)>.85)},An==="room"?Kn.obstacles:Te.obstacles,An==="room"?[]:Te.boxes),oe.applyTo(Ae),Ae.fov!==62&&(Ae.fov=62),Ae.updateProjectionMatrix(),An==="field"&&(Te.headlamp.position.set(Ae.position.x,1.72,Ae.position.z),Te.headlamp.intensity=4.2*(1-gn));const r=Vn()?jM():null;r!==_n?(_n=r,r?(Hd.textContent=r.label(),Er.hidden=!1):Er.hidden=!0):r&&(Hd.textContent=r.label())}else if(ae==="scope"){Jn&&(Jn.mount.tick(i),ju(Jn)),Te.headlamp.intensity=0;const[s,r,a]=Qa().pointing(),{yaw:o,pitch:l}=Ya(s,r,a);Ae.position.set(oe.position.x,Fu,oe.position.z),Ae.rotation.set(l*bt,o*bt,0,"YXZ");const c=Or();Math.abs(Ae.fov-c)>1e-4&&(Ae.fov=c),Ae.updateProjectionMatrix(),mx(i),_n=null}else{Te.headlamp.intensity=0;const s=Cn;Ae.position.set(s?s.x:0,1.22,s?s.z:0),Ae.rotation.set((s?s.pitch:40)*bt,(s?s.yaw:0)*bt,0,"YXZ");const r=ki[yt.lens].fov;Math.abs(Ae.fov-r)>1e-4&&(Ae.fov=r),Ae.updateProjectionMatrix(),fx(i),_n=null}Nr.render(En,Ae);const n=`${ae}|${yt.state}|${yt.lens}|${zr()}`;n!==Kd&&(Kd=n,Ml())}async function xx(){mh();try{Ca=await Z_("./data/stars.deep.bin")}catch{kt("星表加载失败，只有太阳系天体可见"),Ca=[]}De=new mv(Ca),De.setPixelRatio(Math.min(window.devicePixelRatio,Pn?1.5:2)),De.setLimitMagnitude(ka()),En.add(De.group),pi=new yv,En.add(pi.group),Ae.layers.enable(1),Fi=new wv,En.add(Fi.group),mi=new Nv,mi.setEnabled(xi[Qn].aurora),En.add(mi.group),Oi=new Pv(as),En.add(Oi.group),ns=new Tv(as),ns.setVisible(!1),En.add(ns.group),Xe=new Iv,En.add(Xe.group),De.group.visible=!1,pi.group.visible=!1,Fi.group.visible=!1,Oi.group.visible=!1,Xe.group.visible=!1,eo(),Ds(),Hi(),ih(),Ml(),gh(),window.requestAnimationFrame(()=>{Sr.classList.add("done"),window.setTimeout(()=>Sr.remove(),700)}),kt(Pn?"开局在装备间：点「互动」推门出去，再用「铝箱」和「互动」架望远镜":"开局在装备间：推门出去，按 3 放下铝箱，再按 E 取出三脚架")}xx();
