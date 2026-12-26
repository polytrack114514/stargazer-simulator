(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rd="170",Lm=0,xu=1,Im=2,Cf=1,Dm=2,Wi=3,ys=0,an=1,mi=2,gs=0,Na=1,$e=2,_u=3,Mu=4,Nm=5,ks=100,Um=101,zm=102,Fm=103,Om=104,Bm=200,km=201,Gm=202,Hm=203,bc=204,wc=205,Vm=206,Wm=207,$m=208,Xm=209,qm=210,Ym=211,Zm=212,Km=213,jm=214,Ec=0,Ac=1,Tc=2,Ba=3,Cc=4,Rc=5,Pc=6,Lc=7,Pd=0,Jm=1,Qm=2,vs=0,t0=1,e0=2,n0=3,i0=4,s0=5,a0=6,r0=7,Rf=300,ka=301,Ga=302,Ic=303,Dc=304,il=306,ni=1e3,Hs=1001,Nc=1002,ti=1003,o0=1004,Kr=1005,Ci=1006,_l=1007,Vs=1008,ts=1009,Pf=1010,Lf=1011,Ar=1012,Ld=1013,Zs=1014,Ri=1015,kr=1016,Id=1017,Dd=1018,Ha=1020,If=35902,Df=1021,Nf=1022,vi=1023,Uf=1024,zf=1025,Ua=1026,Va=1027,Nd=1028,Ud=1029,Ff=1030,zd=1031,Fd=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,Uc=35840,zc=35841,Fc=35842,Oc=35843,Bc=36196,kc=37492,Gc=37496,Hc=37808,Vc=37809,Wc=37810,$c=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Kc=37816,jc=37817,Jc=37818,Qc=37819,td=37820,ed=37821,Go=36492,nd=36494,id=36495,Of=36283,sd=36284,ad=36285,rd=36286,l0=3200,c0=3201,Od=0,d0=1,ps="",De="srgb",Za="srgb-linear",sl="linear",Ie="srgb",ca=7680,yu=519,u0=512,h0=513,f0=514,Bf=515,p0=516,m0=517,g0=518,v0=519,od=35044,Su="300 es",$i=2e3,Xo=2001;class Ka{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const vr=Math.PI/180,Wa=180/Math.PI;function Pi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function Mn(n,t,e){return Math.max(t,Math.min(e,n))}function Bd(n,t){return(n%t+t)%t}function x0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _0(n,t,e){return n!==t?(e-n)/(t-n):0}function xr(n,t,e){return(1-e)*n+e*t}function M0(n,t,e,i){return xr(n,t,1-Math.exp(-e*i))}function y0(n,t=1){return t-Math.abs(Bd(n,t*2)-t)}function S0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function b0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function w0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function E0(n,t){return n+Math.random()*(t-n)}function A0(n){return n*(.5-Math.random())}function T0(n){n!==void 0&&(bu=n);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C0(n){return n*vr}function R0(n){return n*Wa}function P0(n){return(n&n-1)===0&&n!==0}function L0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function I0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function D0(n,t,e,i,s){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+i)/2),d=r((t+i)/2),u=a((t-i)/2),h=r((t-i)/2),p=a((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(o*d,l*u,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*u,o*c);break;case"ZXZ":n.set(l*u,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*d,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ln={DEG2RAD:vr,RAD2DEG:Wa,generateUUID:Pi,clamp:Mn,euclideanModulo:Bd,mapLinear:x0,inverseLerp:_0,lerp:xr,damp:M0,pingpong:y0,smoothstep:S0,smootherstep:b0,randInt:w0,randFloat:E0,randFloatSpread:A0,seededRandom:T0,degToRad:C0,radToDeg:R0,isPowerOfTwo:P0,ceilPowerOfTwo:L0,floorPowerOfTwo:I0,setQuaternionFromProperEuler:D0,normalize:Pe,denormalize:gi};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,i,s,a,r,o,l,c){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c)}set(t,e,i,s,a,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=a,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],x=s[1],M=s[4],_=s[7],C=s[2],w=s[5],A=s[8];return a[0]=r*v+o*x+l*C,a[3]=r*m+o*M+l*w,a[6]=r*f+o*_+l*A,a[1]=c*v+d*x+u*C,a[4]=c*m+d*M+u*w,a[7]=c*f+d*_+u*A,a[2]=h*v+p*x+g*C,a[5]=h*m+p*M+g*w,a[8]=h*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-i*a*d+i*o*l+s*a*c-s*r*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=d*r-o*c,h=o*l-d*a,p=c*a-r*l,g=e*u+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-d*i)*v,t[2]=(o*i-s*r)*v,t[3]=h*v,t[4]=(d*e-s*l)*v,t[5]=(s*a-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ml=new ce;function kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function N0(){const n=Tr("canvas");return n.style.display="block",n}const wu={};function mr(n){n in wu||(wu[n]=!0,console.warn(n))}function U0(n,t,e){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function z0(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function F0(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Se={enabled:!0,workingColorSpace:Za,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ie&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ie&&(n.r=za(n.r),n.g=za(n.g),n.b=za(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?sl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function za(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Eu=[.64,.33,.3,.6,.15,.06],Au=[.2126,.7152,.0722],Tu=[.3127,.329],Cu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Za]:{primaries:Eu,whitePoint:Tu,transfer:sl,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Au,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:Eu,whitePoint:Tu,transfer:Ie,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Au,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let da;class O0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{da===void 0&&(da=Tr("canvas")),da.width=t.width,da.height=t.height;const i=da.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=da}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Yi(a[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class Gf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(yl(s[r].image)):a.push(yl(s[r]))}else a=yl(s);i.url=a}return e||(t.images[this.uuid]=i),i}}function yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?O0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let k0=0;class yn extends Ka{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,i=Hs,s=Hs,a=Ci,r=Vs,o=vi,l=ts,c=yn.DEFAULT_ANISOTROPY,d=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Pi(),this.name="",this.source=new Gf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ni:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ni:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Rf;yn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,i=0,s=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,a;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(p+1)/2,C=(f+1)/2,w=(d+h)/4,A=(u+v)/4,R=(g+m)/4;return M>_&&M>C?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=w/i,a=A/i):_>C?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=w/s,a=R/s):C<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),i=A/a,s=R/a),this.set(i,s,a,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class G0 extends Ka{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ks extends G0{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Hf extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,a,r,o){let l=i[s+0],c=i[s+1],d=i[s+2],u=i[s+3];const h=a[r+0],p=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==h||c!==p||d!==g){let m=1-o;const f=l*h+c*p+d*g+u*v,x=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const C=Math.sqrt(M),w=Math.atan2(C,f*x);m=Math.sin(m*w)/C,o=Math.sin(o*w)/C}const _=o*x;if(l=l*m+h*_,c=c*m+p*_,d=d*m+g*_,u=u*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=C,c*=C,d*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],u=a[r],h=a[r+1],p=a[r+2],g=a[r+3];return t[e]=o*g+d*u+l*p-c*h,t[e+1]=l*g+d*h+c*u-o*p,t[e+2]=c*g+d*p+o*h-l*u,t[e+3]=d*g-o*u-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),u=o(a/2),h=l(i/2),p=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(r-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(r-s)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*o+s*c-a*l,this._y=s*d+r*l+a*o-i*c,this._z=a*d+r*c+i*l-s*o,this._w=r*d-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),u=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=r*u+this._w*h,this._x=i*u+this._x*h,this._y=s*u+this._y*h,this._z=a*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*s,this.y=a[1]*e+a[4]*i+a[7]*s,this.z=a[2]*e+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),d=2*(o*e-a*s),u=2*(a*i-r*e);return this.x=e+l*c+r*u-o*d,this.y=i+l*d+o*c-a*u,this.z=s+l*u+a*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s,this.y=a[1]*e+a[5]*i+a[9]*s,this.z=a[2]*e+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sl=new I,Pu=new ws;class ia{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ui):ui.fromBufferAttribute(a,r),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Jr.subVectors(this.max,er),ua.subVectors(t.a,er),ha.subVectors(t.b,er),fa.subVectors(t.c,er),as.subVectors(ha,ua),rs.subVectors(fa,ha),Rs.subVectors(ua,fa);let e=[0,-as.z,as.y,0,-rs.z,rs.y,0,-Rs.z,Rs.y,as.z,0,-as.x,rs.z,0,-rs.x,Rs.z,0,-Rs.x,-as.y,as.x,0,-rs.y,rs.x,0,-Rs.y,Rs.x,0];return!bl(e,ua,ha,fa,Jr)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,ua,ha,fa,Jr))?!1:(Qr.crossVectors(as,rs),e=[Qr.x,Qr.y,Qr.z],bl(e,ua,ha,fa,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Oi=[new I,new I,new I,new I,new I,new I,new I,new I],ui=new I,jr=new ia,ua=new I,ha=new I,fa=new I,as=new I,rs=new I,Rs=new I,er=new I,Jr=new I,Qr=new I,Ps=new I;function bl(n,t,e,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Ps.fromArray(n,a);const o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),d=i.dot(Ps);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const V0=new ia,nr=new I,wl=new I;class sa{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):V0.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(wl)),this.expandByPoint(nr.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bi=new I,El=new I,to=new I,os=new I,Al=new I,eo=new I,Tl=new I;class kd{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){El.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),os.copy(this.origin).sub(El);const a=t.distanceTo(e)*.5,r=-this.direction.dot(to),o=os.dot(this.direction),l=-os.dot(to),c=os.lengthSq(),d=Math.abs(1-r*r);let u,h,p,g;if(d>0)if(u=r*l-o,h=r*o-l,g=a*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,p=u*(u+r*h+2*o)+h*(r*u+h+2*l)+c}else h=a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-r*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(u=Math.max(0,-(r*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c);else h=r>0?-a:a,u=Math.max(0,-(r*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(El).addScaledVector(to,h),p}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);const i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,a,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(a=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(a=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,a){Al.subVectors(e,t),eo.subVectors(i,t),Tl.crossVectors(Al,eo);let r=this.direction.dot(Tl),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;os.subVectors(this.origin,t);const l=o*this.direction.dot(eo.crossVectors(os,eo));if(l<0)return null;const c=o*this.direction.dot(Al.cross(os));if(c<0||l+c>r)return null;const d=-o*os.dot(Tl);return d<0?null:this.at(d/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,i,s,a,r,o,l,c,d,u,h,p,g,v,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,a,r,o,l,c,d,u,h,p,g,v,m)}set(t,e,i,s,a,r,o,l,c,d,u,h,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/pa.setFromMatrixColumn(t,0).length(),a=1/pa.setFromMatrixColumn(t,1).length(),r=1/pa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const h=r*d,p=r*u,g=o*d,v=o*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const h=l*d,p=l*u,g=c*d,v=c*u;e[0]=h+v*o,e[4]=g*o-p,e[8]=r*c,e[1]=r*u,e[5]=r*d,e[9]=-o,e[2]=p*o-g,e[6]=v+h*o,e[10]=r*l}else if(t.order==="ZXY"){const h=l*d,p=l*u,g=c*d,v=c*u;e[0]=h-v*o,e[4]=-r*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=r*d,e[9]=v-h*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const h=r*d,p=r*u,g=o*d,v=o*u;e[0]=l*d,e[4]=g*c-p,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const h=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=v-h*u,e[8]=g*u+p,e[1]=u,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*l,p=r*c,g=o*l,v=o*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+v,e[5]=r*d,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,$0)}lookAt(t,e,i){const s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ls.crossVectors(i,Yn),ls.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ls.crossVectors(i,Yn)),ls.normalize(),no.crossVectors(Yn,ls),s[0]=ls.x,s[4]=no.x,s[8]=Yn.x,s[1]=ls.y,s[5]=no.y,s[9]=Yn.y,s[2]=ls.z,s[6]=no.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],x=i[3],M=i[7],_=i[11],C=i[15],w=s[0],A=s[4],R=s[8],S=s[12],y=s[1],L=s[5],D=s[9],N=s[13],k=s[2],W=s[6],B=s[10],Q=s[14],H=s[3],at=s[7],vt=s[11],X=s[15];return a[0]=r*w+o*y+l*k+c*H,a[4]=r*A+o*L+l*W+c*at,a[8]=r*R+o*D+l*B+c*vt,a[12]=r*S+o*N+l*Q+c*X,a[1]=d*w+u*y+h*k+p*H,a[5]=d*A+u*L+h*W+p*at,a[9]=d*R+u*D+h*B+p*vt,a[13]=d*S+u*N+h*Q+p*X,a[2]=g*w+v*y+m*k+f*H,a[6]=g*A+v*L+m*W+f*at,a[10]=g*R+v*D+m*B+f*vt,a[14]=g*S+v*N+m*Q+f*X,a[3]=x*w+M*y+_*k+C*H,a[7]=x*A+M*L+_*W+C*at,a[11]=x*R+M*D+_*B+C*vt,a[15]=x*S+M*N+_*Q+C*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+a*l*u-s*c*u-a*o*h+i*c*h+s*o*p-i*l*p)+v*(+e*l*p-e*c*h+a*r*h-s*r*p+s*c*d-a*l*d)+m*(+e*c*u-e*o*p-a*r*u+i*r*p+a*o*d-i*c*d)+f*(-s*o*d-e*l*u+e*o*h+s*r*u-i*r*h+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=u*m*c-v*h*c+v*l*p-o*m*p-u*l*f+o*h*f,M=g*h*c-d*m*c-g*l*p+r*m*p+d*l*f-r*h*f,_=d*v*c-g*u*c+g*o*p-r*v*p-d*o*f+r*u*f,C=g*u*l-d*v*l-g*o*h+r*v*h+d*o*m-r*u*m,w=e*x+i*M+s*_+a*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=x*A,t[1]=(v*h*a-u*m*a-v*s*p+i*m*p+u*s*f-i*h*f)*A,t[2]=(o*m*a-v*l*a+v*s*c-i*m*c-o*s*f+i*l*f)*A,t[3]=(u*l*a-o*h*a-u*s*c+i*h*c+o*s*p-i*l*p)*A,t[4]=M*A,t[5]=(d*m*a-g*h*a+g*s*p-e*m*p-d*s*f+e*h*f)*A,t[6]=(g*l*a-r*m*a-g*s*c+e*m*c+r*s*f-e*l*f)*A,t[7]=(r*h*a-d*l*a+d*s*c-e*h*c-r*s*p+e*l*p)*A,t[8]=_*A,t[9]=(g*u*a-d*v*a-g*i*p+e*v*p+d*i*f-e*u*f)*A,t[10]=(r*v*a-g*o*a+g*i*c-e*v*c-r*i*f+e*o*f)*A,t[11]=(d*o*a-r*u*a-d*i*c+e*u*c+r*i*p-e*o*p)*A,t[12]=C*A,t[13]=(d*v*s-g*u*s+g*i*h-e*v*h-d*i*m+e*u*m)*A,t[14]=(g*o*s-r*v*s-g*i*l+e*v*l+r*i*m-e*o*m)*A,t[15]=(r*u*s-d*o*s+d*i*l-e*u*l-r*i*h+e*o*h)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,a=t.z;return e[0]*=i,e[4]*=s,e[8]*=a,e[1]*=i,e[5]*=s,e[9]*=a,e[2]*=i,e[6]*=s,e[10]*=a,e[3]*=i,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,d=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*r,0,c*l-s*o,d*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,d=r+r,u=o+o,h=a*c,p=a*d,g=a*u,v=r*d,m=r*u,f=o*u,x=l*c,M=l*d,_=l*u,C=i.x,w=i.y,A=i.z;return s[0]=(1-(v+f))*C,s[1]=(p+_)*C,s[2]=(g-M)*C,s[3]=0,s[4]=(p-_)*w,s[5]=(1-(h+f))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+M)*A,s[9]=(m-x)*A,s[10]=(1-(h+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let a=pa.set(s[0],s[1],s[2]).length();const r=pa.set(s[4],s[5],s[6]).length(),o=pa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);const c=1/a,d=1/r,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=d,hi.elements[5]*=d,hi.elements[6]*=d,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,s,a,r,o=$i){const l=this.elements,c=2*a/(e-t),d=2*a/(i-s),u=(e+t)/(e-t),h=(i+s)/(i-s);let p,g;if(o===$i)p=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Xo)p=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,a,r,o=$i){const l=this.elements,c=1/(e-t),d=1/(i-s),u=1/(r-a),h=(e+t)*c,p=(i+s)*d;let g,v;if(o===$i)g=(r+a)*u,v=-2*u;else if(o===Xo)g=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const pa=new I,hi=new ve,W0=new I(0,0,0),$0=new I(1,1,1),ls=new I,no=new I,Yn=new I,Lu=new ve,Iu=new ws;class li{constructor(t=0,e=0,i=0,s=li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Mn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Vf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X0=0;const Du=new I,ma=new ws,ki=new ve,io=new I,ir=new I,q0=new I,Y0=new ws,Nu=new I(1,0,0),Uu=new I(0,1,0),zu=new I(0,0,1),Fu={type:"added"},Z0={type:"removed"},ga={type:"childadded",child:null},Cl={type:"childremoved",child:null};class Ke extends Ka{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new I,e=new li,i=new ws,s=new I(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ce}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.multiply(ma),this}rotateOnWorldAxis(t,e){return ma.setFromAxisAngle(t,e),this.quaternion.premultiply(ma),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?io.copy(t):io.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ir,io,this.up):ki.lookAt(io,ir,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),ma.setFromRotationMatrix(ki),this.quaternion.premultiply(ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),ga.child=t,this.dispatchEvent(ga),ga.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Z0),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),ga.child=t,this.dispatchEvent(ga),ga.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ke.DEFAULT_UP=new I(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new I,Gi=new I,Rl=new I,Hi=new I,va=new I,xa=new I,Ou=new I,Pl=new I,Ll=new I,Il=new I,Dl=new Ne,Nl=new Ne,Ul=new Ne;class ri{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,i,s,a){fi.subVectors(s,e),Gi.subVectors(i,e),Rl.subVectors(t,e);const r=fi.dot(fi),o=fi.dot(Gi),l=fi.dot(Rl),c=Gi.dot(Gi),d=Gi.dot(Rl),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,g=(r*d-o*l)*h;return a.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,a,r,o,l){return this.getBarycoord(t,e,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Hi.x),l.addScaledVector(r,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,i,s,a,r){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Dl,a.x),r.addScaledVector(Nl,a.y),r.addScaledVector(Ul,a.z),r}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),Gi.subVectors(t,e),fi.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ri.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,a){return ri.getInterpolation(t,this.a,this.b,this.c,e,i,s,a)}containsPoint(t){return ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,a=this.c;let r,o;va.subVectors(s,i),xa.subVectors(a,i),Pl.subVectors(t,i);const l=va.dot(Pl),c=xa.dot(Pl);if(l<=0&&c<=0)return e.copy(i);Ll.subVectors(t,s);const d=va.dot(Ll),u=xa.dot(Ll);if(d>=0&&u<=d)return e.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(va,r);Il.subVectors(t,a);const p=va.dot(Il),g=xa.dot(Il);if(g>=0&&p<=g)return e.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(xa,o);const m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return Ou.subVectors(a,s),o=(u-d)/(u-d+(p-g)),e.copy(s).addScaledVector(Ou,o);const f=1/(m+v+h);return r=v*f,o=h*f,e.copy(i).addScaledVector(va,r).addScaledVector(xa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},so={h:0,s:0,l:0};function zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class re{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Bd(t,1),e=Mn(e,0,1),i=Mn(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=zl(r,a,t+1/3),this.g=zl(r,a,t),this.b=zl(r,a,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const i=Wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Se.fromWorkingColorSpace(wn.copy(this),t),Math.round(Mn(wn.r*255,0,255))*65536+Math.round(Mn(wn.g*255,0,255))*256+Math.round(Mn(wn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(wn.copy(this),e);const i=wn.r,s=wn.g,a=wn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=d<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=De){Se.fromWorkingColorSpace(wn.copy(this),t);const e=wn.r,i=wn.g,s=wn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(so);const i=xr(cs.h,so.h,e),s=xr(cs.s,so.s,e),a=xr(cs.l,so.l,e);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*s,this.g=a[1]*e+a[4]*i+a[7]*s,this.b=a[2]*e+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new re;re.NAMES=Wf;let K0=0;class es extends Ka{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Pi(),this.name="",this.blending=Na,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Ba,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Na&&(i.blending=this.blending),this.side!==ys&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==wc&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ba&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new I,ao=new Ct;class Ge{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),a=Pe(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==od&&(t.usage=this.usage),t}}class $f extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Xf extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Le extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}}let j0=0;const si=new ve,Fl=new Ke,_a=new I,Zn=new ia,sr=new ia,un=new I;class Be extends Ka{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?Xf:$f)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ce().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Le(i,3))}else{for(let i=0,s=e.count;i<s;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const a=e[i];Zn.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Zn.min,sr.min),Zn.expandByPoint(un),un.addVectors(Zn.max,sr.max),Zn.expandByPoint(un)):(Zn.expandByPoint(sr.min),Zn.expandByPoint(sr.max))}Zn.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)un.fromBufferAttribute(o,c),l&&(_a.fromBufferAttribute(t,c),un.add(_a)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;const c=new I,d=new I,u=new I,h=new Ct,p=new Ct,g=new Ct,v=new I,m=new I;function f(R,S,y){c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),h.fromBufferAttribute(a,R),p.fromBufferAttribute(a,S),g.fromBufferAttribute(a,y),d.sub(c),u.sub(c),p.sub(h),g.sub(h);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),o[R].add(v),o[S].add(v),o[y].add(v),l[R].add(m),l[S].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,S=x.length;R<S;++R){const y=x[R],L=y.start,D=y.count;for(let N=L,k=L+D;N<k;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const M=new I,_=new I,C=new I,w=new I;function A(R){C.fromBufferAttribute(s,R),w.copy(C);const S=o[R];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(w,S);const L=_.dot(l[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,L)}for(let R=0,S=x.length;R<S;++R){const y=x[R],L=y.start,D=y.count;for(let N=L,k=L+D;N<k;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const s=new I,a=new I,r=new I,o=new I,l=new I,c=new I,d=new I,u=new I;if(t)for(let h=0,p=t.count;h<p;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),a.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,a),u.subVectors(s,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new Ge(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=t(h,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const a=t.morphAttributes;for(const c in a){const d=[],u=a[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bu=new ve,Ls=new kd,ro=new sa,ku=new I,oo=new I,lo=new I,co=new I,Ol=new I,uo=new I,Gu=new I,ho=new I;class ot extends Ke{constructor(t=new Be,e=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){uo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],u=a[l];d!==0&&(Ol.fromBufferAttribute(u,t),r?uo.addScaledVector(Ol,d):uo.addScaledVector(Ol.sub(e),d))}e.add(uo)}return e}raycast(t,e){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(a),Ls.copy(t.ray).recast(t.near),!(ro.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ro,ku)===null||Ls.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Bu.copy(a).invert(),Ls.copy(t.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,C=M;_<C;_+=3){const w=o.getX(_),A=o.getX(_+1),R=o.getX(_+2);s=fo(this,f,t,i,c,d,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=fo(this,r,t,i,c,d,u,x,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,C=M;_<C;_+=3){const w=_,A=_+1,R=_+2;s=fo(this,f,t,i,c,d,u,w,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const x=m,M=m+1,_=m+2;s=fo(this,r,t,i,c,d,u,x,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function J0(n,t,e,i,s,a,r,o){let l;if(t.side===an?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===ys,o),l===null)return null;ho.copy(o),ho.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:n}}function fo(n,t,e,i,s,a,r,o,l,c){n.getVertexPosition(o,oo),n.getVertexPosition(l,lo),n.getVertexPosition(c,co);const d=J0(n,t,e,i,oo,lo,co,Gu);if(d){const u=new I;ri.getBarycoord(Gu,oo,lo,co,u),s&&(d.uv=ri.getInterpolatedAttribute(s,o,l,c,u,new Ct)),a&&(d.uv1=ri.getInterpolatedAttribute(a,o,l,c,u,new Ct)),r&&(d.normal=ri.getInterpolatedAttribute(r,o,l,c,u,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new I,materialIndex:0};ri.getNormal(oo,lo,co,h.normal),d.face=h,d.barycoord=u}return d}class Qe extends Be{constructor(t=1,e=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],d=[],u=[];let h=0,p=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,a,4),g("x","y","z",-1,-1,t,e,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function g(v,m,f,x,M,_,C,w,A,R,S){const y=_/A,L=C/R,D=_/2,N=C/2,k=w/2,W=A+1,B=R+1;let Q=0,H=0;const at=new I;for(let vt=0;vt<B;vt++){const X=vt*L-N;for(let st=0;st<W;st++){const Ut=st*y-D;at[v]=Ut*x,at[m]=X*M,at[f]=k,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[f]=w>0?1:-1,d.push(at.x,at.y,at.z),u.push(st/A),u.push(1-vt/R),Q+=1}}for(let vt=0;vt<R;vt++)for(let X=0;X<A;X++){const st=h+X+W*vt,Ut=h+X+W*(vt+1),q=h+(X+1)+W*(vt+1),$=h+(X+1)+W*vt;l.push(st,Ut,$),l.push(Ut,q,$),H+=6}o.addGroup(p,H,S),p+=H,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $a(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pn(n){const t={};for(let e=0;e<n.length;e++){const i=$a(n[e]);for(const s in i)t[s]=i[s]}return t}function Q0(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}const tg={clone:$a,merge:Pn};var eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$a(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Yf extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=$i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new I,Hu=new Ct,Vu=new Ct;class kn extends Yf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Vu),e.subVectors(Vu,Hu)}setViewOffset(t,e,i,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ma=-90,ya=1;class ig extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Ma,ya,t,e);s.layers=this.layers,this.add(s);const a=new kn(Ma,ya,t,e);a.layers=this.layers,this.add(a);const r=new kn(Ma,ya,t,e);r.layers=this.layers,this.add(r);const o=new kn(Ma,ya,t,e);o.layers=this.layers,this.add(o);const l=new kn(Ma,ya,t,e);l.layers=this.layers,this.add(l);const c=new kn(Ma,ya,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===$i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,a),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,d),t.setRenderTarget(u,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zf extends yn{constructor(t,e,i,s,a,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ka,super(t,e,i,s,a,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sg extends Ks{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),a=new Mi({name:"CubemapFromEquirect",uniforms:$a(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:gs});a.uniforms.tEquirect.value=e;const r=new ot(s,a),o=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Ci),new ig(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(a)}}const Bl=new I,ag=new I,rg=new ce;class Fs{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Bl.subVectors(i,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Bl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||rg.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new sa,po=new I;class Gd{constructor(t=new Fs,e=new Fs,i=new Fs,s=new Fs,a=new Fs,r=new Fs){this.planes=[t,e,i,s,a,r]}set(t,e,i,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$i){const i=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],l=s[3],c=s[4],d=s[5],u=s[6],h=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],x=s[13],M=s[14],_=s[15];if(i[0].setComponents(l-a,h-c,m-p,_-f).normalize(),i[1].setComponents(l+a,h+c,m+p,_+f).normalize(),i[2].setComponents(l+r,h+d,m+g,_+x).normalize(),i[3].setComponents(l-r,h-d,m-g,_-x).normalize(),i[4].setComponents(l-o,h-u,m-v,_-M).normalize(),e===$i)i[5].setComponents(l+o,h+u,m+v,_+M).normalize();else if(e===Xo)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kf(){let n=null,t=!1,e=null,i=null;function s(a,r){e(a,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function og(n){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){const g=u[h],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}class Bn extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,u=t/o,h=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<d;f++){const x=f*h-r;for(let M=0;M<c;M++){const _=M*u-a;g.push(_,-x,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const M=x+c*f,_=x+c*(f+1),C=x+1+c*(f+1),w=x+1+c*f;p.push(M,_,w),p.push(_,C,w)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.widthSegments,t.heightSegments)}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lg=`#define PI 3.141592653589793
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
} // validated`,Ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,av=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,ov=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$v=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,N1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:dg,alphamap_pars_fragment:ug,alphatest_fragment:hg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:xg,beginnormal_vertex:_g,bsdfs:Mg,iridescence_fragment:yg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Ag,color_fragment:Tg,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Lg,cube_uv_reflection_fragment:Ig,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:zg,emissivemap_pars_fragment:Fg,colorspace_fragment:Og,colorspace_pars_fragment:Bg,envmap_fragment:kg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Hg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:tv,envmap_vertex:Wg,fog_vertex:$g,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Kg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Qg,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:av,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:lv,lights_fragment_end:cv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:fv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:vv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:_v,morphinstance_vertex:Mv,morphcolor_vertex:yv,morphnormal_vertex:Sv,morphtarget_pars_vertex:bv,morphtarget_vertex:wv,normal_fragment_begin:Ev,normal_fragment_maps:Av,normal_pars_fragment:Tv,normal_pars_vertex:Cv,normal_vertex:Rv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Nv,opaque_fragment:Uv,packing:zv,premultiplied_alpha_fragment:Fv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:kv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Wv,shadowmap_vertex:$v,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:Zv,skinnormal_vertex:Kv,specularmap_fragment:jv,specularmap_pars_fragment:Jv,tonemapping_fragment:Qv,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:a1,worldpos_vertex:r1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:d1,cube_vert:u1,cube_frag:h1,depth_vert:f1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:v1,equirect_frag:x1,linedashed_vert:_1,linedashed_frag:M1,meshbasic_vert:y1,meshbasic_frag:S1,meshlambert_vert:b1,meshlambert_frag:w1,meshmatcap_vert:E1,meshmatcap_frag:A1,meshnormal_vert:T1,meshnormal_frag:C1,meshphong_vert:R1,meshphong_frag:P1,meshphysical_vert:L1,meshphysical_frag:I1,meshtoon_vert:D1,meshtoon_frag:N1,points_vert:U1,points_frag:z1,shadow_vert:F1,shadow_frag:O1,sprite_vert:B1,sprite_frag:k1},Ft={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ti={basic:{uniforms:Pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new re(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Pn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Pn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Pn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new re(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Pn([Ft.points,Ft.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Pn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Pn([Ft.common,Ft.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Pn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Pn([Ft.sprite,Ft.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Pn([Ft.common,Ft.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Pn([Ft.lights,Ft.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ti.physical={uniforms:Pn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const mo={r:0,b:0,g:0},Ds=new li,G1=new ve;function H1(n,t,e,i,s,a,r){const o=new re(0);let l=a===!0?0:1,c,d,u=null,h=0,p=null;function g(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function v(x){let M=!1;const _=g(x);_===null?f(o,l):_&&_.isColor&&(f(_,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===il)?(d===void 0&&(d=new ot(new Qe(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:$a(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ds.copy(M.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),d.material.uniforms.envMap.value=_,d.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ds)),d.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ie,(u!==_||h!==_.version||p!==n.toneMapping)&&(d.material.needsUpdate=!0,u=_,h=_.version,p=n.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ot(new Bn(2,2),new Mi({name:"BackgroundMaterial",uniforms:$a(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Se.getTransfer(_.colorSpace)!==Ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,M){x.getRGB(mo,qf(n)),i.buffers.color.setClear(mo.r,mo.g,mo.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:v,addToRenderList:m}}function V1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let a=s,r=!1;function o(y,L,D,N,k){let W=!1;const B=u(N,D,L);a!==B&&(a=B,c(a.object)),W=p(y,N,D,k),W&&g(y,N,D,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,_(y,L,D,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function d(y){return n.deleteVertexArray(y)}function u(y,L,D){const N=D.wireframe===!0;let k=i[y.id];k===void 0&&(k={},i[y.id]=k);let W=k[L.id];W===void 0&&(W={},k[L.id]=W);let B=W[N];return B===void 0&&(B=h(l()),W[N]=B),B}function h(y){const L=[],D=[],N=[];for(let k=0;k<e;k++)L[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:y,attributes:{},index:null}}function p(y,L,D,N){const k=a.attributes,W=L.attributes;let B=0;const Q=D.getAttributes();for(const H in Q)if(Q[H].location>=0){const vt=k[H];let X=W[H];if(X===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),vt===void 0||vt.attribute!==X||X&&vt.data!==X.data)return!0;B++}return a.attributesNum!==B||a.index!==N}function g(y,L,D,N){const k={},W=L.attributes;let B=0;const Q=D.getAttributes();for(const H in Q)if(Q[H].location>=0){let vt=W[H];vt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(vt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(vt=y.instanceColor));const X={};X.attribute=vt,vt&&vt.data&&(X.data=vt.data),k[H]=X,B++}a.attributes=k,a.attributesNum=B,a.index=N}function v(){const y=a.newAttributes;for(let L=0,D=y.length;L<D;L++)y[L]=0}function m(y){f(y,0)}function f(y,L){const D=a.newAttributes,N=a.enabledAttributes,k=a.attributeDivisors;D[y]=1,N[y]===0&&(n.enableVertexAttribArray(y),N[y]=1),k[y]!==L&&(n.vertexAttribDivisor(y,L),k[y]=L)}function x(){const y=a.newAttributes,L=a.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==y[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function M(y,L,D,N,k,W,B){B===!0?n.vertexAttribIPointer(y,L,D,k,W):n.vertexAttribPointer(y,L,D,N,k,W)}function _(y,L,D,N){v();const k=N.attributes,W=D.getAttributes(),B=L.defaultAttributeValues;for(const Q in W){const H=W[Q];if(H.location>=0){let at=k[Q];if(at===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const vt=at.normalized,X=at.itemSize,st=t.get(at);if(st===void 0)continue;const Ut=st.buffer,q=st.type,$=st.bytesPerElement,dt=q===n.INT||q===n.UNSIGNED_INT||at.gpuType===Ld;if(at.isInterleavedBufferAttribute){const et=at.data,Mt=et.stride,wt=at.offset;if(et.isInstancedInterleavedBuffer){for(let Et=0;Et<H.locationSize;Et++)f(H.location+Et,et.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Et=0;Et<H.locationSize;Et++)m(H.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let Et=0;Et<H.locationSize;Et++)M(H.location+Et,X/H.locationSize,q,vt,Mt*$,(wt+X/H.locationSize*Et)*$,dt)}else{if(at.isInstancedBufferAttribute){for(let et=0;et<H.locationSize;et++)f(H.location+et,at.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let et=0;et<H.locationSize;et++)m(H.location+et);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let et=0;et<H.locationSize;et++)M(H.location+et,X/H.locationSize,q,vt,X*$,X/H.locationSize*et*$,dt)}}else if(B!==void 0){const vt=B[Q];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(H.location,vt);break;case 3:n.vertexAttrib3fv(H.location,vt);break;case 4:n.vertexAttrib4fv(H.location,vt);break;default:n.vertexAttrib1fv(H.location,vt)}}}}x()}function C(){R();for(const y in i){const L=i[y];for(const D in L){const N=L[D];for(const k in N)d(N[k].object),delete N[k];delete L[D]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const L=i[y.id];for(const D in L){const N=L[D];for(const k in N)d(N[k].object),delete N[k];delete L[D]}delete i[y.id]}function A(y){for(const L in i){const D=i[L];if(D[y.id]===void 0)continue;const N=D[y.id];for(const k in N)d(N[k].object),delete N[k];delete D[y.id]}}function R(){S(),r=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function W1(n,t,e){let i;function s(c){i=c}function a(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,u){u!==0&&(n.drawArraysInstanced(i,c,d,u),e.update(d,i,u))}function o(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];e.update(p,i,1)}function l(c,d,u,h){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*h[v];e.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function $1(n,t,e,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==vi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ts&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ri&&!R)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:w}}function X1(n){const t=this;let e=null,i=0,s=!1,a=!1;const r=new Fs,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||s;return s=h,i=u.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||a&&!m)a?d(null):c();else{const x=a?0:i,M=x*4;let _=f.clippingState||null;l.value=_,_=d(g,h,M,p);for(let C=0;C!==M;++C)_[C]=e[C];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(u,h,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==v;++M,_+=4)r.copy(u[M]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function q1(n){let t=new WeakMap;function e(r,o){return o===Ic?r.mapping=ka:o===Dc&&(r.mapping=Ga),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ic||o===Dc)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new sg(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class jf extends Yf{constructor(t=-1,e=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pa=4,Wu=[.125,.215,.35,.446,.526,.582],Gs=20,kl=new jf,$u=new re;let Gl=null,Hl=0,Vl=0,Wl=!1;const Os=(1+Math.sqrt(5))/2,Sa=1/Os,Xu=[new I(-Os,Sa,0),new I(Os,Sa,0),new I(-Sa,0,Os),new I(Sa,0,Os),new I(0,Os,-Sa),new I(0,Os,Sa),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class qu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gl,Hl,Vl),this._renderer.xr.enabled=Wl,t.scissorTest=!1,go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ka||t.mapping===Ga?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Vl=this._renderer.getActiveMipmapLevel(),Wl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:kr,format:vi,colorSpace:Za,depthBuffer:!1},s=Yu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y1(a)),this._blurMaterial=Z1(a,t,e)}return s}_compileMaterial(t){const e=new ot(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,i,s){const o=new kn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor($u),d.toneMapping=vs,d.autoClear=!1;const p=new sn({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new ot(new Qe,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy($u),v=!0);for(let f=0;f<6;f++){const x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;go(s,x*M,f>2?M:0,M,M),d.setRenderTarget(s),v&&d.render(g,o),d.render(t,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===ka||t.mapping===Ga;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new ot(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;go(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,kl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Xu[(s-a-1)%Xu.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",a),this._halfBlur(r,t,i,i,s,"longitudinal",a)}_halfBlur(t,e,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ot(this._lodPlanes[s],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*p):2*Math.PI/(2*Gs-1),v=a/g,m=isFinite(a)?1+Math.floor(d*v):Gs;m>Gs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);const f=[];let x=0;for(let A=0;A<Gs;++A){const R=A/v,S=Math.exp(-R*R/2);f.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;const _=this._sizeLods[s],C=3*_*(s>M-Pa?s-M+Pa:0),w=4*(this._cubeSize-_);go(e,C,w,3*_,2*_),l.setRenderTarget(e),l.render(u,kl)}}function Y1(n){const t=[],e=[],i=[];let s=n;const a=n-Pa+1+Wu.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-Pa?l=Wu[r-n+Pa-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,v=3,m=2,f=1,x=new Float32Array(v*g*p),M=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let w=0;w<p;w++){const A=w%3*2/3-1,R=w>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(S,v*g*w),M.set(h,m*g*w);const y=[w,w,w,w,w,w];_.set(y,f*g*w)}const C=new Be;C.setAttribute("position",new Ge(x,v)),C.setAttribute("uv",new Ge(M,m)),C.setAttribute("faceIndex",new Ge(_,f)),t.push(C),s>Pa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yu(n,t,e){const i=new Ks(n,t,e);return i.texture.mapping=il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function go(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Z1(n,t,e){const i=new Float32Array(Gs),s=new I(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Zu(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hd(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Ku(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Hd(){return`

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
	`}function K1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ic||l===Dc,d=l===ka||l===Ga;if(c||d){let u=t.get(o);const h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new qu(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new qu(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function j1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&mr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,t,e,i){const s={},a=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}h.removeEventListener("dispose",r),delete s[h.id];const p=a.get(h);p&&(t.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const g in h)t.update(h[g],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,f=v.length;m<f;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){const h=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let M=0,_=x.length;M<_;M+=3){const C=x[M+0],w=x[M+1],A=x[M+2];h.push(C,w,w,A,A,C)}}else if(g!==void 0){const x=g.array;v=g.version;for(let M=0,_=x.length/3-1;M<_;M+=3){const C=M+0,w=M+1,A=M+2;h.push(C,w,w,A,A,C)}}else return;const m=new(kf(h)?Xf:$f)(h,1);m.version=v;const f=a.get(u);f&&t.remove(f),a.set(u,m)}function d(u){const h=a.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Q1(n,t,e){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){n.drawElements(i,p,a,h*r),e.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,a,h*r,g),e.update(p,i,g))}function d(h,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(h,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/r,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,a,h,0,v,0,g);let f=0;for(let x=0;x<g;x++)f+=p[x]*v[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function tx(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(a/3);break;case n.LINES:e.lines+=o*(a/2);break;case n.LINE_STRIP:e.lines+=o*(a-1);break;case n.LINE_LOOP:e.lines+=o*a;break;case n.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,t,e){const i=new WeakMap,s=new Ne;function a(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};var p=y;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,w=1;C>t.maxTextureSize&&(w=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*w*4*u),R=new Hf(A,C,w,u);R.type=Ri,R.needsUpdate=!0;const S=_*4;for(let L=0;L<u;L++){const D=f[L],N=x[L],k=M[L],W=C*w*4*L;for(let B=0;B<D.count;B++){const Q=B*S;g===!0&&(s.fromBufferAttribute(D,B),A[W+Q+0]=s.x,A[W+Q+1]=s.y,A[W+Q+2]=s.z,A[W+Q+3]=0),v===!0&&(s.fromBufferAttribute(N,B),A[W+Q+4]=s.x,A[W+Q+5]=s.y,A[W+Q+6]=s.z,A[W+Q+7]=0),m===!0&&(s.fromBufferAttribute(k,B),A[W+Q+8]=s.x,A[W+Q+9]=s.y,A[W+Q+10]=s.z,A[W+Q+11]=k.itemSize===4?s.w:1)}}h={count:u,texture:R,size:new Ct(C,w)},i.set(o,h),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function nx(n,t,e,i){let s=new WeakMap;function a(l){const c=i.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function r(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class Jf extends yn{constructor(t,e,i,s,a,r,o,l,c,d=Ua){if(d!==Ua&&d!==Va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Ua&&(i=Zs),i===void 0&&d===Va&&(i=Ha),super(null,s,a,r,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qf=new yn,ju=new Jf(1,1),tp=new Hf,ep=new H0,np=new Zf,Ju=[],Qu=[],th=new Float32Array(16),eh=new Float32Array(9),nh=new Float32Array(4);function ja(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let a=Ju[s];if(a===void 0&&(a=new Float32Array(s),Ju[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(a,o)}return a}function rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function al(n,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ix(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function ax(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function rx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function ox(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;nh.set(i),n.uniformMatrix2fv(this.addr,!1,nh),on(e,i)}}function lx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;eh.set(i),n.uniformMatrix3fv(this.addr,!1,eh),on(e,i)}}function cx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,i))return;th.set(i),n.uniformMatrix4fv(this.addr,!1,th),on(e,i)}}function dx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ux(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function hx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function fx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function px(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function vx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function xx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(ju.compareFunction=Bf,a=ju):a=Qf,e.setTexture2D(t||a,s)}function _x(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ep,s)}function Mx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||np,s)}function yx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tp,s)}function Sx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return ax;case 35666:return rx;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return dx;case 35667:case 35671:return ux;case 35668:case 35672:return hx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return yx}}function bx(n,t){n.uniform1fv(this.addr,t)}function wx(n,t){const e=ja(t,this.size,2);n.uniform2fv(this.addr,e)}function Ex(n,t){const e=ja(t,this.size,3);n.uniform3fv(this.addr,e)}function Ax(n,t){const e=ja(t,this.size,4);n.uniform4fv(this.addr,e)}function Tx(n,t){const e=ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cx(n,t){const e=ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rx(n,t){const e=ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Px(n,t){n.uniform1iv(this.addr,t)}function Lx(n,t){n.uniform2iv(this.addr,t)}function Ix(n,t){n.uniform3iv(this.addr,t)}function Dx(n,t){n.uniform4iv(this.addr,t)}function Nx(n,t){n.uniform1uiv(this.addr,t)}function Ux(n,t){n.uniform2uiv(this.addr,t)}function zx(n,t){n.uniform3uiv(this.addr,t)}function Fx(n,t){n.uniform4uiv(this.addr,t)}function Ox(n,t,e){const i=this.cache,s=t.length,a=al(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Qf,a[r])}function Bx(n,t,e){const i=this.cache,s=t.length,a=al(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ep,a[r])}function kx(n,t,e){const i=this.cache,s=t.length,a=al(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||np,a[r])}function Gx(n,t,e){const i=this.cache,s=t.length,a=al(e,s);rn(i,a)||(n.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||tp,a[r])}function Hx(n){switch(n){case 5126:return bx;case 35664:return wx;case 35665:return Ex;case 35666:return Ax;case 35674:return Tx;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return zx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Vx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}}class Wx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}}class $x{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],i)}}}const $l=/(\w+)(\])?(\[|\.)?/g;function ih(n,t){n.seq.push(t),n.map[t.id]=t}function Xx(n,t,e){const i=n.name,s=i.length;for($l.lastIndex=0;;){const a=$l.exec(i),r=$l.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){ih(e,c===void 0?new Vx(o,n,t):new Wx(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new $x(o),ih(e,u)),e=u}}}class Ho{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);Xx(a,r,this)}}setValue(t,e,i,s){const a=this.map[e];a!==void 0&&a.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function sh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qx=37297;let Yx=0;function Zx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const ah=new ce;function Kx(n){Se._getMatrix(ah,Se.workingColorSpace,n);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case sl:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function rh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Zx(n.getShaderSource(t),r)}else return s}function jx(n,t){const e=Kx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jx(n,t){let e;switch(t){case t0:e="Linear";break;case e0:e="Reinhard";break;case n0:e="Cineon";break;case i0:e="ACESFilmic";break;case a0:e="AgX";break;case r0:e="Neutral";break;case s0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vo=new I;function Qx(){Se.getLuminanceCoefficients(vo);const n=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function e_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(t,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function gr(n){return n!==""}function oh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(n){return n.replace(i_,a_)}const s_=new Map;function a_(n,t){let e=pe[t];if(e===void 0){const i=s_.get(t);if(i!==void 0)e=pe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ld(e)}const r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(r_,o_)}function o_(n,t,e,i){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function dh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Dm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ka:case Ga:t="ENVMAP_TYPE_CUBE";break;case il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ga:t="ENVMAP_MODE_REFRACTION";break}return t}function u_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pd:t="ENVMAP_BLENDING_MULTIPLY";break;case Jm:t="ENVMAP_BLENDING_MIX";break;case Qm:t="ENVMAP_BLENDING_ADD";break}return t}function h_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function f_(n,t,e,i){const s=n.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=l_(e),c=c_(e),d=d_(e),u=u_(e),h=h_(e),p=t_(e),g=e_(a),v=s.createProgram();let m,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gr).join(`
`),f.length>0&&(f+=`
`)):(m=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),f=[dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vs?"#define TONE_MAPPING":"",e.toneMapping!==vs?pe.tonemapping_pars_fragment:"",e.toneMapping!==vs?Jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,jx("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gr).join(`
`)),r=ld(r),r=oh(r,e),r=lh(r,e),o=ld(o),o=oh(o,e),o=lh(o,e),r=ch(r),o=ch(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=x+m+r,_=x+f+o,C=sh(s,s.VERTEX_SHADER,M),w=sh(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(L){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(w).trim();let W=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,w);else{const Q=rh(s,C,"vertex"),H=rh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+Q+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||k==="")&&(B=!1);B&&(L.diagnostics={runnable:W,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(C),s.deleteShader(w),R=new Ho(s,v),S=n_(s,v)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,qx)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=w,this}let p_=0;class m_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new g_(t),e.set(t,i)),i}}class g_{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}}function v_(n,t,e,i,s,a,r){const o=new Vf,l=new m_,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,L,D,N){const k=D.fog,W=N.geometry,B=S.isMeshStandardMaterial?D.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),H=Q&&Q.mapping===il?Q.image.height:null,at=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,X=vt!==void 0?vt.length:0;let st=0;W.morphAttributes.position!==void 0&&(st=1),W.morphAttributes.normal!==void 0&&(st=2),W.morphAttributes.color!==void 0&&(st=3);let Ut,q,$,dt;if(at){const ct=Ti[at];Ut=ct.vertexShader,q=ct.fragmentShader}else Ut=S.vertexShader,q=S.fragmentShader,l.update(S),$=l.getVertexShaderID(S),dt=l.getFragmentShaderID(S);const et=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),wt=N.isInstancedMesh===!0,Et=N.isBatchedMesh===!0,Jt=!!S.map,nt=!!S.matcap,ht=!!Q,P=!!S.aoMap,mt=!!S.lightMap,it=!!S.bumpMap,gt=!!S.normalMap,lt=!!S.displacementMap,Pt=!!S.emissiveMap,ft=!!S.metalnessMap,T=!!S.roughnessMap,b=S.anisotropy>0,O=S.clearcoat>0,Y=S.dispersion>0,tt=S.iridescence>0,j=S.sheen>0,At=S.transmission>0,xt=b&&!!S.anisotropyMap,yt=O&&!!S.clearcoatMap,Yt=O&&!!S.clearcoatNormalMap,pt=O&&!!S.clearcoatRoughnessMap,ut=tt&&!!S.iridescenceMap,_t=tt&&!!S.iridescenceThicknessMap,Lt=j&&!!S.sheenColorMap,Tt=j&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Wt=!!S.specularColorMap,he=!!S.specularIntensityMap,z=At&&!!S.transmissionMap,St=At&&!!S.thicknessMap,J=!!S.gradientMap,rt=!!S.alphaMap,It=S.alphaTest>0,Rt=!!S.alphaHash,Qt=!!S.extensions;let ge=vs;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ge=n.toneMapping);const xe={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:q,defines:S.defines,customVertexShaderID:$,customFragmentShaderID:dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Et,batchingColor:Et&&N._colorsTexture!==null,instancing:wt,instancingColor:wt&&N.instanceColor!==null,instancingMorph:wt&&N.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Za,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:nt,envMap:ht,envMapMode:ht&&Q.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:mt,bumpMap:it,normalMap:gt,displacementMap:h&&lt,emissiveMap:Pt,normalMapObjectSpace:gt&&S.normalMapType===d0,normalMapTangentSpace:gt&&S.normalMapType===Od,metalnessMap:ft,roughnessMap:T,anisotropy:b,anisotropyMap:xt,clearcoat:O,clearcoatMap:yt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:pt,dispersion:Y,iridescence:tt,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:j,sheenColorMap:Lt,sheenRoughnessMap:Tt,specularMap:Gt,specularColorMap:Wt,specularIntensityMap:he,transmission:At,transmissionMap:z,thicknessMap:St,gradientMap:J,opaque:S.transparent===!1&&S.blending===Na&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:It,alphaHash:Rt,combine:S.combine,mapUv:Jt&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:mt&&v(S.lightMap.channel),bumpMapUv:it&&v(S.bumpMap.channel),normalMapUv:gt&&v(S.normalMap.channel),displacementMapUv:lt&&v(S.displacementMap.channel),emissiveMapUv:Pt&&v(S.emissiveMap.channel),metalnessMapUv:ft&&v(S.metalnessMap.channel),roughnessMapUv:T&&v(S.roughnessMap.channel),anisotropyMapUv:xt&&v(S.anisotropyMap.channel),clearcoatMapUv:yt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:Wt&&v(S.specularColorMap.channel),specularIntensityMapUv:he&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:St&&v(S.thicknessMap.channel),alphaMapUv:rt&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(gt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Jt||rt),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:st,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Ie,decodeVideoTextureEmissive:Pt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mi,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const y=g[S.type];let L;if(y){const D=Ti[y];L=tg.clone(D.uniforms)}else L=S.uniforms;return L}function C(S,y){let L;for(let D=0,N=d.length;D<N;D++){const k=d[D];if(k.cacheKey===y){L=k,++L.usedTimes;break}}return L===void 0&&(L=new f_(n,y,S,a),d.push(L)),L}function w(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:R}}function x_(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:a}}function __(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function uh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hh(){const n=[];let t=0;const e=[],i=[],s=[];function a(){t=0,e.length=0,i.length=0,s.length=0}function r(u,h,p,g,v,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,h,p,g,v,m){const f=r(u,h,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,h,p,g,v,m){const f=r(u,h,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,h){e.length>1&&e.sort(u||__),i.length>1&&i.sort(h||uh),s.length>1&&s.sort(h||uh)}function d(){for(let u=t,h=n.length;u<h;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:d,sort:c}}function M_(){let n=new WeakMap;function t(i,s){const a=n.get(i);let r;return a===void 0?(r=new hh,n.set(i,[r])):s>=a.length?(r=new hh,a.push(r)):r=a[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function y_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new re};break;case"SpotLight":e={position:new I,direction:new I,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function S_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let b_=0;function w_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E_(n){const t=new y_,e=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,a=new ve,r=new ve;function o(c){let d=0,u=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,M=0,_=0,C=0,w=0,A=0;c.sort(w_);for(let S=0,y=c.length;S<y;S++){const L=c[S],D=L.color,N=L.intensity,k=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=D.r*N,u+=D.g*N,h+=D.b*N;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],N);A++}else if(L.isDirectionalLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=L.shadow.matrix,x++}i.directional[p]=B,p++}else if(L.isSpotLight){const B=t.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(D).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[v]=B;const Q=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,Q.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=W,_++}v++}else if(L.isRectAreaLight){const B=t.get(L);B.color.copy(D).multiplyScalar(N),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=B,m++}else if(L.isPointLight){const B=t.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const Q=L.shadow,H=e.get(L);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=B,g++}else if(L.isHemisphereLight){const B=t.get(L);B.skyColor.copy(L.color).multiplyScalar(N),B.groundColor.copy(L.groundColor).multiplyScalar(N),i.hemi[f]=B,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==C||R.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=C,R.numLightProbes=A,i.version=b_++)}function l(c,d){let u=0,h=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const M=c[f];if(M.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=i.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function fh(n){const t=new E_(n),e=[],i=[];function s(d){c.camera=d,e.length=0,i.length=0}function a(d){e.push(d)}function r(d){i.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function A_(n){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new fh(n),t.set(s,[o])):a>=r.length?(o=new fh(n),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class T_ extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class C_ extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(n,t,e){let i=new Gd;const s=new Ct,a=new Ct,r=new Ne,o=new T_({depthPacking:c0}),l=new C_,c={},d=e.maxTextureSize,u={[ys]:an,[an]:ys,[mi]:mi},h=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:R_,fragmentShader:P_}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ot(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let f=this.type;this.render=function(w,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(gs),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const N=f!==Wi&&this.type===Wi,k=f===Wi&&this.type!==Wi;for(let W=0,B=w.length;W<B;W++){const Q=w[W],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const at=H.getFrameExtents();if(s.multiply(at),a.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/at.x),s.x=a.x*at.x,H.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/at.y),s.y=a.y*at.y,H.mapSize.y=a.y)),H.map===null||N===!0||k===!0){const X=this.type!==Wi?{minFilter:ti,magFilter:ti}:{};H.map!==null&&H.map.dispose(),H.map=new Ks(s.x,s.y,X),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const vt=H.getViewportCount();for(let X=0;X<vt;X++){const st=H.getViewport(X);r.set(a.x*st.x,a.y*st.y,a.x*st.z,a.y*st.w),D.viewport(r),H.updateMatrices(Q,X),i=H.getFrustum(),_(A,R,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===Wi&&x(H,R),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,L)};function x(w,A){const R=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ks(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,R,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,R,p,v,null)}function M(w,A,R,S){let y=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=y.uuid,N=A.uuid;let k=c[D];k===void 0&&(k={},c[D]=k);let W=k[N];W===void 0&&(W=y.clone(),k[N]=W,A.addEventListener("dispose",C)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Wi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=n.properties.get(y);D.light=R}return y}function _(w,A,R,S,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Wi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=t.update(w),k=w.material;if(Array.isArray(k)){const W=N.groups;for(let B=0,Q=W.length;B<Q;B++){const H=W[B],at=k[H.materialIndex];if(at&&at.visible){const vt=M(w,at,S,y);w.onBeforeShadow(n,w,A,R,N,vt,H),n.renderBufferDirect(R,null,N,vt,w,H),w.onAfterShadow(n,w,A,R,N,vt,H)}}}else if(k.visible){const W=M(w,k,S,y);w.onBeforeShadow(n,w,A,R,N,W,null),n.renderBufferDirect(R,null,N,W,w,null),w.onAfterShadow(n,w,A,R,N,W,null)}}const D=w.children;for(let N=0,k=D.length;N<k;N++)_(D[N],A,R,S,y)}function C(w){w.target.removeEventListener("dispose",C);for(const R in c){const S=c[R],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const I_={[Ec]:Ac,[Tc]:Pc,[Cc]:Lc,[Ba]:Rc,[Ac]:Ec,[Pc]:Tc,[Lc]:Cc,[Rc]:Ba};function D_(n,t){function e(){let z=!1;const St=new Ne;let J=null;const rt=new Ne(0,0,0,0);return{setMask:function(It){J!==It&&!z&&(n.colorMask(It,It,It,It),J=It)},setLocked:function(It){z=It},setClear:function(It,Rt,Qt,ge,xe){xe===!0&&(It*=ge,Rt*=ge,Qt*=ge),St.set(It,Rt,Qt,ge),rt.equals(St)===!1&&(n.clearColor(It,Rt,Qt,ge),rt.copy(St))},reset:function(){z=!1,J=null,rt.set(-1,0,0,0)}}}function i(){let z=!1,St=!1,J=null,rt=null,It=null;return{setReversed:function(Rt){if(St!==Rt){const Qt=t.get("EXT_clip_control");St?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);const ge=It;It=null,this.setClear(ge)}St=Rt},getReversed:function(){return St},setTest:function(Rt){Rt?et(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(Rt){J!==Rt&&!z&&(n.depthMask(Rt),J=Rt)},setFunc:function(Rt){if(St&&(Rt=I_[Rt]),rt!==Rt){switch(Rt){case Ec:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case Ba:n.depthFunc(n.LEQUAL);break;case Cc:n.depthFunc(n.EQUAL);break;case Rc:n.depthFunc(n.GEQUAL);break;case Pc:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=Rt}},setLocked:function(Rt){z=Rt},setClear:function(Rt){It!==Rt&&(St&&(Rt=1-Rt),n.clearDepth(Rt),It=Rt)},reset:function(){z=!1,J=null,rt=null,It=null,St=!1}}}function s(){let z=!1,St=null,J=null,rt=null,It=null,Rt=null,Qt=null,ge=null,xe=null;return{setTest:function(ct){z||(ct?et(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(ct){St!==ct&&!z&&(n.stencilMask(ct),St=ct)},setFunc:function(ct,Nt,K){(J!==ct||rt!==Nt||It!==K)&&(n.stencilFunc(ct,Nt,K),J=ct,rt=Nt,It=K)},setOp:function(ct,Nt,K){(Rt!==ct||Qt!==Nt||ge!==K)&&(n.stencilOp(ct,Nt,K),Rt=ct,Qt=Nt,ge=K)},setLocked:function(ct){z=ct},setClear:function(ct){xe!==ct&&(n.clearStencil(ct),xe=ct)},reset:function(){z=!1,St=null,J=null,rt=null,It=null,Rt=null,Qt=null,ge=null,xe=null}}}const a=new e,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,C=null,w=null,A=new re(0,0,0),R=0,S=!1,y=null,L=null,D=null,N=null,k=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Q=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Q>=2);let at=null,vt={};const X=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Ut=new Ne().fromArray(X),q=new Ne().fromArray(st);function $(z,St,J,rt){const It=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(z,Rt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<J;Qt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(St+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Rt}const dt={};dt[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),et(n.DEPTH_TEST),r.setFunc(Ba),it(!1),gt(xu),et(n.CULL_FACE),P(gs);function et(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function Mt(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function wt(z,St){return u[z]!==St?(n.bindFramebuffer(z,St),u[z]=St,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=St),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=St),!0):!1}function Et(z,St){let J=p,rt=!1;if(z){J=h.get(St),J===void 0&&(J=[],h.set(St,J));const It=z.textures;if(J.length!==It.length||J[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,Qt=It.length;Rt<Qt;Rt++)J[Rt]=n.COLOR_ATTACHMENT0+Rt;J.length=It.length,rt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,rt=!0);rt&&n.drawBuffers(J)}function Jt(z){return g!==z?(n.useProgram(z),g=z,!0):!1}const nt={[ks]:n.FUNC_ADD,[Um]:n.FUNC_SUBTRACT,[zm]:n.FUNC_REVERSE_SUBTRACT};nt[Fm]=n.MIN,nt[Om]=n.MAX;const ht={[Bm]:n.ZERO,[km]:n.ONE,[Gm]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[qm]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Vm]:n.DST_ALPHA,[Hm]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Xm]:n.ONE_MINUS_DST_COLOR,[Wm]:n.ONE_MINUS_DST_ALPHA,[Ym]:n.CONSTANT_COLOR,[Zm]:n.ONE_MINUS_CONSTANT_COLOR,[Km]:n.CONSTANT_ALPHA,[jm]:n.ONE_MINUS_CONSTANT_ALPHA};function P(z,St,J,rt,It,Rt,Qt,ge,xe,ct){if(z===gs){v===!0&&(Mt(n.BLEND),v=!1);return}if(v===!1&&(et(n.BLEND),v=!0),z!==Nm){if(z!==m||ct!==S){if((f!==ks||_!==ks)&&(n.blendEquation(n.FUNC_ADD),f=ks,_=ks),ct)switch(z){case Na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $e:n.blendFunc(n.ONE,n.ONE);break;case _u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $e:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,M=null,C=null,w=null,A.set(0,0,0),R=0,m=z,S=ct}return}It=It||St,Rt=Rt||J,Qt=Qt||rt,(St!==f||It!==_)&&(n.blendEquationSeparate(nt[St],nt[It]),f=St,_=It),(J!==x||rt!==M||Rt!==C||Qt!==w)&&(n.blendFuncSeparate(ht[J],ht[rt],ht[Rt],ht[Qt]),x=J,M=rt,C=Rt,w=Qt),(ge.equals(A)===!1||xe!==R)&&(n.blendColor(ge.r,ge.g,ge.b,xe),A.copy(ge),R=xe),m=z,S=!1}function mt(z,St){z.side===mi?Mt(n.CULL_FACE):et(n.CULL_FACE);let J=z.side===an;St&&(J=!J),it(J),z.blending===Na&&z.transparent===!1?P(gs):P(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),a.setMask(z.colorWrite);const rt=z.stencilWrite;o.setTest(rt),rt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?et(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function gt(z){z!==Lm?(et(n.CULL_FACE),z!==L&&(z===xu?n.cullFace(n.BACK):z===Im?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),L=z}function lt(z){z!==D&&(B&&n.lineWidth(z),D=z)}function Pt(z,St,J){z?(et(n.POLYGON_OFFSET_FILL),(N!==St||k!==J)&&(n.polygonOffset(St,J),N=St,k=J)):Mt(n.POLYGON_OFFSET_FILL)}function ft(z){z?et(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function T(z){z===void 0&&(z=n.TEXTURE0+W-1),at!==z&&(n.activeTexture(z),at=z)}function b(z,St,J){J===void 0&&(at===null?J=n.TEXTURE0+W-1:J=at);let rt=vt[J];rt===void 0&&(rt={type:void 0,texture:void 0},vt[J]=rt),(rt.type!==z||rt.texture!==St)&&(at!==J&&(n.activeTexture(J),at=J),n.bindTexture(z,St||dt[z]),rt.type=z,rt.texture=St)}function O(){const z=vt[at];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(z){Ut.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Ut.copy(z))}function Tt(z){q.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),q.copy(z))}function Gt(z,St){let J=c.get(St);J===void 0&&(J=new WeakMap,c.set(St,J));let rt=J.get(z);rt===void 0&&(rt=n.getUniformBlockIndex(St,z.name),J.set(z,rt))}function Wt(z,St){const rt=c.get(St).get(z);l.get(St)!==rt&&(n.uniformBlockBinding(St,rt,z.__bindingPointIndex),l.set(St,rt))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},at=null,vt={},u={},h=new WeakMap,p=[],g=null,v=!1,m=null,f=null,x=null,M=null,_=null,C=null,w=null,A=new re(0,0,0),R=0,S=!1,y=null,L=null,D=null,N=null,k=null,Ut.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:et,disable:Mt,bindFramebuffer:wt,drawBuffers:Et,useProgram:Jt,setBlending:P,setMaterial:mt,setFlipSided:it,setCullFace:gt,setLineWidth:lt,setPolygonOffset:Pt,setScissorTest:ft,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:tt,texImage2D:ut,texImage3D:_t,updateUBOMapping:Gt,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:pt,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:xt,compressedTexSubImage3D:yt,scissor:Lt,viewport:Tt,reset:he}}function ph(n,t,e,i){const s=N_(i);switch(e){case Df:return n*t;case Uf:return n*t;case zf:return n*t*2;case Nd:return n*t/s.components*s.byteLength;case Ud:return n*t/s.components*s.byteLength;case Ff:return n*t*2/s.components*s.byteLength;case zd:return n*t*2/s.components*s.byteLength;case Nf:return n*t*3/s.components*s.byteLength;case vi:return n*t*4/s.components*s.byteLength;case Fd:return n*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:case Oc:return Math.max(n,16)*Math.max(t,8)/4;case Uc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case td:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ed:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Go:case nd:case id:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Of:case sd:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ad:case rd:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function N_(n){switch(n){case ts:case Pf:return{byteLength:1,components:1};case Ar:case Lf:case kr:return{byteLength:2,components:1};case Id:case Dd:return{byteLength:2,components:4};case Zs:case Ld:case Ri:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function U_(n,t,e,i,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,d=new WeakMap;let u;const h=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):Tr("canvas")}function v(T,b,O){let Y=1;const tt=ft(T);if((tt.width>O||tt.height>O)&&(Y=O/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(Y*tt.width),At=Math.floor(Y*tt.height);u===void 0&&(u=g(j,At));const xt=b?g(j,At):u;return xt.width=j,xt.height=At,xt.getContext("2d").drawImage(T,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+At+")."),xt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(T,b,O,Y,tt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=b;if(b===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),b===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),b===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),b===n.RGBA){const At=tt?sl:Se.getTransfer(Y);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=At===Ie?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(T,b){let O;return T?b===null||b===Zs||b===Ha?O=n.DEPTH24_STENCIL8:b===Ri?O=n.DEPTH32F_STENCIL8:b===Ar&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zs||b===Ha?O=n.DEPTH_COMPONENT24:b===Ri?O=n.DEPTH_COMPONENT32F:b===Ar&&(O=n.DEPTH_COMPONENT16),O}function C(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ti&&T.minFilter!==Ci?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function w(T){const b=T.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&d.delete(b)}function A(T){const b=T.target;b.removeEventListener("dispose",A),y(b)}function R(T){const b=i.get(T);if(b.__webglInit===void 0)return;const O=T.source,Y=h.get(O);if(Y){const tt=Y[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(T),Object.keys(Y).length===0&&h.delete(O)}i.remove(T)}function S(T){const b=i.get(T);n.deleteTexture(b.__webglTexture);const O=T.source,Y=h.get(O);delete Y[b.__cacheKey],r.memory.textures--}function y(T){const b=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let tt=0;tt<b.__webglFramebuffer[Y].length;tt++)n.deleteFramebuffer(b.__webglFramebuffer[Y][tt]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=T.textures;for(let Y=0,tt=O.length;Y<tt;Y++){const j=i.get(O[Y]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(O[Y])}i.remove(T)}let L=0;function D(){L=0}function N(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function k(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function W(T,b){const O=i.get(T);if(T.isVideoTexture&&lt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,b);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function B(T,b){const O=i.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function Q(T,b){const O=i.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,b);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function H(T,b){const O=i.get(T);if(T.version>0&&O.__version!==T.version){$(O,T,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}const at={[ni]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},vt={[ti]:n.NEAREST,[o0]:n.NEAREST_MIPMAP_NEAREST,[Kr]:n.NEAREST_MIPMAP_LINEAR,[Ci]:n.LINEAR,[_l]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},X={[u0]:n.NEVER,[v0]:n.ALWAYS,[h0]:n.LESS,[Bf]:n.LEQUAL,[f0]:n.EQUAL,[g0]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function st(T,b){if(b.type===Ri&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ci||b.magFilter===_l||b.magFilter===Kr||b.magFilter===Vs||b.minFilter===Ci||b.minFilter===_l||b.minFilter===Kr||b.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,at[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,at[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,at[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,vt[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,vt[b.minFilter]),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,X[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ti||b.minFilter!==Kr&&b.minFilter!==Vs||b.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ut(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let tt=h.get(Y);tt===void 0&&(tt={},h.set(Y,tt));const j=k(b);if(j!==T.__cacheKey){tt[j]===void 0&&(tt[j]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),tt[j].usedTimes++;const At=tt[T.__cacheKey];At!==void 0&&(tt[T.__cacheKey].usedTimes--,At.usedTimes===0&&S(b)),T.__cacheKey=j,T.__webglTexture=tt[j].texture}return O}function q(T,b,O){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const tt=Ut(T,b),j=b.source;e.bindTexture(Y,T.__webglTexture,n.TEXTURE0+O);const At=i.get(j);if(j.version!==At.__version||tt===!0){e.activeTexture(n.TEXTURE0+O);const xt=Se.getPrimaries(Se.workingColorSpace),yt=b.colorSpace===ps?null:Se.getPrimaries(b.colorSpace),Yt=b.colorSpace===ps||xt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let pt=v(b.image,!1,s.maxTextureSize);pt=Pt(b,pt);const ut=a.convert(b.format,b.colorSpace),_t=a.convert(b.type);let Lt=M(b.internalFormat,ut,_t,b.colorSpace,b.isVideoTexture);st(Y,b);let Tt;const Gt=b.mipmaps,Wt=b.isVideoTexture!==!0,he=At.__version===void 0||tt===!0,z=j.dataReady,St=C(b,pt);if(b.isDepthTexture)Lt=_(b.format===Va,b.type),he&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Lt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Lt,pt.width,pt.height,0,ut,_t,null));else if(b.isDataTexture)if(Gt.length>0){Wt&&he&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Gt[0].width,Gt[0].height);for(let J=0,rt=Gt.length;J<rt;J++)Tt=Gt[J],Wt?z&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,ut,_t,Tt.data):e.texImage2D(n.TEXTURE_2D,J,Lt,Tt.width,Tt.height,0,ut,_t,Tt.data);b.generateMipmaps=!1}else Wt?(he&&e.texStorage2D(n.TEXTURE_2D,St,Lt,pt.width,pt.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,ut,_t,pt.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,pt.width,pt.height,0,ut,_t,pt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,Gt[0].width,Gt[0].height,pt.depth);for(let J=0,rt=Gt.length;J<rt;J++)if(Tt=Gt[J],b.format!==vi)if(ut!==null)if(Wt){if(z)if(b.layerUpdates.size>0){const It=ph(Tt.width,Tt.height,b.format,b.type);for(const Rt of b.layerUpdates){const Qt=Tt.data.subarray(Rt*It/Tt.data.BYTES_PER_ELEMENT,(Rt+1)*It/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Rt,Tt.width,Tt.height,1,ut,Qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,pt.depth,ut,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Lt,Tt.width,Tt.height,pt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,pt.depth,ut,_t,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Lt,Tt.width,Tt.height,pt.depth,0,ut,_t,Tt.data)}else{Wt&&he&&e.texStorage2D(n.TEXTURE_2D,St,Lt,Gt[0].width,Gt[0].height);for(let J=0,rt=Gt.length;J<rt;J++)Tt=Gt[J],b.format!==vi?ut!==null?Wt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,ut,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Lt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?z&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt.width,Tt.height,ut,_t,Tt.data):e.texImage2D(n.TEXTURE_2D,J,Lt,Tt.width,Tt.height,0,ut,_t,Tt.data)}else if(b.isDataArrayTexture)if(Wt){if(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,Lt,pt.width,pt.height,pt.depth),z)if(b.layerUpdates.size>0){const J=ph(pt.width,pt.height,b.format,b.type);for(const rt of b.layerUpdates){const It=pt.data.subarray(rt*J/pt.data.BYTES_PER_ELEMENT,(rt+1)*J/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,ut,_t,It)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,ut,_t,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,pt.width,pt.height,pt.depth,0,ut,_t,pt.data);else if(b.isData3DTexture)Wt?(he&&e.texStorage3D(n.TEXTURE_3D,St,Lt,pt.width,pt.height,pt.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,ut,_t,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,pt.width,pt.height,pt.depth,0,ut,_t,pt.data);else if(b.isFramebufferTexture){if(he)if(Wt)e.texStorage2D(n.TEXTURE_2D,St,Lt,pt.width,pt.height);else{let J=pt.width,rt=pt.height;for(let It=0;It<St;It++)e.texImage2D(n.TEXTURE_2D,It,Lt,J,rt,0,ut,_t,null),J>>=1,rt>>=1}}else if(Gt.length>0){if(Wt&&he){const J=ft(Gt[0]);e.texStorage2D(n.TEXTURE_2D,St,Lt,J.width,J.height)}for(let J=0,rt=Gt.length;J<rt;J++)Tt=Gt[J],Wt?z&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,ut,_t,Tt):e.texImage2D(n.TEXTURE_2D,J,Lt,ut,_t,Tt);b.generateMipmaps=!1}else if(Wt){if(he){const J=ft(pt);e.texStorage2D(n.TEXTURE_2D,St,Lt,J.width,J.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,_t,pt)}else e.texImage2D(n.TEXTURE_2D,0,Lt,ut,_t,pt);m(b)&&f(Y),At.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function $(T,b,O){if(b.image.length!==6)return;const Y=Ut(T,b),tt=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);const j=i.get(tt);if(tt.version!==j.__version||Y===!0){e.activeTexture(n.TEXTURE0+O);const At=Se.getPrimaries(Se.workingColorSpace),xt=b.colorSpace===ps?null:Se.getPrimaries(b.colorSpace),yt=b.colorSpace===ps||At===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,pt=b.image[0]&&b.image[0].isDataTexture,ut=[];for(let rt=0;rt<6;rt++)!Yt&&!pt?ut[rt]=v(b.image[rt],!0,s.maxCubemapSize):ut[rt]=pt?b.image[rt].image:b.image[rt],ut[rt]=Pt(b,ut[rt]);const _t=ut[0],Lt=a.convert(b.format,b.colorSpace),Tt=a.convert(b.type),Gt=M(b.internalFormat,Lt,Tt,b.colorSpace),Wt=b.isVideoTexture!==!0,he=j.__version===void 0||Y===!0,z=tt.dataReady;let St=C(b,_t);st(n.TEXTURE_CUBE_MAP,b);let J;if(Yt){Wt&&he&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,_t.width,_t.height);for(let rt=0;rt<6;rt++){J=ut[rt].mipmaps;for(let It=0;It<J.length;It++){const Rt=J[It];b.format!==vi?Lt!==null?Wt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,0,0,Rt.width,Rt.height,Lt,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,Gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,0,0,Rt.width,Rt.height,Lt,Tt,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It,Gt,Rt.width,Rt.height,0,Lt,Tt,Rt.data)}}}else{if(J=b.mipmaps,Wt&&he){J.length>0&&St++;const rt=ft(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Gt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){Wt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ut[rt].width,ut[rt].height,Lt,Tt,ut[rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Gt,ut[rt].width,ut[rt].height,0,Lt,Tt,ut[rt].data);for(let It=0;It<J.length;It++){const Qt=J[It].image[rt].image;Wt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,0,0,Qt.width,Qt.height,Lt,Tt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,Gt,Qt.width,Qt.height,0,Lt,Tt,Qt.data)}}else{Wt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Lt,Tt,ut[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Gt,Lt,Tt,ut[rt]);for(let It=0;It<J.length;It++){const Rt=J[It];Wt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,0,0,Lt,Tt,Rt.image[rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,It+1,Gt,Lt,Tt,Rt.image[rt])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),j.__version=tt.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function dt(T,b,O,Y,tt,j){const At=a.convert(O.format,O.colorSpace),xt=a.convert(O.type),yt=M(O.internalFormat,At,xt,O.colorSpace),Yt=i.get(b),pt=i.get(O);if(pt.__renderTarget=b,!Yt.__hasExternalTextures){const ut=Math.max(1,b.width>>j),_t=Math.max(1,b.height>>j);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,yt,ut,_t,b.depth,0,At,xt,null):e.texImage2D(tt,j,yt,ut,_t,0,At,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,tt,pt.__webglTexture,0,it(b)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,tt,pt.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(T,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer){const Y=b.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,j=_(b.stencilBuffer,tt),At=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=it(b);gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,j,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,T)}else{const Y=b.textures;for(let tt=0;tt<Y.length;tt++){const j=Y[tt],At=a.convert(j.format,j.colorSpace),xt=a.convert(j.type),yt=M(j.internalFormat,At,xt,j.colorSpace),Yt=it(b);O&&gt(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,yt,b.width,b.height):gt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,yt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,yt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const tt=Y.__webglTexture,j=it(b);if(b.depthTexture.format===Ua)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(b.depthTexture.format===Va)gt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function wt(T){const b=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=Y}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Mt(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),et(b.__webglDepthbuffer[Y],T,!1);else{const tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),et(b.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(T,b,O){const Y=i.get(T);b!==void 0&&dt(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&wt(T)}function Jt(T){const b=T.texture,O=i.get(T),Y=i.get(b);T.addEventListener("dispose",A);const tt=T.textures,j=T.isWebGLCubeRenderTarget===!0,At=tt.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,r.memory.textures++),j){O.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[xt]=[];for(let yt=0;yt<b.mipmaps.length;yt++)O.__webglFramebuffer[xt][yt]=n.createFramebuffer()}else O.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)O.__webglFramebuffer[xt]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(At)for(let xt=0,yt=tt.length;xt<yt;xt++){const Yt=i.get(tt[xt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&gt(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<tt.length;xt++){const yt=tt[xt];O.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);const Yt=a.convert(yt.format,yt.colorSpace),pt=a.convert(yt.type),ut=M(yt.internalFormat,Yt,pt,yt.colorSpace,T.isXRRenderTarget===!0),_t=it(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ut,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),et(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),st(n.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)dt(O.__webglFramebuffer[xt][yt],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,yt);else dt(O.__webglFramebuffer[xt],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let xt=0,yt=tt.length;xt<yt;xt++){const Yt=tt[xt],pt=i.get(Yt);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),st(n.TEXTURE_2D,Yt),dt(O.__webglFramebuffer,T,Yt,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(Yt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,Y.__webglTexture),st(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let yt=0;yt<b.mipmaps.length;yt++)dt(O.__webglFramebuffer[yt],T,b,n.COLOR_ATTACHMENT0,xt,yt);else dt(O.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,xt,0);m(b)&&f(xt),e.unbindTexture()}T.depthBuffer&&wt(T)}function nt(T){const b=T.textures;for(let O=0,Y=b.length;O<Y;O++){const tt=b[O];if(m(tt)){const j=x(T),At=i.get(tt).__webglTexture;e.bindTexture(j,At),f(j),e.unbindTexture()}}}const ht=[],P=[];function mt(T){if(T.samples>0){if(gt(T)===!1){const b=T.textures,O=T.width,Y=T.height;let tt=n.COLOR_BUFFER_BIT;const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(T),xt=b.length>1;if(xt)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);const Yt=i.get(b[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,tt,n.NEAREST),l===!0&&(ht.length=0,P.length=0,ht.push(n.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ht.push(j),P.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,At.__webglColorRenderbuffer[yt]);const Yt=i.get(b[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function gt(T){const b=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(T){const b=r.render.frame;d.get(T)!==b&&(d.set(T,b),T.update())}function Pt(T,b){const O=T.colorSpace,Y=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Za&&O!==ps&&(Se.getTransfer(O)===Ie?(Y!==vi||tt!==ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=Et,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=gt}function z_(n,t){function e(i,s=ps){let a;const r=Se.getTransfer(s);if(i===ts)return n.UNSIGNED_BYTE;if(i===Id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return n.BYTE;if(i===Lf)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===Ld)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===kr)return n.HALF_FLOAT;if(i===Df)return n.ALPHA;if(i===Nf)return n.RGB;if(i===vi)return n.RGBA;if(i===Uf)return n.LUMINANCE;if(i===zf)return n.LUMINANCE_ALPHA;if(i===Ua)return n.DEPTH_COMPONENT;if(i===Va)return n.DEPTH_STENCIL;if(i===Nd)return n.RED;if(i===Ud)return n.RED_INTEGER;if(i===Ff)return n.RG;if(i===zd)return n.RG_INTEGER;if(i===Fd)return n.RGBA_INTEGER;if(i===Fo||i===Oo||i===Bo||i===ko)if(r===Ie)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Fo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Fo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===zc||i===Fc||i===Oc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Uc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===kc||i===Gc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Bc||i===kc)return r===Ie?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hc||i===Vc||i===Wc||i===$c||i===Xc||i===qc||i===Yc||i===Zc||i===Kc||i===jc||i===Jc||i===Qc||i===td||i===ed)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Hc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$c)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qc)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===td)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ed)return r===Ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===nd||i===id)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Go)return r===Ie?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===id)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Of||i===sd||i===ad||i===rd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Go)return a.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ad)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class F_ extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ie extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const O_={type:"move"};class Xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new yn,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Mi({vertexShader:B_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends Ka{constructor(t,e){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null;const v=new G_,m=e.getContextAttributes();let f=null,x=null;const M=[],_=[],C=new Ct;let w=null;const A=new kn;A.viewport=new Ne;const R=new kn;R.viewport=new Ne;const S=[A,R],y=new F_;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=M[q];return $===void 0&&($=new Xl,M[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=M[q];return $===void 0&&($=new Xl,M[q]=$),$.getGripSpace()},this.getHand=function(q){let $=M[q];return $===void 0&&($=new Xl,M[q]=$),$.getHandSpace()};function N(q){const $=_.indexOf(q.inputSource);if($===-1)return;const dt=M[$];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||r),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let q=0;q<M.length;q++){const $=_[q];$!==null&&(_[q]=null,M[q].disconnect($))}L=null,D=null,v.reset(),t.setRenderTarget(f),p=null,h=null,u=null,s=null,x=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Ks(p.framebufferWidth,p.framebufferHeight,{format:vi,type:ts,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,dt=null,et=null;m.depth&&(et=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=m.stencil?Va:Ua,dt=m.stencil?Ha:Zs);const Mt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:a};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Mt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new Ks(h.textureWidth,h.textureHeight,{format:vi,type:ts,depthTexture:new Jf(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(q){for(let $=0;$<q.removed.length;$++){const dt=q.removed[$],et=_.indexOf(dt);et>=0&&(_[et]=null,M[et].disconnect(dt))}for(let $=0;$<q.added.length;$++){const dt=q.added[$];let et=_.indexOf(dt);if(et===-1){for(let wt=0;wt<M.length;wt++)if(wt>=_.length){_.push(dt),et=wt;break}else if(_[wt]===null){_[wt]=dt,et=wt;break}if(et===-1)break}const Mt=M[et];Mt&&Mt.connect(dt)}}const B=new I,Q=new I;function H(q,$,dt){B.setFromMatrixPosition($.matrixWorld),Q.setFromMatrixPosition(dt.matrixWorld);const et=B.distanceTo(Q),Mt=$.projectionMatrix.elements,wt=dt.projectionMatrix.elements,Et=Mt[14]/(Mt[10]-1),Jt=Mt[14]/(Mt[10]+1),nt=(Mt[9]+1)/Mt[5],ht=(Mt[9]-1)/Mt[5],P=(Mt[8]-1)/Mt[0],mt=(wt[8]+1)/wt[0],it=Et*P,gt=Et*mt,lt=et/(-P+mt),Pt=lt*-P;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pt),q.translateZ(lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Mt[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const ft=Et+lt,T=Jt+lt,b=it-Pt,O=gt+(et-Pt),Y=nt*Jt/T*ft,tt=ht*Jt/T*ft;q.projectionMatrix.makePerspective(b,O,Y,tt,ft,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function at(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,dt=q.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),y.near=R.near=A.near=$,y.far=R.far=A.far=dt,(L!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,D=y.far),A.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const et=q.parent,Mt=y.cameras;at(y,et);for(let wt=0;wt<Mt.length;wt++)at(Mt[wt],et);Mt.length===2?H(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),vt(q,y,et)};function vt(q,$,dt){dt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wa*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let X=null;function st(q,$){if(d=$.getViewerPose(c||r),g=$,d!==null){const dt=d.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let et=!1;dt.length!==y.cameras.length&&(y.cameras.length=0,et=!0);for(let wt=0;wt<dt.length;wt++){const Et=dt[wt];let Jt=null;if(p!==null)Jt=p.getViewport(Et);else{const ht=u.getViewSubImage(h,Et);Jt=ht.viewport,wt===0&&(t.setRenderTargetTextures(x,ht.colorTexture,h.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(x))}let nt=S[wt];nt===void 0&&(nt=new kn,nt.layers.enable(wt),nt.viewport=new Ne,S[wt]=nt),nt.matrix.fromArray(Et.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Et.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),wt===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),et===!0&&y.cameras.push(nt)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const wt=u.getDepthInformation(dt[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,s.renderState)}}for(let dt=0;dt<M.length;dt++){const et=_[dt],Mt=M[dt];et!==null&&Mt!==void 0&&Mt.update(et,$,c||r)}X&&X(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const Ut=new Kf;Ut.setAnimationLoop(st),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}}const Ns=new li,V_=new ve;function W_(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,qf(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?a(m,f):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),d(m,f)):f.isMeshStandardMaterial?(a(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(a(m,f),g(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===an&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===an&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const x=t.get(f),M=x.envMap,_=x.envMapRotation;M&&(m.envMap.value=M,Ns.copy(_),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Ns)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===an&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,t,e,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const _=M.program;i.uniformBlockBinding(x,_)}function c(x,M){let _=s[x.id];_===void 0&&(g(x),_=d(x),s[x.id]=_,x.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(x,C);const w=t.render.frame;a[x.id]!==w&&(h(x),a[x.id]=w)}function d(x){const M=u();x.__bindingPointIndex=M;const _=n.createBuffer(),C=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const M=s[x.id],_=x.uniforms,C=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,A=_.length;w<A;w++){const R=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=R.length;S<y;S++){const L=R[S];if(p(L,w,S,C)===!0){const D=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let k=0;for(let W=0;W<N.length;W++){const B=N[W],Q=v(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,D+k,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,M,_,C){const w=x.value,A=M+"_"+_;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{const R=C[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(x){const M=x.uniforms;let _=0;const C=16;for(let A=0,R=M.length;A<R;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,L=S.length;y<L;y++){const D=S[y],N=Array.isArray(D.value)?D.value:[D.value];for(let k=0,W=N.length;k<W;k++){const B=N[k],Q=v(B),H=_%C,at=H%Q.boundary,vt=H+at;_+=at,vt!==0&&C-vt<Q.storage&&(_+=C-vt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Q.storage}}}const w=_%C;return w>0&&(_+=C-w),x.__size=_,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function f(){for(const x in s)n.deleteBuffer(s[x]);r=[],s={},a={}}return{bind:l,update:c,dispose:f}}class X_{constructor(t={}){const{canvas:e=N0(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=vs,this.toneMappingExposure=1;const _=this;let C=!1,w=0,A=0,R=null,S=-1,y=null;const L=new Ne,D=new Ne;let N=null;const k=new re(0);let W=0,B=e.width,Q=e.height,H=1,at=null,vt=null;const X=new Ne(0,0,B,Q),st=new Ne(0,0,B,Q);let Ut=!1;const q=new Gd;let $=!1,dt=!1;const et=new ve,Mt=new ve,wt=new I,Et=new Ne,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ht(){return R===null?H:1}let P=i;function mt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rd}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){const F="webgl2";if(P=mt(F,E),P===null)throw mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,gt,lt,Pt,ft,T,b,O,Y,tt,j,At,xt,yt,Yt,pt,ut,_t,Lt,Tt,Gt,Wt,he,z;function St(){it=new j1(P),it.init(),Wt=new z_(P,it),gt=new $1(P,it,t,Wt),lt=new D_(P,it),gt.reverseDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),Pt=new tx(P),ft=new x_,T=new U_(P,it,lt,ft,gt,Wt,Pt),b=new q1(_),O=new K1(_),Y=new og(P),he=new V1(P,Y),tt=new J1(P,Y,Pt,he),j=new nx(P,tt,Y,Pt),Lt=new ex(P,gt,T),pt=new X1(ft),At=new v_(_,b,O,it,gt,he,pt),xt=new W_(_,ft),yt=new M_,Yt=new A_(it),_t=new H1(_,b,O,lt,j,p,l),ut=new L_(_,j,gt),z=new $_(P,Pt,gt,lt),Tt=new W1(P,it,Pt),Gt=new Q1(P,it,Pt),Pt.programs=At.programs,_.capabilities=gt,_.extensions=it,_.properties=ft,_.renderLists=yt,_.shadowMap=ut,_.state=lt,_.info=Pt}St();const J=new H_(_,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(B,Q,!1))},this.getSize=function(E){return E.set(B,Q)},this.setSize=function(E,F,V=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,Q=F,e.width=Math.floor(E*H),e.height=Math.floor(F*H),V===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(B*H,Q*H).floor()},this.setDrawingBufferSize=function(E,F,V){B=E,Q=F,H=V,e.width=Math.floor(E*V),e.height=Math.floor(F*V),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(X)},this.setViewport=function(E,F,V,Z){E.isVector4?X.set(E.x,E.y,E.z,E.w):X.set(E,F,V,Z),lt.viewport(L.copy(X).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(st)},this.setScissor=function(E,F,V,Z){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,F,V,Z),lt.scissor(D.copy(st).multiplyScalar(H).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){lt.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){vt=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(E=!0,F=!0,V=!0){let Z=0;if(E){let G=!1;if(R!==null){const bt=R.texture.format;G=bt===Fd||bt===zd||bt===Ud}if(G){const bt=R.texture.type,Ot=bt===ts||bt===Zs||bt===Ar||bt===Ha||bt===Id||bt===Dd,Xt=_t.getClearColor(),Ht=_t.getClearAlpha(),ne=Xt.r,ae=Xt.g,qt=Xt.b;Ot?(g[0]=ne,g[1]=ae,g[2]=qt,g[3]=Ht,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=ne,v[1]=ae,v[2]=qt,v[3]=Ht,P.clearBufferiv(P.COLOR,0,v))}else Z|=P.COLOR_BUFFER_BIT}F&&(Z|=P.DEPTH_BUFFER_BIT),V&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),yt.dispose(),Yt.dispose(),ft.dispose(),b.dispose(),O.dispose(),j.dispose(),he.dispose(),z.dispose(),At.dispose(),J.dispose(),J.removeEventListener("sessionstart",$t),J.removeEventListener("sessionend",se),Bt.stop()};function rt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=Pt.autoReset,F=ut.enabled,V=ut.autoUpdate,Z=ut.needsUpdate,G=ut.type;St(),Pt.autoReset=E,ut.enabled=F,ut.autoUpdate=V,ut.needsUpdate=Z,ut.type=G}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qt(E){const F=E.target;F.removeEventListener("dispose",Qt),ge(F)}function ge(E){xe(E),ft.remove(E)}function xe(E){const F=ft.get(E).programs;F!==void 0&&(F.forEach(function(V){At.releaseProgram(V)}),E.isShaderMaterial&&At.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,V,Z,G,bt){F===null&&(F=Jt);const Ot=G.isMesh&&G.matrixWorld.determinant()<0,Xt=Te(E,F,V,Z,G);lt.setMaterial(Z,Ot);let Ht=V.index,ne=1;if(Z.wireframe===!0){if(Ht=tt.getWireframeAttribute(V),Ht===void 0)return;ne=2}const ae=V.drawRange,qt=V.attributes.position;let fe=ae.start*ne,_e=(ae.start+ae.count)*ne;bt!==null&&(fe=Math.max(fe,bt.start*ne),_e=Math.min(_e,(bt.start+bt.count)*ne)),Ht!==null?(fe=Math.max(fe,0),_e=Math.min(_e,Ht.count)):qt!=null&&(fe=Math.max(fe,0),_e=Math.min(_e,qt.count));const Ce=_e-fe;if(Ce<0||Ce===1/0)return;he.setup(G,Z,Xt,V,Ht);let cn,Me=Tt;if(Ht!==null&&(cn=Y.get(Ht),Me=Gt,Me.setIndex(cn)),G.isMesh)Z.wireframe===!0?(lt.setLineWidth(Z.wireframeLinewidth*ht()),Me.setMode(P.LINES)):Me.setMode(P.TRIANGLES);else if(G.isLine){let Kt=Z.linewidth;Kt===void 0&&(Kt=1),lt.setLineWidth(Kt*ht()),G.isLineSegments?Me.setMode(P.LINES):G.isLineLoop?Me.setMode(P.LINE_LOOP):Me.setMode(P.LINE_STRIP)}else G.isPoints?Me.setMode(P.POINTS):G.isSprite&&Me.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Me.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Kt=G._multiDrawStarts,Sn=G._multiDrawCounts,ye=G._multiDrawCount,Cn=Ht?Y.get(Ht).bytesPerElement:1,ii=ft.get(Z).currentProgram.getUniforms();for(let dn=0;dn<ye;dn++)ii.setValue(P,"_gl_DrawID",dn),Me.render(Kt[dn]/Cn,Sn[dn])}else if(G.isInstancedMesh)Me.renderInstances(fe,Ce,G.count);else if(V.isInstancedBufferGeometry){const Kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Sn=Math.min(V.instanceCount,Kt);Me.renderInstances(fe,Ce,Sn)}else Me.render(fe,Ce)};function ct(E,F,V){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=an,E.needsUpdate=!0,ln(E,F,V),E.side=ys,E.needsUpdate=!0,ln(E,F,V),E.side=mi):ln(E,F,V)}this.compile=function(E,F,V=null){V===null&&(V=E),f=Yt.get(V),f.init(F),M.push(f),V.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),E!==V&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const Z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const bt=G.material;if(bt)if(Array.isArray(bt))for(let Ot=0;Ot<bt.length;Ot++){const Xt=bt[Ot];ct(Xt,V,G),Z.add(Xt)}else ct(bt,V,G),Z.add(bt)}),M.pop(),f=null,Z},this.compileAsync=function(E,F,V=null){const Z=this.compile(E,F,V);return new Promise(G=>{function bt(){if(Z.forEach(function(Ot){ft.get(Ot).currentProgram.isReady()&&Z.delete(Ot)}),Z.size===0){G(E);return}setTimeout(bt,10)}it.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Nt=null;function K(E){Nt&&Nt(E)}function $t(){Bt.stop()}function se(){Bt.start()}const Bt=new Kf;Bt.setAnimationLoop(K),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(E){Nt=E,J.setAnimationLoop(E),E===null?Bt.stop():Bt.start()},J.addEventListener("sessionstart",$t),J.addEventListener("sessionend",se),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,R),f=Yt.get(E,M.length),f.init(F),M.push(f),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Mt),dt=this.localClippingEnabled,$=pt.init(this.clippingPlanes,dt),m=yt.get(E,x.length),m.init(),x.push(m),J.enabled===!0&&J.isPresenting===!0){const bt=_.xr.getDepthSensingMesh();bt!==null&&te(bt,F,-1/0,_.sortObjects)}te(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,vt),nt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,nt&&_t.addToRenderList(m,E),this.info.render.frame++,$===!0&&pt.beginShadows();const V=f.state.shadowsArray;ut.render(V,E,F),$===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,G=m.transmissive;if(f.setupLights(),F.isArrayCamera){const bt=F.cameras;if(G.length>0)for(let Ot=0,Xt=bt.length;Ot<Xt;Ot++){const Ht=bt[Ot];Fe(Z,G,E,Ht)}nt&&_t.render(E);for(let Ot=0,Xt=bt.length;Ot<Xt;Ot++){const Ht=bt[Ot];Ye(m,E,Ht,Ht.viewport)}}else G.length>0&&Fe(Z,G,E,F),nt&&_t.render(E),Ye(m,E,F);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,F),he.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],$===!0&&pt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function te(E,F,V,Z){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){Z&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);const Ot=j.update(E),Xt=E.material;Xt.visible&&m.push(E,Ot,Xt,V,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){const Ot=j.update(E),Xt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Et.copy(Ot.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Xt)){const Ht=Ot.groups;for(let ne=0,ae=Ht.length;ne<ae;ne++){const qt=Ht[ne],fe=Xt[qt.materialIndex];fe&&fe.visible&&m.push(E,Ot,fe,V,Et.z,qt)}}else Xt.visible&&m.push(E,Ot,Xt,V,Et.z,null)}}const bt=E.children;for(let Ot=0,Xt=bt.length;Ot<Xt;Ot++)te(bt[Ot],F,V,Z)}function Ye(E,F,V,Z){const G=E.opaque,bt=E.transmissive,Ot=E.transparent;f.setupLightsView(V),$===!0&&pt.setGlobalState(_.clippingPlanes,V),Z&&lt.viewport(L.copy(Z)),G.length>0&&fn(G,F,V),bt.length>0&&fn(bt,F,V),Ot.length>0&&fn(Ot,F,V),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Fe(E,F,V,Z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Ks(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?kr:ts,minFilter:Vs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));const bt=f.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||L;bt.setSize(Ot.z,Ot.w);const Xt=_.getRenderTarget();_.setRenderTarget(bt),_.getClearColor(k),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),nt&&_t.render(V);const Ht=_.toneMapping;_.toneMapping=vs;const ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),$===!0&&pt.setGlobalState(_.clippingPlanes,Z),fn(E,V,Z),T.updateMultisampleRenderTarget(bt),T.updateRenderTargetMipmap(bt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let qt=0,fe=F.length;qt<fe;qt++){const _e=F[qt],Ce=_e.object,cn=_e.geometry,Me=_e.material,Kt=_e.group;if(Me.side===mi&&Ce.layers.test(Z.layers)){const Sn=Me.side;Me.side=an,Me.needsUpdate=!0,Tn(Ce,V,Z,cn,Me,Kt),Me.side=Sn,Me.needsUpdate=!0,ae=!0}}ae===!0&&(T.updateMultisampleRenderTarget(bt),T.updateRenderTargetMipmap(bt))}_.setRenderTarget(Xt),_.setClearColor(k,W),ne!==void 0&&(Z.viewport=ne),_.toneMapping=Ht}function fn(E,F,V){const Z=F.isScene===!0?F.overrideMaterial:null;for(let G=0,bt=E.length;G<bt;G++){const Ot=E[G],Xt=Ot.object,Ht=Ot.geometry,ne=Z===null?Ot.material:Z,ae=Ot.group;Xt.layers.test(V.layers)&&Tn(Xt,F,V,Ht,ne,ae)}}function Tn(E,F,V,Z,G,bt){E.onBeforeRender(_,F,V,Z,G,bt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(_,F,V,Z,E,bt),G.transparent===!0&&G.side===mi&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,_.renderBufferDirect(V,F,Z,G,E,bt),G.side=ys,G.needsUpdate=!0,_.renderBufferDirect(V,F,Z,G,E,bt),G.side=mi):_.renderBufferDirect(V,F,Z,G,E,bt),E.onAfterRender(_,F,V,Z,G,bt)}function ln(E,F,V){F.isScene!==!0&&(F=Jt);const Z=ft.get(E),G=f.state.lights,bt=f.state.shadowsArray,Ot=G.state.version,Xt=At.getParameters(E,G.state,bt,F,V),Ht=At.getProgramCacheKey(Xt);let ne=Z.programs;Z.environment=E.isMeshStandardMaterial?F.environment:null,Z.fog=F.fog,Z.envMap=(E.isMeshStandardMaterial?O:b).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,ne===void 0&&(E.addEventListener("dispose",Qt),ne=new Map,Z.programs=ne);let ae=ne.get(Ht);if(ae!==void 0){if(Z.currentProgram===ae&&Z.lightsStateVersion===Ot)return Ae(E,Xt),ae}else Xt.uniforms=At.getUniforms(E),E.onBeforeCompile(Xt,_),ae=At.acquireProgram(Xt,Ht),ne.set(Ht,ae),Z.uniforms=Xt.uniforms;const qt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=pt.uniform),Ae(E,Xt),Z.needsLights=ss(E),Z.lightsStateVersion=Ot,Z.needsLights&&(qt.ambientLightColor.value=G.state.ambient,qt.lightProbe.value=G.state.probe,qt.directionalLights.value=G.state.directional,qt.directionalLightShadows.value=G.state.directionalShadow,qt.spotLights.value=G.state.spot,qt.spotLightShadows.value=G.state.spotShadow,qt.rectAreaLights.value=G.state.rectArea,qt.ltc_1.value=G.state.rectAreaLTC1,qt.ltc_2.value=G.state.rectAreaLTC2,qt.pointLights.value=G.state.point,qt.pointLightShadows.value=G.state.pointShadow,qt.hemisphereLights.value=G.state.hemi,qt.directionalShadowMap.value=G.state.directionalShadowMap,qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qt.spotShadowMap.value=G.state.spotShadowMap,qt.spotLightMatrix.value=G.state.spotLightMatrix,qt.spotLightMap.value=G.state.spotLightMap,qt.pointShadowMap.value=G.state.pointShadowMap,qt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=ae,Z.uniformsList=null,ae}function Xe(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Ho.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ae(E,F){const V=ft.get(E);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Te(E,F,V,Z,G){F.isScene!==!0&&(F=Jt),T.resetTextureUnits();const bt=F.fog,Ot=Z.isMeshStandardMaterial?F.environment:null,Xt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Za,Ht=(Z.isMeshStandardMaterial?O:b).get(Z.envMap||Ot),ne=Z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ae=!!V.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qt=!!V.morphAttributes.position,fe=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color;let Ce=vs;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const cn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=cn!==void 0?cn.length:0,Kt=ft.get(Z),Sn=f.state.lights;if($===!0&&(dt===!0||E!==y)){const zn=E===y&&Z.id===S;pt.setState(Z,E,zn)}let ye=!1;Z.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Sn.state.version||Kt.outputColorSpace!==Xt||G.isBatchedMesh&&Kt.batching===!1||!G.isBatchedMesh&&Kt.batching===!0||G.isBatchedMesh&&Kt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Kt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Kt.instancing===!1||!G.isInstancedMesh&&Kt.instancing===!0||G.isSkinnedMesh&&Kt.skinning===!1||!G.isSkinnedMesh&&Kt.skinning===!0||G.isInstancedMesh&&Kt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Kt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Kt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Kt.instancingMorph===!1&&G.morphTexture!==null||Kt.envMap!==Ht||Z.fog===!0&&Kt.fog!==bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==pt.numPlanes||Kt.numIntersection!==pt.numIntersection)||Kt.vertexAlphas!==ne||Kt.vertexTangents!==ae||Kt.morphTargets!==qt||Kt.morphNormals!==fe||Kt.morphColors!==_e||Kt.toneMapping!==Ce||Kt.morphTargetsCount!==Me)&&(ye=!0):(ye=!0,Kt.__version=Z.version);let Cn=Kt.currentProgram;ye===!0&&(Cn=ln(Z,F,G));let ii=!1,dn=!1,di=!1;const Re=Cn.getUniforms(),Un=Kt.uniforms;if(lt.useProgram(Cn.program)&&(ii=!0,dn=!0,di=!0),Z.id!==S&&(S=Z.id,dn=!0),ii||y!==E){lt.buffers.depth.getReversed()?(et.copy(E.projectionMatrix),z0(et),F0(et),Re.setValue(P,"projectionMatrix",et)):Re.setValue(P,"projectionMatrix",E.projectionMatrix),Re.setValue(P,"viewMatrix",E.matrixWorldInverse);const wi=Re.map.cameraPosition;wi!==void 0&&wi.setValue(P,wt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&Re.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Re.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,dn=!0,di=!0)}if(G.isSkinnedMesh){Re.setOptional(P,G,"bindMatrix"),Re.setOptional(P,G,"bindMatrixInverse");const zn=G.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Re.setValue(P,"boneTexture",zn.boneTexture,T))}G.isBatchedMesh&&(Re.setOptional(P,G,"batchingTexture"),Re.setValue(P,"batchingTexture",G._matricesTexture,T),Re.setOptional(P,G,"batchingIdTexture"),Re.setValue(P,"batchingIdTexture",G._indirectTexture,T),Re.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&Re.setValue(P,"batchingColorTexture",G._colorsTexture,T));const Cs=V.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Lt.update(G,V,Cn),(dn||Kt.receiveShadow!==G.receiveShadow)&&(Kt.receiveShadow=G.receiveShadow,Re.setValue(P,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Un.envMap.value=Ht,Un.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&F.environment!==null&&(Un.envMapIntensity.value=F.environmentIntensity),dn&&(Re.setValue(P,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&is(Un,di),bt&&Z.fog===!0&&xt.refreshFogUniforms(Un,bt),xt.refreshMaterialUniforms(Un,Z,H,Q,f.state.transmissionRenderTarget[E.id]),Ho.upload(P,Xe(Kt),Un,T)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ho.upload(P,Xe(Kt),Un,T),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Re.setValue(P,"center",G.center),Re.setValue(P,"modelViewMatrix",G.modelViewMatrix),Re.setValue(P,"normalMatrix",G.normalMatrix),Re.setValue(P,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const zn=Z.uniformsGroups;for(let wi=0,Ei=zn.length;wi<Ei;wi++){const Zr=zn[wi];z.update(Zr,Cn),z.bind(Zr,Cn)}}return Cn}function is(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ss(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,F,V){ft.get(E.texture).__webglTexture=F,ft.get(E.depthTexture).__webglTexture=V;const Z=ft.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=V===void 0,Z.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const V=ft.get(E);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,V=0){R=E,w=F,A=V;let Z=!0,G=null,bt=!1,Ot=!1;if(E){const Ht=ft.get(E);if(Ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(Ht.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Ht.__hasExternalTextures)T.rebindTextures(E,ft.get(E.texture).__webglTexture,ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Ht.__boundDepthTexture!==qt){if(qt!==null&&ft.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const ne=E.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Ot=!0);const ae=ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ae[F])?G=ae[F][V]:G=ae[F],bt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?G=ft.get(E).__webglMultisampledFramebuffer:Array.isArray(ae)?G=ae[V]:G=ae,L.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else L.copy(X).multiplyScalar(H).floor(),D.copy(st).multiplyScalar(H).floor(),N=Ut;if(lt.bindFramebuffer(P.FRAMEBUFFER,G)&&Z&&lt.drawBuffers(E,G),lt.viewport(L),lt.scissor(D),lt.setScissorTest(N),bt){const Ht=ft.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ht.__webglTexture,V)}else if(Ot){const Ht=ft.get(E.texture),ne=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,V||0,ne)}S=-1},this.readRenderTargetPixels=function(E,F,V,Z,G,bt,Ot){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){lt.bindFramebuffer(P.FRAMEBUFFER,Xt);try{const Ht=E.texture,ne=Ht.format,ae=Ht.type;if(!gt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Z&&V>=0&&V<=E.height-G&&P.readPixels(F,V,Z,G,Wt.convert(ne),Wt.convert(ae),bt)}finally{const Ht=R!==null?ft.get(R).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,F,V,Z,G,bt,Ot){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){const Ht=E.texture,ne=Ht.format,ae=Ht.type;if(!gt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-Z&&V>=0&&V<=E.height-G){lt.bindFramebuffer(P.FRAMEBUFFER,Xt);const qt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.bufferData(P.PIXEL_PACK_BUFFER,bt.byteLength,P.STREAM_READ),P.readPixels(F,V,Z,G,Wt.convert(ne),Wt.convert(ae),0);const fe=R!==null?ft.get(R).__webglFramebuffer:null;lt.bindFramebuffer(P.FRAMEBUFFER,fe);const _e=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await U0(P,_e,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,bt),P.deleteBuffer(qt),P.deleteSync(_e),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,V=0){E.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const Z=Math.pow(2,-V),G=Math.floor(E.image.width*Z),bt=Math.floor(E.image.height*Z),Ot=F!==null?F.x:0,Xt=F!==null?F.y:0;T.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Ot,Xt,G,bt),lt.unbindTexture()},this.copyTextureToTexture=function(E,F,V=null,Z=null,G=0){E.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1],F=arguments[2],G=arguments[3]||0,V=null);let bt,Ot,Xt,Ht,ne,ae,qt,fe,_e;const Ce=E.isCompressedTexture?E.mipmaps[G]:E.image;V!==null?(bt=V.max.x-V.min.x,Ot=V.max.y-V.min.y,Xt=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,ne=V.min.y,ae=V.isBox3?V.min.z:0):(bt=Ce.width,Ot=Ce.height,Xt=Ce.depth||1,Ht=0,ne=0,ae=0),Z!==null?(qt=Z.x,fe=Z.y,_e=Z.z):(qt=0,fe=0,_e=0);const cn=Wt.convert(F.format),Me=Wt.convert(F.type);let Kt;F.isData3DTexture?(T.setTexture3D(F,0),Kt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Kt=P.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Kt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Sn=P.getParameter(P.UNPACK_ROW_LENGTH),ye=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Cn=P.getParameter(P.UNPACK_SKIP_PIXELS),ii=P.getParameter(P.UNPACK_SKIP_ROWS),dn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ht),P.pixelStorei(P.UNPACK_SKIP_ROWS,ne),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ae);const di=E.isDataArrayTexture||E.isData3DTexture,Re=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Un=ft.get(E),Cs=ft.get(F),zn=ft.get(Un.__renderTarget),wi=ft.get(Cs.__renderTarget);lt.bindFramebuffer(P.READ_FRAMEBUFFER,zn.__webglFramebuffer),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ei=0;Ei<Xt;Ei++)di&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(E).__webglTexture,G,ae+Ei),E.isDepthTexture?(Re&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(F).__webglTexture,G,_e+Ei),P.blitFramebuffer(Ht,ne,bt,Ot,qt,fe,bt,Ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):Re?P.copyTexSubImage3D(Kt,G,qt,fe,_e+Ei,Ht,ne,bt,Ot):P.copyTexSubImage2D(Kt,G,qt,fe,_e+Ei,Ht,ne,bt,Ot);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Re?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Kt,G,qt,fe,_e,bt,Ot,Xt,cn,Me,Ce.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Kt,G,qt,fe,_e,bt,Ot,Xt,cn,Ce.data):P.texSubImage3D(Kt,G,qt,fe,_e,bt,Ot,Xt,cn,Me,Ce):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,qt,fe,bt,Ot,cn,Me,Ce.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,qt,fe,Ce.width,Ce.height,cn,Ce.data):P.texSubImage2D(P.TEXTURE_2D,G,qt,fe,bt,Ot,cn,Me,Ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,Sn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Cn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ii),P.pixelStorei(P.UNPACK_SKIP_IMAGES,dn),G===0&&F.generateMipmaps&&P.generateMipmap(Kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,V=null,Z=null,G=0){return E.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,Z=arguments[1]||null,E=arguments[2],F=arguments[3],G=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,V,Z,G)},this.initRenderTarget=function(E){ft.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),lt.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,lt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}}class q_ extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Y_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=od,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new I;class qo{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=gi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=gi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=gi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=gi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=gi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),i=Pe(i,this.array),s=Pe(s,this.array),a=Pe(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yi extends es{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ba;const ar=new I,wa=new I,Ea=new I,Aa=new Ct,rr=new Ct,ip=new ve,xo=new I,or=new I,_o=new I,mh=new Ct,ql=new Ct,gh=new Ct;class Di extends Ke{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",ba===void 0){ba=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Y_(e,5);ba.setIndex([0,1,2,0,2,3]),ba.setAttribute("position",new qo(i,3,0,!1)),ba.setAttribute("uv",new qo(i,2,3,!1))}this.geometry=ba,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wa.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ea.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wa.multiplyScalar(-Ea.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;Mo(xo.set(-.5,-.5,0),Ea,r,wa,s,a),Mo(or.set(.5,-.5,0),Ea,r,wa,s,a),Mo(_o.set(.5,.5,0),Ea,r,wa,s,a),mh.set(0,0),ql.set(1,0),gh.set(1,1);let o=t.ray.intersectTriangle(xo,or,_o,!1,ar);if(o===null&&(Mo(or.set(-.5,.5,0),Ea,r,wa,s,a),ql.set(0,1),o=t.ray.intersectTriangle(xo,_o,or,!1,ar),o===null))return;const l=t.ray.origin.distanceTo(ar);l<t.near||l>t.far||e.push({distance:l,point:ar.clone(),uv:ri.getInterpolation(ar,xo,or,_o,mh,ql,gh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Mo(n,t,e,i,s,a){Aa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(rr.x=a*Aa.x-s*Aa.y,rr.y=s*Aa.x+a*Aa.y):rr.copy(Aa),n.copy(t),n.x+=rr.x,n.y+=rr.y,n.applyMatrix4(ip)}class Z_ extends yn{constructor(t=null,e=1,i=1,s,a,r,o,l,c=ti,d=ti,u,h){super(null,r,o,l,c,d,s,a,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vh extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ta=new ve,xh=new ve,yo=[],_h=new ia,K_=new ve,lr=new ot,cr=new sa;class Vd extends ot{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,K_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ia),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ta),_h.copy(t.boundingBox).applyMatrix4(Ta),this.boundingBox.union(_h)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new sa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ta),cr.copy(t.boundingSphere).applyMatrix4(Ta),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(i),t.ray.intersectsSphere(cr)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ta),xh.multiplyMatrices(i,Ta),lr.matrixWorld=xh,lr.raycast(t,yo);for(let r=0,o=yo.length;r<o;r++){const l=yo[r];l.instanceId=a,l.object=this,e.push(l)}yo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Z_(new Float32Array(s*this.count),s,this.count,Nd,Ri));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class _r extends es{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Yo=new I,Zo=new I,Mh=new ve,dr=new kd,So=new sa,Yl=new I,yh=new I;class cd extends Ke{constructor(t=new Be,e=new _r){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,a=e.count;s<a;s++)Yo.fromBufferAttribute(e,s-1),Zo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Yo.distanceTo(Zo);t.setAttribute("lineDistance",new Le(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=a,t.ray.intersectsSphere(So)===!1)return;Mh.copy(s).invert(),dr.copy(t.ray).applyMatrix4(Mh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const p=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=d.getX(v),x=d.getX(v+1),M=bo(this,t,dr,l,f,x);M&&e.push(M)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(p),f=bo(this,t,dr,l,v,m);f&&e.push(f)}}else{const p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=p,m=g-1;v<m;v+=c){const f=bo(this,t,dr,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=bo(this,t,dr,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function bo(n,t,e,i,s,a){const r=n.geometry.attributes.position;if(Yo.fromBufferAttribute(r,s),Zo.fromBufferAttribute(r,a),e.distanceSqToSegment(Yo,Zo,Yl,yh)>i)return;Yl.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Yl);if(!(l<t.near||l>t.far))return{distance:l,point:yh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Wd extends es{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sh=new ve,dd=new kd,wo=new sa,Eo=new I;class rl extends Ke{constructor(t=new Be,e=new Wd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(s),wo.radius+=a,t.ray.intersectsSphere(wo)===!1)return;Sh.copy(s).invert(),dd.copy(t.ray).applyMatrix4(Sh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const h=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=h,v=p;g<v;g++){const m=c.getX(g);Eo.fromBufferAttribute(u,m),bh(Eo,m,l,s,t,e,this)}}else{const h=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=h,v=p;g<v;g++)Eo.fromBufferAttribute(u,g),bh(Eo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function bh(n,t,e,i,s,a,r){const o=dd.distanceSqToPoint(n);if(o<e){const l=new I;dd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class qn extends yn{constructor(t,e,i,s,a,r,o,l,c){super(t,e,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(s),e.push(a),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const d=i[s],h=i[s+1]-d,p=(r-d)/h;return(s+p)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=e||(r.isVector2?new Ct:new I);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],a=[],r=[],o=new I,l=new ve;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new I)}a[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let p=1;p<=t;p++){if(a[p]=a[p-1].clone(),r[p]=r[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Mn(s[p-1].dot(s[p]),-1,1));a[p].applyMatrix4(l.makeRotationAxis(o,g))}r[p].crossVectors(s[p],a[p])}if(e===!0){let p=Math.acos(Mn(a[0].dot(a[t]),-1,1));p/=t,s[0].dot(o.crossVectors(a[0],a[t]))>0&&(p=-p);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class $d extends zi{constructor(t=0,e=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){const i=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class j_ extends $d{constructor(t,e,i,s,a,r){super(t,e,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Xd(){let n=0,t=0,e=0,i=0;function s(a,r,o,l){n=a,t=o,e=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,d,u){let h=(r-a)/c-(o-a)/(c+d)+(o-r)/d,p=(o-r)/d-(l-r)/(d+u)+(l-o)/u;h*=d,p*=d,s(r,o,h,p)},calc:function(a){const r=a*a,o=r*a;return n+t*a+e*r+i*o}}}const Ao=new I,Zl=new Xd,Kl=new Xd,jl=new Xd;class J_ extends zi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,a=s.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%a]:(Ao.subVectors(s[0],s[1]).add(s[0]),c=Ao);const u=s[o%a],h=s[(o+1)%a];if(this.closed||o+2<a?d=s[(o+2)%a]:(Ao.subVectors(s[a-1],s[a-2]).add(s[a-1]),d=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Zl.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,v,m),Kl.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,v,m),jl.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Kl.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),jl.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return i.set(Zl.calc(l),Kl.calc(l),jl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wh(n,t,e,i,s){const a=(i-t)*.5,r=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+a+r)*l+(-3*e+3*i-2*a-r)*o+a*n+e}function Q_(n,t){const e=1-n;return e*e*t}function tM(n,t){return 2*(1-n)*n*t}function eM(n,t){return n*n*t}function Mr(n,t,e,i){return Q_(n,t)+tM(n,e)+eM(n,i)}function nM(n,t){const e=1-n;return e*e*e*t}function iM(n,t){const e=1-n;return 3*e*e*n*t}function sM(n,t){return 3*(1-n)*n*n*t}function aM(n,t){return n*n*n*t}function yr(n,t,e,i,s){return nM(n,t)+iM(n,e)+sM(n,i)+aM(n,s)}class sp extends zi{constructor(t=new Ct,e=new Ct,i=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ct){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(yr(t,s.x,a.x,r.x,o.x),yr(t,s.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rM extends zi{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(yr(t,s.x,a.x,r.x,o.x),yr(t,s.y,a.y,r.y,o.y),yr(t,s.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ap extends zi{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oM extends zi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends zi{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Mr(t,s.x,a.x,r.x),Mr(t,s.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lM extends zi{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,a=this.v1,r=this.v2;return i.set(Mr(t,s.x,a.x,r.x),Mr(t,s.y,a.y,r.y),Mr(t,s.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class op extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){const i=e,s=this.points,a=(s.length-1)*t,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(wh(o,l.x,c.x,d.x,u.x),wh(o,l.y,c.y,d.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}}var ud=Object.freeze({__proto__:null,ArcCurve:j_,CatmullRomCurve3:J_,CubicBezierCurve:sp,CubicBezierCurve3:rM,EllipseCurve:$d,LineCurve:ap,LineCurve3:oM,QuadraticBezierCurve:rp,QuadraticBezierCurve3:lM,SplineCurve:op});class cM extends zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new ud[s.type]().fromJSON(s))}return this}}class Eh extends cM{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new ap(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const a=new rp(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,a,r){const o=new sp(this.currentPoint.clone(),new Ct(t,e),new Ct(i,s),new Ct(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new op(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,a,r),this}absarc(t,e,i,s,a,r){return this.absellipse(t,e,i,i,s,a,r),this}ellipse(t,e,i,s,a,r,o,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,a,r,o,l),this}absellipse(t,e,i,s,a,r,o,l){const c=new $d(t,e,i,s,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class js extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new I,d=new Ct;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(o,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jt extends Be{constructor(t=1,e=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const d=[],u=[],h=[],p=[];let g=0;const v=[],m=i/2;let f=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(p,2));function x(){const _=new I,C=new I;let w=0;const A=(e-t)/i;for(let R=0;R<=a;R++){const S=[],y=R/a,L=y*(e-t)+t;for(let D=0;D<=s;D++){const N=D/s,k=N*l+o,W=Math.sin(k),B=Math.cos(k);C.x=L*W,C.y=-y*i+m,C.z=L*B,u.push(C.x,C.y,C.z),_.set(W,A,B).normalize(),h.push(_.x,_.y,_.z),p.push(N,1-y),S.push(g++)}v.push(S)}for(let R=0;R<s;R++)for(let S=0;S<a;S++){const y=v[S][R],L=v[S+1][R],D=v[S+1][R+1],N=v[S][R+1];(t>0||S!==0)&&(d.push(y,L,N),w+=3),(e>0||S!==a-1)&&(d.push(L,D,N),w+=3)}c.addGroup(f,w,0),f+=w}function M(_){const C=g,w=new Ct,A=new I;let R=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),h.push(0,y,0),p.push(.5,.5),g++;const L=g;for(let D=0;D<=s;D++){const k=D/s*l+o,W=Math.cos(k),B=Math.sin(k);A.x=S*B,A.y=m*y,A.z=S*W,u.push(A.x,A.y,A.z),h.push(0,y,0),w.x=W*.5+.5,w.y=B*.5*y+.5,p.push(w.x,w.y),g++}for(let D=0;D<s;D++){const N=C+D,k=L+D;_===!0?d.push(k,k+1,N):d.push(k+1,k,N),R+=3}c.addGroup(f,R,_===!0?1:2),f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qd extends jt{constructor(t=1,e=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new qd(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ol extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const a=[],r=[];o(s),c(i),d(),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(a.slice(),3)),this.setAttribute("uv",new Le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const M=new I,_=new I,C=new I;for(let w=0;w<e.length;w+=3)p(e[w+0],M),p(e[w+1],_),p(e[w+2],C),l(M,_,C,x)}function l(x,M,_,C){const w=C+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const S=x.clone().lerp(_,R/w),y=M.clone().lerp(_,R/w),L=w-R;for(let D=0;D<=L;D++)D===0&&R===w?A[R][D]=S:A[R][D]=S.clone().lerp(y,D/L)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){const y=Math.floor(S/2);S%2===0?(h(A[R][y+1]),h(A[R+1][y]),h(A[R][y])):(h(A[R][y+1]),h(A[R+1][y+1]),h(A[R+1][y]))}}function c(x){const M=new I;for(let _=0;_<a.length;_+=3)M.x=a[_+0],M.y=a[_+1],M.z=a[_+2],M.normalize().multiplyScalar(x),a[_+0]=M.x,a[_+1]=M.y,a[_+2]=M.z}function d(){const x=new I;for(let M=0;M<a.length;M+=3){x.x=a[M+0],x.y=a[M+1],x.z=a[M+2];const _=m(x)/2/Math.PI+.5,C=f(x)/Math.PI+.5;r.push(_,1-C)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const M=r[x+0],_=r[x+2],C=r[x+4],w=Math.max(M,_,C),A=Math.min(M,_,C);w>.9&&A<.1&&(M<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),C<.2&&(r[x+4]+=1))}}function h(x){a.push(x.x,x.y,x.z)}function p(x,M){const _=x*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const x=new I,M=new I,_=new I,C=new I,w=new Ct,A=new Ct,R=new Ct;for(let S=0,y=0;S<a.length;S+=9,y+=6){x.set(a[S+0],a[S+1],a[S+2]),M.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),w.set(r[y+0],r[y+1]),A.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),C.copy(x).add(M).add(_).divideScalar(3);const L=m(C);v(w,y+0,x,L),v(A,y+2,M,L),v(R,y+4,_,L)}}function v(x,M,_,C){C<0&&x.x===1&&(r[M]=x.x-1),_.x===0&&_.z===0&&(r[M]=C/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.vertices,t.indices,t.radius,t.details)}}class Yd extends ol{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Yd(t.radius,t.detail)}}class lp extends Eh{constructor(t){super(t),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new Eh().fromJSON(s))}return this}}const dM={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let a=cp(n,0,s,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c,d,u,h,p;if(i&&(a=mM(n,t,a,e)),n.length>80*e){o=c=n[0],l=d=n[1];for(let g=e;g<s;g+=e)u=n[g],h=n[g+1],u<o&&(o=u),h<l&&(l=h),u>c&&(c=u),h>d&&(d=h);p=Math.max(c-o,d-l),p=p!==0?32767/p:0}return Cr(a,r,e,o,l,p,0),r}};function cp(n,t,e,i,s){let a,r;if(s===AM(n,t,e,i)>0)for(a=t;a<e;a+=i)r=Ah(a,n[a],n[a+1],r);else for(a=e-i;a>=t;a-=i)r=Ah(a,n[a],n[a+1],r);return r&&ll(r,r.next)&&(Pr(r),r=r.next),r}function Js(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ll(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(n,t,e,i,s,a,r){if(!n)return;!r&&a&&MM(n,i,s,a);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,a?hM(n,i,s,a):uM(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Pr(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=fM(Js(n),t,e),Cr(n,t,e,i,s,a,2)):r===2&&pM(n,t,e,i,s,a):Cr(Js(n),t,e,i,s,a,1);break}}}function uM(n){const t=n.prev,e=n,i=n.next;if(Ve(t,e,i)>=0)return!1;const s=t.x,a=e.x,r=i.x,o=t.y,l=e.y,c=i.y,d=s<a?s<r?s:r:a<r?a:r,u=o<l?o<c?o:c:l<c?l:c,h=s>a?s>r?s:r:a>r?a:r,p=o>l?o>c?o:c:l>c?l:c;let g=i.next;for(;g!==t;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=p&&La(s,o,a,l,r,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hM(n,t,e,i){const s=n.prev,a=n,r=n.next;if(Ve(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,d=s.y,u=a.y,h=r.y,p=o<l?o<c?o:c:l<c?l:c,g=d<u?d<h?d:h:u<h?u:h,v=o>l?o>c?o:c:l>c?l:c,m=d>u?d>h?d:h:u>h?u:h,f=hd(p,g,t,e,i),x=hd(v,m,t,e,i);let M=n.prevZ,_=n.nextZ;for(;M&&M.z>=f&&_&&_.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&La(o,d,l,u,c,h,M.x,M.y)&&Ve(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&La(o,d,l,u,c,h,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==r&&La(o,d,l,u,c,h,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==r&&La(o,d,l,u,c,h,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function fM(n,t,e){let i=n;do{const s=i.prev,a=i.next.next;!ll(s,a)&&dp(s,i,i.next,a)&&Rr(s,a)&&Rr(a,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),Pr(i),Pr(i.next),i=n=a),i=i.next}while(i!==n);return Js(i)}function pM(n,t,e,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&bM(r,o)){let l=up(r,o);r=Js(r,r.next),l=Js(l,l.next),Cr(r,t,e,i,s,a,0),Cr(l,t,e,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function mM(n,t,e,i){const s=[];let a,r,o,l,c;for(a=0,r=t.length;a<r;a++)o=t[a]*i,l=a<r-1?t[a+1]*i:n.length,c=cp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(SM(c));for(s.sort(gM),a=0;a<s.length;a++)e=vM(s[a],e);return e}function gM(n,t){return n.x-t.x}function vM(n,t){const e=xM(n,t);if(!e)return t;const i=up(e,n);return Js(i,i.next),Js(e,e.next)}function xM(n,t){let e=t,i=-1/0,s;const a=n.x,r=n.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=a&&h>i&&(i=h,s=e.x<e.next.x?e:e.next,h===a))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let d=1/0,u;e=s;do a>=e.x&&e.x>=l&&a!==e.x&&La(r<c?a:i,r,l,c,r<c?i:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),Rr(e,n)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&_M(s,e)))&&(s=e,d=u)),e=e.next;while(e!==o);return s}function _M(n,t){return Ve(n.prev,n,t.prev)<0&&Ve(t.next,n,n.next)<0}function MM(n,t,e,i){let s=n;do s.z===0&&(s.z=hd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yM(s)}function yM(n){let t,e,i,s,a,r,o,l,c=1;do{for(e=n,n=null,a=null,r=0;e;){for(r++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;e=i}a.nextZ=null,c*=2}while(r>1);return n}function hd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function SM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function La(n,t,e,i,s,a,r,o){return(s-r)*(t-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(s-r)*(i-o)}function bM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wM(n,t)&&(Rr(n,t)&&Rr(t,n)&&EM(n,t)&&(Ve(n.prev,n,t.prev)||Ve(n,t.prev,t))||ll(n,t)&&Ve(n.prev,n,n.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ll(n,t){return n.x===t.x&&n.y===t.y}function dp(n,t,e,i){const s=Co(Ve(n,t,e)),a=Co(Ve(n,t,i)),r=Co(Ve(e,i,n)),o=Co(Ve(e,i,t));return!!(s!==a&&r!==o||s===0&&To(n,e,t)||a===0&&To(n,i,t)||r===0&&To(e,n,i)||o===0&&To(e,t,i))}function To(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Co(n){return n>0?1:n<0?-1:0}function wM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rr(n,t){return Ve(n.prev,n,n.next)<0?Ve(n,t,n.next)>=0&&Ve(n,n.prev,t)>=0:Ve(n,t,n.prev)<0||Ve(n,n.next,t)<0}function EM(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&s<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function up(n,t){const e=new fd(n.i,n.x,n.y),i=new fd(t.i,t.x,t.y),s=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Ah(n,t,e,i){const s=new fd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fd(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function AM(n,t,e,i){let s=0;for(let a=t,r=e-i;a<e;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class Sr{static area(t){const e=t.length;let i=0;for(let s=e-1,a=0;a<e;s=a++)i+=t[s].x*t[a].y-t[a].x*t[s].y;return i*.5}static isClockWise(t){return Sr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],a=[];Th(t),Ch(i,t);let r=t.length;e.forEach(Th);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Ch(i,e[l]);const o=dM.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Th(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ch(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Zd extends Be{constructor(t=new lp([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(a,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:TM;let M,_=!1,C,w,A,R;f&&(M=f.getSpacedPoints(d),_=!0,h=!1,C=f.computeFrenetFrames(d,!1),w=new I,A=new I,R=new I),h||(m=0,p=0,g=0,v=0);const S=o.extractPoints(c);let y=S.shape;const L=S.holes;if(!Sr.isClockWise(y)){y=y.reverse();for(let nt=0,ht=L.length;nt<ht;nt++){const P=L[nt];Sr.isClockWise(P)&&(L[nt]=P.reverse())}}const N=Sr.triangulateShape(y,L),k=y;for(let nt=0,ht=L.length;nt<ht;nt++){const P=L[nt];y=y.concat(P)}function W(nt,ht,P){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ht,P)}const B=y.length,Q=N.length;function H(nt,ht,P){let mt,it,gt;const lt=nt.x-ht.x,Pt=nt.y-ht.y,ft=P.x-nt.x,T=P.y-nt.y,b=lt*lt+Pt*Pt,O=lt*T-Pt*ft;if(Math.abs(O)>Number.EPSILON){const Y=Math.sqrt(b),tt=Math.sqrt(ft*ft+T*T),j=ht.x-Pt/Y,At=ht.y+lt/Y,xt=P.x-T/tt,yt=P.y+ft/tt,Yt=((xt-j)*T-(yt-At)*ft)/(lt*T-Pt*ft);mt=j+lt*Yt-nt.x,it=At+Pt*Yt-nt.y;const pt=mt*mt+it*it;if(pt<=2)return new Ct(mt,it);gt=Math.sqrt(pt/2)}else{let Y=!1;lt>Number.EPSILON?ft>Number.EPSILON&&(Y=!0):lt<-Number.EPSILON?ft<-Number.EPSILON&&(Y=!0):Math.sign(Pt)===Math.sign(T)&&(Y=!0),Y?(mt=-Pt,it=lt,gt=Math.sqrt(b)):(mt=lt,it=Pt,gt=Math.sqrt(b/2))}return new Ct(mt/gt,it/gt)}const at=[];for(let nt=0,ht=k.length,P=ht-1,mt=nt+1;nt<ht;nt++,P++,mt++)P===ht&&(P=0),mt===ht&&(mt=0),at[nt]=H(k[nt],k[P],k[mt]);const vt=[];let X,st=at.concat();for(let nt=0,ht=L.length;nt<ht;nt++){const P=L[nt];X=[];for(let mt=0,it=P.length,gt=it-1,lt=mt+1;mt<it;mt++,gt++,lt++)gt===it&&(gt=0),lt===it&&(lt=0),X[mt]=H(P[mt],P[gt],P[lt]);vt.push(X),st=st.concat(X)}for(let nt=0;nt<m;nt++){const ht=nt/m,P=p*Math.cos(ht*Math.PI/2),mt=g*Math.sin(ht*Math.PI/2)+v;for(let it=0,gt=k.length;it<gt;it++){const lt=W(k[it],at[it],mt);et(lt.x,lt.y,-P)}for(let it=0,gt=L.length;it<gt;it++){const lt=L[it];X=vt[it];for(let Pt=0,ft=lt.length;Pt<ft;Pt++){const T=W(lt[Pt],X[Pt],mt);et(T.x,T.y,-P)}}}const Ut=g+v;for(let nt=0;nt<B;nt++){const ht=h?W(y[nt],st[nt],Ut):y[nt];_?(A.copy(C.normals[0]).multiplyScalar(ht.x),w.copy(C.binormals[0]).multiplyScalar(ht.y),R.copy(M[0]).add(A).add(w),et(R.x,R.y,R.z)):et(ht.x,ht.y,0)}for(let nt=1;nt<=d;nt++)for(let ht=0;ht<B;ht++){const P=h?W(y[ht],st[ht],Ut):y[ht];_?(A.copy(C.normals[nt]).multiplyScalar(P.x),w.copy(C.binormals[nt]).multiplyScalar(P.y),R.copy(M[nt]).add(A).add(w),et(R.x,R.y,R.z)):et(P.x,P.y,u/d*nt)}for(let nt=m-1;nt>=0;nt--){const ht=nt/m,P=p*Math.cos(ht*Math.PI/2),mt=g*Math.sin(ht*Math.PI/2)+v;for(let it=0,gt=k.length;it<gt;it++){const lt=W(k[it],at[it],mt);et(lt.x,lt.y,u+P)}for(let it=0,gt=L.length;it<gt;it++){const lt=L[it];X=vt[it];for(let Pt=0,ft=lt.length;Pt<ft;Pt++){const T=W(lt[Pt],X[Pt],mt);_?et(T.x,T.y+M[d-1].y,M[d-1].x+P):et(T.x,T.y,u+P)}}}q(),$();function q(){const nt=s.length/3;if(h){let ht=0,P=B*ht;for(let mt=0;mt<Q;mt++){const it=N[mt];Mt(it[2]+P,it[1]+P,it[0]+P)}ht=d+m*2,P=B*ht;for(let mt=0;mt<Q;mt++){const it=N[mt];Mt(it[0]+P,it[1]+P,it[2]+P)}}else{for(let ht=0;ht<Q;ht++){const P=N[ht];Mt(P[2],P[1],P[0])}for(let ht=0;ht<Q;ht++){const P=N[ht];Mt(P[0]+B*d,P[1]+B*d,P[2]+B*d)}}i.addGroup(nt,s.length/3-nt,0)}function $(){const nt=s.length/3;let ht=0;dt(k,ht),ht+=k.length;for(let P=0,mt=L.length;P<mt;P++){const it=L[P];dt(it,ht),ht+=it.length}i.addGroup(nt,s.length/3-nt,1)}function dt(nt,ht){let P=nt.length;for(;--P>=0;){const mt=P;let it=P-1;it<0&&(it=nt.length-1);for(let gt=0,lt=d+m*2;gt<lt;gt++){const Pt=B*gt,ft=B*(gt+1),T=ht+mt+Pt,b=ht+it+Pt,O=ht+it+ft,Y=ht+mt+ft;wt(T,b,O,Y)}}}function et(nt,ht,P){l.push(nt),l.push(ht),l.push(P)}function Mt(nt,ht,P){Et(nt),Et(ht),Et(P);const mt=s.length/3,it=x.generateTopUV(i,s,mt-3,mt-2,mt-1);Jt(it[0]),Jt(it[1]),Jt(it[2])}function wt(nt,ht,P,mt){Et(nt),Et(ht),Et(mt),Et(ht),Et(P),Et(mt);const it=s.length/3,gt=x.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);Jt(gt[0]),Jt(gt[1]),Jt(gt[3]),Jt(gt[1]),Jt(gt[2]),Jt(gt[3])}function Et(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function Jt(nt){a.push(nt.x),a.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return CM(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];i.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ud[s.type]().fromJSON(s)),new Zd(i,t.options)}}const TM={generateTopUV:function(n,t,e,i,s){const a=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new Ct(a,r),new Ct(o,l),new Ct(c,d)]},generateSideWallUV:function(n,t,e,i,s,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],u=t[i*3+2],h=t[s*3],p=t[s*3+1],g=t[s*3+2],v=t[a*3],m=t[a*3+1],f=t[a*3+2];return Math.abs(o-d)<Math.abs(r-c)?[new Ct(r,1-l),new Ct(c,1-u),new Ct(h,1-g),new Ct(v,1-f)]:[new Ct(o,1-l),new Ct(d,1-u),new Ct(p,1-g),new Ct(m,1-f)]}};function CM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const a=n[i];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Kd extends ol{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kd(t.radius,t.detail)}}class jd extends Be{constructor(t=.5,e=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let u=t;const h=(e-t)/s,p=new I,g=new Ct;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const f=a+m/i*r;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){const m=v*(i+1);for(let f=0;f<i;f++){const x=f+m,M=x,_=x+i+1,C=x+i+2,w=x+1;o.push(M,_,w),o.push(_,C,w)}}this.setIndex(o),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Nn extends Be{constructor(t=1,e=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],u=new I,h=new I,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const x=[],M=f/i;let _=0;f===0&&r===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const w=C/e;u.x=-t*Math.cos(s+w*a)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(s+w*a)*Math.sin(r+M*o),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(w+_,1-M),x.push(c++)}d.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){const M=d[f][x+1],_=d[f][x],C=d[f+1][x],w=d[f+1][x+1];(f!==0||r>0)&&p.push(M,_,w),(f!==i-1||l<Math.PI)&&p.push(_,C,w)}this.setIndex(p),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hs extends Be{constructor(t=1,e=.4,i=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:a},i=Math.floor(i),s=Math.floor(s);const r=[],o=[],l=[],c=[],d=new I,u=new I,h=new I;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const v=g/s*a,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,x=(s+1)*p+g;r.push(v,m,x),r.push(m,f,x)}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class me extends es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class RM extends es{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Pd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Rh={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class PM{constructor(t,e,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(d){o++,a===!1&&s.onStart!==void 0&&s.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const LM=new PM;class Jd{constructor(t){this.manager=t!==void 0?t:LM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,a){i.load(t,s,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jd.DEFAULT_MATERIAL_NAME="__DEFAULT";class IM extends Jd{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Rh.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=Tr("img");function l(){d(),Rh.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(u){d(),s&&s(u),a.manager.itemError(t),a.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class DM extends Jd{constructor(t){super(t)}load(t,e,i,s){const a=new yn,r=new IM(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,s),a}}class cl extends Ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Jl=new ve,Ph=new I,Lh=new I;class Qd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gd,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class NM extends Qd{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Wa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(i!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=i,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class UM extends cl{constructor(t,e,i=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new NM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ih=new ve,ur=new I,Ql=new I;class zM extends Qd{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),i.position.copy(ur),Ql.copy(i.position),Ql.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),Ih.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih)}}class Vo extends cl{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class FM extends Qd{constructor(){super(new jf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pd extends cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new FM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hp extends cl{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class OM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Dh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Dh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rd);const Dt=Math.PI/180,ze=180/Math.PI;function je(n,t,e){return n<t?t:n>e?e:n}function En(n){return(n%360+360)%360}function Xn(n){return n.getTime()/864e5+24405875e-1}function BM(n){const t=n-2451545,e=t/36525,i=280.46061837+360.98564736629*t+387933e-9*e*e-e*e*e/3871e4;return En(i)}function An(n,t){return En(BM(n)+t)}function We(n,t,e,i){const s=En(e-n)*Dt,a=t*Dt,r=i*Dt,o=Math.sin(a)*Math.sin(r)+Math.cos(a)*Math.cos(r)*Math.cos(s),l=Math.asin(je(o,-1,1))*ze,c=En(Math.atan2(-Math.cos(a)*Math.sin(s),Math.sin(a)*Math.cos(r)-Math.cos(a)*Math.sin(r)*Math.cos(s))*ze);return{altitude:l,azimuth:c}}function fp(n,t,e,i){const s=n*Dt,a=t*Dt,r=i*Dt,o=Math.sin(s)*Math.sin(r)+Math.cos(s)*Math.cos(r)*Math.cos(a),l=Math.asin(je(o,-1,1))*ze,c=Math.atan2(-Math.sin(a)*Math.cos(s),Math.sin(s)*Math.cos(r)-Math.cos(s)*Math.sin(r)*Math.cos(a))*ze;return{ra:En(e-c),dec:l}}const kM=827475795;async function GM(n){const t=await fetch(n);if(!t.ok)throw new Error(`星表加载失败：${t.status} ${t.statusText}`);const e=await t.arrayBuffer();if(e.byteLength<8)throw new Error("星表文件不完整");const i=new DataView(e);if(i.getUint32(0,!0)!==kM)throw new Error("星表格式不正确");const s=i.getUint32(4,!0);if(e.byteLength<8+s*16)throw new Error("星表数据被截断");const a=new Array(s);for(let r=0;r<s;r+=1){const o=8+r*16;a[r]={ra:i.getFloat32(o,!0),dec:i.getFloat32(o+4,!0),mag:i.getFloat32(o+8,!0),bv:i.getFloat32(o+12,!0)}}return a}const Us=[[-.4,[.55,.66,1]],[-.1,[.66,.76,1]],[.3,[.82,.88,1]],[.6,[.96,.96,1]],[.9,[1,.93,.82]],[1.3,[1,.8,.6]],[1.8,[1,.68,.42]],[2.4,[1,.58,.32]]];function HM(n){if(n<=Us[0][0])return[...Us[0][1]];for(let t=1;t<Us.length;t+=1){const[e,i]=Us[t];if(n<=e){const[s,a]=Us[t-1],r=(n-s)/(e-s);return[a[0]+(i[0]-a[0])*r,a[1]+(i[1]-a[1])*r,a[2]+(i[2]-a[2])*r]}}return[...Us[Us.length-1][1]]}function tu(n,t){return n.focalLengthMm/t.focalLengthMm}function VM(n,t){return t.apparentFovDeg/tu(n,t)}function WM(n,t){return n.apertureMm/tu(n,t)}function $M(n){return 2.7+5*Math.log10(Math.max(n,1))}function XM(n){return 116/Math.max(n,1)}function qM(n,t=7){return Math.pow(n/t,2)}function pp(n,t){return{magnification:tu(n,t),trueFovDeg:VM(n,t),exitPupilMm:WM(n,t),limitingMagnitude:$M(n.apertureMm),dawesLimitArcsec:XM(n.apertureMm),lightGrasp:qM(n.apertureMm)}}const le=Math.sin,jn=Math.cos;function YM(n){return((n*ze+180)%360+360)%360-180}function ZM(n){const t=n-2451545,e=t/36525,i=(125.045-.0529921*t)*Dt;return{ra:En(269.9949+.0031*e-3.8787*le(i)),dec:66.5392+.013*e+1.5419*jn(i)}}function ns(n){const t=n-2451545,e=En(280.46+.9856474*t),i=En(357.528+.9856003*t)*Dt,s=(e+1.915*le(i)+.02*le(2*i))*Dt,a=(23.439-4e-7*t)*Dt;return{ra:En(Math.atan2(jn(a)*le(s),jn(s))*ze),dec:Math.asin(le(a)*le(s))*ze}}function Es(n){const t=(n-2451545)/36525,e=En(218.3164477+481267.88123421*t),i=(297.8501921+445267.1114034*t)*Dt,s=(357.5291092+35999.0502909*t)*Dt,a=(134.9633964+477198.8675055*t)*Dt,r=(93.272095+483202.0175233*t)*Dt,o=(e+6.289*le(a)+1.274*le(2*i-a)+.658*le(2*i)+.214*le(2*a)-.186*le(s)-.114*le(2*r)+.059*le(2*i-2*a)+.057*le(2*i-s-a)+.053*le(2*i+a)+.046*le(2*i-s)-.041*le(s-a)-.035*le(i))*Dt,l=(5.128*le(r)+.281*le(a+r)-.278*le(r-a)-.173*le(r-2*i)-.055*le(a-r-2*i)-.046*le(a+r-2*i)+.033*le(r+2*i)+.017*le(2*a+r))*Dt,c=(23.4392911-.0130042*t)*Dt,d=jn(l),u=d*jn(o),h=d*le(o)*jn(c)-le(l)*le(c),p=d*le(o)*le(c)+le(l)*jn(c),g=En(Math.atan2(h,u)*ze),v=Math.asin(p)*ze,m=385000.56+20905*le(a)+3698*le(2*i-a),f=Math.asin(1737.4/m)*ze,x=ns(n),M=(1-Math.cos(br(g,v,x.ra,x.dec)*Dt))/2,_=En(125.04452-1934.136261*t)*Dt,C=1.54242*Dt,w=o-_,A=Math.atan2(le(w)*d*jn(C)-le(l)*le(C),jn(w)*d),R=YM(A-r),S=Math.asin(-le(w)*d*le(C)-le(l)*jn(C))*ze;return{ra:g,dec:v,phase:M,angularRadiusDeg:f,distanceKm:m,eclipticLongitude:En(o*ze),eclipticLatitude:l*ze,librationLon:R,librationLat:S}}function br(n,t,e,i){const s=t*Dt,a=i*Dt,r=(n-e)*Dt,o=le(s)*le(a)+jn(s)*jn(a)*jn(r);return Math.acos(Math.max(-1,Math.min(1,o)))*ze}function KM(n){return n<.03?"新月":n<.47?"娥眉月":n<.53?"弦月":n<.97?"凸月":"满月"}const jM=[{id:"procellarum",name:"风暴洋",en:"Oceanus Procellarum",kind:"mare",lon:-57.4,lat:18.4},{id:"imbrium",name:"雨海",en:"Mare Imbrium",kind:"mare",lon:-15.6,lat:32.8},{id:"serenitatis",name:"澄海",en:"Mare Serenitatis",kind:"mare",lon:17.5,lat:28},{id:"tranquillitatis",name:"静海",en:"Mare Tranquillitatis",kind:"mare",lon:31.4,lat:8.5},{id:"crisium",name:"危海",en:"Mare Crisium",kind:"mare",lon:59.1,lat:17},{id:"fecunditatis",name:"丰富海",en:"Mare Fecunditatis",kind:"mare",lon:51.3,lat:-7.8},{id:"nectaris",name:"酒海",en:"Mare Nectaris",kind:"mare",lon:34.6,lat:-15.2},{id:"nubium",name:"云海",en:"Mare Nubium",kind:"mare",lon:-16.6,lat:-21.3},{id:"humorum",name:"湿海",en:"Mare Humorum",kind:"mare",lon:-38.6,lat:-24.4},{id:"frigoris",name:"冷海",en:"Mare Frigoris",kind:"mare",lon:0,lat:56},{id:"tycho",name:"第谷环形山",en:"Tycho",kind:"crater",lon:-11.2,lat:-43.3},{id:"copernicus",name:"哥白尼环形山",en:"Copernicus",kind:"crater",lon:-20.1,lat:9.6},{id:"plato",name:"柏拉图环形山",en:"Plato",kind:"crater",lon:-9.3,lat:51.6},{id:"aristarchus",name:"阿利斯塔克斯环形山",en:"Aristarchus",kind:"crater",lon:-47.4,lat:23.7},{id:"kepler",name:"开普勒环形山",en:"Kepler",kind:"crater",lon:-38,lat:8.1},{id:"clavius",name:"克拉维乌斯环形山",en:"Clavius",kind:"crater",lon:-14.4,lat:-58.4},{id:"grimaldi",name:"格里马尔迪环形山",en:"Grimaldi",kind:"crater",lon:-68.6,lat:-5.2},{id:"langrenus",name:"朗格勒努斯环形山",en:"Langrenus",kind:"crater",lon:61,lat:-8.9},{id:"ptolemaeus",name:"托勒密环形山",en:"Ptolemaeus",kind:"crater",lon:-1.6,lat:-9.2},{id:"archimedes",name:"阿基米德环形山",en:"Archimedes",kind:"crater",lon:-4,lat:29.7},{id:"eratosthenes",name:"厄拉多塞环形山",en:"Eratosthenes",kind:"crater",lon:-11.3,lat:14.5},{id:"gassendi",name:"伽桑狄环形山",en:"Gassendi",kind:"crater",lon:-39.9,lat:-17.5}];function JM(n,t,e,i){const s=t*Dt,a=i*Dt,r=(e-n)*Dt,o=Math.sin(s)*Math.sin(a)+Math.cos(s)*Math.cos(a)*Math.cos(r);return Math.acos(Math.max(-1,Math.min(1,o)))*ze}function QM(n,t,e=4.5){let i=null,s=e;for(const a of jM){const r=JM(n,t,a.lon,a.lat);r<=s&&(s=r,i=a)}return i}function t2(n,t){const e=`${Math.abs(n).toFixed(1)}°${n>=0?"E":"W"}`,i=`${Math.abs(t).toFixed(1)}°${t>=0?"N":"S"}`;return`${e} ${i}`}const e2={mars:{n:[49.5574,211081e-10],i:[1.8497,-178e-10],w:[286.5016,292961e-10],a:1.523688,e:[.093405,2516e-12],m:[18.6021,.5240207766]},jupiter:{n:[100.4542,276854e-10],i:[1.303,-1557e-10],w:[273.8777,164505e-10],a:5.20256,e:[.048498,4469e-12],m:[19.895,.0830853001]},saturn:{n:[113.6634,23898e-9],i:[2.4886,-1081e-10],w:[339.3939,297661e-10],a:9.55475,e:[.055546,-9499e-12],m:[316.967,.0334442282]}},n2={n:[0,0],i:[0,0],w:[282.9404,470935e-10],a:1,e:[.016709,-1151e-12],m:[356.047,.9856002585]};function Nh(n,t){const e=(n.n[0]+n.n[1]*t)*Dt,i=(n.i[0]+n.i[1]*t)*Dt,s=(n.w[0]+n.w[1]*t)*Dt,a=n.e[0]+n.e[1]*t,r=(n.m[0]+n.m[1]*t)*Dt;let o=r;for(let x=0;x<3;x+=1)o=r+a*Math.sin(o);const l=n.a*(Math.cos(o)-a),c=n.a*Math.sqrt(1-a*a)*Math.sin(o),d=Math.atan2(c,l),u=Math.hypot(l,c),h=d+s,p=Math.cos(h),g=Math.sin(h),v=Math.cos(e),m=Math.sin(e),f=Math.cos(i);return{x:u*(v*p-m*g*f),y:u*(m*p+v*g*f),z:u*(g*Math.sin(i))}}const i2={mars:3396.2,jupiter:71492,saturn:60268},md=1495978707e-1,gd=206264.806;function mp(n,t){const e=t-24515435e-1,i=Nh(e2[n],e),s=Nh(n2,e),a=i.x-s.x,r=i.y-s.y,o=i.z-s.z,l=(23.4393-3563e-10*e)*Dt,c=r*Math.cos(l)-o*Math.sin(l),d=r*Math.sin(l)+o*Math.cos(l);return{x:a,y:c,z:d,d:e}}function aa(n,t){const e=mp(n,t),i=Math.hypot(e.x,e.y,e.z),s=2*i2[n]/(i*md)*gd;return{ra:En(Math.atan2(e.y,e.x)*ze),dec:Math.atan2(e.z,Math.hypot(e.x,e.y))*ze,distanceAu:i,angularDiameterArcsec:s}}function vd(n,t){const{ra:e,dec:i}=aa(n,t);return{ra:e,dec:i}}const s2=[{id:"io",name:"木卫一",l0:106.07719,rate:203.48895579,orbitRadiusKm:421700,radiusKm:1821.6},{id:"europa",name:"木卫二",l0:175.73161,rate:101.374724735,orbitRadiusKm:671034,radiusKm:1560.8},{id:"ganymede",name:"木卫三",l0:120.55883,rate:50.317609207,orbitRadiusKm:1070412,radiusKm:2634.1},{id:"callisto",name:"木卫四",l0:84.44459,rate:21.571071177,orbitRadiusKm:1882709,radiusKm:2410.3}],Uh={ra:268.0566,dec:64.4953};function a2(n,t){const e=n*Dt,i=t*Dt,s=Math.cos(i);return[s*Math.cos(e),s*Math.sin(e),Math.sin(i)]}function zh(n,t){return[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]]}function Fh(n){const t=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/t,n[1]/t,n[2]/t]}function r2(n){const t=mp("jupiter",n),e=Math.hypot(t.x,t.y,t.z),i=a2(Uh.ra,Uh.dec),s=Fh(zh(i,[0,0,1])),a=Fh(zh(i,s));return s2.map(r=>{const o=En(r.l0+r.rate*t.d)*Dt,l=r.orbitRadiusKm/md,c=Math.cos(o),d=Math.sin(o),u=[(c*s[0]+d*a[0])*l,(c*s[1]+d*a[1])*l,(c*s[2]+d*a[2])*l],h=t.x+u[0],p=t.y+u[1],g=t.z+u[2],v=Math.hypot(h,p,g),m=Math.acos(Math.max(-1,Math.min(1,(t.x*h+t.y*p+t.z*g)/(e*v))));return{id:r.id,name:r.name,ra:En(Math.atan2(p,h)*ze),dec:Math.atan2(g,Math.hypot(h,p))*ze,angularDiameterArcsec:2*r.radiusKm/(v*md)*gd,separationArcsec:m*gd,behind:u[0]*t.x+u[1]*t.y+u[2]*t.z>0}})}const Zi={low:{label:"流畅",detail:"1× 分辨率、5 万暗星、3 万银河星点，关闭月面凹凸，适合手机",pixelRatio:1,faintStars:5e4,milkyWayPoints:3e4,moonSegments:[48,32],moonBump:!1},standard:{label:"标准",detail:"1.5× 分辨率、18 万暗星、5.5 万银河星点，保留月面凹凸",pixelRatio:1.5,faintStars:18e4,milkyWayPoints:55e3,moonSegments:[64,48],moonBump:!0},high:{label:"高清",detail:"2× 分辨率、38 万暗星、8.6 万银河星点与完整月面细节",pixelRatio:2,faintStars:38e4,milkyWayPoints:86e3,moonSegments:[96,64],moonBump:!0}},gp="stargazer.quality.v1";function o2(n){try{const t=window.localStorage.getItem(gp);if(t==="low"||t==="standard"||t==="high")return t}catch{}return n}function l2(n){try{window.localStorage.setItem(gp,n)}catch{}}const Ai=100,Oh={ra:192.85948,dec:27.12825},Bh={ra:266.405,dec:-28.936},Vi=[[-.0548755604,.4941094279,-.867666149],[-.8734370902,-.44482963,-.1980763734],[-.4838350155,.7469822445,.4559837762]];function c2(n,t){const e=Math.cos(t),i=e*Math.cos(n),s=e*Math.sin(n),a=Math.sin(t);return[Vi[0][0]*i+Vi[0][1]*s+Vi[0][2]*a,Vi[1][0]*i+Vi[1][1]*s+Vi[1][2]*a,Vi[2][0]*i+Vi[2][1]*s+Vi[2][2]*a]}const d2=[{l:6,b:-1.2,sizeDeg:4.2,color:16740992,strength:.75},{l:17,b:.8,sizeDeg:3.2,color:16747132,strength:.55},{l:15,b:-.7,sizeDeg:3,color:16744308,strength:.6},{l:84,b:-.5,sizeDeg:5.2,color:16740230,strength:.6},{l:78,b:1.6,sizeDeg:4.4,color:16744584,strength:.4},{l:160,b:-8,sizeDeg:4.2,color:16742767,strength:.45},{l:209,b:-19,sizeDeg:13,color:16738928,strength:.42}],u2=`
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute float aSize;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    float t = clamp((uLimitMagnitude - aMag) / 6.5, 0.0, 1.0);
    // 曲线压得比线性平，贴近极限星等的星也能看清，而不是一片黑
    float brightness = pow(t, 0.52);
    // 整片星空作为一个刚体旋转，地平线以下按高度淡出，不再逐帧重算坐标
    // 只取旋转分量，天球整体跟随相机平移后高度角仍然准确
    vec3 skyDir = mat3(modelMatrix) * position;
    float altitude = asin(clamp(normalize(skyDir).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.01, 0.09, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);

    // 天顶的星较稳定，靠近地平线时大气更厚、闪烁更明显
    float lowAlt = 1.0 - smoothstep(0.0, 0.55, altitude);
    float twinkleAmp = 0.025 + 0.14 * lowAlt;
    float twinkle =
      1.0 - twinkleAmp * (0.5 + 0.5 * sin(uTime * 1.3 + position.x * 0.7 + position.y * 1.1 + position.z * 0.9));
    vAlpha = brightness * twinkle * horizonFade;
    vColor = aColor;

    // 暗星保持一个像素左右的锐点，只有真正的亮星才长出光晕和星芒
    float sizeBoost = 1.05 + 2.0 * brightness + 3.2 * pow(brightness, 5.0);
    gl_PointSize = brightness < 0.004 ? 0.0 : sizeBoost * aSize * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,vp=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float distance = length(offset) * 2.0;
    if (distance > 1.0) discard;

    float core = 1.0 - smoothstep(0.0, 0.5, distance);
    float halo = 1.0 - smoothstep(0.0, 1.0, distance);

    // 最亮的几颗星带一点十字星芒，口径越小越像肉眼看到的样子
    float spikeH = exp(-abs(offset.y) * 26.0) * exp(-abs(offset.x) * 4.0);
    float spikeV = exp(-abs(offset.x) * 26.0) * exp(-abs(offset.y) * 4.0);
    float spikes = (spikeH + spikeV) * pow(vAlpha, 2.5) * 0.6;

    // 靠近地平线的星被更厚的大气消光并偏红
    vec3 tinted = mix(vColor, vec3(1.0, 0.62, 0.42), vHorizon * 0.55);
    float alpha = clamp(core + halo * halo * 0.3 + spikes, 0.0, 1.0) * vAlpha * (1.0 - 0.18 * vHorizon);
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(tinted * alpha, alpha);
  }
`;function h2(){const n=document.createElement("canvas");n.width=2,n.height=512;const t=n.getContext("2d");if(t){const i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#04070e"),i.addColorStop(.3,"#070c15"),i.addColorStop(.44,"#0c1421"),i.addColorStop(.492,"#172433"),i.addColorStop(.52,"#181b1e"),i.addColorStop(.62,"#0f1317"),i.addColorStop(.74,"#0a0c10"),i.addColorStop(1,"#050608"),t.fillStyle=i,t.fillRect(0,0,2,512)}const e=new qn(n);return e.colorSpace=De,e}function f2(){const n=document.createElement("canvas");n.width=2,n.height=512;const t=n.getContext("2d");if(t){const i=t.createLinearGradient(0,0,0,512);i.addColorStop(0,"#1f52a8"),i.addColorStop(.22,"#2e6cc0"),i.addColorStop(.38,"#4f8cd6"),i.addColorStop(.47,"#8db4e2"),i.addColorStop(.5,"#d6e6f2"),i.addColorStop(.62,"#c9d8e2"),i.addColorStop(1,"#9aa8b2"),t.fillStyle=i,t.fillRect(0,0,2,512)}const e=new qn(n);return e.colorSpace=De,e}function p2(){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d"),s=new qn(e);if(s.colorSpace=De,s.wrapS=ni,!i)return s;const a=i.createImageData(512,128),r=a.data,o=[[.14,.055,1],[.47,.045,.65],[.79,.075,.85]];for(let l=0;l<128;l+=1){const c=1-(l+.5)/128,d=Math.pow(c,3.4);for(let u=0;u<512;u+=1){const h=u/512;let p=.18;for(const[f,x,M]of o){const _=Math.min(Math.abs(h-f),1-Math.abs(h-f));p+=M*.8*Math.exp(-(_*_)/(2*x*x))}const g=Math.min(1,d*p),v=.45+.55*(.5+.5*Math.sin(h*Math.PI*2+1.1)),m=(l*512+u)*4;r[m]=255*v+110*(1-v),r[m+1]=176*v+205*(1-v),r[m+2]=122*v+150*(1-v),r[m+3]=g*255}}return i.putImageData(a,0,0),s}const m2=[{l:0,b:0,spread:.17,strength:1.45},{l:.42,b:-.04,spread:.13,strength:.75},{l:.85,b:.02,spread:.13,strength:.6},{l:1.25,b:.03,spread:.12,strength:.65},{l:1.95,b:.02,spread:.16,strength:.85},{l:2.6,b:.05,spread:.15,strength:.45},{l:4.85,b:-.02,spread:.14,strength:.5},{l:5.55,b:.02,spread:.15,strength:.55}],g2=[{l:.18,b:.015,spreadL:.3,spreadB:.04,strength:.78},{l:.78,b:-.02,spreadL:.3,spreadB:.035,strength:.62},{l:1.45,b:.015,spreadL:.32,spreadB:.035,strength:.68},{l:2.15,b:.02,spreadL:.3,spreadB:.036,strength:.72},{l:5.6,b:-.015,spreadL:.36,spreadB:.032,strength:.48}];function xp(n){return n>Math.PI?n-Math.PI*2:n<-Math.PI?n+Math.PI*2:n}function eu(n,t){let e=0;for(const i of m2){const s=xp(n-i.l),a=t-i.b;e+=i.strength*Math.exp(-(s*s+a*a)/(2*i.spread*i.spread))}return e}function nu(n,t){let e=1;for(const i of g2){const s=xp(n-i.l)/i.spreadL,a=(t-i.b)/i.spreadB;e*=1-i.strength*Math.exp(-(s*s+a*a)*.5)}return Math.max(0,e)}function v2(){const e=document.createElement("canvas");e.width=1024,e.height=512;const i=e.getContext("2d"),s=new qn(e);if(s.colorSpace=De,s.wrapS=ni,!i)return s;const a=i.createImageData(1024,512),r=a.data;for(let o=0;o<512;o+=1){const l=(.5-(o+.5)/512)*Math.PI;for(let c=0;c<1024;c+=1){const d=c/1024*Math.PI*2,u=Math.max(0,Math.cos(d)),h=Math.pow(u,5),p=.075*Math.sin(d*2+.5)+.03*Math.sin(d*5+1.9),g=.08+.045*u,v=l-p,m=Math.exp(-(v*v)/(2*g*g)),f=Math.exp(-(v*v)/(2*(g*2.7)**2))*.34,x=Math.exp(-(v*v)/(2*.075*.075))*h*1.35,M=eu(d,l),_=.5+.58*Math.min(2.5,M),C=.55+.28*Math.sin(d*4.3+1.1)*Math.sin(d*7.7+2.3)+.17*Math.sin(d*13.1+.4);let w=(m*.6+f+x)*_*(.55+.45*C);w*=.5+.5*u;const A=Math.sin(d*37+l*21+.7)*Math.sin(d*19-l*33+1.9);w*=.9+.1*A,w*=nu(d,l);const R=.032*Math.sin(d*3+.9)+.018*Math.sin(d*8+2.2),S=.035+.055*Math.sin(d*2+2.4);w*=1-.55*Math.exp(-Math.pow((v-R)/.024,2)),w*=1-.28*Math.exp(-Math.pow((v-S)/.04,2));const y=Math.max(0,Math.min(1,w))*.7,L=(o*1024+c)*4;r[L]=198+58*h,r[L+1]=208+32*h,r[L+2]=246-42*h,r[L+3]=y*255}}return i.putImageData(a,0,0),s}function _p(){const t=document.createElement("canvas");t.width=32,t.height=32;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(16,16,0,16,16,16);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.4,"rgba(255, 255, 255, 0.55)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=s,e.fillRect(0,0,32,32)}const i=new qn(t);return i.colorSpace=De,i}function x2(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255, 255, 255, 0.95)"),s.addColorStop(.35,"rgba(255, 255, 255, 0.45)"),s.addColorStop(.7,"rgba(255, 255, 255, 0.12)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}const i=new qn(t);return i.colorSpace=De,i}function _2(n=86e3){const t=new Float32Array(n*3),e=new Float32Array(n*3);let i=8091973;const s=()=>(i=(i*1103515245+12345)%2147483648,i/2147483648);let a=0,r=0;for(;a<n&&r<n*24;){r+=1;const d=s()*Math.PI*2,u=Math.cos(d),h=Math.pow(Math.max(0,u),5),p=.075*Math.sin(d*2+.5)+.03*Math.sin(d*5+1.9),g=.085+.05*Math.max(0,u)+.02*h,v=(s()+s()+s()-1.5)*g,m=p+v,f=.032*Math.sin(d*3+.9)+.018*Math.sin(d*8+2.2);if(Math.abs(m-f)<.026&&s()<.9)continue;const x=.035+.055*Math.sin(d*2+2.4);if(Math.abs(m-x)<.012&&s()<.55||s()>.12+.88*nu(d,m))continue;const M=eu(d,m),_=.16+.5*Math.min(1.4,M)+.35*h;if(s()>_)continue;const C=Math.cos(m),w=96.5,A=a*3;t[A]=C*Math.cos(d)*w,t[A+1]=C*Math.sin(d)*w,t[A+2]=Math.sin(m)*w;const R=Math.max(0,u),S=(.16+.84*Math.pow(s(),1.9))*(.55+.45*Math.min(1,M)),y=s();let L=.84+.16*R,D=.86+.1*R,N=1-.28*R;y<.12?(L=1,D=.86,N=.68):y>.9&&(L=.76,D=.86,N=1),e[A]=L*S,e[A+1]=D*S,e[A+2]=N*S,a+=1}const o=new Be;o.setAttribute("position",new Ge(t,3)),o.setAttribute("color",new Ge(e,3)),o.setDrawRange(0,a),o.userData.written=a;const l=new Wd({size:2,sizeAttenuation:!1,map:_p(),vertexColors:!0,transparent:!0,opacity:.86,depthWrite:!1,blending:$e}),c=new rl(o,l);return c.frustumCulled=!1,c}function M2(){const t=new Float32Array(6600),e=new Float32Array(2200*3);let i=4711933;const s=()=>(i=(i*1103515245+12345)%2147483648,i/2147483648);let a=0,r=0;for(;a<2200&&r<2200*30;){r+=1;const d=s()*Math.PI*2,u=Math.cos(d),h=Math.pow(Math.max(0,u),5),p=.075*Math.sin(d*2+.5)+.03*Math.sin(d*5+1.9),g=.075+.05*Math.max(0,u)+.02*h,v=p+(s()+s()+s()-1.5)*g,m=.032*Math.sin(d*3+.9)+.018*Math.sin(d*8+2.2);if(Math.abs(v-m)<.028||s()>.1+.9*nu(d,v))continue;const f=eu(d,v),x=.12+.58*Math.min(1.5,f)+.55*h;if(s()>x)continue;const M=Math.cos(v),_=96,C=a*3;t[C]=M*Math.cos(d)*_,t[C+1]=M*Math.sin(d)*_,t[C+2]=Math.sin(v)*_;const w=Math.max(0,u),A=(.3+.7*Math.pow(s(),1.5))*(.55+.45*Math.min(1,f)),R=s(),S=R<.1?1:.86+.14*w,y=R<.1?.84:.88+.08*w,L=R<.1?.66:1-.24*w;e[C]=S*A,e[C+1]=y*A,e[C+2]=L*A,a+=1}const o=new Be;o.setAttribute("position",new Ge(t,3)),o.setAttribute("color",new Ge(e,3)),o.setDrawRange(0,a);const l=new Wd({size:3.8,sizeAttenuation:!1,map:_p(),vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:$e}),c=new rl(o,l);return c.frustumCulled=!1,c}const y2=`
  uniform float uPixelRatio;
  uniform float uLimitMagnitude;
  uniform float uTime;

  attribute float aMag;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vHorizon;

  void main() {
    // 贴着极限星等的星刚刚能看见，低于极限越多越亮
    float t = clamp((uLimitMagnitude - aMag) / 2.2, 0.0, 1.0);
    float brightness = pow(t, 0.65);

    vec4 world = modelMatrix * vec4(position, 1.0);
    float altitude = asin(clamp(normalize(world.xyz).y, -1.0, 1.0));
    float horizonFade = smoothstep(-0.04, 0.16, altitude);
    vHorizon = 1.0 - smoothstep(0.0, 0.24, altitude);

    // 暗星闪烁更明显，越靠近地平线抖得越厉害
    float low = 1.0 - smoothstep(0.02, 0.5, altitude);
    float twinkle = 1.0 - (0.06 + 0.12 * low) * (0.5 + 0.5 * sin(uTime * 2.3 + position.x * 0.4 + position.y * 0.7 + position.z * 0.5));

    vAlpha = brightness * horizonFade * 0.9 * twinkle;
    vColor = aColor;
    gl_PointSize = brightness < 0.01 ? 0.0 : (0.95 + 1.9 * brightness) * uPixelRatio;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;function S2(n=38e4){const t=new Float32Array(n*3),e=new Float32Array(n),i=new Float32Array(n*3);let s=57341;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let c=0;c<n;c+=1){const d=Ai-1;let u,h,p;if(a()<.55){const M=a()*Math.PI*2,_=Math.max(0,Math.cos(M)),C=(a()+a()+a()-1.5)*(.085+.09*a()+.06*_);[u,h,p]=c2(M,C)}else{const M=a()*Math.PI*2,_=a()*2-1,C=Math.asin(_),w=Math.cos(C);u=w*Math.cos(M),h=w*Math.sin(M),p=_}t[c*3]=u*d,t[c*3+1]=h*d,t[c*3+2]=p*d,e[c]=11.8+a()*3.6;const g=a();let v=.92,m=.94,f=1;g<.2?(v=.74,m=.83,f=1):g>.82&&(v=1,m=.87,f=.7);const x=.84+a()*.16;i[c*3]=v*x,i[c*3+1]=m*x,i[c*3+2]=f*x}const r=new Be;r.setAttribute("position",new Ge(t,3)),r.setAttribute("aMag",new Ge(e,1)),r.setAttribute("aColor",new Ge(i,3)),r.userData.written=n;const o=new Mi({uniforms:{uPixelRatio:{value:1},uLimitMagnitude:{value:7},uTime:{value:0}},vertexShader:y2,fragmentShader:vp,transparent:!0,depthWrite:!1,blending:$e}),l=new rl(r,o);return l.frustumCulled=!1,l}class b2{group=new ie;quality;geometry=new Be;material;starField=new ie;milkyWay=new ie;milkyWayPoints;milkyWayClouds;milkyWayGlow;emissionSprites=[];faintStars=new ie;faintPoints;faintMaterial;domeMaterial;dayMaterial;glowMaterial;moonlight=0;daylight=0;milkyWayOpacity=.8;e1=new I;e2=new I;e3=new I;eqE1=new I;eqE2=new I;eqE3=new I;basis=new ve;constructor(t,e={}){this.quality=e.quality??"high";const i=t.length,s=new Float32Array(i*3),a=new Float32Array(i),r=new Float32Array(i*3),o=new Float32Array(i);t.forEach((p,g)=>{o[g]=p.mag,a[g]=.92+g*37%17/17*.22;const[v,m,f]=HM(p.bv);r[g*3]=v,r[g*3+1]=m,r[g*3+2]=f;const x=p.ra*Dt,M=p.dec*Dt,_=Math.cos(M);s[g*3]=_*Math.cos(x)*Ai,s[g*3+1]=_*Math.sin(x)*Ai,s[g*3+2]=Math.sin(M)*Ai}),this.geometry.setAttribute("position",new Ge(s,3)),this.geometry.setAttribute("aMag",new Ge(o,1)),this.geometry.setAttribute("aSize",new Ge(a,1)),this.geometry.setAttribute("aColor",new Ge(r,3)),this.material=new Mi({uniforms:{uPixelRatio:{value:1},uLimitMagnitude:{value:6},uTime:{value:0}},vertexShader:u2,fragmentShader:vp,transparent:!0,depthWrite:!1,blending:$e}),this.domeMaterial=new sn({map:h2(),side:an,depthWrite:!1});const l=new ot(new Nn(Ai-1,32,24),this.domeMaterial);l.renderOrder=-100,l.frustumCulled=!1,this.group.add(l),this.dayMaterial=new sn({map:f2(),side:an,transparent:!0,opacity:0,depthWrite:!1});const c=new ot(new Nn(Ai-1.5,32,24),this.dayMaterial);c.renderOrder=-99,c.frustumCulled=!1,this.group.add(c),this.glowMaterial=new sn({map:p2(),side:an,transparent:!0,opacity:.55,depthWrite:!1,blending:$e});const d=new ot(new jt(Ai-3,Ai-3,46,96,1,!0),this.glowMaterial);d.position.y=21,d.renderOrder=-90,d.frustumCulled=!1,this.group.add(d),this.milkyWayGlow=new ot(new Nn(Ai-2,48,32),new sn({map:v2(),transparent:!0,opacity:.6,depthWrite:!1,blending:$e,side:an})),this.milkyWayGlow.frustumCulled=!1,this.milkyWayGlow.renderOrder=-80,this.milkyWayPoints=_2(Zi.high.milkyWayPoints),this.milkyWayPoints.renderOrder=-80,this.milkyWayClouds=M2(),this.milkyWayClouds.renderOrder=-80,this.milkyWay.add(this.milkyWayGlow,this.milkyWayPoints,this.milkyWayClouds),this.group.add(this.milkyWay);const u=x2();for(const p of d2){const g=new yi({map:u,color:p.color,transparent:!0,opacity:0,depthWrite:!1,blending:$e}),v=new Di(g),m=p.l*Dt,f=p.b*Dt,x=95.5;v.position.set(Math.cos(f)*Math.cos(m)*x,Math.cos(f)*Math.sin(m)*x,Math.sin(f)*x),v.scale.setScalar(x*p.sizeDeg*Dt),v.renderOrder=-79,this.milkyWay.add(v),this.emissionSprites.push({sprite:v,strength:p.strength})}this.faintPoints=S2(Zi.high.faintStars),this.faintMaterial=this.faintPoints.material,this.faintStars.add(this.faintPoints),this.group.add(this.faintStars);const h=new rl(this.geometry,this.material);h.frustumCulled=!1,this.starField.add(h),this.group.add(this.starField),this.group.add(w2()),this.setQuality(this.quality)}setQuality(t){this.quality=t;const e=Zi[t],i=Number(this.milkyWayPoints.geometry.userData.written??e.milkyWayPoints),s=Number(this.faintPoints.geometry.userData.written??e.faintStars);this.milkyWayPoints.geometry.setDrawRange(0,Math.min(i,e.milkyWayPoints)),this.faintPoints.geometry.setDrawRange(0,Math.min(s,e.faintStars)),this.setMilkyWayOpacity(this.milkyWayOpacity)}getQuality(){return this.quality}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t,this.faintMaterial.uniforms.uPixelRatio.value=t,this.milkyWayPoints.material.size=2*t,this.milkyWayClouds.material.size=3.8*t}setLimitMagnitude(t){this.material.uniforms.uLimitMagnitude.value=t,this.faintMaterial.uniforms.uLimitMagnitude.value=t,this.faintPoints.visible=t>8.6}setMoonlight(t){this.moonlight=Math.max(0,Math.min(1,t));const e=1+this.moonlight*2.1;this.domeMaterial.color.setRGB(e*.92,e*.96,e),this.syncGlow(),this.setMilkyWayOpacity(this.milkyWayOpacity)}setDaylight(t){this.daylight=Math.max(0,Math.min(1,t)),this.dayMaterial.opacity=this.daylight,this.syncGlow(),this.setMilkyWayOpacity(this.milkyWayOpacity)}syncGlow(){this.glowMaterial.opacity=(.55+this.moonlight*.3)*(1-this.daylight*.85)}setMilkyWayOpacity(t){this.milkyWayOpacity=t;const e=(1-this.moonlight*.78)*(1-this.daylight*.96);this.milkyWayGlow.material.opacity=t*.75*e,this.milkyWayPoints.material.opacity=t*.97*e,this.milkyWayClouds.material.opacity=t*.62*e;const i=Math.max(0,(t-.86)*3.5);for(const s of this.emissionSprites)s.sprite.material.opacity=e*i*s.strength}update(t,e,i){const s=performance.now()*.001;this.material.uniforms.uTime.value=s,this.faintMaterial.uniforms.uTime.value=s;const a=An(t,i),r=We(Oh.ra,Oh.dec,a,e),o=We(Bh.ra,Bh.dec,a,e),l=r.altitude*Dt,c=r.azimuth*Dt;this.e3.set(Math.cos(l)*Math.sin(c),Math.sin(l),-Math.cos(l)*Math.cos(c));const d=o.altitude*Dt,u=o.azimuth*Dt;this.e1.set(Math.cos(d)*Math.sin(u),Math.sin(d),-Math.cos(d)*Math.cos(u)),this.e2.crossVectors(this.e3,this.e1).normalize(),this.basis.makeBasis(this.e1,this.e2,this.e3),this.milkyWay.quaternion.setFromRotationMatrix(this.basis);const h=We(0,0,a,e),p=We(90,0,a,e),g=We(0,90,a,e);this.eqE1.set(Math.cos(h.altitude*Dt)*Math.sin(h.azimuth*Dt),Math.sin(h.altitude*Dt),-Math.cos(h.altitude*Dt)*Math.cos(h.azimuth*Dt)),this.eqE2.set(Math.cos(p.altitude*Dt)*Math.sin(p.azimuth*Dt),Math.sin(p.altitude*Dt),-Math.cos(p.altitude*Dt)*Math.cos(p.azimuth*Dt)),this.eqE3.set(Math.cos(g.altitude*Dt)*Math.sin(g.azimuth*Dt),Math.sin(g.altitude*Dt),-Math.cos(g.altitude*Dt)*Math.cos(g.azimuth*Dt)),this.basis.makeBasis(this.eqE1,this.eqE2,this.eqE3),this.faintStars.quaternion.setFromRotationMatrix(this.basis),this.starField.quaternion.setFromRotationMatrix(this.basis)}}function w2(){const n=new ie,t=new ot(new js(Ai,96),new sn({color:263690}));return t.rotation.x=-Math.PI/2,t.position.y=-1.8,n.add(t),n}const Ia=[{focalLengthMm:25,apparentFovDeg:52},{focalLengthMm:10,apparentFovDeg:52}],E2=6;function Ki(n,t){const e=n*Dt,i=t*Dt,s=Math.cos(e);return[s*Math.sin(i),Math.sin(e),-s*Math.cos(i)]}function iu(n,t,e){const i=Math.hypot(n,t,e)||1,s=Math.asin(je(t/i,-1,1))*ze,a=(Math.atan2(n,-e)*ze%360+360)%360;return{altitude:s,azimuth:a}}function A2(n,t){const e=n*Dt,i=t*Dt,s=Math.cos(i);return[-Math.sin(e)*s,Math.sin(i),-Math.cos(e)*s]}function Gr(n,t,e){const i=Math.hypot(n,t,e)||1;return{yaw:Math.atan2(-n,-e)*ze,pitch:Math.asin(je(t/i,-1,1))*ze}}function su(n,t){const e=n[0]*t[0]+n[1]*t[1]+n[2]*t[2];return Math.acos(je(e,-1,1))*ze}class Mp{aimYaw=0;aimPitch=35;pointing(){return A2(this.aimYaw,this.aimPitch)}slew(t,e){this.aimYaw+=t,this.aimPitch=je(this.aimPitch+e,-8,89.5)}}const tn=100;function Ja(n,t){const e=document.createElement("canvas");e.width=n,e.height=n;const i=e.getContext("2d");i&&t(i,n);const s=new qn(e);return s.colorSpace=De,s}function T2(n=1024){return Ja(n,(t,e)=>{const i=t.createLinearGradient(0,0,e,e);i.addColorStop(0,"#cfcabd"),i.addColorStop(.5,"#b8b3a6"),i.addColorStop(1,"#a29d92"),t.fillStyle=i,t.fillRect(0,0,e,e),t.fillStyle="rgba(92, 96, 104, 0.55)";const s=[[.3,.3,.16,.1],[.46,.24,.12,.08],[.6,.36,.1,.09],[.22,.5,.13,.08],[.68,.22,.08,.06]];for(const[o,l,c,d]of s)t.beginPath(),t.ellipse(o*e,l*e,c*e,d*e,0,0,Math.PI*2),t.fill();let a=20231;const r=()=>(a=(a*1103515245+12345)%2147483648,a/2147483648);for(let o=0;o<220;o+=1){const l=r()*e,c=r()*e,d=2+r()*r()*26;t.beginPath(),t.arc(l,c,d,0,Math.PI*2),t.fillStyle=`rgba(72, 76, 84, ${.12+r()*.2})`,t.fill(),t.beginPath(),t.arc(l-d*.12,c-d*.12,d*.82,0,Math.PI*2),t.strokeStyle=`rgba(226, 222, 210, ${.1+r()*.22})`,t.lineWidth=Math.max(1,d*.16),t.stroke()}})}function C2(){return Ja(256,(n,t)=>{const e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(200, 214, 255, 0.5)"),e.addColorStop(.35,"rgba(150, 175, 235, 0.16)"),e.addColorStop(1,"rgba(90, 120, 190, 0)"),n.fillStyle=e,n.fillRect(0,0,t,t)})}class R2{group=new ie;mesh;material;glow;sunlight=new pd(16774885,1.8);daylight=0;quality;colorLevel=null;bumpLoaded=!1;bumpLoading=!1;bumpTexture=null;loader=new DM;constructor(t={}){this.quality=t.quality??"high";const e=Zi[this.quality];this.material=new RM({map:T2(e.moonSegments[0]>=64?1024:512),transparent:!0}),this.mesh=new ot(new Nn(1,e.moonSegments[0],e.moonSegments[1]),this.material),this.mesh.layers.set(1),this.group.add(this.mesh),this.loadColorTexture(),e.moonBump&&this.ensureBump(),this.glow=new Di(new yi({map:C2(),transparent:!0,depthWrite:!1,blending:$e})),this.group.add(this.glow),this.group.add(this.sunlight),this.sunlight.layers.set(1),this.group.add(this.sunlight.target)}loadColorTexture(){const t=this.quality==="low"?"low":"high";this.colorLevel!==t&&(this.colorLevel=t,this.loader.load(t==="low"?"./data/moon_color_1k.webp":"./data/moon_color_2k.webp",e=>{if(this.colorLevel!==t){e.dispose();return}e.colorSpace=De,e.anisotropy=t==="low"?2:8,e.wrapS=ni,this.material.map=e,this.material.needsUpdate=!0},void 0,()=>{}))}ensureBump(){this.bumpLoaded||this.bumpLoading||(this.bumpLoading=!0,this.loader.load("./data/moon_height.png",t=>{this.bumpLoading=!1,this.bumpLoaded=!0,this.bumpTexture=t,t.anisotropy=this.quality==="low"?1:8,t.wrapS=ni,this.quality!=="low"&&(this.material.bumpMap=t,this.material.bumpScale=.035,this.material.needsUpdate=!0)},void 0,()=>{this.bumpLoading=!1}))}setQuality(t){if(t===this.quality)return;this.quality=t;const e=Zi[t],i=this.mesh.geometry,[s,a]=e.moonSegments;(i.parameters.widthSegments!==s||i.parameters.heightSegments!==a)&&(i.dispose(),this.mesh.geometry=new Nn(1,s,a)),this.loadColorTexture(),e.moonBump?(this.ensureBump(),this.bumpLoaded&&this.bumpTexture&&(this.bumpTexture.anisotropy=8,this.material.bumpMap=this.bumpTexture,this.material.bumpScale=.035,this.material.needsUpdate=!0)):(this.material.bumpMap=null,this.material.needsUpdate=!0)}setDaylight(t){this.daylight=Math.max(0,Math.min(1,t)),this.mesh.material.opacity=1-this.daylight*.85,this.glow.material.opacity=Math.max(0,1-this.daylight*1.2)}update(t,e,i){const s=An(t,i),a=Es(t),r=We(a.ra,a.dec,s,e),[o,l,c]=Ki(r.altitude,r.azimuth),d=tn*Math.tan(a.angularRadiusDeg*Dt);this.mesh.position.set(o*tn,l*tn,c*tn),this.mesh.scale.setScalar(d),this.glow.position.copy(this.mesh.position),this.glow.scale.setScalar(d*7),this.group.visible=r.altitude>-2;const u=new I(-o,-l,-c).normalize(),h=ZM(t),p=We(h.ra,h.dec,s,e),[g,v,m]=Ki(p.altitude,p.azimuth),f=new I(g,v,m),x=f.clone().sub(u.clone().multiplyScalar(f.dot(u)));x.lengthSq()<1e-8&&x.set(0,1,0),x.normalize();const M=a.librationLon*Dt,_=a.librationLat*Dt,C=Math.sin(_),w=Math.cos(_),A=u.clone().multiplyScalar(w).sub(x.clone().multiplyScalar(C)),R=u.clone().multiplyScalar(C).add(x.clone().multiplyScalar(w)),S=new I().crossVectors(A,R),y=new I(Math.cos(M),0,-Math.sin(M)),L=new I(0,1,0),D=new I().crossVectors(y,L),N=new ve().makeBasis(y,L,D),k=new ve().makeBasis(A,R,S),W=new ve().multiplyMatrices(k,N.clone().transpose());this.mesh.quaternion.setFromRotationMatrix(W);const B=ns(t),Q=We(B.ra,B.dec,s,e),[H,at,vt]=Ki(Q.altitude,Q.azimuth);this.sunlight.position.set(H*tn*1.6,at*tn*1.6,vt*tn*1.6),this.sunlight.target.position.set(0,0,0)}selenographicCoordinates(t){const e=new I(t[0],t[1],t[2]).normalize(),i=this.mesh.position,s=this.mesh.scale.x,a=i.dot(e),r=i.lengthSq()-s*s,o=a*a-r;if(o<0)return null;const l=a-Math.sqrt(o);if(l<=0)return null;const d=e.multiplyScalar(l).sub(i).applyQuaternion(this.mesh.quaternion.clone().invert()).normalize(),u=Math.asin(Math.max(-1,Math.min(1,d.y)))*ze;return{lon:Math.atan2(-d.z,d.x)*ze,lat:u}}}const P2={galaxy:"#b9c0cf",nebula:"#c9a4ab",cluster:"#c6cfdd",planetary:"#a8c8c0"};function kh(n,t,e){return Ja(128,(i,s)=>{const a=P2[n]??"#dfe6f5",r=s/2,o=(d,u,h,p)=>{const g=i.createRadialGradient(d,u,0,d,u,h);g.addColorStop(0,`rgba(226, 230, 238, ${p})`),g.addColorStop(.4,`rgba(190, 198, 214, ${p*.42})`),g.addColorStop(1,"rgba(150, 160, 190, 0)"),i.fillStyle=g,i.beginPath(),i.arc(d,u,h,0,Math.PI*2),i.fill()};if(!e){if(n==="galaxy")i.save(),i.translate(r,r),i.rotate(-.45),i.scale(1,.55),o(0,0,r*.92,.4),i.restore(),o(r,r,r*.16,.3);else if(n==="nebula")o(r*.8,r*.92,s*.3,.32),o(r*1.18,r*.84,s*.24,.24);else if(n==="planetary")o(r,r,s*.3,.34);else{o(r,r,s*.34,.28);for(let d=0;d<16;d+=1)i.fillStyle="rgba(220, 226, 240, 0.35)",i.beginPath(),i.arc(r+(Math.random()-.5)*s*.4,r+(Math.random()-.5)*s*.4,.9,0,Math.PI*2),i.fill()}return}let l=t;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);if(n==="galaxy"){i.save(),i.translate(r,r),i.rotate(-.5);const d=i.createRadialGradient(0,0,0,0,0,r);d.addColorStop(0,"rgba(226, 230, 238, 0.6)"),d.addColorStop(.25,"rgba(190, 198, 214, 0.3)"),d.addColorStop(.6,"rgba(160, 172, 200, 0.1)"),d.addColorStop(1,"rgba(140, 155, 190, 0)"),i.fillStyle=d,i.scale(1,.5),i.beginPath(),i.arc(0,0,r,0,Math.PI*2),i.fill(),i.restore()}else if(n==="cluster"){for(let d=0;d<90;d+=1){const u=c()*Math.PI*2,h=Math.pow(c(),.7)*r*.92,p=r+Math.cos(u)*h,g=r+Math.sin(u)*h,v=.6+c()*1.6;i.fillStyle=a,i.globalAlpha=.2+c()*.45,i.beginPath(),i.arc(p,g,v,0,Math.PI*2),i.fill()}i.globalAlpha=1}else if(n==="planetary")i.strokeStyle=a,i.globalAlpha=.55,i.lineWidth=s*.12,i.beginPath(),i.arc(r,r,r*.55,0,Math.PI*2),i.stroke(),i.globalAlpha=.18,i.fillStyle=a,i.beginPath(),i.arc(r,r,r*.42,0,Math.PI*2),i.fill(),i.globalAlpha=1;else{for(let d=0;d<7;d+=1){const u=r+(c()-.5)*s*.5,h=r+(c()-.5)*s*.5,p=s*(.12+c()*.22),g=i.createRadialGradient(u,h,0,u,h,p);g.addColorStop(0,"rgba(228, 196, 200, 0.3)"),g.addColorStop(.4,"rgba(196, 148, 158, 0.14)"),g.addColorStop(1,"rgba(150, 110, 130, 0)"),i.fillStyle=g,i.fillRect(0,0,s,s)}for(let d=0;d<5;d+=1)i.fillStyle="rgba(255, 255, 255, 0.85)",i.beginPath(),i.arc(r+(c()-.5)*s*.4,r+(c()-.5)*s*.4,1.4,0,Math.PI*2),i.fill()}})}function L2(){return Ja(256,(n,t)=>{const e=t/2,i=n.createRadialGradient(e,e,0,e,e,e);i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.1,"rgba(255, 252, 236, 1)"),i.addColorStop(.16,"rgba(255, 238, 190, 0.85)"),i.addColorStop(.32,"rgba(255, 208, 130, 0.28)"),i.addColorStop(.6,"rgba(255, 186, 105, 0.1)"),i.addColorStop(1,"rgba(255, 170, 90, 0)"),n.fillStyle=i,n.fillRect(0,0,t,t)})}class I2{group=new ie;material;sprite;constructor(){this.material=new yi({map:L2(),transparent:!0,opacity:0,depthWrite:!1,blending:$e}),this.sprite=new Di(this.material),this.sprite.scale.setScalar(9),this.group.add(this.sprite),this.group.visible=!1}update(t,e,i){const s=An(t,i),a=ns(t),r=We(a.ra,a.dec,s,e),[o,l,c]=Ki(r.altitude,r.azimuth),d=tn-3;this.sprite.position.set(o*d,l*d,c*d);const u=Math.max(0,Math.min(1,(r.altitude+5)/6));this.material.opacity=u,this.group.visible=u>.01;const h=Math.max(0,Math.min(1,1-r.altitude/20));this.material.color.setRGB(1,.95-h*.35,.82-h*.55)}}function D2(n){const t=Math.max(1,Math.PI*Math.pow(n.sizeArcmin*60/2,2));return n.magnitude+2.5*Math.log10(t)}class N2{group=new ie;sprites=[];constructor(t){t.filter(e=>e.kind==="galaxy"||e.kind==="nebula"||e.kind==="cluster"||e.kind==="planetary").forEach((e,i)=>{const s=e.sizeArcmin/60,a=Math.max(.35,tn*Math.tan(s*Dt)),r=new Di(new yi({map:kh(e.kind,1013+i*37,!1),transparent:!0,opacity:0,depthWrite:!1,blending:$e}));r.scale.setScalar(a*1.2),r.visible=!1;const o=new Di(new yi({map:kh(e.kind,1013+i*37,!0),transparent:!0,opacity:0,depthWrite:!1,blending:$e}));o.scale.setScalar(a),o.visible=!1,this.group.add(r,o),this.sprites.push({target:e,blur:r,sharp:o,brightness:D2(e)})})}setVisible(t){this.group.visible=t}setContrast(t){const e=Math.max(0,Math.min(1,(t.apertureMm-55)/170));for(const i of this.sprites){const s=23.4+2.5*Math.log10(Math.max(t.apertureMm,40)/80)-t.skyBrightness*2.1-t.daylight*12,r=.1+.82*Math.max(0,Math.min(1,(s-i.brightness)/2.2));i.blur.material.opacity=r*(1-.5*e),i.sharp.material.opacity=r*(.12+.88*e)}}update(t,e,i){const s=An(t,i);for(const{target:a,blur:r,sharp:o}of this.sprites){const l=We(a.ra,a.dec,s,e),[c,d,u]=Ki(l.altitude,l.azimuth),h=this.group.visible&&l.altitude>0;r.position.set(c*tn,d*tn,u*tn),o.position.copy(r.position),r.visible=h,o.visible=h}}}const U2=new Set(["mars","jupiter","saturn"]);function z2(n){return Ja(512,(t,e)=>{const i=e/2,s=(a,r,o,l)=>{const c=t.createRadialGradient(i-a*.32,i-a*.32,a*.08,i,i,a);c.addColorStop(0,r),c.addColorStop(.6,o),c.addColorStop(1,l),t.fillStyle=c,t.beginPath(),t.arc(i,i,a,0,Math.PI*2),t.fill()};if(n==="saturn"){t.save(),t.translate(i,i),t.rotate(-.16),t.scale(1,.3),t.strokeStyle="rgba(214, 198, 158, 0.88)",t.lineWidth=e*.075,t.beginPath(),t.arc(0,0,e*.46,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(110, 96, 70, 0.55)",t.lineWidth=e*.018,t.beginPath(),t.arc(0,0,e*.39,0,Math.PI*2),t.stroke(),t.restore(),s(e*.26,"#f2e7c6","#d9c79a","#8e7a52"),t.save(),t.beginPath(),t.arc(i,i,e*.26,0,Math.PI*2),t.clip(),t.fillStyle="rgba(160, 138, 96, 0.22)";for(let a=0;a<6;a+=1)t.beginPath(),t.ellipse(i,i+(a-2.5)*e*.055,e*.3,e*.022,0,0,Math.PI*2),t.fill();t.restore();return}if(n==="jupiter"){s(e*.3,"#f5ecd2","#dcc9a1","#8b7854"),t.save(),t.beginPath(),t.arc(i,i,e*.3,0,Math.PI*2),t.clip();const a=[[-.2,.07,"rgba(150, 118, 80, 0.3)"],[-.05,.055,"rgba(176, 146, 108, 0.28)"],[.09,.06,"rgba(140, 108, 74, 0.3)"],[.22,.05,"rgba(166, 138, 100, 0.24)"]];for(const[r,o,l]of a)t.fillStyle=l,t.beginPath(),t.ellipse(i,i+r*e,e*.32,o*e,0,0,Math.PI*2),t.fill();t.fillStyle="rgba(184, 96, 62, 0.75)",t.beginPath(),t.ellipse(i+e*.1,i+e*.11,e*.055,e*.032,.1,0,Math.PI*2),t.fill(),t.restore();return}s(e*.32,"#e08a5a","#c05a32","#7d301c"),t.save(),t.beginPath(),t.arc(i,i,e*.32,0,Math.PI*2),t.clip(),t.fillStyle="rgba(78, 44, 34, 0.35)";for(const[a,r,o,l,c]of[[-.12,-.04,.16,.06,.3],[.1,.1,.12,.05,-.4],[-.04,.19,.09,.035,.1]])t.beginPath(),t.ellipse(i+a*e,i+r*e,o*e,l*e,c,0,Math.PI*2),t.fill();t.fillStyle="rgba(246, 240, 226, 0.9)",t.beginPath(),t.ellipse(i,i-e*.29,e*.1,e*.035,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(i,i+e*.31,e*.08,e*.028,0,0,Math.PI*2),t.fill(),t.restore()})}function F2(){return Ja(32,(n,t)=>{const e=n.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);e.addColorStop(0,"rgba(255, 255, 255, 1)"),e.addColorStop(.35,"rgba(220, 228, 245, 0.7)"),e.addColorStop(1,"rgba(180, 200, 235, 0)"),n.fillStyle=e,n.fillRect(0,0,t,t)})}const O2={mars:.64,jupiter:.6,saturn:.52};class B2{group=new ie;bodies=[];constructor(t){const e=F2();for(const i of t){if(i.kind!=="planet"||!U2.has(i.id))continue;const s=new Di(new yi({map:z2(i.id),transparent:!0,depthWrite:!1}));s.visible=!1,this.group.add(s);const a=[];if(i.id==="jupiter")for(let r=0;r<4;r+=1){const o=new Di(new yi({map:e,transparent:!0,depthWrite:!1,blending:$e}));o.visible=!1,o.renderOrder=3,this.group.add(o),a.push(o)}this.bodies.push({id:i.id,sprite:s,moons:a})}}update(t,e,i,s,a){const r=An(t,i),o=Math.max(0,Math.min(1,1-a*1.2)),l=r2(t);for(const c of this.bodies){const d=aa(c.id,t),u=We(d.ra,d.dec,r,e),[h,p,g]=Ki(u.altitude,u.azimuth),v=this.group.visible&&u.altitude>-1,m=O2[c.id]??1,f=Math.max(.01,tn*Math.tan(d.angularDiameterArcsec/3600*Dt)/m),x=Math.max(f,s/m);c.sprite.position.set(h*tn,p*tn,g*tn),c.sprite.scale.setScalar(x),c.sprite.material.opacity=o,c.sprite.visible=v;for(let M=0;M<c.moons.length;M+=1){const _=c.moons[M],C=l[M];if(!C){_.visible=!1;continue}const w=We(C.ra,C.dec,r,e),[A,R,S]=Ki(w.altitude,w.azimuth);_.position.set(A*tn,R*tn,S*tn);const y=tn*Math.tan(C.angularDiameterArcsec/3600*Dt),L=f*m;_.scale.setScalar(Math.max(y,L*.1)),_.material.opacity=o;const D=C.behind&&C.separationArcsec<d.angularDiameterArcsec*.5;_.visible=v&&s===0&&w.altitude>-1&&!D}}}}function k2(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255, 250, 235, 1)"),s.addColorStop(.25,"rgba(255, 226, 170, 0.85)"),s.addColorStop(.55,"rgba(255, 170, 90, 0.32)"),s.addColorStop(1,"rgba(255, 140, 60, 0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}const i=new qn(t);return i.colorSpace=De,i}class G2{group=new ie;streaks=[];frozen=[];frozenMaterial=new _r({color:14083327,transparent:!0,opacity:.38,depthWrite:!1,blending:$e});frozenFireballMaterial=new _r({color:16769707,transparent:!0,opacity:.7,depthWrite:!1,blending:$e});glowTexture=k2();recording=!1;activity=1;constructor(t=2){for(let e=0;e<t;e+=1){const i=new Be;i.setAttribute("position",new Ge(new Float32Array(6),3));const s=new _r({color:14477567,transparent:!0,opacity:0,depthWrite:!1,blending:$e}),a=new cd(i,s);a.frustumCulled=!1,this.group.add(a);const r=new yi({map:this.glowTexture,transparent:!0,opacity:0,depthWrite:!1,blending:$e}),o=new Di(r);o.visible=!1,o.scale.setScalar(2.6),this.group.add(o);const l={geometry:i,material:s,glow:o,glowMaterial:r,origin:new I,direction:new I,length:1,age:0,duration:.6,cooldown:12+e*14,fireball:!1};this.streaks.push(l)}}update(t){for(const e of this.streaks){if(e.material.opacity<=0){e.cooldown-=t*this.activity,e.cooldown<=0&&this.launch(e);continue}e.age+=t;const i=e.age/e.duration;if(i>=1){this.recording&&this.freeze(e),e.material.opacity=0,e.glowMaterial.opacity=0,e.glow.visible=!1,e.cooldown=26+Math.random()*30;continue}const s=Math.min(1,i*2.4),r=Math.max(0,i*2.4-1)*e.length,o=s*e.length,l=e.geometry.getAttribute("position");l.setXYZ(0,e.origin.x+e.direction.x*r,e.origin.y+e.direction.y*r,e.origin.z+e.direction.z*r),l.setXYZ(1,e.origin.x+e.direction.x*o,e.origin.y+e.direction.y*o,e.origin.z+e.direction.z*o),l.needsUpdate=!0;const c=Math.sin(Math.PI*i);e.material.opacity=c*(e.fireball?1:.85),e.fireball&&(e.glow.visible=!0,e.glow.position.set(e.origin.x+e.direction.x*o,e.origin.y+e.direction.y*o,e.origin.z+e.direction.z*o),e.glowMaterial.opacity=c,e.glow.scale.setScalar(2.2+1.6*c))}}get trailCount(){return this.frozen.length}get fireballCount(){return this.frozen.filter(t=>t.fireball).length}setActivity(t){this.activity=Math.max(.2,Math.min(12,t))}startRecording(){this.recording=!0}stopRecording(){this.recording=!1}clearTrails(){for(const t of this.frozen)this.group.remove(t.line),t.line.geometry.dispose();this.frozen.length=0}freeze(t){const e=t.geometry.getAttribute("position"),i=new Be;i.setAttribute("position",e.clone());const s=new cd(i,t.fireball?this.frozenFireballMaterial:this.frozenMaterial);if(s.frustumCulled=!1,this.group.add(s),this.frozen.push({line:s,fireball:t.fireball}),this.frozen.length>26){const a=this.frozen.shift();a&&(this.group.remove(a.line),a.line.geometry.dispose())}}launch(t){const e=Math.random()*Math.PI*2,i=(25+Math.random()*55)*(Math.PI/180),s=96,a=Math.cos(i);t.origin.set(a*Math.sin(e)*s,Math.sin(i)*s,-a*Math.cos(e)*s);const r=new I().randomDirection();t.direction.crossVectors(t.origin,r).normalize(),t.fireball=Math.random()<.09,t.fireball?(t.length=30+Math.random()*26,t.age=0,t.duration=1+Math.random()*.6,t.material.color.setHex(16771522),t.material.opacity=1e-4,t.glow.visible=!0,t.glowMaterial.opacity=1e-4,t.glow.position.copy(t.origin)):(t.length=10+Math.random()*24,t.age=0,t.duration=.45+Math.random()*.5,t.material.color.setHex(14477567),t.material.opacity=1e-4,t.glow.visible=!1,t.glowMaterial.opacity=0)}}const H2=`
  varying vec3 vDirection;

  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,V2=`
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
`;class W2{group=new ie;material;enabled=!1;storm=1;constructor(){this.material=new Mi({vertexShader:H2,fragmentShader:V2,uniforms:{uTime:{value:0},uIntensity:{value:0}},side:an,transparent:!0,depthWrite:!1,blending:$e});const t=new ot(new Nn(87,96,48),this.material);t.frustumCulled=!1,t.renderOrder=-60,this.group.add(t),this.group.visible=!1}setEnabled(t){this.enabled=t,t||(this.group.visible=!1)}setStorm(t){this.storm=Math.max(.5,Math.min(2.2,t))}update(t,e){if(!this.enabled){this.group.visible=!1;return}const i=Math.max(0,1-e*1.15),s=.72+.28*Math.sin(t*.09),a=Math.min(1,i*s*this.storm);this.material.uniforms.uIntensity.value=a,this.material.uniforms.uTime.value=t,this.group.visible=a>.02}}const Gh=95;function $2(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d");if(e){const s=e.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.28,"rgba(235, 242, 255, 0.85)"),s.addColorStop(.6,"rgba(170, 200, 255, 0.25)"),s.addColorStop(1,"rgba(140, 180, 255, 0)"),e.fillStyle=s,e.fillRect(0,0,64,64)}const i=new qn(t);return i.colorSpace=De,i}function tc(n,t){const e=Ln.degToRad(n),i=Ln.degToRad(t),s=Math.cos(e);return new I(s*Math.sin(i),Math.sin(e),-s*Math.cos(i))}class X2{group=new ie;sprite;material;active=!1;elapsed=0;duration=80;from=new I;to=new I;current=new I;predictedPass=null;constructor(){this.material=new yi({map:$2(),transparent:!0,opacity:0,depthWrite:!1,blending:$e}),this.sprite=new Di(this.material),this.sprite.scale.setScalar(.5),this.sprite.visible=!1,this.group.add(this.sprite)}get isActive(){return this.active}startIssPass(t){this.predictedPass=t,this.active=!0,this.elapsed=0,this.sprite.visible=!0}startPass(t="人造卫星"){this.predictedPass=null;const e=Math.random()*360,i=90+Math.random()*80,s=e+i;return this.from.copy(tc(8+Math.random()*10,e)),this.to.copy(tc(8+Math.random()*10,s)),this.elapsed=0,this.duration=65+Math.random()*35,this.active=!0,this.sprite.visible=!0,t}update(t,e){if(!this.active)return;const i=Math.max(0,1-e*1.25);if(this.predictedPass){const o=this.predictedPass,l=Date.now();if(l>=o.end){this.active=!1,this.predictedPass=null,this.sprite.visible=!1;return}let c=0;for(;c<o.samples.length-1&&o.samples[c+1].time<l;)c+=1;const d=o.samples[c],u=o.samples[Math.min(c+1,o.samples.length-1)],h=u.time>d.time?Math.min(1,Math.max(0,(l-d.time)/(u.time-d.time))):0,p=d.altitude+(u.altitude-d.altitude)*h;let g=u.azimuth-d.azimuth;g>180&&(g-=360),g<-180&&(g+=360);const v=d.azimuth+g*h,m=tc(p,v);this.sprite.position.copy(m.multiplyScalar(Gh));const f=(l-o.start)/Math.max(1,o.end-o.start),x=Math.min(1,f*6,(1-f)*6);this.material.opacity=Math.min(1,i*x*1.15),this.sprite.visible=this.material.opacity>.015;return}this.elapsed+=t;const s=Math.min(1,this.elapsed/this.duration);this.current.copy(this.from).lerp(this.to,s).normalize();const a=this.current.clone().multiplyScalar(Gh);this.sprite.position.copy(a);const r=Math.sin(Math.PI*s);this.material.opacity=Math.min(1,i*r*1.15),this.sprite.visible=this.material.opacity>.015,s>=1&&(this.active=!1,this.sprite.visible=!1)}}class q2{context=null;master=null;windGain=null;cricketGain=null;cricketTimer=0;enabled=!0;started=!1;start(){if(this.started){this.context?.resume();return}if(typeof window.AudioContext!="function")return;const t=new window.AudioContext,e=t.createGain();e.gain.value=this.enabled?.55:0,e.connect(t.destination);const i=this.makeNoise(t,3),s=t.createBufferSource();s.buffer=i,s.loop=!0;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=420,a.Q.value=.6;const r=t.createGain();r.gain.value=.055,s.connect(a).connect(r).connect(e),s.start();const o=t.createOscillator();o.frequency.value=.07;const l=t.createGain();l.gain.value=180,o.connect(l).connect(a.frequency),o.start();const c=t.createOscillator();c.frequency.value=.13;const d=t.createGain();d.gain.value=.022,c.connect(d).connect(r.gain),c.start();const u=t.createGain();u.gain.value=.02,u.connect(e),this.context=t,this.master=e,this.windGain=r,this.cricketGain=u,this.started=!0,this.scheduleCricket()}setIndoor(t){if(!this.context||!this.windGain||!this.cricketGain)return;const e=this.context.currentTime;this.windGain.gain.setTargetAtTime(t?.018:.055,e,.4),this.cricketGain.gain.setTargetAtTime(t?.002:.02,e,.4)}shutter(){const t=this.context,e=this.master;if(!t||!e||!this.enabled)return;const i=t.currentTime,s=t.createOscillator();s.type="square",s.frequency.setValueAtTime(2400,i),s.frequency.exponentialRampToValueAtTime(760,i+.045);const a=t.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.16,i+.004),a.gain.exponentialRampToValueAtTime(1e-4,i+.075),s.connect(a).connect(e),s.start(i),s.stop(i+.09);const r=t.createBufferSource();r.buffer=this.makeNoise(t,.09);const o=t.createBiquadFilter();o.type="highpass",o.frequency.value=1600;const l=t.createGain();l.gain.setValueAtTime(.12,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.06),r.connect(o).connect(l).connect(e),r.start(i)}toggleMute(){return this.enabled=!this.enabled,this.master&&this.context&&this.master.gain.setTargetAtTime(this.enabled?.55:0,this.context.currentTime,.05),!this.enabled}get muted(){return!this.enabled}makeNoise(t,e){const i=Math.max(1,Math.floor(t.sampleRate*e)),s=t.createBuffer(1,i,t.sampleRate),a=s.getChannelData(0);for(let r=0;r<i;r+=1)a[r]=Math.random()*2-1;return s}scheduleCricket=()=>{const t=this.context,e=this.cricketGain;if(!t||!e)return;const i=t.currentTime,s=2+Math.floor(Math.random()*3),a=3800+Math.random()*900;for(let o=0;o<s;o+=1){const l=i+o*.055,c=t.createOscillator();c.type="triangle",c.frequency.value=a;const d=t.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.7,l+.008),d.gain.exponentialRampToValueAtTime(1e-4,l+.042),c.connect(d).connect(e),c.start(l),c.stop(l+.05)}const r=420+Math.random()*900;this.cricketTimer=window.setTimeout(this.scheduleCricket,r)};dispose(){window.clearTimeout(this.cricketTimer),this.context?.close()}}const yp=1.65,Y2=2.4,Z2=4.2,hr=.34,K2=17;class j2{position=new I(.4,0,5.2);yaw=.12;pitch=-.05;velocity=new I;bobPhase=0;bobAmount=0;bounds={kind:"circle",radius:K2};setCircleBounds(t){this.bounds={kind:"circle",radius:t}}setRectBounds(t){this.bounds={kind:"rect",rect:t}}look(t,e,i=.0022){this.yaw-=t*i,this.pitch=je(this.pitch-e*i,-1.15,1.15)}update(t,e,i,s=[]){const a=new I(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),r=new I(Math.cos(this.yaw),0,-Math.sin(this.yaw)),o=new I;e.forward&&o.add(a),e.back&&o.sub(a),e.right&&o.add(r),e.left&&o.sub(r);const l=e.run?Z2:Y2;o.lengthSq()>0&&o.normalize().multiplyScalar(l);const c=1-Math.exp(-12*t);this.velocity.lerp(o,c),this.position.addScaledVector(this.velocity,t),this.position.y=0,this.resolveCollisions(i,s);const d=this.velocity.length();this.bobPhase+=d*t*2.2,this.bobAmount+=((d>.2?1:0)-this.bobAmount)*c}resolveCollisions(t,e){for(const i of t){const s=this.position.x-i.x,a=this.position.z-i.z,r=i.radius+hr,o=Math.hypot(s,a);if(o<r&&o>1e-4){const l=(r-o)/o;this.position.x+=s*l,this.position.z+=a*l}else o<=1e-4&&(this.position.x+=r)}for(const i of e){const s=i.minX-hr,a=i.maxX+hr,r=i.minZ-hr,o=i.maxZ+hr,{x:l,z:c}=this.position;if(l<=s||l>=a||c<=r||c>=o)continue;const d=l-s,u=a-l,h=c-r,p=o-c,g=Math.min(d,u,h,p);g===d?this.position.x=s:g===u?this.position.x=a:g===h?this.position.z=r:this.position.z=o}if(this.bounds.kind==="circle"){const i=Math.hypot(this.position.x,this.position.z);if(i>this.bounds.radius){const s=this.bounds.radius/i;this.position.x*=s,this.position.z*=s}}else{const{minX:i,maxX:s,minZ:a,maxZ:r}=this.bounds.rect;this.position.x=je(this.position.x,i,s),this.position.z=je(this.position.z,a,r)}}applyTo(t){const e=Math.sin(this.bobPhase*2)*.022*this.bobAmount;t.position.set(this.position.x,yp+e,this.position.z),t.rotation.set(this.pitch,this.yaw,Math.sin(this.bobPhase)*.006*this.bobAmount,"YXZ")}viewDirection(){return new I(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}}const Hr=[{id:"newton150",name:"150 mm 牛顿反射镜",subtitle:"f/8 · 赤道仪",type:"newton",apertureMm:150,focalLengthMm:1200,price:0,tubeColor:14673650,accentColor:12618302,tubeRadius:.115,tubeLength:.86,description:"社团传下来的老镜子，口径够用、焦距长，配 25 mm 目镜就是 48 倍。"},{id:"travel80",name:"80 mm 折射旅行镜",subtitle:"f/6.25 · 赤道仪",type:"refractor",apertureMm:80,focalLengthMm:500,price:1200,tubeColor:3752527,accentColor:10135480,tubeRadius:.07,tubeLength:.46,description:"轻便好带，视场宽，拍大星座和银河段最顺手，但分辨行星细节就不行了。"},{id:"apo102",name:"102 mm ED 折射镜",subtitle:"f/7 · 赤道仪",type:"refractor",apertureMm:102,focalLengthMm:714,price:2600,tubeColor:15659768,accentColor:13672522,tubeRadius:.082,tubeLength:.62,description:"ED 玻璃消色差，星点干净锐利，是目视和拍月面的甜点口径。"},{id:"newton200",name:"200 mm 牛顿反射镜",subtitle:"f/5 · 赤道仪",type:"newton",apertureMm:200,focalLengthMm:1e3,price:4200,tubeColor:1975342,accentColor:7310261,tubeRadius:.14,tubeLength:.8,description:"八寸口径配 f/5，深空天体亮度明显上一个台阶，也是摄影党的主力镜。"},{id:"sct203",name:"203 mm 施密特-卡塞格林",subtitle:"f/10 · 折返",type:"sct",apertureMm:203,focalLengthMm:2032,price:6e3,tubeColor:14252842,accentColor:1382429,tubeRadius:.145,tubeLength:.4,description:"短胖的折返镜，同口径下体积最小、焦距最长，天生适合打行星和小视场天体。"},{id:"dob254",name:"254 mm 道布森",subtitle:"f/4.9 · 地平式",type:"dob",apertureMm:254,focalLengthMm:1250,price:8400,tubeColor:2898517,accentColor:14275264,tubeRadius:.17,tubeLength:.98,description:'十寸"光桶"，集光力最强，目视深空天体的终极答案，只是得自己手动推着找星。'}],J2=Hr[0];function Q2(n){return Hr.find(t=>t.id===n)??J2}function Sp(n){switch(n){case"newton":return"反射式";case"refractor":return"折射式";case"sct":return"折返式";case"dob":return"道布森"}}function ty(n,t,e,i){const s=new I().subVectors(t,n),a=s.length(),r=new ot(new jt(e,e,a,10),i);return r.position.copy(n).addScaledVector(s,.5),r.quaternion.setFromUnitVectors(new I(0,1,0),s.normalize()),r}function Fn(n,t,e,i){return new ot(new Qe(n,t,e),i)}function ey(n){const t=new ie,e=new me({color:2831428,roughness:.55,metalness:.7}),i=new me({color:1383206,roughness:.7,metalness:.5}),s=new me({color:n.tubeColor,roughness:n.type==="refractor"?.32:.45,metalness:.3}),a=new me({color:n.accentColor,roughness:.4,metalness:.8}),r=new me({color:662062,roughness:.08,metalness:.9,emissive:663608,emissiveIntensity:.3}),o=new me({color:724241,roughness:.95}),l=n.tubeRadius,c=n.tubeLength,d=X=>{X.userData.baseX=X.position.x,X.userData.baseY=X.position.y,X.userData.baseZ=X.position.z,X.userData.baseRotY=X.rotation.y},u=(X,st,Ut,q)=>{const $=new ie;$.position.set(st,Ut,q);const dt=Fn(.06,.05,.14,i);dt.position.z=.06,$.add(dt);const et=new ot(new jt(.02,.02,.025,12),a);et.rotation.x=Math.PI/2,et.position.z=-.02,$.add(et);const Mt=58,wt=new ot(new jt(.032,.018,Mt,8),new sn({color:3735402,transparent:!0,opacity:.42,blending:$e,depthWrite:!1,toneMapped:!1}));wt.rotation.x=-Math.PI/2,wt.position.z=-.03-Mt/2,$.add(wt);const Et=new ot(new Nn(.14,10,8),new sn({color:11075516,transparent:!0,opacity:.85,blending:$e,depthWrite:!1,toneMapped:!1}));return Et.position.z=-.03-Mt,$.add(Et),X.add($),$};if(n.type==="dob"){const X=new ie,st=new me({color:7031342,roughness:.86}),Ut=new me({color:4730908,roughness:.9});for(const ut of[-.26,.26])for(const _t of[-.26,.26]){const Lt=new ot(new jt(.05,.055,.04,12),o);Lt.position.set(ut,.02,_t),X.add(Lt)}const q=Fn(.66,.05,.66,st);q.position.y=.065,X.add(q);const $=Fn(.68,.015,.68,Ut);$.position.y=.045,X.add($);const dt=new ot(new jt(.3,.3,.03,40),Ut);dt.position.y=.105,X.add(dt);const et=Fn(.58,.035,.62,st);et.position.y=.1375,X.add(et);const Mt=new ot(new jt(.035,.04,.02,16),a);Mt.position.y=.165,X.add(Mt);const wt=new lp,Et=.3,Jt=.42,nt=.22;wt.moveTo(-Et,0),wt.lineTo(Et,0),wt.lineTo(Et,Jt),wt.lineTo(nt,Jt),wt.absarc(0,Jt,nt,0,Math.PI,!0),wt.lineTo(-Et,Jt),wt.closePath();const ht=new Zd(wt,{depth:.045,bevelEnabled:!1,curveSegments:28});ht.rotateY(Math.PI/2),ht.translate(-.0225,0,0);for(const ut of[-.29,.29]){const _t=new ot(ht,st);_t.position.set(ut,.155,0),X.add(_t);const Lt=Fn(.02,.035,.16,e);Lt.position.set(ut+Math.sign(ut)*.045,.42,0),X.add(Lt);const Tt=new ot(new jt(.045,.045,.03,16),i);Tt.rotation.z=Math.PI/2,Tt.position.set(ut+Math.sign(ut)*.04,.575,0),X.add(Tt);const Gt=new ot(new jt(.02,.02,.02,12),a);Gt.rotation.z=Math.PI/2,Gt.position.set(ut+Math.sign(ut)*.065,.575,0),X.add(Gt)}for(const ut of[-.29,.29]){const _t=Fn(.535,.2,.04,st);_t.position.set(0,.255,ut),X.add(_t)}t.add(X);const P=.575,mt=new ie,it=new ot(new jt(l,l,c,32),s);it.rotation.x=Math.PI/2,it.position.set(0,P,0),mt.add(it);for(const ut of[-(l+.075),l+.075]){const _t=new ot(new jt(.21,.21,.045,32),st);_t.rotation.z=Math.PI/2,_t.position.set(ut,P,0),mt.add(_t);const Lt=new ot(new hs(.185,.01,8,32),Ut);Lt.rotation.y=Math.PI/2,Lt.position.set(ut+Math.sign(ut)*.0225,P,0),mt.add(Lt);const Tt=new ot(new jt(.035,.035,.02,16),a);Tt.rotation.z=Math.PI/2,Tt.position.set(ut+Math.sign(ut)*.0225,P,0),mt.add(Tt)}const gt=new ot(new jt(l+.007,l+.007,.055,28),i);gt.rotation.x=Math.PI/2,gt.position.set(0,P,-c/2),mt.add(gt);const lt=new ot(new jt(l+.004,l+.004,.07,24),i);lt.rotation.x=Math.PI/2,lt.position.set(0,P,c/2+.02),mt.add(lt);for(let ut=0;ut<3;ut+=1){const _t=ut/3*Math.PI*2,Lt=new ot(new jt(.018,.018,.03,10),a);Lt.rotation.x=Math.PI/2,Lt.position.set(Math.cos(_t)*l*.7,P+Math.sin(_t)*l*.7,c/2+.06),mt.add(Lt)}for(const ut of[-c*.2,c*.2]){const _t=new ot(new hs(l+.004,.014,8,24),i);_t.position.set(0,P,ut),mt.add(_t);const Lt=new ot(new jt(.011,.011,.045,8),a);Lt.position.set(0,P+l+.02,ut),mt.add(Lt)}const Pt=Fn(.09,.045,.14,i);Pt.position.set(0,P+l+.01,-c*.16),mt.add(Pt);const ft=new ot(new jt(.038,.038,.12,12),i);ft.position.set(0,P+l+.06,-c*.16),mt.add(ft);for(const ut of[-.05,.05]){const _t=new ot(new jt(.022,.022,.025,12),a);_t.rotation.z=Math.PI/2,_t.position.set(ut,P+l+.03,-c*.16),mt.add(_t)}const T=new ie;T.position.set(0,P+l+.16,-c*.16);const b=new ot(new jt(.043,.043,.1,14),a);T.add(b);const O=new ot(new hs(.043,.009,8,16),o);O.rotation.x=Math.PI/2,O.position.y=.055,T.add(O),mt.add(T);const Y=Fn(.2,.025,.05,e);Y.position.set(0,P+l+.03,c*.33),mt.add(Y);const tt=u(mt,0,P+l+.05,-c/2-.01);t.add(mt);const j=new ie;t.add(j);const At=new ie;t.add(At);const xt=new ie,yt=new ot(new jt(.028,.028,.26,12),i);yt.rotation.x=Math.PI/2,yt.position.set(.12,P+l+.05,c*.2),xt.add(yt);const Yt=new ot(new jt(.024,.024,.008,16),r);Yt.rotation.x=Math.PI/2,Yt.position.set(.12,P+l+.05,c*.2-.135),xt.add(Yt);for(const ut of[-.03,.03]){const _t=new ot(new jt(.006,.006,.02,8),a);_t.position.set(.12+ut,P+l+.08,c*.2),xt.add(_t)}const pt=Fn(.05,.08,.03,e);pt.position.set(.12,P+l-.02,c*.18),xt.add(pt),t.add(xt);for(const ut of[X,mt,j,At,xt,T,tt])d(ut);return{group:t,parts:{mount:X,tube:mt,counterweight:j,weights:At,finder:xt,eyepiece:T,laser:tt,pivotY:P}}}const h=new I(0,1.02,0);for(let X=0;X<3;X+=1){const st=X/3*Math.PI*2+Math.PI/6,Ut=new I(Math.cos(st)*.66,0,Math.sin(st)*.66);t.add(ty(h,Ut,.028,e));const q=new ot(new jt(.055,.065,.04,10),i);q.position.copy(Ut).setY(.02),t.add(q)}const p=new ot(new jt(.11,.13,.05,16),i);p.position.set(0,1.02,0),t.add(p);const g=new ot(new jt(.27,.3,.018,3),i);g.position.y=.5,t.add(g);for(let X=0;X<3;X+=1){const st=X/3*Math.PI*2+Math.PI/6,Ut=new ot(new jt(.012,.012,.03,8),a);Ut.position.set(Math.cos(st)*.18,.52,Math.sin(st)*.18),t.add(Ut)}const v=new ie,m=Fn(.16,.2,.14,e);m.position.set(0,1.16,0),v.add(m);const f=new ot(new jt(.012,.012,.11,8),a);f.rotation.x=Math.PI/2,f.position.set(0,1.08,.1),v.add(f);for(const X of[-.095,.095]){const st=new ot(new jt(.02,.02,.03,10),i);st.rotation.z=Math.PI/2,st.position.set(X,1.16,.02),v.add(st)}const x=new ot(new jt(.045,.045,.26,12),e);x.position.set(0,1.22,-.02),x.rotation.x=Ln.degToRad(32),v.add(x);const M=new ot(new jt(.022,.022,.1,10),i);M.rotation.x=Ln.degToRad(32),M.position.set(0,1.32,.03),v.add(M);const _=Fn(.13,.07,.2,i);_.position.set(0,1.28,0),v.add(_);const C=new ot(new jt(.018,.018,.04,8),a);C.rotation.z=Math.PI/2,C.position.set(.075,1.29,.05),v.add(C),t.add(v);const w=1.34,A=new ie,R=new ot(new jt(l,l,c,26),s);R.rotation.x=Math.PI/2,R.position.set(0,w,.02),A.add(R);const S=new ot(new jt(l+.006,l+.006,n.type==="refractor"?.1:.05,26),i);if(S.rotation.x=Math.PI/2,S.position.set(0,w,-c/2-(n.type==="refractor"?.04:0)),A.add(S),n.type!=="newton"){const X=new ot(new jt(l*.92,l*.92,.008,24),r);X.rotation.x=Math.PI/2,X.position.set(0,w,-c/2+.005),A.add(X)}else{const X=new ot(new jt(l+.004,l+.004,.06,24),i);X.rotation.x=Math.PI/2,X.position.set(0,w,c/2+.015),A.add(X);for(let st=0;st<3;st+=1){const Ut=st/3*Math.PI*2,q=new ot(new jt(.016,.016,.028,8),a);q.rotation.x=Math.PI/2,q.position.set(Math.cos(Ut)*l*.7,w+Math.sin(Ut)*l*.7,c/2+.055),A.add(q)}}for(const X of[-c*.22,c*.22]){const st=new ot(new hs(l+.004,.014,8,24),i);st.position.set(0,w,X),A.add(st);const Ut=new ot(new jt(.011,.011,.045,8),a);Ut.position.set(0,w+l+.02,X),A.add(Ut)}const y=Fn(.1,.024,Math.min(.36,c*.6),e);y.position.set(0,w-l-.028,.02),A.add(y);let L;if(n.type==="newton"){const X=Fn(.1,.03,.15,i);X.position.set(0,w+l+.005,-c*.16),A.add(X);const st=new ot(new jt(.038,.038,.14,12),i);st.position.set(0,w+l+.07,-c*.16),A.add(st);const Ut=new ot(new jt(.03,.03,.08,12),e);Ut.position.set(0,w+l+.16,-c*.16),A.add(Ut);for(const dt of[-.052,.052]){const et=new ot(new jt(.02,.02,.022,12),a);et.rotation.z=Math.PI/2,et.position.set(dt,w+l+.07,-c*.16),A.add(et)}L=new ie,L.position.set(0,w+l+.21,-c*.16);const q=new ot(new jt(.043,.043,.1,14),a);L.add(q);const $=new ot(new hs(.043,.009,8,16),o);$.rotation.x=Math.PI/2,$.position.y=.055,L.add($),A.add(L)}else{const X=new ot(new jt(l+.012,l+.012,.04,24),i);X.rotation.x=Math.PI/2,X.position.set(0,w,c/2+.02),A.add(X);const st=new ot(new jt(.036,.036,.14,12),i);st.rotation.x=Math.PI/2,st.position.set(0,w,c/2+.1),A.add(st);const Ut=new ot(new jt(.02,.02,.022,12),a);Ut.rotation.z=Math.PI/2,Ut.position.set(.05,w,c/2+.09),A.add(Ut),L=new ie,L.position.set(0,w,c/2+.2);const q=new ot(new jt(.043,.043,.1,14),a);q.rotation.x=Math.PI/2,L.add(q);const $=new ot(new hs(.043,.009,8,16),o);$.position.z=.055,L.add($),A.add(L)}const D=u(A,0,w+l+.03,-c/2-.01);t.add(A);const N=new ie,k=new ot(new jt(.02,.02,.34,8),e);k.position.set(0,1.05,0),k.rotation.x=Ln.degToRad(32),N.add(k);const W=new ie;W.position.set(0,1.05,0);const B=new jt(.075+l*.25,.075+l*.25,.07,16);for(const X of[.09,.17]){const st=new ot(B,i);st.rotation.x=Ln.degToRad(32),st.position.set(0,-Math.cos(Ln.degToRad(32))*X,Math.sin(Ln.degToRad(32))*X),W.add(st)}N.add(W);const Q=new ot(new jt(.026,.026,.03,10),a);Q.rotation.x=Ln.degToRad(32),Q.position.set(0,1.05-Math.cos(Ln.degToRad(32))*.2,Math.sin(Ln.degToRad(32))*.2),N.add(Q),t.add(N);const H=new ie,at=new ot(new jt(.028,.028,.26,12),i);at.rotation.x=Math.PI/2,at.position.set(l*.8,w+l+.12,-c*.1),H.add(at);const vt=new ot(new jt(.024,.024,.008,16),r);vt.rotation.x=Math.PI/2,vt.position.set(l*.8,w+l+.12,-c*.1-.135),H.add(vt);for(const X of[-.03,.03]){const st=new ot(new jt(.006,.006,.02,8),a);st.position.set(l*.8+X,w+l+.15,-c*.1),H.add(st)}for(const X of[-.15,.05]){const st=Fn(.05,.14,.02,e);st.position.set(l*.8,w+l+.06,X-c*.1),H.add(st)}t.add(H);for(const X of[v,A,N,W,H,L,D])d(X);return{group:t,parts:{mount:v,tube:A,counterweight:N,weights:W,finder:H,eyepiece:L,laser:D,pivotY:w}}}const Hh=[{x:6.4,z:-3.4,rotation:.6},{x:-2,z:5.4,rotation:-.75},{x:-4.8,z:-5.6,rotation:2.3}],Vh=new me({color:2831428,roughness:.55,metalness:.7}),Ro=new me({color:1383206,roughness:.7,metalness:.5}),Po=new me({color:5323302,roughness:.9});function ny(n,t,e,i){const s=new I().subVectors(t,n),a=s.length(),r=new ot(new jt(e,e,a,10),i);return r.position.copy(n).addScaledVector(s,.5),r.quaternion.setFromUnitVectors(new I(0,1,0),s.normalize()),r}function pn(n,t,e,i){return new ot(new Qe(n,t,e),i)}function Ca(n,t,e){const s=[],a=[];for(let l=0;l<=220;l+=1){const c=l/220*Math.PI*2,d=Math.sin(c)*n,u=-Math.cos(c)*n,h=.55*Math.abs(Math.sin(c*3.1+.4))+.3*Math.abs(Math.sin(c*7.7+1.3))+.15*Math.abs(Math.sin(c*13.3+2.1)),p=t*(.35+h);s.push(d,-.5,u,d,p,u)}for(let l=0;l<220;l+=1){const c=l*2,d=l*2+1,u=(l+1)*2,h=(l+1)*2+1;a.push(c,u,d,d,u,h)}const r=new Be;r.setAttribute("position",new Le(s,3)),r.setIndex(a);const o=new ot(r,new sn({color:e,side:mi}));return o.frustumCulled=!1,o}function iy(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){let s=12345;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);e.fillStyle="#25261c",e.fillRect(0,0,512,512);for(let r=0;r<240;r+=1){const o=a()*512,l=a()*512,c=10+a()*52,d=e.createRadialGradient(o,l,0,o,l,c),u=.05+a()*.1,h=34+a()*34,p=38+a()*36,g=20+a()*22;d.addColorStop(0,`rgba(${h}, ${p}, ${g}, ${u})`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let r=0;r<5200;r+=1){const o=a()*512,l=a()*512,c=a();e.strokeStyle=c>.75?`rgba(${96+a()*50}, ${104+a()*46}, ${58+a()*30}, ${.16+a()*.2})`:`rgba(${44+a()*30}, ${50+a()*30}, ${28+a()*18}, ${.1+a()*.14})`,e.lineWidth=.6+a()*.8,e.beginPath(),e.moveTo(o,l),e.lineTo(o+(a()-.5)*4,l-2-a()*5),e.stroke()}for(let r=0;r<420;r+=1)e.fillStyle=`rgba(${70+a()*50}, ${70+a()*46}, ${64+a()*40}, ${.2+a()*.3})`,e.beginPath(),e.arc(a()*512,a()*512,.6+a()*1.5,0,Math.PI*2),e.fill()}const i=new qn(t);return i.colorSpace=De,i.wrapS=ni,i.wrapT=ni,i.repeat.set(24,24),i}function sy(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){let s=24681;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);e.fillStyle="#4a4842",e.fillRect(0,0,512,512);for(let r=0;r<260;r+=1){const o=a()*512,l=a()*512,c=8+a()*46,d=e.createRadialGradient(o,l,0,o,l,c),u=.06+a()*.12,h=52+a()*44;d.addColorStop(0,`rgba(${h}, ${h-3}, ${h-9}, ${u})`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let r=0;r<70;r+=1){const o=a()*512,l=a()*512,c=5+a()*22,d=e.createRadialGradient(o,l,0,o,l,c);d.addColorStop(0,`rgba(232, 240, 245, ${.5+a()*.35})`),d.addColorStop(.7,"rgba(210, 222, 230, 0.2)"),d.addColorStop(1,"rgba(200, 215, 225, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}for(let r=0;r<900;r+=1){const o=70+a()*60;e.fillStyle=`rgba(${o}, ${o}, ${o-5}, ${.25+a()*.35})`,e.beginPath(),e.arc(a()*512,a()*512,.5+a()*1.4,0,Math.PI*2),e.fill()}}const i=new qn(t);return i.colorSpace=De,i.wrapS=ni,i.wrapT=ni,i.repeat.set(20,20),i}function ay(n=36){const t=new ie,e=new js(1,18),i=new me({color:14543087,roughness:.95});let s=3919;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let r=0;r<n;r+=1){const o=a()*Math.PI*2,l=5+Math.sqrt(a())*30,c=Math.cos(o)*l,d=Math.sin(o)*l;if(c>-12&&c<-5&&d>5.5&&d<11)continue;const u=new ot(e,i),h=1.2+a()*3.6;u.position.set(c,.012,d),u.rotation.x=-Math.PI/2,u.rotation.z=a()*Math.PI,u.scale.set(h,h*(.45+a()*.5),1),t.add(u)}return t}function ry(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");if(e){let s=51973;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);e.fillStyle="#8a7250",e.fillRect(0,0,512,512);for(let r=0;r<220;r+=1){const o=a()*512,l=a()*512,c=12+a()*52,d=e.createRadialGradient(o,l,0,o,l,c),u=.06+a()*.12,h=128+a()*44,p=104+a()*36,g=70+a()*28;d.addColorStop(0,`rgba(${h}, ${p}, ${g}, ${u})`),d.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=d,e.beginPath(),e.arc(o,l,c,0,Math.PI*2),e.fill()}e.lineWidth=1.2;for(let r=0;r<90;r+=1){const o=a()*512,l=3+a()*6,c=a()*Math.PI*2;e.strokeStyle=`rgba(${a()>.5?"196, 168, 122":"92, 74, 48"}, ${.1+a()*.16})`,e.beginPath();for(let d=0;d<=512;d+=16){const u=o+Math.sin(d*.05+c)*l;d===0?e.moveTo(d,u):e.lineTo(d,u)}e.stroke()}for(let r=0;r<1500;r+=1){const o=86+a()*80;e.fillStyle=`rgba(${o}, ${o-14}, ${o-34}, ${.22+a()*.35})`,e.beginPath(),e.arc(a()*512,a()*512,.5+a()*1.6,0,Math.PI*2),e.fill()}}const i=new qn(t);return i.colorSpace=De,i.wrapS=ni,i.wrapT=ni,i.repeat.set(20,20),i}function oy(n=16){const t=new ie,e=new Nn(1,18,10,0,Math.PI*2,0,Math.PI/2),i=new me({color:10125402,roughness:1});let s=66217;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let r=0;r<n;r+=1){const o=r/n*Math.PI*2+a()*.25,l=24+a()*16,c=new ot(e,i),d=5+a()*7;c.position.set(Math.cos(o)*l,-.15,Math.sin(o)*l),c.scale.set(d,.8+a()*1.3,d*(.45+a()*.3)),c.rotation.y=o+Math.PI/2+(a()-.5)*.6,t.add(c)}return t}function Wh(n=70,t=7369848){const e=new Yd(.55,0);e.scale(1,.62,.86);const i=new me({color:t,roughness:.95}),s=new Vd(e,i,n);s.frustumCulled=!1;let a=8137;const r=()=>(a=(a*1103515245+12345)%2147483648,a/2147483648),o=new ve,l=new I,c=new ws,d=new I;let u=0,h=0;for(;u<n&&h<n*8;){h+=1;const p=r()*Math.PI*2,g=4+Math.sqrt(r())*31,v=Math.cos(p)*g,m=Math.sin(p)*g;if(v>-12&&v<-5&&m>5.5&&m<11)continue;l.set(v,.12+r()*.1,m),c.setFromEuler(new li(r()*.6,r()*Math.PI*2,r()*.6));const f=.35+r()*1.1;d.set(f,f*(.6+r()*.6),f),o.compose(l,c,d),s.setMatrixAt(u,o),u+=1}return s.instanceMatrix.needsUpdate=!0,s}function ly(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");if(e){e.clearRect(0,0,128,128);let s=7711;const a=()=>(s=(s*1103515245+12345)%2147483648,s/2147483648);for(let r=0;r<22;r+=1){const o=14+a()*100,l=40+a()*78,c=(a()-.5)*30,d=.55+a()*.45;e.strokeStyle=`rgba(${150*d}, ${168*d}, ${108*d}, 0.95)`,e.lineWidth=1.6+a()*1.6,e.beginPath(),e.moveTo(o,128),e.quadraticCurveTo(o+c*.3,128-l*.6,o+c,128-l),e.stroke()}}const i=new qn(t);return i.colorSpace=De,i}function cy(n=1400){const t=new Bn(.26,.2);t.translate(0,.1,0);const e=new me({map:ly(),transparent:!1,alphaTest:.4,side:mi,roughness:1,color:13161130}),i=new Vd(t,e,n);i.frustumCulled=!1;const s=new ve,a=new I,r=new ws,o=new I;let l=4231;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);let d=0,u=0;for(;d<n&&u<n*6;){u+=1;const h=c()*Math.PI*2,p=2.4+Math.sqrt(c())*32,g=Math.cos(h)*p,v=Math.sin(h)*p;if(g>-11.6&&g<-5.4&&v>5.4&&v<11)continue;a.set(g,0,v),r.setFromAxisAngle(new I(0,1,0),c()*Math.PI*2);const m=.7+c()*.9;o.set(m,m*(.8+c()*.6),m),s.compose(a,r,o),i.setMatrixAt(d,s),d+=1}return i.count=d,i.instanceMatrix.needsUpdate=!0,i}function dy(){const n=new qd(1,5,6),t=new sn({color:395792}),e=70,i=new Vd(n,t,e);i.frustumCulled=!1;const s=new ve,a=new I,r=new ws,o=new I;let l=90217;const c=()=>(l=(l*1103515245+12345)%2147483648,l/2147483648);for(let d=0;d<e;d+=1){const u=c()*Math.PI*2,h=44+c()*14;a.set(Math.cos(u)*h,2.2+c()*.6,Math.sin(u)*h),r.setFromAxisAngle(new I(0,1,0),c()*Math.PI*2);const p=.7+c()*.9;o.set(p,p*(1.1+c()*.9),p),s.compose(a,r,o),i.setMatrixAt(d,s)}return i.instanceMatrix.needsUpdate=!0,i}function uy(){const n=new ie,t=new ot(new jt(.026,.03,.2,14),new me({color:2303790,roughness:.45,metalness:.75}));t.rotation.x=Math.PI/2,n.add(t);const e=new ot(new jt(.04,.028,.055,16),new me({color:3159615,roughness:.35,metalness:.85}));e.rotation.x=Math.PI/2,e.position.z=-.115,n.add(e);const i=new ot(new js(.034,16),new sn({color:16773846}));i.position.z=-.143,i.rotation.y=Math.PI,n.add(i),n.position.set(.27,-.25,-.45),n.rotation.set(.05,-.1,0);const s=new UM(16771272,0,38,.62,.6,1.6);return s.position.set(.27,-.2,-.44),s.target.position.set(0,-1.1,-6),{group:n,spot:s}}function ec(n="lijiang"){const t=new ie,e=n==="greenland",i=n==="desert",s=i?ry():e?sy():iy(),a=new ot(new js(60,128),new me({color:i?14271134:e?12830917:12567728,map:s,bumpMap:s,bumpScale:.05,roughness:1}));a.rotation.x=-Math.PI/2,t.add(a);const r=i?Ca(54,3.4,2892825):e?Ca(54,7.2,1779507):Ca(54,4.6,461587),o=i?Ca(40,1.6,3944481):e?Ca(40,3.4,2569539):Ca(40,2.2,659480);t.add(r,o);const l=new ot(new jd(16.85,17.1,96),new sn({color:i?8021574:3817528,transparent:!0,opacity:.22}));l.rotation.x=-Math.PI/2,l.position.y=.006,t.add(l),e?t.add(ay(),Wh()):i?t.add(oy(),Wh(90,9073240)):t.add(cy());const c=e||i?null:dy();c&&t.add(c);const d=[],u=new Map,h=new Map,p=new Map,g=ct=>{ct.parts.mount.visible=ct.spec.type==="dob"||ct.stage>=1,ct.parts.counterweight.visible=ct.stage>=2,ct.parts.weights.visible=ct.stage>=2,ct.parts.tube.visible=ct.stage>=3,ct.parts.finder.visible=ct.stage>=4,ct.parts.eyepiece.visible=ct.stage>=5,ct.parts.laser.visible=ct.stage>=6},v=[.15,.85,1.25,1.75,2.7,3.15,3.6],m=.55,f=v[v.length-1]+m+.4,x=(ct,Nt,K,$t)=>{const se=ey(ct),Bt=new ie;Bt.position.set(Nt,0,K),Bt.rotation.y=$t,Bt.add(se.group),t.add(Bt);const te={id:ct.id,spec:ct,group:Bt,parts:se.parts,stage:0,x:Nt,z:K,assembling:!1,setAim(Fe,fn){const Tn=Ln.degToRad(Fe)-this.group.rotation.y,ln=Ln.degToRad(fn),Xe=new I(0,this.parts.pivotY,0);for(const Ae of[this.parts.tube,this.parts.finder]){Ae.rotation.order="YXZ",Ae.rotation.set(ln,Tn,0);const Te=Xe.clone().applyEuler(Ae.rotation);Ae.position.set(Xe.x-Te.x,Xe.y-Te.y,Xe.z-Te.z)}},startAssembly(){this.assembling=!0,this.stage=0,g(this);for(const Fe of[this.parts.mount,this.parts.counterweight,this.parts.weights,this.parts.tube,this.parts.finder,this.parts.eyepiece,this.parts.laser])Fe.scale.setScalar(1),Fe.position.set(Number(Fe.userData.baseX??0),Number(Fe.userData.baseY??0),Number(Fe.userData.baseZ??0)),Fe.rotation.y=Number(Fe.userData.baseRotY??0);p.set(this.id,0)}};u.set(ct.id,te);const Ye={x:Nt,z:K,radius:.9};return d.push(Ye),h.set(ct.id,Ye),g(te),te},M=ct=>{const Nt=u.get(ct);if(!Nt)return;t.remove(Nt.group),Nt.group.traverse($t=>{if(!($t instanceof ot))return;$t.geometry.dispose();const se=$t.material;Array.isArray(se)?se.forEach(Bt=>Bt.dispose()):se.dispose()}),u.delete(ct),p.delete(ct);const K=h.get(ct);if(K){const $t=d.indexOf(K);$t>=0&&d.splice($t,1),h.delete(ct)}},_=new ie;_.position.set(3.1,0,2.2);const C=pn(1.35,.07,.95,Po);C.position.y=.76,_.add(C);for(const ct of[-.55,.55])for(const Nt of[-.35,.35]){const K=pn(.07,.76,.07,Po);K.position.set(ct,.38,Nt),_.add(K)}const w=new ot(new Bn(1.1,.72),new sn({color:6969936,transparent:!0,opacity:.9}));w.rotation.x=-Math.PI/2,w.position.set(0,.805,0),_.add(w);const A=new Vo(16726831,6.5,8,2);A.position.set(.35,1.05,-.2),_.add(A);const R=new ot(new Nn(.06,12,10),new sn({color:16734792}));R.position.copy(A.position),_.add(R),t.add(_);const S=new ie;S.position.set(-8.6,0,8.2);const y=new me({color:3356479,roughness:.95}),L=new me({color:1908774,roughness:.9}),D=2.6,N=2.2,k=2.9;for(const ct of[-N,N]){const Nt=pn(D*2,k,.12,y);Nt.position.set(0,k/2,ct),S.add(Nt)}const W=pn(.12,k,N*2,y);W.position.set(-D,k/2,0),S.add(W);const Q=N-.55;for(const ct of[-1,1]){const Nt=pn(.12,k,Q,y);Nt.position.set(D,k/2,ct*(N-Q/2)),S.add(Nt)}const H=pn(.12,k-2.1,1.1,y);H.position.set(D,2.1+(k-2.1)/2,0),S.add(H);const at=pn(.08,2.06,1.04,Po);at.position.set(D+.02,1.03,0),S.add(at);const vt=pn(.1,.1,1.24,Po);vt.position.set(D+.04,2.12,0),S.add(vt);const X=Ln.degToRad(34);for(const ct of[-1,1]){const Nt=pn(D*2+.5,.12,N/Math.cos(X)+.3,L);Nt.position.set(0,k+.62,ct*N/2),Nt.rotation.x=ct*X,S.add(Nt)}const st=new Vo(16756838,6,9,2);st.position.set(D-.1,1.7,0),S.add(st);const Ut=new ot(new Nn(.07,10,8),new sn({color:16763274}));Ut.position.set(D-.1,2.2,0),S.add(Ut);const q=new ot(new Bn(.9,.7),new sn({color:9067060}));q.position.set(.9,1.75,N+.03),S.add(q),t.add(S);const $=new me({color:i?5916212:1778478,roughness:1}),dt=[[7.5,.25,-4.5,.5],[-8.2,.3,-2.4,.62],[5.4,.2,8.4,.4],[-4.6,.22,7.8,.46],[10.4,.35,3.2,.7]];for(const[ct,Nt,K,$t]of dt){const se=new ot(new Kd($t,0),$);se.position.set(ct,Nt*.6,K),se.rotation.set(ct,K,Nt),se.scale.y=.65,t.add(se)}const et=new ie,Mt=new me({color:11975876,roughness:.34,metalness:.7}),wt=new me({color:7304831,roughness:.45,metalness:.8}),Et=new me({color:1711395,roughness:1}),Jt=new me({color:526861,roughness:1}),nt=pn(.92,.28,.58,Mt);nt.position.y=.14,et.add(nt);const ht=pn(.95,.04,.61,wt);ht.position.y=.29,et.add(ht);const P=pn(.86,.05,.52,Et);P.position.y=.275,et.add(P);const mt=[[.62,.14,-.1,.01],[.26,.2,.17,.015],[.1,.1,-.2,.16]];for(const[ct,Nt,K,$t]of mt){const se=pn(ct,.035,Nt,Jt);se.position.set(K,.287,$t),et.add(se)}for(const ct of[-.29,.29]){const Nt=pn(.8,.035,.05,wt);Nt.position.set(0,.018,ct),et.add(Nt)}for(const ct of[-.28,.28]){const Nt=pn(.1,.075,.03,wt);Nt.position.set(ct,.255,.3),et.add(Nt)}const it=new ie;it.position.set(0,.3,-.29);const gt=pn(.92,.055,.58,Mt);gt.position.z=.29,it.add(gt);const lt=pn(.84,.03,.5,Et);lt.position.set(0,.04,.29),it.add(lt),it.rotation.x=-1.62,et.add(it),et.visible=!1,t.add(et);const Pt=ct=>{et.position.set(ct.x,0,ct.z),et.rotation.y=ct.rotation,et.visible=!0},ft=()=>{et.visible=!1},T=ct=>{const Nt=new ie;Nt.position.set(ct.x,0,ct.z),Nt.rotation.y=ct.rotation;for(let Ye=0;Ye<3;Ye+=1){const Fe=Ye/3*Math.PI*2+Math.PI/6,fn=new I(Math.cos(Fe)*.42,0,Math.sin(Fe)*.42);Nt.add(ny(new I(0,1.04,0),fn,.017,Vh))}const K=new ot(new Nn(.055,12,10),Ro);K.position.y=1.06,Nt.add(K);const $t=new ie;$t.position.set(0,1.14,0),$t.rotation.x=-.75;const se=new ot(new Qe(.17,.13,.1),Ro);$t.add(se);const Bt=new ot(new jt(.046,.052,.17,16),Ro);Bt.rotation.x=Math.PI/2,Bt.position.z=-.13,$t.add(Bt);const te=new ot(new js(.042,16),new sn({color:2771562}));return te.position.set(0,0,-.216),te.rotation.y=Math.PI,$t.add(te),Nt.add($t),Nt},b=document.createElement("canvas");b.width=64,b.height=64;const O=b.getContext("2d");if(O){const ct=O.createRadialGradient(32,32,0,32,32,32);ct.addColorStop(0,"rgba(255, 90, 70, 1)"),ct.addColorStop(.35,"rgba(255, 60, 45, 0.8)"),ct.addColorStop(.7,"rgba(220, 30, 20, 0.22)"),ct.addColorStop(1,"rgba(200, 20, 10, 0)"),O.fillStyle=ct,O.fillRect(0,0,64,64)}const Y=new qn(b);Y.colorSpace=De;const tt=new Map,j=new Set,At=ct=>{let Nt=0;for(;j.has(Nt);)Nt+=1;j.add(Nt);const K=Hh[Nt%Hh.length],$t=T(K);t.add($t);const se=new yi({map:Y,transparent:!0,depthWrite:!1,blending:$e}),Bt=new Di(se);Bt.position.set(K.x,2.42,K.z),Bt.scale.setScalar(.24),Bt.visible=!1,t.add(Bt);const te={x:K.x,z:K.z,radius:.6};d.push(te);const Ye={id:ct,group:$t,x:K.x,z:K.z,rotation:K.rotation,sprite:Bt,material:se,obstacle:te,mode:"off"};return tt.set(ct,Ye),Ye},xt=()=>{const ct=new Set([Vh,Ro]);for(const Nt of tt.values()){Nt.group.traverse($t=>{if(!($t instanceof ot))return;$t.geometry.dispose();const se=Array.isArray($t.material)?$t.material:[$t.material];for(const Bt of se)ct.has(Bt)||Bt.dispose()}),t.remove(Nt.group),t.remove(Nt.sprite),Nt.material.dispose();const K=d.indexOf(Nt.obstacle);K>=0&&d.splice(K,1)}tt.clear(),j.clear()},yt=(ct,Nt)=>{const K=tt.get(ct);K&&(K.mode=Nt,K.sprite.visible=Nt!=="off")},Yt=new hp(4856856,.7);t.add(Yt);const pt=new pd(3030104,.35);pt.position.set(-30,40,-20),t.add(pt);const ut=new pd(16773854,0);t.add(ut);const _t=new re(4856856),Lt=new re(14674162),Tt=new re(i?2892825:e?1779507:461587),Gt=new re(i?10126440:e?10992845:6518412),Wt=new re(i?3944481:e?2569539:659480),he=new re(i?11901560:e?12570844:7832975),z=new re(395792),St=new re(3360047),J=r.material,rt=o.material,It=c?c.material:null,Rt=(ct,Nt,K)=>{const $t=Math.max(0,Math.min(1,ct)),se=Nt*Dt,Bt=K*Dt,te=Math.max(.1,Math.cos(se));ut.position.set(Math.sin(Bt)*te*70,Math.max(.12,Math.sin(se))*70+8,-Math.cos(Bt)*te*70),ut.intensity=$t*2.8,pt.intensity=.35*(1-$t),Yt.intensity=.7+$t*.75,Yt.color.copy(_t).lerp(Lt,$t),J.color.copy(Tt).lerp(Gt,$t),rt.color.copy(Wt).lerp(he,$t),It&&It.color.copy(z).lerp(St,$t)},Qt=new Vo(16728374,4.2,9,2);return Qt.position.set(0,1.7,5),t.add(Qt),d.push({x:3.1,z:2.2,radius:.95}),{group:t,obstacles:d,boxes:[{minX:-11.2,maxX:-6,minZ:6,maxZ:10.4}],headlamp:Qt,addCameraRig:At,addTelescope:x,removeTelescope:M,showCase:Pt,hideCase:ft,setRigStage:(ct,Nt)=>{const K=u.get(ct);K&&(K.stage=Nt,g(K))},setCameraAlert:yt,resetCameraRigs:xt,setDaylight:Rt,update(ct,Nt){A.intensity=6.2+Math.sin(ct*7.3)*.35+Math.sin(ct*2.1)*.2;for(const K of tt.values())K.mode==="busy"?(K.material.opacity=.22+.2*Math.sin(ct*2.4),K.sprite.scale.setScalar(.2)):K.mode==="ready"&&(K.material.opacity=.72+.28*Math.sin(ct*5.4),K.sprite.scale.setScalar(.3));for(const K of u.values()){if(!K.assembling)continue;const $t=(p.get(K.id)??0)+Nt;p.set(K.id,$t);const se=[K.parts.mount,K.parts.counterweight,K.parts.weights,K.parts.tube,K.parts.finder,K.parts.eyepiece,K.parts.laser];if(se.forEach((Bt,te)=>{const Ye=v[te],Fe=te===0&&K.spec.type==="dob",fn=Number(Bt.userData.baseX??0),Tn=Number(Bt.userData.baseY??0),ln=Number(Bt.userData.baseZ??0),Xe=Number(Bt.userData.baseRotY??0);if($t<Ye){Bt.visible=Fe,Bt.position.set(fn,Tn,ln),Bt.scale.setScalar(1),Bt.rotation.y=Xe;return}const Ae=Math.min(1,($t-Ye)/m),Te=1-Math.pow(1-Ae,3);Bt.visible=!0,te===0?Fe||(Bt.position.y=Tn+(1-Te)*.32,Bt.rotation.y=Xe+(1-Te)*.8):te===1?(Bt.position.y=Tn+(1-Te)*.28,Bt.scale.setScalar(.7+.3*Te)):te===2?Bt.scale.setScalar(.05+.95*Te):te===3?(Bt.position.y=Tn+(1-Te)*.36,Bt.scale.setScalar(.8+.2*Te)):te===4?(Bt.position.x=fn+(1-Te)*.2,Bt.scale.setScalar(.6+.4*Te)):Bt.scale.setScalar(Math.max(.02,Te))}),$t>=f){for(const Bt of se)Bt.position.set(Number(Bt.userData.baseX??0),Number(Bt.userData.baseY??0),Number(Bt.userData.baseZ??0)),Bt.rotation.y=Number(Bt.userData.baseRotY??0),Bt.scale.setScalar(1);K.assembling=!1,K.stage=6,g(K),p.delete(K.id)}}}}}const ai={case:{x:0,z:.1},door:{x:0,z:-3.5},board:{x:3,z:.6},notebook:{x:1.8,z:2.7},spawn:{x:0,z:-2.1}},fr=new me({color:8148534,roughness:.85}),hy=new me({color:4604991,roughness:1}),fy=new me({color:2894375,roughness:1}),Lo=new me({color:9277849,roughness:.5,metalness:.7}),$h=new me({color:10133672,roughness:.45,metalness:.8}),py=new me({color:1711136,roughness:1}),my=new me({color:15133426,roughness:.4,metalness:.2});function gy(){const n=new ie,t=3.6,e=3.1,i=new ot(new Bn(t*2,t*2),fr);i.rotation.x=-Math.PI/2,n.add(i);const s=new _r({color:4861976,transparent:!0,opacity:.55});for(let D=-3;D<=3;D+=1){const N=new Be().setFromPoints([new I(-t,.004,D),new I(t,.004,D)]);n.add(new cd(N,s))}const a=new ot(new Bn(t*2,t*2),fy);a.rotation.x=Math.PI/2,a.position.y=e,n.add(a);const r=(D,N,k)=>{const W=new ot(new Bn(t*2,e),hy);W.position.set(D,e/2,N),W.rotation.y=k,n.add(W)};r(0,-t,0),r(0,t,Math.PI),r(-t,0,Math.PI/2),r(t,0,-Math.PI/2);const o=new ot(new Bn(1.08,2.16),new me({color:2830132,roughness:.8}));o.position.set(0,1.08,-t+.02),n.add(o);for(const[D,N,k,W]of[[0,2.2,1.28,.1],[-.59,1.08,.1,2.3],[.59,1.08,.1,2.3]]){const B=new ot(new Qe(k,W,.08),fr);B.position.set(D,N,-t+.06),n.add(B)}const l=new ot(new Nn(.045,10,8),new me({color:13214554,roughness:.35,metalness:.85}));l.position.set(.42,1.05,-t+.08),n.add(l);const c=(D,N,k)=>{const W=new ie;W.position.set(D,0,N),W.rotation.y=k;for(const H of[-.9,.9])for(const at of[-.22,.22]){const vt=new ot(new Qe(.05,2.3,.05),Lo);vt.position.set(H,1.15,at),W.add(vt)}for(let H=0;H<4;H+=1){const at=new ot(new Qe(1.9,.04,.5),Lo);at.position.set(0,.35+H*.65,0),W.add(at)}let B=31;const Q=()=>(B=(B*1103515245+12345)%2147483648,B/2147483648);for(let H=0;H<5;H+=1){const at=new ot(new Qe(.34+Q()*.2,.16+Q()*.1,.34),new me({color:12172998,roughness:.7}));at.position.set(-.7+Q()*1.4,.46+Math.floor(Q()*3)*.65,0),W.add(at)}n.add(W)};c(-2.6,-t+.32,0),c(2.6,-t+.32,0),c(-t+.32,.8,Math.PI/2);const d=new ie;d.position.set(0,0,.1);const u=new ot(new Qe(1.3,.34,.76),$h);u.position.y=.17,d.add(u);const h=new ot(new Qe(1.18,.05,.64),py);h.position.y=.31,d.add(h);const p=new ot(new jt(.075,.075,.86,16),my);p.rotation.z=Math.PI/2,p.position.set(-.05,.36,.02),d.add(p);for(let D=0;D<3;D+=1){const N=new ot(new jt(.035,.035,.1,12),Lo);N.position.set(.34+D*.1,.36,-.2+D*.06),d.add(N)}const g=new ie;g.position.set(0,.34,-.38);const v=new ot(new Qe(1.3,.12,.76),$h);v.position.set(0,.06,.38),g.add(v),d.add(g);let m=0,f=0;for(const D of[-.42,0,.42]){const N=new ot(new Qe(.1,.05,.04),Lo);N.position.set(D,.2,.39),d.add(N)}n.add(d);const x=new ie;x.position.set(t-.06,0,.6),x.rotation.y=-Math.PI/2;const M=new ot(new Qe(1.72,1.2,.07),fr);M.position.y=1.6,x.add(M);const _=new ot(new Bn(1.52,1.02),new me({color:7159846,roughness:1}));_.position.set(0,1.6,.045),x.add(_);for(let D=0;D<6;D+=1){const N=new ot(new Bn(.3,.22),new me({color:D%3===0?14274478:14998724,roughness:1}));N.position.set(-.5+D%3*.5,1.82-Math.floor(D/3)*.42,.055),N.rotation.z=(D%5-2)*.04,x.add(N)}n.add(x);const C=new ie;C.position.set(1.8,0,2.95);const w=new ot(new Qe(1,.06,.55),fr);w.position.y=.74,C.add(w);for(const D of[-.42,.42])for(const N of[-.2,.2]){const k=new ot(new Qe(.06,.74,.06),fr);k.position.set(D,.37,N),C.add(k)}const A=new ot(new Qe(.36,.04,.28),new me({color:4864556,roughness:.9}));A.position.set(0,.79,0),C.add(A);const R=new ot(new Bn(.3,.24),new me({color:14604226,roughness:1}));R.rotation.x=-Math.PI/2,R.position.set(0,.812,0),C.add(R),n.add(C);const S=new hp(16768176,.55);n.add(S);const y=new Vo(16761466,14,14,2);y.position.set(0,2.85,.6),n.add(y);const L=new ot(new Nn(.08,12,10),new sn({color:16767400}));return L.position.copy(y.position),n.add(L),{group:n,obstacles:[{x:0,z:.1,radius:.82},{x:1.8,z:2.95,radius:.42}],bounds:{minX:-3.1,maxX:3.1,minZ:-3.1,maxZ:3.1},isCaseOpen:()=>m<-1,openCase(){f=-1.95},update(D,N){y.intensity=13+Math.sin(D*3.1)*.35,m+=(f-m)*Math.min(1,N*5),g.rotation.x=m}}}const xd="Bortle / SQM 参考 World Atlas of Artificial Night Sky Brightness 与 Light Pollution Atlas 2020；夜光采样来自 NASA GIBS VIIRS Black Marble",hn={lijiang:{id:"lijiang",name:"丽江高美古",region:"云南",latitude:26.7,longitude:100.03,altitudeM:3190,travelCost:13e3,aurora:!1,bortle:2,sqm:21.78,description:"海拔 3190 米的社团老站点，空气干透，银河核心从南天升起。你的主场，装备都在这儿。"},greenland:{id:"greenland",name:"康克鲁斯瓦格",region:"格陵兰",latitude:67.0087,longitude:-50.7093,altitudeM:50,travelCost:17e3,aurora:!0,bortle:2,sqm:21.88,description:"北极圈内、冰盖边缘的苔原小镇。没有树，没有光污染，冬天整夜都是天文夜；运气好时北天会挂起绿色极光。"},desert:{id:"desert",name:"塔克拉玛干南缘",region:"新疆",latitude:38.95,longitude:83.2,altitudeM:1180,travelCost:15e3,aurora:!1,bortle:1,sqm:22,description:"塔克拉玛干沙漠南缘的戈壁营地。终年干燥少云，方圆百公里没有城市灯光，肉眼就能看到 7 等星；白天风沙大，夜里冷得很快。"}},vy="lijiang",Xh={5:40,6:80,7:160},qh={5:20,6:40,7:80},gn=512;function bp(n,t,e){const i=Xh[e]??Xh[5],s=qh[e]??qh[5],a=360/i,r=180/s,o=((t+180)%360+360)%360,l=Math.min(i-1,Math.max(0,Math.floor(o/a))),c=Math.min(s-1,Math.max(0,Math.floor((90-n)/r))),d=(o-l*a)/a*gn,u=(90-n-c*r)/r*gn;return{url:`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/VIIRS_Black_Marble/default/default/500m/${e}/${c}/${l}.png`,x:d,y:u,tileLon:a,tileLat:r}}function xy(n,t=5){const e=hn[n];return bp(e.latitude,e.longitude,t).url}function _y(n){return new Promise((t,e)=>{const i=new Image;i.crossOrigin="anonymous";let s=!1;const a=o=>{s||(s=!0,window.clearTimeout(r),o?t(i):e(new Error("Black Marble tile load failed")))},r=window.setTimeout(()=>a(!1),12e3);i.onload=()=>a(!0),i.onerror=()=>a(!1),i.src=n})}function My(n){return n<.05?"几乎无人工灯光":n<.5?"极微弱灯光":n<2?"轻微灯光":n<6?"中等灯光":"明显灯光"}async function yy(n){const t=hn[n],e=bp(t.latitude,t.longitude,5);try{const i=await _y(e.url),s=document.createElement("canvas");s.width=gn,s.height=gn;const a=s.getContext("2d");if(!a)return null;a.drawImage(i,0,0,gn,gn);const r=a.getImageData(0,0,gn,gn).data,o=1,l=Math.max(0,Math.floor(e.x-o/e.tileLon*gn)),c=Math.min(gn-1,Math.ceil(e.x+o/e.tileLon*gn)),d=Math.max(0,Math.floor(e.y-o/e.tileLat*gn)),u=Math.min(gn-1,Math.ceil(e.y+o/e.tileLat*gn));let h=0,p=0;for(let m=d;m<=u;m+=1){const f=(m-e.y)*e.tileLat/gn;for(let x=l;x<=c;x+=1){const M=(x-e.x)*e.tileLon/gn;if(M*M+f*f>o*o)continue;const _=(m*gn+x)*4,C=r[_],w=r[_+1],A=r[_+2];h+=Math.max(0,(C+w)/2-A),p+=1}}const g=p>0?h/p:0,v=Math.min(100,Math.max(0,Math.round(Math.log10(1+g*10)*45)));return{location:n,tileUrl:e.url,warmMean:g,index:v,label:My(g),sampledAt:Date.now()}}catch{return null}}const Lr=[{id:"stock",name:"社团的入门微单",price:0,exposureScale:1,tipBonus:1,description:"凑合能用，高感噪点明显，长曝光得多等一会儿。"},{id:"aps",name:"APS-C 星野相机",price:1500,exposureScale:.7,tipBonus:1.3,description:"高感更好，同样的曝光能省三成时间，出片也干净些。"},{id:"full",name:"全画幅天文改机",price:3600,exposureScale:.45,tipBonus:1.7,description:"拆掉红外截止滤镜，Hα 星云一片红，社区最爱看这种。"}];function Sy(n){return Lr.find(t=>t.id===n)??Lr[0]}const wp=[{id:"bounty-moon",title:"月面特写",targetId:"moon",reward:350,detail:"社区编辑部想要一张清晰的月面：把月球放进主镜，按 R 记录后上传。"},{id:"bounty-ring",title:"环状星云专题",targetId:"m57",reward:480,detail:"行星状星云专题：在目镜里对准 M57 环状星云，记录一张上传。"},{id:"bounty-hercules",title:"武仙座球状星团",targetId:"m13",reward:430,detail:"夏季深空专题：M13 是北天最亮的球状星团，记录一张就够。"}];function Ko(n,t){return wp.find(e=>!t.has(e.id)&&e.targetId===n.targetId)}const _i=[{id:"vega",name:"织女星",catalog:"α Lyr",kind:"star",ra:279.2347,dec:38.7837,magnitude:.03,sizeArcmin:0,description:"天琴座最亮星，夏季大三角的直角顶点，是校准寻星镜最方便的目标。"},{id:"sirius",name:"天狼星",catalog:"α CMa",kind:"star",ra:101.2872,dec:-16.7161,magnitude:-1.46,sizeArcmin:0,description:"全天最亮的恒星，冬季夜空的主角，低空时闪烁得厉害。"},{id:"arcturus",name:"大角星",catalog:"α Boo",kind:"star",ra:213.9153,dec:19.1824,magnitude:-.05,sizeArcmin:0,description:"橙色巨星，沿北斗七星斗柄的弧线延长即可找到。"},{id:"altair",name:"牛郎星",catalog:"α Aql",kind:"star",ra:297.6958,dec:8.8683,magnitude:.76,sizeArcmin:0,description:"夏季大三角的另一角，两侧各有一颗暗星相伴。"},{id:"deneb",name:"天津四",catalog:"α Cyg",kind:"star",ra:310.358,dec:45.2803,magnitude:1.25,sizeArcmin:0,description:"天鹅座尾部的蓝白色超巨星，银河光带中的路标。"},{id:"polaris",name:"北极星",catalog:"α UMi",kind:"star",ra:37.9546,dec:89.2641,magnitude:1.98,sizeArcmin:0,description:"几乎就在天球北极上，极轴对准就是把它放进取景器的十字中心。"},{id:"capella",name:"五车二",catalog:"α Aur",kind:"star",ra:79.1723,dec:45.998,magnitude:.08,sizeArcmin:0,description:"御夫座的黄色巨星，秋季傍晚从东北方升起。"},{id:"antares",name:"心宿二",catalog:"α Sco",kind:"star",ra:247.3519,dec:-26.432,magnitude:1.06,sizeArcmin:0,description:"天蝎座心脏，明显的橙红色，低空时颜色更容易看出。"},{id:"m31",name:"仙女座星系",catalog:"M31 / NGC 224",kind:"galaxy",ra:10.6847,dec:41.2692,magnitude:3.4,sizeArcmin:178,description:"距离我们最近的大型旋涡星系。视直径比满月还大，但表面亮度低，必须用低倍率目镜。"},{id:"m42",name:"猎户座大星云",catalog:"M42 / NGC 1976",kind:"nebula",ra:83.8221,dec:-5.3911,magnitude:4,sizeArcmin:85,description:"猎户座腰带下方那团朦胧的光，是恒星正在诞生的地方。"},{id:"m45",name:"昴星团",catalog:"M45",kind:"cluster",ra:56.75,dec:24.1167,magnitude:1.6,sizeArcmin:110,description:"七姊妹星团，裸眼就能看到六颗以上，望远镜里会挤满整个视场。"},{id:"m13",name:"武仙座球状星团",catalog:"M13 / NGC 6205",kind:"cluster",ra:250.4233,dec:36.4613,magnitude:5.8,sizeArcmin:20,description:"北天最壮观的球状星团，约三十万颗恒星紧紧聚在一起。"},{id:"m57",name:"环状星云",catalog:"M57 / NGC 6720",kind:"planetary",ra:283.396,dec:33.029,magnitude:8.8,sizeArcmin:1.4,description:"天琴座的小烟圈，需要高倍率才能看清环的形状，是考验视宁度的目标。"},{id:"m51",name:"涡状星系",catalog:"M51 / NGC 5194",kind:"galaxy",ra:202.4696,dec:47.1952,magnitude:8.4,sizeArcmin:11,description:"正对着我们的旋涡星系，在暗夜里能看到两条旋臂的轮廓。"},{id:"m81",name:"波德星系",catalog:"M81 / NGC 3031",kind:"galaxy",ra:148.8882,dec:69.0653,magnitude:6.9,sizeArcmin:27,description:"大熊座里的亮星系，与 M82 组成一对，适合练习星桥法寻星。"},{id:"m44",name:"蜂巢星团",catalog:"M44 / NGC 2632",kind:"cluster",ra:130.1,dec:19.98,magnitude:3.7,sizeArcmin:95,description:"巨蟹座中心的疏散星团，肉眼看上去是一小片模糊的光斑。"},{id:"betelgeuse",name:"参宿四",catalog:"α Ori",kind:"star",ra:88.7929,dec:7.4071,magnitude:.5,sizeArcmin:0,description:"猎户座肩上的红超巨星，颜色明显偏橙，亮度还会有缓慢变化。"},{id:"rigel",name:"参宿七",catalog:"β Ori",kind:"star",ra:78.6345,dec:-8.2016,magnitude:.13,sizeArcmin:0,description:"猎户座脚上的蓝白色超巨星，和参宿四一冷一暖，是冬天最好认的一对。"},{id:"procyon",name:"南河三",catalog:"α CMi",kind:"star",ra:114.8255,dec:5.225,magnitude:.34,sizeArcmin:0,description:"冬季大三角的一角，离天狼星很近，常被拿来当寻星的中转站。"},{id:"aldebaran",name:"毕宿五",catalog:"α Tau",kind:"star",ra:68.9802,dec:16.5093,magnitude:.85,sizeArcmin:0,description:"金牛座的眼睛，橙色非常醒目，旁边就是 V 形的毕星团。"},{id:"spica",name:"角宿一",catalog:"α Vir",kind:"star",ra:201.2983,dec:-11.1614,magnitude:.97,sizeArcmin:0,description:"室女座最亮星，沿北斗斗柄的弧线继续延伸就能找到。"},{id:"regulus",name:"轩辕十四",catalog:"α Leo",kind:"star",ra:152.093,dec:11.9672,magnitude:1.36,sizeArcmin:0,description:"狮子座的心脏，几乎就在黄道上，行星经过时离它很近。"},{id:"pollux",name:"北河三",catalog:"β Gem",kind:"star",ra:116.329,dec:28.0262,magnitude:1.14,sizeArcmin:0,description:'双子座里偏橙的一颗，和北河二组成一对明亮的"双生子"。'},{id:"fomalhaut",name:"北落师门",catalog:"α PsA",kind:"star",ra:344.4127,dec:-29.6222,magnitude:1.16,sizeArcmin:0,description:"秋季南天孤零零的一颗亮星，周围大片空域没有别的亮星。"},{id:"albireo",name:"辇道增七",catalog:"β Cyg",kind:"star",ra:292.6804,dec:27.9597,magnitude:3.05,sizeArcmin:0,description:"天鹅座的头，望远镜里能拆成金黄与蓝色两颗，是最有名的双星之一。"},{id:"alkaid",name:"摇光",catalog:"η UMa",kind:"star",ra:206.8852,dec:49.3133,magnitude:1.86,sizeArcmin:0,description:"北斗七星斗柄末端，顺着斗柄弧线就能找回大角星和角宿一。"},{id:"dubhe",name:"天枢",catalog:"α UMa",kind:"star",ra:165.932,dec:61.751,magnitude:1.79,sizeArcmin:0,description:"北斗七星斗口的指极星，和天璇连线延长五倍就是北极星。"},{id:"alnilam",name:"参宿二",catalog:"ε Ori",kind:"star",ra:84.0534,dec:-1.2019,magnitude:1.69,sizeArcmin:0,description:"猎户座腰带正中间那颗，腰带三星在目镜里能一次装下。"},{id:"sadr",name:"天津一",catalog:"γ Cyg",kind:"star",ra:305.5571,dec:40.2567,magnitude:2.23,sizeArcmin:0,description:"天鹅十字的交叉点，就浸在银河最浓的一段里，周围星云很多。"},{id:"rasalhague",name:"侯",catalog:"α Oph",kind:"star",ra:263.7336,dec:12.56,magnitude:2.08,sizeArcmin:0,description:"蛇夫座最亮星，夏天晚上从南方升起，附近是密集的银河星场。"},{id:"m8",name:"礁湖星云",catalog:"M8 / NGC 6523",kind:"nebula",ra:270.9042,dec:-24.3867,magnitude:6,sizeArcmin:90,description:"人马座方向一大片发光气体，中间被暗尘带切开，低倍率下最壮观。"},{id:"m20",name:"三叶星云",catalog:"M20 / NGC 6514",kind:"nebula",ra:270.675,dec:-22.9717,magnitude:6.3,sizeArcmin:28,description:"被三道暗尘带分成三瓣的发射星云，和礁湖星云只隔一个视场。"},{id:"m16",name:"鹰状星云",catalog:"M16 / NGC 6611",kind:"nebula",ra:274.7,dec:-13.7833,magnitude:6,sizeArcmin:35,description:'包含"创生之柱"的星云，目视只能看到一小团雾气和嵌入的星团。'},{id:"m17",name:"欧米伽星云",catalog:"M17 / NGC 6618",kind:"nebula",ra:275.1962,dec:-16.1717,magnitude:6,sizeArcmin:46,description:"形状像一只展翅的天鹅，人马座银河段里表面亮度最高的星云之一。"},{id:"m22",name:"人马座球状星团",catalog:"M22 / NGC 6656",kind:"cluster",ra:279.0997,dec:-23.9047,magnitude:5.1,sizeArcmin:32,description:"全天最亮的球状星团之一，视直径很大，低倍率下像一团散开的星尘。"},{id:"m11",name:"野鸭星团",catalog:"M11 / NGC 6705",kind:"cluster",ra:282.7662,dec:-6.2717,magnitude:5.8,sizeArcmin:14,description:"盾牌座里非常密集的疏散星团，形状像一群飞起的野鸭。"},{id:"m27",name:"哑铃星云",catalog:"M27 / NGC 6853",kind:"planetary",ra:299.9016,dec:22.7211,magnitude:7.4,sizeArcmin:8,description:"狐狸座的行星状星云，两个亮瓣连成哑铃形，小口径也能看出形状。"},{id:"m15",name:"飞马座球状星团",catalog:"M15 / NGC 7078",kind:"cluster",ra:322.493,dec:12.167,magnitude:6.2,sizeArcmin:18,description:"核心极其致密的球状星团，高倍率下中心几乎糊成一个亮点。"},{id:"m2",name:"宝瓶座球状星团",catalog:"M2 / NGC 7089",kind:"cluster",ra:323.3625,dec:-.8233,magnitude:6.5,sizeArcmin:16,description:"秋季南方天空里的球状星团，边缘的星点能一颗颗分辨出来。"},{id:"m3",name:"猎犬座球状星团",catalog:"M3 / NGC 5272",kind:"cluster",ra:205.5483,dec:28.3773,magnitude:6.2,sizeArcmin:18,description:"北天最漂亮的球状星团之一，六寸以上口径能解析出大量单星。"},{id:"m5",name:"巨蛇座球状星团",catalog:"M5 / NGC 5904",kind:"cluster",ra:229.6383,dec:2.081,magnitude:5.6,sizeArcmin:23,description:"被很多爱好者认为比 M13 更好看的球状星团，核心很亮。"},{id:"m92",name:"武仙座第二星团",catalog:"M92 / NGC 6341",kind:"cluster",ra:259.2808,dec:43.1359,magnitude:6.4,sizeArcmin:14,description:"和 M13 同在武仙座，但更紧凑，核心在低倍率下更亮。"},{id:"m6",name:"蝴蝶星团",catalog:"M6 / NGC 6405",kind:"cluster",ra:265.0833,dec:-32.2167,magnitude:4.2,sizeArcmin:25,description:"天蝎座尾部张开翅膀的疏散星团，和 M7 一起用低倍率扫过最舒服。"},{id:"m7",name:"托勒密星团",catalog:"M7 / NGC 6475",kind:"cluster",ra:268.4625,dec:-34.7933,magnitude:3.3,sizeArcmin:80,description:"日记时代就有记录的亮星团，肉眼像一小片牛奶，视场里能铺满亮星。"},{id:"m35",name:"双子座疏散星团",catalog:"M35 / NGC 2168",kind:"cluster",ra:92.2717,dec:24.3333,magnitude:5.3,sizeArcmin:28,description:"双子座脚边的大星团，和旁边更远的 NGC 2158 同框很有层次。"},{id:"m82",name:"雪茄星系",catalog:"M82 / NGC 3034",kind:"galaxy",ra:148.9685,dec:69.6797,magnitude:8.4,sizeArcmin:11,description:"侧对着我们的星暴星系，形状细长，和 M81 出现在同一个低倍视场里。"},{id:"m104",name:"草帽星系",catalog:"M104 / NGC 4594",kind:"galaxy",ra:189.9976,dec:-11.6231,magnitude:8,sizeArcmin:9,description:"侧向旋涡星系，暗尘带横穿亮核，像一顶墨西哥草帽。"},{id:"m33",name:"三角座星系",catalog:"M33 / NGC 598",kind:"galaxy",ra:23.4621,dec:30.6599,magnitude:5.7,sizeArcmin:73,description:"本星系群第三大星系，视直径很大但表面亮度极低，最好用寻星镜扫。"},{id:"m1",name:"蟹状星云",catalog:"M1 / NGC 1952",kind:"nebula",ra:83.6324,dec:22.0145,magnitude:8.4,sizeArcmin:6,description:"公元 1054 年超新星的遗迹，金牛座里一片细长的模糊光斑。"},{id:"m97",name:"猫头鹰星云",catalog:"M97 / NGC 3587",kind:"planetary",ra:168.6988,dec:55.019,magnitude:9.9,sizeArcmin:3.4,description:"大熊座里的行星状星云，两个暗斑像猫头鹰的眼睛，需要较高倍率。"},{id:"m101",name:"风车星系",catalog:"M101 / NGC 5457",kind:"galaxy",ra:210.8024,dec:54.3487,magnitude:7.9,sizeArcmin:29,description:"正面对着我们的大旋涡星系，表面亮度低，适合在极暗的夜里挑战。"},{id:"m4",name:"天蝎座球状星团",catalog:"M4 / NGC 6121",kind:"cluster",ra:245.8967,dec:-26.5253,magnitude:5.9,sizeArcmin:26,description:"离我们最近的球状星团之一，结构很松，心宿二旁边就能找到。"},{id:"m10",name:"蛇夫座球状星团",catalog:"M10 / NGC 6254",kind:"cluster",ra:254.2877,dec:-4.1003,magnitude:6.6,sizeArcmin:20,description:"夏夜蛇夫座里一团温柔的星光，和 M12 相距不到一个视场。"},{id:"m12",name:"蛇夫座第二星团",catalog:"M12 / NGC 6218",kind:"cluster",ra:255.3025,dec:-1.949,magnitude:6.7,sizeArcmin:16,description:"结构比 M10 更松散，核心不那么集中，看起来像一片浓缩的星云。"},{id:"m23",name:"人马座疏散星团",catalog:"M23 / NGC 6494",kind:"cluster",ra:269.2667,dec:-19.0167,magnitude:5.5,sizeArcmin:27,description:"银河背景前的一片亮星，和周围的星场混在一起，需要仔细分辨。"},{id:"m25",name:"人马座亮星团",catalog:"M25 / IC 4725",kind:"cluster",ra:277.8583,dec:-19.25,magnitude:4.6,sizeArcmin:32,description:"视直径大、亮星多，低倍率下像一撮撒在银河上的白糖。"},{id:"m55",name:"人马座大球状星团",catalog:"M55 / NGC 6809",kind:"cluster",ra:294.9988,dec:-30.9647,magnitude:6.3,sizeArcmin:19,description:"南方低空的大球状星团，星点松散，适合低倍率整体欣赏。"},{id:"m56",name:"天琴座球状星团",catalog:"M56 / NGC 6779",kind:"cluster",ra:289.1483,dec:30.1833,magnitude:8.3,sizeArcmin:8.8,description:"夹在天琴座与天鹅座之间的小球状星团，要仔细在银河里找。"},{id:"m71",name:"天箭座星团",catalog:"M71 / NGC 6838",kind:"cluster",ra:298.4437,dec:18.7792,magnitude:8.2,sizeArcmin:7.2,description:"介于疏散与球状之间的星团，看起来像一小团很松的星雾。"},{id:"m76",name:"小哑铃星云",catalog:"M76 / NGC 650",kind:"planetary",ra:25.5817,dec:51.5753,magnitude:10.1,sizeArcmin:2.7,description:"英仙座里最小的梅西耶天体之一，形状像一只很小的哑铃。"},{id:"m34",name:"英仙座疏散星团",catalog:"M34 / NGC 1039",kind:"cluster",ra:40.525,dec:42.7167,magnitude:5.5,sizeArcmin:35,description:"英仙座里一大片松散的亮星，双筒镜里最漂亮，望远镜反而装不下。"},{id:"m103",name:"仙后座疏散星团",catalog:"M103 / NGC 581",kind:"cluster",ra:23.34,dec:60.6583,magnitude:7.4,sizeArcmin:6,description:"仙后座 W 形旁边的小星团，几颗亮星排成很紧凑的一小簇。"},{id:"m39",name:"天鹅座疏散星团",catalog:"M39 / NGC 7092",kind:"cluster",ra:323.05,dec:48.4333,magnitude:4.6,sizeArcmin:32,description:"天鹅座尾部一大片稀疏亮星，用最低倍率或寻星镜看最合适。"},{id:"m47",name:"船尾座疏散星团",catalog:"M47 / NGC 2422",kind:"cluster",ra:114.15,dec:-14.4833,magnitude:4.4,sizeArcmin:30,description:"冬季银河里非常亮的疏散星团，和 M46 几乎贴在一起。"},{id:"m46",name:"船尾座星云团",catalog:"M46 / NGC 2437",kind:"cluster",ra:115.4167,dec:-14.8167,magnitude:6.1,sizeArcmin:27,description:'星团里嵌着一枚行星状星云，是少见的"星团加星云"组合。'},{id:"m78",name:"猎户座反射星云",catalog:"M78 / NGC 2068",kind:"nebula",ra:86.6908,dec:.0792,magnitude:8.3,sizeArcmin:8,description:"猎户座里最亮的反射星云，两团蓝色雾气夹着几颗年轻恒星。"},{id:"m63",name:"向日葵星系",catalog:"M63 / NGC 5055",kind:"galaxy",ra:198.9555,dec:42.0293,magnitude:8.6,sizeArcmin:12,description:"猎犬座里的旋涡星系，细长的旋臂像向日葵的花瓣。"},{id:"m87",name:"室女座 A 星系",catalog:"M87 / NGC 4486",kind:"galaxy",ra:187.7059,dec:12.3911,magnitude:8.6,sizeArcmin:8,description:"室女座星系团中心的大椭圆星系，也是第一张黑洞照片的主角。"},{id:"mars",name:"火星",catalog:"Mars",kind:"planet",ra:0,dec:0,magnitude:.6,sizeArcmin:.22,description:"橙红色的圆面，视直径随地球与火星的距离变化，冲日前后最大；暗色斑块与白色极冠在好天气里能看出来。"},{id:"jupiter",name:"木星",catalog:"Jupiter",kind:"planet",ra:0,dec:0,magnitude:-2.2,sizeArcmin:.67,description:"四颗伽利略卫星按真实轨道位置绕木星运行，云带与大红斑要等视宁度好的时候才看得清。"},{id:"saturn",name:"土星",catalog:"Saturn",kind:"planet",ra:0,dec:0,magnitude:.7,sizeArcmin:.75,description:"小望远镜里也能看到环，只是口径越大，卡西尼环缝和环面细节才越清楚。"},{id:"moon",name:"月球",catalog:"Luna",kind:"moon",ra:0,dec:0,magnitude:-12.7,sizeArcmin:31,description:"离我们最近的天体，也是唯一能用小望远镜看清地形的目标。"}],by=new Set(_i.filter(n=>n.kind==="galaxy"||n.kind==="nebula"||n.kind==="cluster"||n.kind==="planetary").map(n=>n.id));function bi(n){return _i.find(t=>t.id===n)}function xs(n){switch(n){case"star":return"恒星";case"moon":return"月球";case"planet":return"行星";case"galaxy":return"星系";case"nebula":return"星云";case"cluster":return"星团";case"planetary":return"行星状星云"}}function wy(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Ep(n){const t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`}const Yh=["moon","jupiter","saturn","mars","m31","m42","m45","m13","m57","m51","m81","m44","m8","m27","m22","m11","m104","m1","vega","sirius","albireo","m78","m101","m33"],Zh=["nebula","cluster","galaxy","planetary","planet","moon","star"],Kh=[{lensMm:50,title:"50 mm 星野长曝光",detail:"用 50 mm 镜头拍一张星空照片并存入日志。"},{lensMm:25,title:"25 mm 广角星野",detail:"用 25 mm 镜头拍一张星空照片并存入日志。"},{lensMm:85,title:"85 mm 追踪星野",detail:"用 85 mm 镜头拍一张星空照片并存入日志。"},{lensMm:8,title:"8 mm 全天星空",detail:"用 8 mm 镜头拍一张全天星空照片并存入日志。"},{meteors:1,title:"捕捉一颗流星",detail:"拍一张至少包含 1 条流星的星空照片。"},{meteors:2,title:"流星双连拍",detail:"拍一张至少包含 2 条流星的星空照片。"}];function Ap(n){const t=Ep(n),e=wy(t),i=Yh[e%Yh.length],s=bi(i),a=360+(e>>3)%5*40,r=Zh[(e>>7)%Zh.length],o=220+(e>>11)%4*30,l=Kh[(e>>13)%Kh.length],c=260+(e>>17)%4*35;return[{id:`${t}-0`,dateKey:t,title:s?`观测 ${s.name}`:`观测 ${i}`,detail:s?`在目镜里对准 ${s.name}（${s.catalog}）并按 R 记录。`:"在目镜里对准指定目标并按 R 记录。",reward:a,goal:{type:"target",targetId:i}},{id:`${t}-1`,dateKey:t,title:`记录一个${xs(r)}`,detail:`用任意望远镜观测并记录一个${xs(r)}。`,reward:o,goal:{type:"kind",kind:r}},{id:`${t}-2`,dateKey:t,title:l.title,detail:l.detail,reward:c,goal:{type:"photo",lensMm:l.lensMm,meteors:l.meteors}}]}function Ey(n,t){const e=n.goal;return e.type==="target"?t.targetId===e.targetId:e.type==="kind"?bi(t.targetId)?.kind===e.kind:!(t.kind!=="星空照片"||e.lensMm!==void 0&&t.targetId!==`photo-${e.lensMm}`||e.meteors!==void 0&&(t.meteors??0)<e.meteors)}function Ay(n,t,e){return t.find(i=>!e.has(i.id)&&Ey(i,n))}const Tp=[{id:"codex-10",count:10,reward:300,title:"初窥门径"},{id:"codex-25",count:25,reward:650,title:"巡天达人"},{id:"codex-45",count:45,reward:1200,title:"深空猎手"},{id:"codex-72",count:72,reward:2500,title:"全天图鉴"}],Ty=["北","东北","东","东南","南","西南","西","西北"];function Cy(n){const t=Math.round((n%360+360)%360/45)%8;return Ty[t]}function Ry(n){const t=e=>String(e).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}`}function us(n){return Ry(n)}function Py(n,t,e,i){const s=Xn(t),a=An(s,i);let r=n.ra,o=n.dec;if(n.kind==="moon"){const c=Es(s);r=c.ra,o=c.dec}else if(n.kind==="planet"){const c=aa(n.id,s);r=c.ra,o=c.dec}if(!Number.isFinite(r)||!Number.isFinite(o))return null;const l=We(r,o,a,e);return{altitude:l.altitude,azimuth:l.azimuth}}function Ly(n,t,e,i){const s=new Date(n),a=new Date(n.getTime()+12*36e5),r=48,o=(a.getTime()-s.getTime())/r,l=[];for(let x=0;x<=r;x+=1){const M=new Date(s.getTime()+o*x),_=Xn(M),C=An(_,e),w=Iy(_,C,t);l.push(w.altitude)}const c=[];for(let x=0;x<=r;x+=1)l[x]<-6&&c.push(x);const d=c.length>0?new Date(s.getTime()+o*c[0]):null,u=c.length>0?new Date(s.getTime()+o*c[c.length-1]):null,h=i.cloud*2.2,p=[];for(const x of _i){let M=-90,_=null,C=0,w=null,A=null,R=0;for(let k=0;k<=r;k+=1){if(l[k]>=-6)continue;const W=new Date(s.getTime()+o*k),B=Py(x,W,t,e);B&&(B.altitude>=15&&(R+=1,w||(w=W),A=W),B.altitude>M&&(M=B.altitude,_=W,C=B.azimuth))}if(!_||M<15||R<2)continue;const S=x.kind==="moon"?0:x.kind==="planet"?.6:Math.max(0,6-x.magnitude)*.12,y=Math.min(1,M/70),L=x.kind==="galaxy"||x.kind==="nebula"||x.kind==="planetary"?.35:x.kind==="planet"?.4:x.kind==="moon"?.25:x.kind==="cluster"?.2:.05,D=Dy(n,t,e)*(x.kind==="moon"?0:.35),N=y*1.4+L+S-h-D;p.push({targetId:x.id,name:x.name,kind:xs(x.kind),magnitude:x.magnitude,maxAltitude:M,bestTime:_,startTime:w,endTime:A,direction:Cy(C),score:N,note:x.description})}p.sort((x,M)=>M.score-x.score);const g=Es(Xn(n)),v=KM(g.phase),m=g.phase>.75?"月光较强，深空天体反差会明显下降，优先看月球和行星。":g.phase<.2?"月光很弱，是观测深空天体和银河的好时机。":"月光会影响深空观测，尽量选择背向月亮的方向。",f=`云量 ${Math.round(i.cloud*100)}% · 视宁度 ${i.seeingLabel}${i.live?" · 实时天气":" · 离线模拟"}`;return{windowStart:s,windowEnd:a,darkStart:d,darkEnd:u,items:p.slice(0,10),moon:{phase:g.phase,text:`${v} · 被照亮 ${(g.phase*100).toFixed(0)}%`,note:m},weather:f}}function Iy(n,t,e){const i=ns(n);return We(i.ra,i.dec,t,e)}function Dy(n,t,e){const i=Xn(n),s=Es(i),a=An(i,e),r=We(s.ra,s.dec,a,t);return r.altitude<0?0:Math.pow(s.phase,2)*Math.min(1,r.altitude/25)*.5}/*!
 * satellite-js v5.0.0
 * (c) 2013 Shashwat Kandadai and UCSC
 * https://github.com/shashwatak/satellite-js
 * License: MIT
 */var Ni=Math.PI,qe=Ni*2,Da=Ni/180,Ny=1440,Uy=398600.8,Jn=6378.135,Xi=60/Math.sqrt(Jn*Jn*Jn/Uy),nc=Jn*Xi/60,zy=1/Xi,Ws=.001082616,Fy=-253881e-11,Oy=-165597e-11,$s=Fy/Ws,Ir=2/3;function By(n,t){for(var e=[31,n%4===0?29:28,31,30,31,30,31,31,30,31,30,31],i=Math.floor(t),s=1,a=0;i>a+e[s-1]&&s<12;)a+=e[s-1],s+=1;var r=s,o=i-a,l=(t-i)*24,c=Math.floor(l);l=(l-c)*60;var d=Math.floor(l),u=(l-d)*60;return{mon:r,day:o,hr:c,minute:d,sec:u}}function jh(n,t,e,i,s,a){var r=arguments.length>6&&arguments[6]!==void 0?arguments[6]:0;return 367*n-Math.floor(7*(n+Math.floor((t+9)/12))*.25)+Math.floor(275*t/9)+e+17210135e-1+((r/6e4+a/60+s)/60+i)/24}function au(n,t,e,i,s,a,r){if(n instanceof Date){var o=n;return jh(o.getUTCFullYear(),o.getUTCMonth()+1,o.getUTCDate(),o.getUTCHours(),o.getUTCMinutes(),o.getUTCSeconds(),o.getUTCMilliseconds())}return jh(n,t,e,i,s,a,r)}function Cp(n,t){var e=n.e3,i=n.ee2,s=n.peo,a=n.pgho,r=n.pho,o=n.pinco,l=n.plo,c=n.se2,d=n.se3,u=n.sgh2,h=n.sgh3,p=n.sgh4,g=n.sh2,v=n.sh3,m=n.si2,f=n.si3,x=n.sl2,M=n.sl3,_=n.sl4,C=n.t,w=n.xgh2,A=n.xgh3,R=n.xgh4,S=n.xh2,y=n.xh3,L=n.xi2,D=n.xi3,N=n.xl2,k=n.xl3,W=n.xl4,B=n.zmol,Q=n.zmos,H=t.init,at=t.opsmode,vt=t.ep,X=t.inclp,st=t.nodep,Ut=t.argpp,q=t.mp,$,dt,et,Mt,wt,Et,Jt,nt,ht,P,mt,it,gt,lt,Pt,ft,T,b,O,Y,tt,j=119459e-10,At=.01675,xt=.00015835218,yt=.0549;tt=Q+j*C,H==="y"&&(tt=Q),Y=tt+2*At*Math.sin(tt),T=Math.sin(Y),P=.5*T*T-.25,mt=-.5*T*Math.cos(Y);var Yt=c*P+d*mt,pt=m*P+f*mt,ut=x*P+M*mt+_*T,_t=u*P+h*mt+p*T,Lt=g*P+v*mt;tt=B+xt*C,H==="y"&&(tt=B),Y=tt+2*yt*Math.sin(tt),T=Math.sin(Y),P=.5*T*T-.25,mt=-.5*T*Math.cos(Y);var Tt=i*P+e*mt,Gt=L*P+D*mt,Wt=N*P+k*mt+W*T,he=w*P+A*mt+R*T,z=S*P+y*mt;return it=Yt+Tt,Pt=pt+Gt,ft=ut+Wt,gt=_t+he,lt=Lt+z,H==="n"&&(it-=s,Pt-=o,ft-=l,gt-=a,lt-=r,X+=Pt,vt+=it,Mt=Math.sin(X),et=Math.cos(X),X>=.2?(lt/=Mt,gt-=et*lt,Ut+=gt,st+=lt,q+=ft):(Et=Math.sin(st),wt=Math.cos(st),$=Mt*Et,dt=Mt*wt,Jt=lt*wt+Pt*et*Et,nt=-lt*Et+Pt*et*wt,$+=Jt,dt+=nt,st%=qe,st<0&&at==="a"&&(st+=qe),b=q+Ut+et*st,ht=ft+gt-Pt*st*Mt,b+=ht,O=st,st=Math.atan2($,dt),st<0&&at==="a"&&(st+=qe),Math.abs(O-st)>Ni&&(st<O?st+=qe:st-=qe),q+=ft,Ut=b-q-et*st)),{ep:vt,inclp:X,nodep:st,argpp:Ut,mp:q}}function ky(n){var t=n.epoch,e=n.ep,i=n.argpp,s=n.tc,a=n.inclp,r=n.nodep,o=n.np,l,c,d,u,h,p,g,v,m,f,x,M,_,C,w,A,R,S,y,L,D,N,k,W,B,Q,H,at,vt,X,st,Ut,q,$,dt,et,Mt,wt,Et,Jt,nt,ht,P,mt,it,gt,lt,Pt,ft,T,b,O,Y,tt,j,At,xt,yt,Yt,pt,ut,_t,Lt,Tt=.01675,Gt=.0549,Wt=29864797e-13,he=47968065e-14,z=.39785416,St=.91744867,J=.1945905,rt=-.98088458,It=o,Rt=e,Qt=Math.sin(r),ge=Math.cos(r),xe=Math.sin(i),ct=Math.cos(i),Nt=Math.sin(a),K=Math.cos(a),$t=Rt*Rt,se=1-$t,Bt=Math.sqrt(se),te=0,Ye=0,Fe=0,fn=0,Tn=0,ln=t+18261.5+s/1440,Xe=(4.523602-.00092422029*ln)%qe,Ae=Math.sin(Xe),Te=Math.cos(Xe),is=.91375164-.03568096*Te,ss=Math.sqrt(1-is*is),E=.089683511*Ae/ss,F=Math.sqrt(1-E*E),V=5.8351514+.001944368*ln,Z=.39785416*Ae/ss,G=F*Te+.91744867*E*Ae;Z=Math.atan2(Z,G),Z+=V-Xe;var bt=Math.cos(Z),Ot=Math.sin(Z);L=J,D=rt,W=St,B=z,N=ge,k=Qt,x=Wt;for(var Xt=1/It,Ht=0;Ht<2;)Ht+=1,l=L*N+D*W*k,d=-D*N+L*W*k,g=-L*k+D*W*N,v=D*B,m=D*k+L*W*N,f=L*B,c=K*g+Nt*v,u=K*m+Nt*f,h=-Nt*g+K*v,p=-Nt*m+K*f,M=l*ct+c*xe,_=d*ct+u*xe,C=-l*xe+c*ct,w=-d*xe+u*ct,A=h*xe,R=p*xe,S=h*ct,y=p*ct,ut=12*M*M-3*C*C,_t=24*M*_-6*C*w,Lt=12*_*_-3*w*w,O=3*(l*l+c*c)+ut*$t,Y=6*(l*d+c*u)+_t*$t,tt=3*(d*d+u*u)+Lt*$t,j=-6*l*h+$t*(-24*M*S-6*C*A),At=-6*(l*p+d*h)+$t*(-24*(_*S+M*y)+-6*(C*R+w*A)),xt=-6*d*p+$t*(-24*_*y-6*w*R),yt=6*c*h+$t*(24*M*A-6*C*S),Yt=6*(u*h+c*p)+$t*(24*(_*A+M*R)-6*(w*S+C*y)),pt=6*u*p+$t*(24*_*R-6*w*y),O=O+O+se*ut,Y=Y+Y+se*_t,tt=tt+tt+se*Lt,lt=x*Xt,gt=-.5*lt/Bt,Pt=lt*Bt,it=-15*Rt*Pt,ft=M*C+_*w,T=_*C+M*w,b=_*w-M*C,Ht===1&&(Q=it,H=gt,at=lt,vt=Pt,X=ft,st=T,Ut=b,q=O,$=Y,dt=tt,et=j,Mt=At,wt=xt,Et=yt,Jt=Yt,nt=pt,ht=ut,P=_t,mt=Lt,L=bt,D=Ot,W=is,B=ss,N=F*ge+E*Qt,k=Qt*F-ge*E,x=he);var ne=(4.7199672+(.2299715*ln-V))%qe,ae=(6.2565837+.017201977*ln)%qe,qt=2*Q*st,fe=2*Q*Ut,_e=2*H*Mt,Ce=2*H*(wt-et),cn=-2*at*$,Me=-2*at*(dt-q),Kt=-2*at*(-21-9*$t)*Tt,Sn=2*vt*P,ye=2*vt*(mt-ht),Cn=-18*vt*Tt,ii=-2*H*Jt,dn=-2*H*(nt-Et),di=2*it*T,Re=2*it*b,Un=2*gt*At,Cs=2*gt*(xt-j),zn=-2*lt*Y,wi=-2*lt*(tt-O),Ei=-2*lt*(-21-9*$t)*Gt,Zr=2*Pt*_t,Tm=2*Pt*(Lt-ut),Cm=-18*Pt*Gt,Rm=-2*gt*Yt,Pm=-2*gt*(pt-yt);return{snodm:Qt,cnodm:ge,sinim:Nt,cosim:K,sinomm:xe,cosomm:ct,day:ln,e3:Re,ee2:di,em:Rt,emsq:$t,gam:V,peo:te,pgho:fn,pho:Tn,pinco:Ye,plo:Fe,rtemsq:Bt,se2:qt,se3:fe,sgh2:Sn,sgh3:ye,sgh4:Cn,sh2:ii,sh3:dn,si2:_e,si3:Ce,sl2:cn,sl3:Me,sl4:Kt,s1:it,s2:gt,s3:lt,s4:Pt,s5:ft,s6:T,s7:b,ss1:Q,ss2:H,ss3:at,ss4:vt,ss5:X,ss6:st,ss7:Ut,sz1:q,sz2:$,sz3:dt,sz11:et,sz12:Mt,sz13:wt,sz21:Et,sz22:Jt,sz23:nt,sz31:ht,sz32:P,sz33:mt,xgh2:Zr,xgh3:Tm,xgh4:Cm,xh2:Rm,xh3:Pm,xi2:Un,xi3:Cs,xl2:zn,xl3:wi,xl4:Ei,nm:It,z1:O,z2:Y,z3:tt,z11:j,z12:At,z13:xt,z21:yt,z22:Yt,z23:pt,z31:ut,z32:_t,z33:Lt,zmol:ne,zmos:ae}}function Gy(n){var t=n.cosim,e=n.argpo,i=n.s1,s=n.s2,a=n.s3,r=n.s4,o=n.s5,l=n.sinim,c=n.ss1,d=n.ss2,u=n.ss3,h=n.ss4,p=n.ss5,g=n.sz1,v=n.sz3,m=n.sz11,f=n.sz13,x=n.sz21,M=n.sz23,_=n.sz31,C=n.sz33,w=n.t,A=n.tc,R=n.gsto,S=n.mo,y=n.mdot,L=n.no,D=n.nodeo,N=n.nodedot,k=n.xpidot,W=n.z1,B=n.z3,Q=n.z11,H=n.z13,at=n.z21,vt=n.z23,X=n.z31,st=n.z33,Ut=n.ecco,q=n.eccsq,$=n.emsq,dt=n.em,et=n.argpm,Mt=n.inclm,wt=n.mm,Et=n.nm,Jt=n.nodem,nt=n.irez,ht=n.atime,P=n.d2201,mt=n.d2211,it=n.d3210,gt=n.d3222,lt=n.d4410,Pt=n.d4422,ft=n.d5220,T=n.d5232,b=n.d5421,O=n.d5433,Y=n.dedt,tt=n.didt,j=n.dmdt,At=n.dnodt,xt=n.domdt,yt=n.del1,Yt=n.del2,pt=n.del3,ut=n.xfact,_t=n.xlamo,Lt=n.xli,Tt=n.xni,Gt,Wt,he,z,St,J,rt,It,Rt,Qt,ge,xe,ct,Nt,K,$t,se,Bt,te,Ye,Fe,fn,Tn,ln,Xe,Ae,Te,is,ss,E,F,V,Z=17891679e-13,G=21460748e-13,bt=22123015e-14,Ot=17891679e-13,Xt=73636953e-16,Ht=21765803e-16,ne=.0043752690880113,ae=37393792e-14,qt=11428639e-14,fe=.00015835218,_e=119459e-10;nt=0,Et<.0052359877&&Et>.0034906585&&(nt=1),Et>=.00826&&Et<=.00924&&dt>=.5&&(nt=2);var Ce=c*_e*p,cn=d*_e*(m+f),Me=-_e*u*(g+v-14-6*$),Kt=h*_e*(_+C-6),Sn=-_e*d*(x+M);(Mt<.052359877||Mt>Ni-.052359877)&&(Sn=0),l!==0&&(Sn/=l);var ye=Kt-t*Sn;Y=Ce+i*fe*o,tt=cn+s*fe*(Q+H),j=Me-fe*a*(W+B-14-6*$);var Cn=r*fe*(X+st-6),ii=-fe*s*(at+vt);(Mt<.052359877||Mt>Ni-.052359877)&&(ii=0),xt=ye+Cn,At=Sn,l!==0&&(xt-=t/l*ii,At+=ii/l);var dn=0,di=(R+A*ne)%qe;if(dt+=Y*w,Mt+=tt*w,et+=xt*w,Jt+=At*w,wt+=j*w,nt!==0){if(E=Math.pow(Et/Xi,Ir),nt===2){F=t*t;var Re=dt;dt=Ut;var Un=$;$=q,V=dt*$,Nt=-.306-(dt-.64)*.44,dt<=.65?(K=3.616-13.247*dt+16.29*$,se=-19.302+117.39*dt-228.419*$+156.591*V,Bt=-18.9068+109.7927*dt-214.6334*$+146.5816*V,te=-41.122+242.694*dt-471.094*$+313.953*V,Ye=-146.407+841.88*dt-1629.014*$+1083.435*V,Fe=-532.114+3017.977*dt-5740.032*$+3708.276*V):(K=-72.099+331.819*dt-508.738*$+266.724*V,se=-346.844+1582.851*dt-2415.925*$+1246.113*V,Bt=-342.585+1554.908*dt-2366.899*$+1215.972*V,te=-1052.797+4758.686*dt-7193.992*$+3651.957*V,Ye=-3581.69+16178.11*dt-24462.77*$+12422.52*V,dt>.715?Fe=-5149.66+29936.92*dt-54087.36*$+31324.56*V:Fe=1464.74-4664.75*dt+3763.64*$),dt<.7?(ln=-919.2277+4988.61*dt-9064.77*$+5542.21*V,fn=-822.71072+4568.6173*dt-8491.4146*$+5337.524*V,Tn=-853.666+4690.25*dt-8624.77*$+5341.4*V):(ln=-37995.78+161616.52*dt-229838.2*$+109377.94*V,fn=-51752.104+218913.95*dt-309468.16*$+146349.42*V,Tn=-40023.88+170470.89*dt-242699.48*$+115605.82*V),Xe=l*l,Gt=.75*(1+2*t+F),Wt=1.5*Xe,z=1.875*l*(1-2*t-3*F),St=-1.875*l*(1+2*t-3*F),rt=35*Xe*Gt,It=39.375*Xe*Xe,Rt=9.84375*l*(Xe*(1-2*t-5*F)+.33333333*(-2+4*t+6*F)),Qt=l*(4.92187512*Xe*(-2-4*t+10*F)+6.56250012*(1+2*t-3*F)),ge=29.53125*l*(2-8*t+F*(-12+8*t+10*F)),xe=29.53125*l*(-2-8*t+F*(12+8*t-10*F)),is=Et*Et,ss=E*E,Te=3*is*ss,Ae=Te*Ot,P=Ae*Gt*Nt,mt=Ae*Wt*K,Te*=E,Ae=Te*ae,it=Ae*z*se,gt=Ae*St*Bt,Te*=E,Ae=2*Te*Xt,lt=Ae*rt*te,Pt=Ae*It*Ye,Te*=E,Ae=Te*qt,ft=Ae*Rt*Fe,T=Ae*Qt*Tn,Ae=2*Te*Ht,b=Ae*ge*fn,O=Ae*xe*ln,_t=(S+D+D-(di+di))%qe,ut=y+j+2*(N+At-ne)-L,dt=Re,$=Un}nt===1&&(ct=1+$*(-2.5+.8125*$),se=1+2*$,$t=1+$*(-6+6.60937*$),Gt=.75*(1+t)*(1+t),he=.9375*l*l*(1+3*t)-.75*(1+t),J=1+t,J*=1.875*J*J,yt=3*Et*Et*E*E,Yt=2*yt*Gt*ct*Z,pt=3*yt*J*$t*bt*E,yt=yt*he*se*G*E,_t=(S+D+e-di)%qe,ut=y+k+j+xt+At-(L+ne)),Lt=_t,Tt=L,ht=0,Et=L+dn}return{em:dt,argpm:et,inclm:Mt,mm:wt,nm:Et,nodem:Jt,irez:nt,atime:ht,d2201:P,d2211:mt,d3210:it,d3222:gt,d4410:lt,d4422:Pt,d5220:ft,d5232:T,d5421:b,d5433:O,dedt:Y,didt:tt,dmdt:j,dndt:dn,dnodt:At,domdt:xt,del1:yt,del2:Yt,del3:pt,xfact:ut,xlamo:_t,xli:Lt,xni:Tt}}function Jh(n){var t=(n-2451545)/36525,e=-62e-7*t*t*t+.093104*t*t+(876600*3600+8640184812866e-6)*t+67310.54841;return e=e*Da/240%qe,e<0&&(e+=qe),e}function Rp(){return(arguments.length<=0?void 0:arguments[0])instanceof Date||arguments.length>1?Jh(au.apply(void 0,arguments)):Jh.apply(void 0,arguments)}function Hy(n){var t=n.ecco,e=n.epoch,i=n.inclo,s=n.opsmode,a=n.no,r=t*t,o=1-r,l=Math.sqrt(o),c=Math.cos(i),d=c*c,u=Math.pow(Xi/a,Ir),h=.75*Ws*(3*d-1)/(l*o),p=h/(u*u),g=u*(1-p*p-p*(1/3+134*p*p/81));p=h/(g*g),a/=1+p;var v=Math.pow(Xi/a,Ir),m=Math.sin(i),f=v*o,x=1-5*d,M=-x-d-d,_=1/v,C=f*f,w=v*(1-t),A="n",R;if(s==="a"){var S=e-7305,y=Math.floor(S+1e-8),L=S-y,D=.017202791694070362,N=1.7321343856509375,k=5075514194322695e-30,W=D+qe;R=(N+D*y+W*L+S*S*k)%qe,R<0&&(R+=qe)}else R=Rp(e+24332815e-1);return{no:a,method:A,ainv:_,ao:v,con41:M,con42:x,cosio:c,cosio2:d,eccsq:r,omeosq:o,posq:C,rp:w,rteosq:l,sinio:m,gsto:R}}function Vy(n){var t=n.irez,e=n.d2201,i=n.d2211,s=n.d3210,a=n.d3222,r=n.d4410,o=n.d4422,l=n.d5220,c=n.d5232,d=n.d5421,u=n.d5433,h=n.dedt,p=n.del1,g=n.del2,v=n.del3,m=n.didt,f=n.dmdt,x=n.dnodt,M=n.domdt,_=n.argpo,C=n.argpdot,w=n.t,A=n.tc,R=n.gsto,S=n.xfact,y=n.xlamo,L=n.no,D=n.atime,N=n.em,k=n.argpm,W=n.inclm,B=n.xli,Q=n.mm,H=n.xni,at=n.nodem,vt=n.nm,X=.13130908,st=2.8843198,Ut=.37448087,q=5.7686396,$=.95240898,dt=1.8014998,et=1.050833,Mt=4.4108898,wt=.0043752690880113,Et=720,Jt=-720,nt=259200,ht,P,mt,it,gt,lt,Pt,ft,T=0,b=0,O=(R+A*wt)%qe;if(N+=h*w,W+=m*w,k+=M*w,at+=x*w,Q+=f*w,t!==0){(D===0||w*D<=0||Math.abs(w)<Math.abs(D))&&(D=0,H=L,B=y),w>0?ht=Et:ht=Jt;for(var Y=381;Y===381;)t!==2?(Pt=p*Math.sin(B-X)+g*Math.sin(2*(B-st))+v*Math.sin(3*(B-Ut)),gt=H+S,lt=p*Math.cos(B-X)+2*g*Math.cos(2*(B-st))+3*v*Math.cos(3*(B-Ut)),lt*=gt):(ft=_+C*D,mt=ft+ft,P=B+B,Pt=e*Math.sin(mt+B-q)+i*Math.sin(B-q)+s*Math.sin(ft+B-$)+a*Math.sin(-ft+B-$)+r*Math.sin(mt+P-dt)+o*Math.sin(P-dt)+l*Math.sin(ft+B-et)+c*Math.sin(-ft+B-et)+d*Math.sin(ft+P-Mt)+u*Math.sin(-ft+P-Mt),gt=H+S,lt=e*Math.cos(mt+B-q)+i*Math.cos(B-q)+s*Math.cos(ft+B-$)+a*Math.cos(-ft+B-$)+l*Math.cos(ft+B-et)+c*Math.cos(-ft+B-et)+2*(r*Math.cos(mt+P-dt)+o*Math.cos(P-dt)+d*Math.cos(ft+P-Mt)+u*Math.cos(-ft+P-Mt)),lt*=gt),Math.abs(w-D)>=Et?Y=381:(b=w-D,Y=0),Y===381&&(B+=gt*ht+Pt*nt,H+=Pt*ht+lt*nt,D+=ht);vt=H+Pt*b+lt*b*b*.5,it=B+gt*b+Pt*b*b*.5,t!==1?(Q=it-2*at+2*O,T=vt-L):(Q=it-at-k+O,T=vt-L),vt=L+T}return{atime:D,em:N,argpm:k,inclm:W,xli:B,mm:Q,xni:H,nodem:at,dndt:T,nm:vt}}function Pp(n,t){var e,i,s,a,r,o,l,c,d,u,h,p,g,v,m,f,x,M,_,C,w,A,R,S,y,L,D,N=15e-13;n.t=t,n.error=0;var k=n.mo+n.mdot*n.t,W=n.argpo+n.argpdot*n.t,B=n.nodeo+n.nodedot*n.t;d=W,w=k;var Q=n.t*n.t;if(R=B+n.nodecf*Q,x=1-n.cc1*n.t,M=n.bstar*n.cc4*n.t,_=n.t2cof*Q,n.isimp!==1){l=n.omgcof*n.t;var H=1+n.eta*Math.cos(k);o=n.xmcof*(H*H*H-n.delmo),f=l+o,w=k+f,d=W-f,p=Q*n.t,g=p*n.t,x=x-n.d2*Q-n.d3*p-n.d4*g,M+=n.bstar*n.cc5*(Math.sin(w)-n.sinmao),_=_+n.t3cof*p+g*(n.t4cof+n.t*n.t5cof)}A=n.no;var at=n.ecco;if(C=n.inclo,n.method==="d"){v=n.t;var vt={irez:n.irez,d2201:n.d2201,d2211:n.d2211,d3210:n.d3210,d3222:n.d3222,d4410:n.d4410,d4422:n.d4422,d5220:n.d5220,d5232:n.d5232,d5421:n.d5421,d5433:n.d5433,dedt:n.dedt,del1:n.del1,del2:n.del2,del3:n.del3,didt:n.didt,dmdt:n.dmdt,dnodt:n.dnodt,domdt:n.domdt,argpo:n.argpo,argpdot:n.argpdot,t:n.t,tc:v,gsto:n.gsto,xfact:n.xfact,xlamo:n.xlamo,no:n.no,atime:n.atime,em:at,argpm:d,inclm:C,xli:n.xli,mm:w,xni:n.xni,nodem:R,nm:A},X=Vy(vt);at=X.em,d=X.argpm,C=X.inclm,w=X.mm,R=X.nodem,A=X.nm}if(A<=0)return n.error=2,[!1,!1];var st=Math.pow(Xi/A,Ir)*x*x;if(A=Xi/Math.pow(st,1.5),at-=M,at>=1||at<-.001)return n.error=1,[!1,!1];at<1e-6&&(at=1e-6),w+=n.no*_,y=w+d+R,R%=qe,d%=qe,y%=qe,w=(y-d-R)%qe;var Ut=Math.sin(C),q=Math.cos(C),$=at;if(S=C,u=d,D=R,L=w,a=Ut,s=q,n.method==="d"){var dt={inclo:n.inclo,init:"n",ep:$,inclp:S,nodep:D,argpp:u,mp:L,opsmode:n.operationmode},et=Cp(n,dt);if($=et.ep,D=et.nodep,u=et.argpp,L=et.mp,S=et.inclp,S<0&&(S=-S,D+=Ni,u-=Ni),$<0||$>1)return n.error=3,[!1,!1]}n.method==="d"&&(a=Math.sin(S),s=Math.cos(S),n.aycof=-.5*$s*a,Math.abs(s+1)>15e-13?n.xlcof=-.25*$s*a*(3+5*s)/(1+s):n.xlcof=-.25*$s*a*(3+5*s)/N);var Mt=$*Math.cos(u);f=1/(st*(1-$*$));var wt=$*Math.sin(u)+f*n.aycof,Et=L+u+D+f*n.xlcof*Mt,Jt=(Et-D)%qe;c=Jt,m=9999.9;for(var nt=1;Math.abs(m)>=1e-12&&nt<=10;)i=Math.sin(c),e=Math.cos(c),m=1-e*Mt-i*wt,m=(Jt-wt*e+Mt*i-c)/m,Math.abs(m)>=.95&&(m>0?m=.95:m=-.95),c+=m,nt+=1;var ht=Mt*e+wt*i,P=Mt*i-wt*e,mt=Mt*Mt+wt*wt,it=st*(1-mt);if(it<0)return n.error=4,[!1,!1];var gt=st*(1-ht),lt=Math.sqrt(st)*P/gt,Pt=Math.sqrt(it)/gt,ft=Math.sqrt(1-mt);f=P/(1+ft);var T=st/gt*(i-wt-Mt*f),b=st/gt*(e-Mt+wt*f);h=Math.atan2(T,b);var O=(b+b)*T,Y=1-2*T*T;f=1/it;var tt=.5*Ws*f,j=tt*f;n.method==="d"&&(r=s*s,n.con41=3*r-1,n.x1mth2=1-r,n.x7thm1=7*r-1);var At=gt*(1-1.5*j*ft*n.con41)+.5*tt*n.x1mth2*Y;if(At<1)return n.error=6,{position:!1,velocity:!1};h-=.25*j*n.x7thm1*O;var xt=D+1.5*j*s*O,yt=S+1.5*j*s*a*Y,Yt=lt-A*tt*n.x1mth2*O/Xi,pt=Pt+A*tt*(n.x1mth2*Y+1.5*n.con41)/Xi,ut=Math.sin(h),_t=Math.cos(h),Lt=Math.sin(xt),Tt=Math.cos(xt),Gt=Math.sin(yt),Wt=Math.cos(yt),he=-Lt*Wt,z=Tt*Wt,St=he*ut+Tt*_t,J=z*ut+Lt*_t,rt=Gt*ut,It=he*_t-Tt*ut,Rt=z*_t-Lt*ut,Qt=Gt*_t,ge={x:At*St*Jn,y:At*J*Jn,z:At*rt*Jn},xe={x:(Yt*St+pt*It)*nc,y:(Yt*J+pt*Rt)*nc,z:(Yt*rt+pt*Qt)*nc};return{position:ge,velocity:xe}}function Wy(n,t){var e=t.opsmode,i=t.epoch,s=t.xbstar,a=t.xecco,r=t.xargpo,o=t.xinclo,l=t.xmo,c=t.xno,d=t.xnodeo,u,h,p,g,v,m,f,x,M,_,C,w,A,R,S,y,L,D,N,k,W,B,Q,H,at,vt,X,st,Ut,q,$,dt,et,Mt,wt,Et,Jt,nt,ht,P,mt,it,gt,lt,Pt,ft,T,b,O,Y,tt,j,At,xt,yt,Yt,pt=15e-13;n.isimp=0,n.method="n",n.aycof=0,n.con41=0,n.cc1=0,n.cc4=0,n.cc5=0,n.d2=0,n.d3=0,n.d4=0,n.delmo=0,n.eta=0,n.argpdot=0,n.omgcof=0,n.sinmao=0,n.t=0,n.t2cof=0,n.t3cof=0,n.t4cof=0,n.t5cof=0,n.x1mth2=0,n.x7thm1=0,n.mdot=0,n.nodedot=0,n.xlcof=0,n.xmcof=0,n.nodecf=0,n.irez=0,n.d2201=0,n.d2211=0,n.d3210=0,n.d3222=0,n.d4410=0,n.d4422=0,n.d5220=0,n.d5232=0,n.d5421=0,n.d5433=0,n.dedt=0,n.del1=0,n.del2=0,n.del3=0,n.didt=0,n.dmdt=0,n.dnodt=0,n.domdt=0,n.e3=0,n.ee2=0,n.peo=0,n.pgho=0,n.pho=0,n.pinco=0,n.plo=0,n.se2=0,n.se3=0,n.sgh2=0,n.sgh3=0,n.sgh4=0,n.sh2=0,n.sh3=0,n.si2=0,n.si3=0,n.sl2=0,n.sl3=0,n.sl4=0,n.gsto=0,n.xfact=0,n.xgh2=0,n.xgh3=0,n.xgh4=0,n.xh2=0,n.xh3=0,n.xi2=0,n.xi3=0,n.xl2=0,n.xl3=0,n.xl4=0,n.xlamo=0,n.zmol=0,n.zmos=0,n.atime=0,n.xli=0,n.xni=0,n.bstar=s,n.ecco=a,n.argpo=r,n.inclo=o,n.mo=l,n.no=c,n.nodeo=d,n.operationmode=e;var ut=78/Jn+1,_t=42/Jn,Lt=_t*_t*_t*_t;n.init="y",n.t=0;var Tt={ecco:n.ecco,epoch:i,inclo:n.inclo,no:n.no,method:n.method,opsmode:n.operationmode},Gt=Hy(Tt),Wt=Gt.ao,he=Gt.con42,z=Gt.cosio,St=Gt.cosio2,J=Gt.eccsq,rt=Gt.omeosq,It=Gt.posq,Rt=Gt.rp,Qt=Gt.rteosq,ge=Gt.sinio;if(n.no=Gt.no,n.con41=Gt.con41,n.gsto=Gt.gsto,n.a=Math.pow(n.no*zy,-2/3),n.alta=n.a*(1+n.ecco)-1,n.altp=n.a*(1-n.ecco)-1,n.error=0,rt>=0||n.no>=0){if(n.isimp=0,Rt<220/Jn+1&&(n.isimp=1),X=ut,W=Lt,D=(Rt-1)*Jn,D<156){X=D-78,D<98&&(X=20);var xe=(120-X)/Jn;W=xe*xe*xe*xe,X=X/Jn+1}N=1/It,ft=1/(Wt-X),n.eta=Wt*n.ecco*ft,w=n.eta*n.eta,C=n.ecco*n.eta,k=Math.abs(1-w),m=W*Math.pow(ft,4),f=m/Math.pow(k,3.5),g=f*n.no*(Wt*(1+1.5*w+C*(4+w))+.375*Ws*ft/k*n.con41*(8+3*w*(8+w))),n.cc1=n.bstar*g,v=0,n.ecco>1e-4&&(v=-2*m*ft*$s*n.no*ge/n.ecco),n.x1mth2=1-St,n.cc4=2*n.no*f*Wt*rt*(n.eta*(2+.5*w)+n.ecco*(.5+2*w)-Ws*ft/(Wt*k)*(-3*n.con41*(1-2*C+w*(1.5-.5*C))+.75*n.x1mth2*(2*w-C*(1+w))*Math.cos(2*n.argpo))),n.cc5=2*f*Wt*rt*(1+2.75*(w+C)+C*w),x=St*St,gt=1.5*Ws*N*n.no,lt=.5*gt*Ws*N,Pt=-.46875*Oy*N*N*n.no,n.mdot=n.no+.5*gt*Qt*n.con41+.0625*lt*Qt*(13-78*St+137*x),n.argpdot=-.5*gt*he+.0625*lt*(7-114*St+395*x)+Pt*(3-36*St+49*x),b=-gt*z,n.nodedot=b+(.5*lt*(4-19*St)+2*Pt*(3-7*St))*z,T=n.argpdot+n.nodedot,n.omgcof=n.bstar*v*Math.cos(n.argpo),n.xmcof=0,n.ecco>1e-4&&(n.xmcof=-Ir*m*n.bstar/C),n.nodecf=3.5*rt*b*n.cc1,n.t2cof=1.5*n.cc1,Math.abs(z+1)>15e-13?n.xlcof=-.25*$s*ge*(3+5*z)/(1+z):n.xlcof=-.25*$s*ge*(3+5*z)/pt,n.aycof=-.5*$s*ge;var ct=1+n.eta*Math.cos(n.mo);if(n.delmo=ct*ct*ct,n.sinmao=Math.sin(n.mo),n.x7thm1=7*St-1,2*Ni/n.no>=225){n.method="d",n.isimp=1,mt=0,S=n.inclo;var Nt={epoch:i,ep:n.ecco,argpp:n.argpo,tc:mt,inclp:n.inclo,nodep:n.nodeo,np:n.no,e3:n.e3,ee2:n.ee2,peo:n.peo,pgho:n.pgho,pho:n.pho,pinco:n.pinco,plo:n.plo,se2:n.se2,se3:n.se3,sgh2:n.sgh2,sgh3:n.sgh3,sgh4:n.sgh4,sh2:n.sh2,sh3:n.sh3,si2:n.si2,si3:n.si3,sl2:n.sl2,sl3:n.sl3,sl4:n.sl4,xgh2:n.xgh2,xgh3:n.xgh3,xgh4:n.xgh4,xh2:n.xh2,xh3:n.xh3,xi2:n.xi2,xi3:n.xi3,xl2:n.xl2,xl3:n.xl3,xl4:n.xl4,zmol:n.zmol,zmos:n.zmos},K=ky(Nt);n.e3=K.e3,n.ee2=K.ee2,n.peo=K.peo,n.pgho=K.pgho,n.pho=K.pho,n.pinco=K.pinco,n.plo=K.plo,n.se2=K.se2,n.se3=K.se3,n.sgh2=K.sgh2,n.sgh3=K.sgh3,n.sgh4=K.sgh4,n.sh2=K.sh2,n.sh3=K.sh3,n.si2=K.si2,n.si3=K.si3,n.sl2=K.sl2,n.sl3=K.sl3,n.sl4=K.sl4,h=K.sinim,u=K.cosim,M=K.em,_=K.emsq,B=K.s1,Q=K.s2,H=K.s3,at=K.s4,vt=K.s5,st=K.ss1,Ut=K.ss2,q=K.ss3,$=K.ss4,dt=K.ss5,et=K.sz1,Mt=K.sz3,wt=K.sz11,Et=K.sz13,Jt=K.sz21,nt=K.sz23,ht=K.sz31,P=K.sz33,n.xgh2=K.xgh2,n.xgh3=K.xgh3,n.xgh4=K.xgh4,n.xh2=K.xh2,n.xh3=K.xh3,n.xi2=K.xi2,n.xi3=K.xi3,n.xl2=K.xl2,n.xl3=K.xl3,n.xl4=K.xl4,n.zmol=K.zmol,n.zmos=K.zmos,L=K.nm,O=K.z1,Y=K.z3,tt=K.z11,j=K.z13,At=K.z21,xt=K.z23,yt=K.z31,Yt=K.z33;var $t={inclo:S,init:n.init,ep:n.ecco,inclp:n.inclo,nodep:n.nodeo,argpp:n.argpo,mp:n.mo,opsmode:n.operationmode},se=Cp(n,$t);n.ecco=se.ep,n.inclo=se.inclp,n.nodeo=se.nodep,n.argpo=se.argpp,n.mo=se.mp,A=0,R=0,y=0;var Bt={cosim:u,emsq:_,argpo:n.argpo,s1:B,s2:Q,s3:H,s4:at,s5:vt,sinim:h,ss1:st,ss2:Ut,ss3:q,ss4:$,ss5:dt,sz1:et,sz3:Mt,sz11:wt,sz13:Et,sz21:Jt,sz23:nt,sz31:ht,sz33:P,t:n.t,tc:mt,gsto:n.gsto,mo:n.mo,mdot:n.mdot,no:n.no,nodeo:n.nodeo,nodedot:n.nodedot,xpidot:T,z1:O,z3:Y,z11:tt,z13:j,z21:At,z23:xt,z31:yt,z33:Yt,ecco:n.ecco,eccsq:J,em:M,argpm:A,inclm:S,mm:y,nm:L,nodem:R,irez:n.irez,atime:n.atime,d2201:n.d2201,d2211:n.d2211,d3210:n.d3210,d3222:n.d3222,d4410:n.d4410,d4422:n.d4422,d5220:n.d5220,d5232:n.d5232,d5421:n.d5421,d5433:n.d5433,dedt:n.dedt,didt:n.didt,dmdt:n.dmdt,dnodt:n.dnodt,domdt:n.domdt,del1:n.del1,del2:n.del2,del3:n.del3,xfact:n.xfact,xlamo:n.xlamo,xli:n.xli,xni:n.xni},te=Gy(Bt);n.irez=te.irez,n.atime=te.atime,n.d2201=te.d2201,n.d2211=te.d2211,n.d3210=te.d3210,n.d3222=te.d3222,n.d4410=te.d4410,n.d4422=te.d4422,n.d5220=te.d5220,n.d5232=te.d5232,n.d5421=te.d5421,n.d5433=te.d5433,n.dedt=te.dedt,n.didt=te.didt,n.dmdt=te.dmdt,n.dnodt=te.dnodt,n.domdt=te.domdt,n.del1=te.del1,n.del2=te.del2,n.del3=te.del3,n.xfact=te.xfact,n.xlamo=te.xlamo,n.xli=te.xli,n.xni=te.xni}n.isimp!==1&&(p=n.cc1*n.cc1,n.d2=4*Wt*ft*p,it=n.d2*ft*n.cc1/3,n.d3=(17*Wt+X)*it,n.d4=.5*it*Wt*ft*(221*Wt+31*X)*n.cc1,n.t3cof=n.d2+2*p,n.t4cof=.25*(3*n.d3+n.cc1*(12*n.d2+10*p)),n.t5cof=.2*(3*n.d4+12*n.cc1*n.d3+6*n.d2*n.d2+15*p*(2*n.d2+p)))}Pp(n,0),n.init="n"}function $y(n,t){var e="i",i=1440/(2*Ni),s=0,a={};a.error=0,a.satnum=n.substring(2,7),a.epochyr=parseInt(n.substring(18,20),10),a.epochdays=parseFloat(n.substring(20,32)),a.ndot=parseFloat(n.substring(33,43)),a.nddot=parseFloat(".".concat(parseInt(n.substring(44,50),10),"E").concat(n.substring(50,52))),a.bstar=parseFloat("".concat(n.substring(53,54),".").concat(parseInt(n.substring(54,59),10),"E").concat(n.substring(59,61))),a.inclo=parseFloat(t.substring(8,16)),a.nodeo=parseFloat(t.substring(17,25)),a.ecco=parseFloat(".".concat(t.substring(26,33))),a.argpo=parseFloat(t.substring(34,42)),a.mo=parseFloat(t.substring(43,51)),a.no=parseFloat(t.substring(52,63)),a.no/=i,a.inclo*=Da,a.nodeo*=Da,a.argpo*=Da,a.mo*=Da,a.epochyr<57?s=a.epochyr+2e3:s=a.epochyr+1900;var r=By(s,a.epochdays),o=r.mon,l=r.day,c=r.hr,d=r.minute,u=r.sec;return a.jdsatepoch=au(s,o,l,c,d,u),Wy(a,{opsmode:e,satn:a.satnum,epoch:a.jdsatepoch-24332815e-1,xbstar:a.bstar,xecco:a.ecco,xargpo:a.argpo,xinclo:a.inclo,xmo:a.mo,xno:a.no,xnodeo:a.nodeo}),a}function Xy(n){return qy(n)||Yy(n)||Zy(n)||Ky()}function qy(n){if(Array.isArray(n))return _d(n)}function Yy(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function Zy(n,t){if(n){if(typeof n=="string")return _d(n,t);var e=Object.prototype.toString.call(n).slice(8,-1);if(e==="Object"&&n.constructor&&(e=n.constructor.name),e==="Map"||e==="Set")return Array.from(n);if(e==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return _d(n,t)}}function _d(n,t){(t==null||t>n.length)&&(t=n.length);for(var e=0,i=new Array(t);e<t;e++)i[e]=n[e];return i}function Ky(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function jy(){for(var n=arguments.length,t=new Array(n),e=0;e<n;e++)t[e]=arguments[e];var i=t[0],s=Array.prototype.slice.call(t,1),a=au.apply(void 0,Xy(s)),r=(a-i.jdsatepoch)*Ny;return Pp(i,r)}function Qh(n){return n*Da}function Jy(n){var t=n.longitude,e=n.latitude,i=n.height,s=6378.137,a=6356.7523142,r=(s-a)/s,o=2*r-r*r,l=s/Math.sqrt(1-o*(Math.sin(e)*Math.sin(e))),c=(l+i)*Math.cos(e)*Math.cos(t),d=(l+i)*Math.cos(e)*Math.sin(t),u=(l*(1-o)+i)*Math.sin(e);return{x:c,y:d,z:u}}function Qy(n,t){var e=n.x*Math.cos(t)+n.y*Math.sin(t),i=n.x*-Math.sin(t)+n.y*Math.cos(t),s=n.z;return{x:e,y:i,z:s}}function tS(n,t){var e=n.longitude,i=n.latitude,s=Jy(n),a=t.x-s.x,r=t.y-s.y,o=t.z-s.z,l=Math.sin(i)*Math.cos(e)*a+Math.sin(i)*Math.sin(e)*r-Math.cos(i)*o,c=-Math.sin(e)*a+Math.cos(e)*r,d=Math.cos(i)*Math.cos(e)*a+Math.cos(i)*Math.sin(e)*r+Math.sin(i)*o;return{topS:l,topE:c,topZ:d}}function eS(n){var t=n.topS,e=n.topE,i=n.topZ,s=Math.sqrt(t*t+e*e+i*i),a=Math.asin(i/s),r=Math.atan2(-e,t)+Ni;return{azimuth:r,elevation:a,rangeSat:s}}function nS(n,t){var e=tS(n,t);return eS(e)}const iS="https://tle.ivanstanojevic.me/api/tle/25544",Lp="stargazer.iss.tle.v1",sS=6*36e5,aS=6371;function rS(){try{const n=window.localStorage.getItem(Lp);if(!n)return null;const t=JSON.parse(n);return typeof t.line1!="string"||typeof t.line2!="string"?null:t}catch{return null}}function oS(n){try{const t={...n,fetchedAt:Date.now()};window.localStorage.setItem(Lp,JSON.stringify(t))}catch{}}async function lS(){const n=rS();if(n&&Date.now()-n.fetchedAt<sS)return{line1:n.line1,line2:n.line2};try{const t=new AbortController,e=window.setTimeout(()=>t.abort(),8e3),i=await fetch(iS,{signal:t.signal});if(window.clearTimeout(e),!i.ok)return n?{line1:n.line1,line2:n.line2}:null;const s=await i.json();if(!s.line1||!s.line2)return n?{line1:n.line1,line2:n.line2}:null;const a={line1:s.line1,line2:s.line2};return oS(a),a}catch{return n?{line1:n.line1,line2:n.line2}:null}}function cS(n,t,e){const i=Xn(n),s=ns(i);return We(s.ra,s.dec,An(i,e),t).altitude}function dS(n,t){const e=n.x*t.x+n.y*t.y+n.z*t.z;if(e>0)return!0;const i=n.x**2+n.y**2+n.z**2;return Math.sqrt(Math.max(0,i-e*e))>aS+40}function uS(n,t,e,i,s=48){const a=$y(n.line1,n.line2);if(!a)return[];const r={longitude:Qh(e),latitude:Qh(t),height:0},o=i.getTime(),l=o+s*36e5,c=2e4,d=[];let u=null;const h=()=>{u&&u.samples.length>=2&&d.push(u),u=null};for(let p=o;p<=l;p+=c){const g=new Date(p),v=jy(a,g);if(!v||typeof v.position!="object"){h();continue}const m=v.position,f=Rp(g),x=Qy(m,f),M=nS(r,x),_=M.elevation*(180/Math.PI);if(_<10){h();continue}const C=Xn(g),w=ns(C),A=w.ra*Dt,R=w.dec*Dt,S={x:Math.cos(R)*Math.cos(A),y:Math.cos(R)*Math.sin(A),z:Math.sin(R)};if(cS(g,t,e)>-6||!dS(m,S)){h();continue}const y=M.azimuth*(180/Math.PI);u||(u={start:p,end:p,maxAltitude:_,startAzimuth:y,endAzimuth:y,samples:[]}),u.end=p,u.endAzimuth=y,_>u.maxAltitude&&(u.maxAltitude=_),u.samples.push({time:p,altitude:_,azimuth:y})}return h(),d}function hS(n,t){const e=t.getTime();return n.find(i=>i.end>=e)??null}function fS(n){const t=Math.max(0,Math.round((n.end-n.start)/1e3)),e=Math.floor(t/60),i=t%60;return`${e} 分 ${i} 秒`}const Fa=[{id:"first-light",title:"第一缕星光",detail:"完成第一次观测记录。",goal:1,reward:80,progress:n=>n.observations},{id:"deep-sky-hunter",title:"深空猎手",detail:"观测 5 个星系或星云。",goal:5,reward:260,progress:n=>n.galaxies+n.nebulae},{id:"cluster-collector",title:"星团收藏家",detail:"观测 8 个星团。",goal:8,reward:240,progress:n=>n.clusters},{id:"moon-mapper",title:"月面测绘员",detail:"累计记录 3 次月球。",goal:3,reward:180,progress:n=>n.moons},{id:"planet-watcher",title:"行星观察者",detail:"观测 3 颗不同的行星。",goal:3,reward:200,progress:n=>n.planets},{id:"hundred-nights",title:"百次观测",detail:"累计完成 100 条观测记录。",goal:100,reward:600,progress:n=>n.observations},{id:"astrophotography-starter",title:"天文摄影入门",detail:"拍出一张 A 级或更好的星空照片。",goal:1,reward:300,progress:n=>n.goodPhotos},{id:"community-star",title:"社区新星",detail:"向天文社区上传 5 张草图。",goal:5,reward:280,progress:n=>n.published},{id:"commission-veteran",title:"委托常客",detail:"完成 10 个每日委托。",goal:10,reward:500,progress:n=>n.commissions},{id:"bounty-hunter",title:"悬赏猎人",detail:"完成 6 个社区悬赏。",goal:6,reward:460,progress:n=>n.bounties},{id:"globetrotter",title:"三地巡天",detail:"在全部 3 个观测地点各留下过记录。",goal:3,reward:380,progress:n=>n.locations},{id:"meteor-catcher",title:"流星捕手",detail:"在照片里累计拍到 15 条流星。",goal:15,reward:320,progress:n=>n.meteors},{id:"fireball-witness",title:"火流星目击者",detail:"拍到 1 颗火流星。",goal:1,reward:260,progress:n=>n.fireballs}],Ip=[{date:"2021-05-26",type:"Total",magnitude:1.009,duration:"03h07m 00h15m",visibility:"e Asia, Australia, Pacific, Americas"},{date:"2021-11-19",type:"Partial",magnitude:.974,duration:"03h28m",visibility:"Americas, n Europe, e Asia, Australia, Pacific"},{date:"2022-05-16",type:"Total",magnitude:1.414,duration:"03h27m 01h25m",visibility:"Americas, Europe, Africa"},{date:"2022-11-08",type:"Total",magnitude:1.359,duration:"03h40m 01h25m",visibility:"Asia, Australia, Pacific, Americas"},{date:"2023-05-05",type:"Penumbral",magnitude:-.046,duration:null,visibility:"Africa, Asia, Australia"},{date:"2023-10-28",type:"Partial",magnitude:.122,duration:"01h17m",visibility:"e Americas, Europe, Africa, Asia, Australia"},{date:"2024-03-25",type:"Penumbral",magnitude:-.132,duration:null,visibility:"Americas"},{date:"2024-09-18",type:"Partial",magnitude:.085,duration:"01h03m",visibility:"Americas, Europe, Africa"},{date:"2025-03-14",type:"Total",magnitude:1.178,duration:"03h38m 01h05m",visibility:"Pacific, Americas, w Europe, w Africa"},{date:"2025-09-07",type:"Total",magnitude:1.362,duration:"03h29m 01h22m",visibility:"Europe, Africa, Asia, Australia"},{date:"2026-03-03",type:"Total",magnitude:1.151,duration:"03h27m 00h58m",visibility:"e Asia, Australia, Pacific, Americas"},{date:"2026-08-28",type:"Partial",magnitude:.93,duration:"03h18m",visibility:"e Pacific, Americas, Europe, Africa"},{date:"2027-02-20",type:"Penumbral",magnitude:-.057,duration:null,visibility:"Americas, Europe, Africa, Asia"},{date:"2027-07-18",type:"Penumbral",magnitude:-1.068,duration:null,visibility:"e Africa, Asia, Australia, Pacific"},{date:"2027-08-17",type:"Penumbral",magnitude:-.525,duration:null,visibility:"Pacific, Americas"},{date:"2028-01-12",type:"Partial",magnitude:.066,duration:"00h56m",visibility:"Americas, Europe, Africa"},{date:"2028-07-06",type:"Partial",magnitude:.389,duration:"02h21m",visibility:"Europe, Africa, Asia, Australia"},{date:"2028-12-31",type:"Total",magnitude:1.246,duration:"03h29m 01h11m",visibility:"Europe, Africa, Asia, Australia, Pacific"},{date:"2029-06-26",type:"Total",magnitude:1.844,duration:"03h40m 01h42m",visibility:"Americas, Europe, Africa, Mid East"},{date:"2029-12-20",type:"Total",magnitude:1.117,duration:"03h33m 00h54m",visibility:"Americas, Europe, Africa, Asia"},{date:"2030-06-15",type:"Partial",magnitude:.502,duration:"02h24m",visibility:"Europe, Africa, Asia, Australia"},{date:"2030-12-09",type:"Penumbral",magnitude:-.163,duration:null,visibility:"Americas, Europe, Africa, Asia"},{date:"2031-05-07",type:"Penumbral",magnitude:-.09,duration:null,visibility:"Americas, Europe, Africa"},{date:"2031-06-05",type:"Penumbral",magnitude:-.82,duration:null,visibility:"East Indies, Australia, Pacific"},{date:"2031-10-30",type:"Penumbral",magnitude:-.32,duration:null,visibility:"Americas"},{date:"2032-04-25",type:"Total",magnitude:1.191,duration:"03h31m 01h06m",visibility:"e Africa, Asia, Australia, Pacific"},{date:"2032-10-18",type:"Total",magnitude:1.103,duration:"03h16m 00h47m",visibility:"Africa, Europe, Asia, Australia"},{date:"2033-04-14",type:"Total",magnitude:1.094,duration:"03h35m 00h49m",visibility:"Europe, Africa, Asia, Australia"},{date:"2033-10-08",type:"Total",magnitude:1.35,duration:"03h22m 01h19m",visibility:"Asia, Australia, Pacific, Americas"},{date:"2034-04-03",type:"Penumbral",magnitude:-.227,duration:null,visibility:"Europe, Africa, Asia, Australia"},{date:"2034-09-28",type:"Partial",magnitude:.014,duration:"00h27m",visibility:"Americas, Europe, Africa"},{date:"2035-02-22",type:"Penumbral",magnitude:-.053,duration:null,visibility:"e Asia, Pacific, Americas"},{date:"2035-08-19",type:"Partial",magnitude:.104,duration:"01h17m",visibility:"Americas, Europe, Africa, Mid East"},{date:"2036-02-11",type:"Total",magnitude:1.299,duration:"03h22m 01h14m",visibility:"Americas, Europe, Africa,, Asia, w Australia"},{date:"2036-08-07",type:"Total",magnitude:1.454,duration:"03h51m 01h35m",visibility:"Americas, Europe, Africa, w Asia"},{date:"2037-01-31",type:"Total",magnitude:1.207,duration:"03h17m 01h04m",visibility:"e Europe, e Africa, Asia, Australia, Pacific, N.A."},{date:"2037-07-27",type:"Partial",magnitude:.809,duration:"03h12m",visibility:"Americas, Europe, Africa"},{date:"2038-01-21",type:"Penumbral",magnitude:-.114,duration:null,visibility:"Americas, Europe, Africa"},{date:"2038-06-17",type:"Penumbral",magnitude:-.527,duration:null,visibility:"e N. America, C. & S. America, Africa, w Europe"},{date:"2038-07-16",type:"Penumbral",magnitude:-.495,duration:null,visibility:"Australia, e Asia, Pacific, w Americas"},{date:"2038-12-11",type:"Penumbral",magnitude:-.289,duration:null,visibility:"Europe, Africa, Asia, Australia"},{date:"2039-06-06",type:"Partial",magnitude:.885,duration:"02h59m",visibility:"Europe, Africa, Asia, Australia"},{date:"2039-11-30",type:"Partial",magnitude:.943,duration:"03h26m",visibility:"Europe, Africa, Asia, Australia, Pacific"},{date:"2040-05-26",type:"Total",magnitude:1.535,duration:"03h31m 01h32m",visibility:"e Asia, Australia, Pacific, w Americas"},{date:"2040-11-18",type:"Total",magnitude:1.397,duration:"03h40m 01h28m",visibility:"e Americas, Europe, Africa, Asia, Australia"}],Dp=[{date:"2021-06-10",type:"Annular",magnitude:.943,duration:"03m51s",visibility:"n N. America, Europe, Asia [Annular: n Canada, Greenland, Russia]"},{date:"2021-12-04",type:"Total",magnitude:1.037,duration:"01m54s",visibility:"Antarctica, S. Africa, s Atlantic [Total: Antarctica]"},{date:"2022-04-30",type:"Partial",magnitude:.64,duration:null,visibility:"se Pacific, s S. America"},{date:"2022-10-25",type:"Partial",magnitude:.862,duration:null,visibility:"Europe, ne Africa, Mid East, w Asia"},{date:"2023-04-20",type:"Hybrid",magnitude:1.013,duration:"01m16s",visibility:"se Asia, E. Indies, Australia, Philippines. N.Z. [Hybrid: Indonesia, Australia, Papua New Guinea]"},{date:"2023-10-14",type:"Annular",magnitude:.952,duration:"05m17s",visibility:"N. America, C. America, S. America [Annular: w US, C. America, Colombia, Brazil]"},{date:"2024-04-08",type:"Total",magnitude:1.057,duration:"04m28s",visibility:"N. America, C. America [Total: Mexico, c US, e Canada]"},{date:"2024-10-02",type:"Annular",magnitude:.933,duration:"07m25s",visibility:"Pacific, s S. America [Annular: s Chile, s Argentina]"},{date:"2025-03-29",type:"Partial",magnitude:.938,duration:null,visibility:"nw Africa, Europe, n Russia"},{date:"2025-09-21",type:"Partial",magnitude:.855,duration:null,visibility:"s Pacific, N.Z., Antarctica"},{date:"2026-02-17",type:"Annular",magnitude:.963,duration:"02m20s",visibility:"s Argentina & Chile, s Africa, Antarctica [Annular: Antarctica]"},{date:"2026-08-12",type:"Total",magnitude:1.039,duration:"02m18s",visibility:"n N. America, w Africa, Europe [Total: Arctic, Greenland, Iceland, Spain]"},{date:"2027-02-06",type:"Annular",magnitude:.928,duration:"07m51s",visibility:"S. America, Antarctica, w & s Africa [Annular: Chile, Argentina, Atlantic]"},{date:"2027-08-02",type:"Total",magnitude:1.079,duration:"06m23s",visibility:"Africa, Europe, Mid East, w & s Asia [Total:Morocco, Spain, Algeria, Libya, Egypt, Saudi Arabia, Yemen, Somalia]"},{date:"2028-01-26",type:"Annular",magnitude:.921,duration:"10m27s",visibility:"e N. America, C. & S. America, w Europe, nw Africa [Annular: Ecuador, Peru, Brazil, Suriname, Spain, Portugal]"},{date:"2028-07-22",type:"Total",magnitude:1.056,duration:"05m10s",visibility:"SE Asia, E. Indies, Australia, N.Z. [Total: Australia, N. Z.]"},{date:"2029-01-14",type:"Partial",magnitude:.871,duration:null,visibility:"N. America, C. America"},{date:"2029-06-12",type:"Partial",magnitude:.458,duration:null,visibility:"Arctic, Scandanavia, Alaska, n Asia, n Canada"},{date:"2029-07-11",type:"Partial",magnitude:.23,duration:null,visibility:"s Chile, s Argentina"},{date:"2029-12-05",type:"Partial",magnitude:.891,duration:null,visibility:"s Argentina, s Chile, Antarctica"},{date:"2030-06-01",type:"Annular",magnitude:.944,duration:"05m21s",visibility:"Europe, n Africa, Mid East, Asia, Arctic, Alaska [Annular: Algeria, Tunisia, Greece, Turkey, Russia, n. China, Japan]"},{date:"2030-11-25",type:"Total",magnitude:1.047,duration:"03m44s",visibility:"s Africa, s Indian Oc., E. Indies, Australia, Antarctica [Total: Botswana, S. Africa, Australia]"},{date:"2031-05-21",type:"Annular",magnitude:.959,duration:"05m26s",visibility:"Africa, s Asia, E. Indies, Australia [Annular: Angola, Congo, Zambia, Tanzania, s. India, Malaysia, Indonesia]"},{date:"2031-11-14",type:"Hybrid",magnitude:1.011,duration:"01m08s",visibility:"Pacific, s US, C. America, nw S. America [Hybrid: Pacific, Panama]"},{date:"2032-05-09",type:"Annular",magnitude:.996,duration:"00m22s",visibility:"s S. America, s Africa [Annular: s Atlantic]"},{date:"2032-11-03",type:"Partial",magnitude:.855,duration:null,visibility:"Asia"},{date:"2033-03-30",type:"Total",magnitude:1.046,duration:"02m37s",visibility:"N. America [Total: e Russia, Alaska]"},{date:"2033-09-23",type:"Partial",magnitude:.689,duration:null,visibility:"s S. America, Antarctica"},{date:"2034-03-20",type:"Total",magnitude:1.046,duration:"04m09s",visibility:"Africa, Europe, w Asia [Total: Nigeria, Cameroon, Chad, Sudan, Egypt, Saudi Arabia, Iran, Afghanistan, Pakistan, India, China]"},{date:"2034-09-12",type:"Annular",magnitude:.974,duration:"02m58s",visibility:"C. America, S. America [Annular: Chile, Bolivia, Argentina, Paraguay, Brazil]"},{date:"2035-03-09",type:"Annular",magnitude:.992,duration:"00m48s",visibility:"Australia, New Zealand, s Pacific, Mexico, Antarctica [Annular: New Zealand, Pacific]"},{date:"2035-09-02",type:"Total",magnitude:1.032,duration:"02m54s",visibility:"e Asia, Pacific [Total: China, Korea, Japan, Pacific]"},{date:"2036-02-27",type:"Partial",magnitude:.629,duration:null,visibility:"Antarctica, s Australia, New Zealand"},{date:"2036-07-23",type:"Partial",magnitude:.199,duration:null,visibility:"s Atlantic"},{date:"2036-08-21",type:"Partial",magnitude:.862,duration:null,visibility:"Alaska, Canada, Arctic, w Europe, nw Africa"},{date:"2037-01-16",type:"Partial",magnitude:.705,duration:null,visibility:"n Africa, Europe, Mid East, w Asia"},{date:"2037-07-13",type:"Total",magnitude:1.041,duration:"03m58s",visibility:"E. Indies, Australia, Pacific [Total: Australia, New Zealand]"},{date:"2038-01-05",type:"Annular",magnitude:.973,duration:"03m18s",visibility:"e N. America, n S. America, Atlantic, Africa, Europe [Annular: Cuba, Dom.Rep., Cote d'Ivoire, Ghana, Niger, Chad, Egypt]"},{date:"2038-07-02",type:"Annular",magnitude:.991,duration:"01m00s",visibility:"N. & C. America, S. America, Africa, Europe, Mid East [Annular: Colombia, Venezuela, Mauritania, Morocco, Mali, Niger, Chad, Sudan, Ethiopia, Kenya]"},{date:"2038-12-26",type:"Total",magnitude:1.027,duration:"02m18s",visibility:"se Asia, E. Indies, Australia, New Zealand, s Pacific, Antarctica [Total: Australia, New Zealand, s Pacific]"},{date:"2039-06-21",type:"Annular",magnitude:.945,duration:"04m05s",visibility:"N. America, w Europe [Annular: Alaska, n Canada, Norway, Sweden, Finland, Estonia, Russia]"},{date:"2039-12-15",type:"Total",magnitude:1.036,duration:"01m51s",visibility:"s S. America, Antarctica [Total: Antarctica]"},{date:"2040-05-11",type:"Partial",magnitude:.531,duration:null,visibility:"Australia, N.Z., Antarctica"},{date:"2040-11-04",type:"Partial",magnitude:.807,duration:null,visibility:"N. & C. America"}],Np=[{id:"quadrantids",name:"象限仪座流星雨",month:1,day:3,peakRate:8,detail:"北天短促而猛烈的流星雨，极大期每小时可达上百颗。"},{id:"lyrids",name:"天琴座流星雨",month:4,day:22,peakRate:5,detail:"春季的老牌流星雨，亮流星不少，辐射点在织女星附近。"},{id:"eta-aquariids",name:"宝瓶座η流星雨",month:5,day:6,peakRate:5,detail:"来自哈雷彗星的流星雨，后半夜辐射点升高后越来越活跃。"},{id:"perseids",name:"英仙座流星雨",month:8,day:12,peakRate:7,detail:"夏季最受欢迎的流星雨，流星速度快、亮流星多。"},{id:"orionids",name:"猎户座流星雨",month:10,day:21,peakRate:4,detail:"同样来自哈雷彗星，辐射点在猎户座附近。"},{id:"leonids",name:"狮子座流星雨",month:11,day:17,peakRate:3,detail:"以历史上的流星暴闻名，平时流量不大但偶有亮流星。"},{id:"geminids",name:"双子座流星雨",month:12,day:14,peakRate:9,detail:"全年最稳定的强流星雨，颜色偏白、速度较慢，适合长曝光。"},{id:"ursids",name:"小熊座流星雨",month:12,day:22,peakRate:4,detail:"冬至前后的小流星雨，辐射点终夜不落，后半夜更容易看到。"}],zs={mars:"火星",jupiter:"木星",saturn:"土星"};function tf(n,t){const e=Date.UTC(2001,0,1),i=Date.UTC(2001,n-1,t);return Math.round((i-e)/864e5)+1}function pS(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Up(n,t){const e=[],i=n.getFullYear(),s=n.getMonth()+1,a=n.getDate(),r=x=>String(x).padStart(2,"0"),o=`${i}-${r(s)}-${r(a)}`,l=tf(s,a);let c=null;for(const x of Np){const M=tf(x.month,x.day),_=Math.abs(l-M),C=Math.min(_,365-_);if(C>2)continue;const w=1-C/3;(!c||w>c.strength)&&(c={shower:x,strength:w})}if(c){const{shower:x,strength:M}=c,_=M>=.99;e.push({id:`shower-${o}-${x.id}`,kind:"meteor-shower",title:`${x.name}${_?"极大":"活跃期"}`,detail:`${x.detail} 今晚流星活动约为平时的 ${(1+x.peakRate*M).toFixed(0)} 倍，长曝光更容易叠到轨迹。`,bonus:Math.round((1+.6*M)*100)/100,meteorRate:1+x.peakRate*M})}const d=Xn(new Date(i,s-1,a,22,0,0)),u=Es(d);let h=null;for(const x of Object.keys(zs)){const M=vd(x,d),_=br(u.ra,u.dec,M.ra,M.dec);_<5&&(!h||_<h.separation)&&(h={planet:x,separation:_})}if(h){const x=zs[h.planet];e.push({id:`conjunction-${o}-${h.planet}`,kind:"planet-moon",title:`${x}合月`,detail:`月球与${x}相距约 ${h.separation.toFixed(1)}°，同框观测或拍摄都有额外价值。`,bonus:1.3,meteorRate:1})}const p=ns(d),g=new Map;for(const x of Object.keys(zs)){const M=vd(x,d),_=br(p.ra,p.dec,M.ra,M.dec);g.set(x,{...M,elongation:_});const C=zs[x];if(_>177)e.push({id:`opposition-${o}-${x}`,kind:"planet-moon",title:`${C}冲日`,detail:`${C}与太阳几乎正相对，日落后从东方升起、整夜可见，亮度和视直径都接近全年最佳。`,bonus:1.35,meteorRate:1});else if(Math.abs(_-90)<1.2){const A=(M.ra-p.ra+540)%360-180>=0?"东方照":"西方照";e.push({id:`quadrature-${o}-${x}`,kind:"planet-moon",title:`${C}大距（${A}）`,detail:`${C}与太阳相距约 90°，${A==="东方照"?"上半夜在南方天空可见":"后半夜升起，适合下半夜观测"}。`,bonus:1.25,meteorRate:1})}}const v=Object.keys(zs);for(let x=0;x<v.length;x+=1)for(let M=x+1;M<v.length;M+=1){const _=v[x],C=v[M],w=g.get(_),A=g.get(C);if(!w||!A)continue;const R=br(w.ra,w.dec,A.ra,A.dec);R<4&&e.push({id:`planet-conjunction-${o}-${_}-${C}`,kind:"planet-moon",title:`${zs[_]}合${zs[C]}`,detail:`两颗行星相距约 ${R.toFixed(1)}°，同框观测或拍摄都很有价值。`,bonus:1.4,meteorRate:1})}const m=Ip.find(x=>x.date===o);if(m){const x=m.type==="Total"?"月全食":m.type==="Partial"?"月偏食":"半影月食",M=[x];m.magnitude!==null&&M.push(`本影食分 ${m.magnitude.toFixed(3)}`),m.duration&&M.push(`持续 ${m.duration}`),e.push({id:`eclipse-lunar-${o}`,kind:"lunar-eclipse",title:x,detail:`${M.join(" · ")}。可见地区：${m.visibility}。数据来源：NASA GSFC Eclipse。`,bonus:m.type==="Total"?1.8:m.type==="Partial"?1.6:1.35,meteorRate:1})}const f=Dp.find(x=>x.date===o);if(f){const x=f.type==="Total"?"日全食":f.type==="Annular"?"日环食":f.type==="Hybrid"?"全环食":"日偏食",M=[x];f.magnitude!==null&&M.push(`食分 ${f.magnitude.toFixed(3)}`),f.duration&&M.push(`中心食 ${f.duration}`),e.push({id:`eclipse-solar-${o}`,kind:"solar-eclipse",title:x,detail:`${M.join(" · ")}。可见地区：${f.visibility}。数据来源：NASA GSFC Eclipse。`,bonus:f.type==="Total"?1.5:1.25,meteorRate:1})}return t==="greenland"&&pS(`${o}-aurora`)%4===0&&e.push({id:`aurora-${o}`,kind:"aurora-storm",title:"极光爆发",detail:"地磁活动偏强，今晚格陵兰的极光会比平时更亮、帘幕更高。",bonus:1.25,meteorRate:1}),e}function mS(n){return n.reduce((t,e)=>Math.max(t,e.bonus),1)}function gS(n){return n.reduce((t,e)=>Math.max(t,e.meteorRate),1)}const Xs=864e5,ef={Total:"月全食",Partial:"月偏食",Penumbral:"半影月食"},nf={Total:"日全食",Annular:"日环食",Partial:"日偏食",Hybrid:"全环食"},sf={mars:"火星",jupiter:"木星",saturn:"土星"};function af(n){const[t,e,i]=n.split("-").map(Number);return new Date(Date.UTC(t,e-1,i,14,0))}function vS(n,t,e){const i=e.getUTCFullYear();let s=new Date(Date.UTC(i,n-1,t,14,0));return s.getTime()<e.getTime()&&(s=new Date(Date.UTC(i+1,n-1,t,14,0))),s}function xS(n,t=400){const e=Object.keys(sf),i=[];for(const s of e){const a=[];for(let r=0;r<=t;r+=1){const o=new Date(n.getTime()+r*Xs),l=Xn(o),c=ns(l),d=vd(s,l);a.push(br(c.ra,c.dec,d.ra,d.dec))}for(let r=1;r<a.length-1;r+=1){const o=a[r];if(o>168&&o>=a[r-1]&&o>=a[r+1]){const l=new Date(n.getTime()+r*Xs);i.push({id:`opposition-${s}-${l.toISOString().slice(0,10)}`,kind:"opposition",title:`${sf[s]}冲日`,detail:`与太阳相距约 ${o.toFixed(0)}°，日落时升起、整夜可见，视直径接近全年最大。`,date:l,daysAway:(l.getTime()-n.getTime())/Xs})}}}return i}function zp(n,t=400){const e=[],i=n.getTime()+t*Xs,s=a=>{a.date.getTime()<=n.getTime()||a.date.getTime()>i||e.push(a)};for(const a of Ip){const r=af(a.date),o=[ef[a.type]];a.magnitude!==null&&o.push(`食分 ${a.magnitude.toFixed(2)}`),a.duration&&o.push(`历时 ${a.duration}`),o.push(`可见地区（NASA）：${a.visibility}`),s({id:`lunar-eclipse-${a.date}`,kind:"lunar-eclipse",title:ef[a.type],detail:o.join(" · "),date:r,daysAway:(r.getTime()-n.getTime())/Xs})}for(const a of Dp){const r=af(a.date),o=[nf[a.type]];a.magnitude!==null&&o.push(`食分 ${a.magnitude.toFixed(2)}`),a.duration&&o.push(`中心食 ${a.duration}`),o.push("注意：观测日食必须使用专业滤光片"),s({id:`solar-eclipse-${a.date}`,kind:"solar-eclipse",title:nf[a.type],detail:o.join(" · "),date:r,daysAway:(r.getTime()-n.getTime())/Xs})}for(const a of Np){const r=vS(a.month,a.day,n);s({id:`meteor-${a.id}-${r.getUTCFullYear()}`,kind:"meteor",title:`${a.name}极大`,detail:`${a.detail} 极大夜前后两天都值得守在相机旁。`,date:r,daysAway:(r.getTime()-n.getTime())/Xs})}return e.push(...xS(n,t)),e.sort((a,r)=>a.date.getTime()-r.date.getTime()),e}function _S(n,t=30){return zp(n,t)[0]??null}function Fp(n){return n<1?`${Math.max(1,Math.round(n*24))} 小时后`:n<45?`${Math.round(n)} 天后`:`${(n/30.4).toFixed(1)} 个月后`}const MS={vega:"Vega star",sirius:"Sirius B white dwarf",arcturus:"Arcturus star",altair:"Altair star",deneb:"Deneb star",polaris:"Polaris North Star",capella:"Capella star",antares:"Antares star",betelgeuse:"Betelgeuse",rigel:"Rigel star",procyon:"Procyon star",aldebaran:"Aldebaran star",spica:"Spica star",regulus:"Regulus star",pollux:"Pollux star",fomalhaut:"Fomalhaut",albireo:"Albireo",alkaid:"Alkaid star",dubhe:"Dubhe star",alnilam:"Alnilam star",sadr:"Sadr star",rasalhague:"Rasalhague star",m31:"Andromeda Galaxy",m42:"Orion Nebula",m45:"Pleiades",m13:"Hercules Cluster",m57:"Ring Nebula",m51:"Whirlpool Galaxy",m81:"Bode's Galaxy",m44:"Beehive Cluster",m8:"Lagoon Nebula",m20:"Trifid Nebula",m16:"Eagle Nebula",m17:"Omega Nebula",m22:"Sagittarius Cluster",m11:"Wild Duck Cluster",m27:"Dumbbell Nebula",m15:"Pegasus Cluster",m2:"M2 globular cluster",m3:"M3 globular cluster",m5:"M5 globular cluster",m92:"M92 globular cluster",m6:"Butterfly Cluster",m7:"Ptolemy Cluster",m35:"M35 open cluster",m82:"Cigar Galaxy",m104:"Sombrero Galaxy",m33:"Triangulum Galaxy",m1:"Crab Nebula",m97:"Owl Nebula",m101:"Pinwheel Galaxy",m4:"M4 globular cluster",m10:"M10 globular cluster",m12:"M12 globular cluster",m23:"M23 open cluster",m25:"M25 open cluster",m55:"M55 globular cluster",m56:"M56 globular cluster",m71:"M71 globular cluster",m76:"Little Dumbbell Nebula",m34:"M34 open cluster",m103:"M103 open cluster",m39:"M39 open cluster",m47:"M47 open cluster",m46:"M46 open cluster",m78:"M78 nebula",m63:"Sunflower Galaxy",m87:"Messier 87",mars:"Mars Hubble",jupiter:"Jupiter Hubble",saturn:"Saturn Hubble",moon:"Moon"},ic=new Map,yS=new Set(["star","stars","nebula","galaxy","cluster","globular","open","the","of","a","an","and","little","north","white","dwarf","black","hole","messier"]);function SS(n){return n.toLowerCase().replace(/[^a-z0-9\s-]/g," ").split(/\s+/).filter(t=>t.length>=2&&!yS.has(t))}const bS=["rocket","launch","rollout","artemis","astronaut","space station","aircraft","observatory"];function Op(n){const t=MS[n.id];return t||n.catalog.split("/")[0].trim()||n.name}function wS(n){return`https://images.nasa.gov/search?q=${encodeURIComponent(n)}&media_type=image`}async function ES(n){try{const t=new URLSearchParams({q:n,media_type:"image",page_size:"20"}),e=await fetch(`https://images-api.nasa.gov/search?${t.toString()}`,{signal:AbortSignal.timeout(8e3)});if(!e.ok)return null;const s=(await e.json()).collection?.items??[],a=SS(n);let r=null;for(const d of s){const u=d.data?.[0],h=d.links?.[0]?.href;if(!u?.nasa_id||!h)continue;const p=(u.title??"").toLowerCase();if(bS.some(m=>p.includes(m)))continue;const g=`${p} ${(u.description??"").toLowerCase()}`,v=a.filter(m=>g.includes(m)).length;if(v!==0&&((!r||v>r.score)&&(r={item:d,score:v}),a.length>0&&v===a.length))break}if(!r)return null;const o=r.item.data?.[0],l=r.item.links?.[0]?.href;if(!o?.nasa_id||!l)return null;const c=[o.center,o.secondary_creator,o.photographer].filter(Boolean);return{id:o.nasa_id,title:o.title??"NASA Image",description:o.description??"",center:o.center??"",dateCreated:o.date_created??"",thumbnailUrl:l,pageUrl:`https://images.nasa.gov/details/${o.nasa_id}`,credit:c.join(" · ")||"NASA"}}catch{return null}}function AS(n){const t=ic.get(n.id);if(t)return t;const e=ES(Op(n)).then(i=>(i||ic.delete(n.id),i));return ic.set(n.id,e),e}const jo=[{id:"setup",title:"架好望远镜",detail:"按 3 放下铝箱，取出三脚架，看着赤道仪与镜筒自动装好。"},{id:"star",title:"把一颗亮星放进主镜",detail:"用寻星镜粗对准，再切到主镜，把一颗亮星调到视场中心并按 R 记录下来。"},{id:"moon",title:"记录一次月球",detail:"把月球放进目镜，在观测日志里留下一条记录，看看月相和环形山。"},{id:"deepsky",title:"第一次深空天体",detail:"记录任意一个星系、星云或星团。这类目标表面亮度低，需要低倍率和大视场。"},{id:"photo",title:"拍一张星空照片",detail:"场地里有一台架在三脚架上的相机。换一支镜头，长曝光一段时间，把流星轨迹叠进同一张照片。"}],Bp="stargazer.log.v1",Md="stargazer.slot.v1",kp=[1,2,3];function Qs(n){return`${Bp}.s${n}`}function TS(n){return kp.includes(n)}function CS(){const n=ra();if(!n)return 1;try{const t=n.getItem(Md),e=t?Number(t):Number.NaN;if(TS(e))return e;const i=n.getItem(Bp);return i&&!n.getItem(Qs(1))&&n.setItem(Qs(1),i),i&&n.setItem(Md,"1"),1}catch{return 1}}function RS(n){try{ra()?.setItem(Md,String(n))}catch{}}function PS(n){const t={slot:n,exists:!1,updatedAt:0,money:0,records:0,observations:0};try{const e=ra()?.getItem(Qs(n));if(!e)return t;const i=JSON.parse(e);if(!i||typeof i!="object")return t;const s=Array.isArray(i.entries)?i.entries.length:0;return{slot:n,exists:!0,updatedAt:typeof i.updatedAt=="number"?i.updatedAt:0,money:typeof i.money=="number"?i.money:0,records:s,observations:typeof i.observations=="number"?Math.max(s,i.observations):s}}catch{return t}}function LS(n){try{return ra()?.getItem(Qs(n))??null}catch{return null}}function IS(n,t){try{const e=JSON.parse(t);return!e||typeof e!="object"||Array.isArray(e)||!Array.isArray(e.entries)&&!Array.isArray(e.completed)?!1:(ra()?.setItem(Qs(n),JSON.stringify(e)),!0)}catch{return!1}}function DS(n){try{ra()?.removeItem(Qs(n))}catch{}}const NS=200;function US(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`}class zS{constructor(t=ra(),e=CS()){this.storage=t,this.slot=e,this.storageKey=Qs(e),this.load()}entries=[];completed=new Set;money=NS;owned=new Set(["newton150"]);published=new Set;assembled=new Set;deployments=new Map;claimedBounties=new Set;discovered=new Set;claimedCommissions=new Set;claimedCodex=new Set;claimedAchievements=new Set;location=vy;totalObservations=0;slot;storageKey;load(){if(!this.storage)return;let t=null;try{const i=this.storage.getItem(this.storageKey);if(!i)return;t=JSON.parse(i)}catch{return}if(!t||typeof t!="object")return;const e=i=>Array.isArray(i)?i.filter(s=>typeof s=="string"):[];this.entries=Array.isArray(t.entries)?t.entries.filter(i=>!!i&&typeof i=="object"&&typeof i.targetId=="string"):[],this.totalObservations=Number.isFinite(t.observations)?Math.max(this.entries.length,Number(t.observations)):this.entries.length;for(const i of e(t.completed))this.completed.add(i);typeof t.money=="number"&&Number.isFinite(t.money)&&(this.money=Math.max(0,t.money));for(const i of e(t.owned))this.owned.add(i);for(const i of e(t.published))this.published.add(i);for(const i of e(t.assembled))this.assembled.add(i);for(const i of e(t.bounties))this.claimedBounties.add(i);for(const i of e(t.commissions))this.claimedCommissions.add(i);for(const i of e(t.codexRewards))this.claimedCodex.add(i);for(const i of e(t.achievements))this.claimedAchievements.add(i);if(Array.isArray(t.discovered))for(const i of e(t.discovered))this.discovered.add(i);else for(const i of this.entries)i.targetId.startsWith("photo-")||this.discovered.add(i.targetId);if(typeof t.location=="string"&&Object.prototype.hasOwnProperty.call(hn,t.location)&&(this.location=t.location),t.deployments&&typeof t.deployments=="object")for(const[i,s]of Object.entries(t.deployments))s&&this.deployments.set(i,{x:Number(s.x)||0,z:Number(s.z)||0,rotation:Number(s.rotation)||0,state:s.state==="assembled"||s.state==="placed"?s.state:"packed",aimYaw:Number.isFinite(s.aimYaw)?Number(s.aimYaw):void 0,aimPitch:Number.isFinite(s.aimPitch)?Number(s.aimPitch):void 0})}save(){if(!this.storage)return;const t={entries:this.entries,completed:[...this.completed],observations:this.totalObservations,money:this.money,owned:[...this.owned],published:[...this.published],assembled:[...this.assembled],deployments:Object.fromEntries(this.deployments),bounties:[...this.claimedBounties],location:this.location,discovered:[...this.discovered],commissions:[...this.claimedCommissions],codexRewards:[...this.claimedCodex],achievements:[...this.claimedAchievements],updatedAt:Date.now()};try{this.storage.setItem(this.storageKey,JSON.stringify(t))}catch{}}addMoney(t){this.money=Math.max(0,this.money+t),this.save()}spend(t){return this.money<t?!1:(this.money-=t,this.save(),!0)}setLocation(t){this.location!==t&&(this.location=t,this.save())}own(t){this.owned.add(t),this.save()}isOwned(t){return this.owned.has(t)}publish(t){return this.published.has(t)?!1:(this.published.add(t),this.save(),!0)}isPublished(t){return this.published.has(t)}markAssembled(t){this.assembled.add(t),this.save()}isAssembled(t){return this.assembled.has(t)}getDeployment(t){return this.deployments.get(t)}setDeployment(t,e){this.deployments.set(t,e),this.save()}packDeployment(t){this.deployments.set(t,{x:0,z:0,rotation:0,state:"packed"}),this.save()}isBountyClaimed(t){return this.claimedBounties.has(t)}claimBounty(t){return this.claimedBounties.has(t)?!1:(this.claimedBounties.add(t),this.save(),!0)}complete(t){return this.completed.has(t)?!1:(this.completed.add(t),this.save(),!0)}isComplete(t){return this.completed.has(t)}addEntry(t){const e={...t,id:US()};return this.entries.unshift(e),this.entries.length>60&&(this.entries.length=60),this.totalObservations+=1,e.targetId.startsWith("photo-")||this.discovered.add(e.targetId),this.save(),e}updateEntry(t,e){const i=this.entries.find(s=>s.id===t);return i?(Object.assign(i,e),this.save(),i):null}getEntry(t){return this.entries.find(e=>e.id===t)}isCommissionClaimed(t){return this.claimedCommissions.has(t)}claimCommission(t){return this.claimedCommissions.has(t)?!1:(this.claimedCommissions.add(t),this.save(),!0)}isCodexClaimed(t){return this.claimedCodex.has(t)}claimCodex(t){return this.claimedCodex.has(t)?!1:(this.claimedCodex.add(t),this.save(),!0)}isAchievementClaimed(t){return this.claimedAchievements.has(t)}claimAchievement(t){return this.claimedAchievements.has(t)?!1:(this.claimedAchievements.add(t),this.save(),!0)}get discoveredCount(){return this.discovered.size}clearEntries(){this.entries=[],this.save()}get completedCount(){return this.completed.size}}function ra(){try{return window.localStorage}catch{return null}}const FS=[{name:"ORION",stars:[[88.79,7.41],[81.28,6.35],[83,-.3],[84.05,-1.2],[85.19,-1.94],[86.94,-9.67],[78.63,-8.2]],lines:[[0,1],[1,2],[2,3],[3,4],[4,0],[2,6],[4,5],[5,6]]},{name:"TAURUS",stars:[[68.98,16.51],[81.57,28.61],[56.87,24.11],[67.15,15.87],[84.41,21.14]],lines:[[1,0],[0,2],[0,4]]},{name:"GEMINI",stars:[[113.65,31.89],[116.33,28.03],[110.03,21.98],[99.43,16.4],[101,25.13],[95.74,22.51]],lines:[[0,1],[1,2],[2,3],[0,4],[4,5]]},{name:"CANIS MAJOR",stars:[[101.29,-16.72],[95.67,-17.96],[107.1,-26.39],[104.66,-28.97],[111.02,-29.3]],lines:[[1,0],[0,2],[2,4],[2,3]]},{name:"AURIGA",stars:[[79.17,46],[89.88,44.95],[89.93,37.21],[74.25,33.17]],lines:[[0,1],[1,2],[2,3],[3,0]]},{name:"PERSEUS",stars:[[51.08,49.86],[47.04,40.96],[58.53,31.88],[59.46,40.01]],lines:[[0,1],[1,2],[0,3]]},{name:"ANDROMEDA",stars:[[2.1,29.09],[9.83,30.86],[17.43,35.62],[30.97,42.33]],lines:[[0,1],[1,2],[2,3]]},{name:"CASSIOPEIA",stars:[[2.29,59.15],[10.13,56.54],[14.18,60.72],[21.45,60.24],[28.6,63.67]],lines:[[0,1],[1,2],[2,3],[3,4]]},{name:"URSA MAJOR",stars:[[165.93,61.75],[165.46,56.38],[178.46,53.69],[183.86,57.03],[193.51,55.96],[200.98,54.93],[206.89,49.31]],lines:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},{name:"CYGNUS",stars:[[310.36,45.28],[305.56,40.26],[292.68,27.96],[311.55,33.97],[296.24,45.13]],lines:[[0,1],[1,2],[1,3],[1,4]]},{name:"LYRA",stars:[[279.23,38.78],[282.52,33.36],[284.74,32.69],[283.6,36.9]],lines:[[0,3],[3,1],[1,2],[2,3]]},{name:"AQUILA",stars:[[297.7,8.87],[296.56,10.61],[298.83,6.41]],lines:[[1,0],[0,2]]},{name:"BOOTES",stars:[[213.92,19.18],[208.67,18.4],[221.25,27.07],[218.02,38.31],[225.49,40.39]],lines:[[1,0],[0,2],[2,3],[3,4]]},{name:"SCORPIUS",stars:[[247.35,-26.43],[240.08,-22.62],[241.36,-19.81],[264.33,-42.99],[263.4,-37.1],[262.69,-37.3]],lines:[[2,1],[1,0],[0,3],[3,4],[4,5]]}];function dl(n){const t=document.getElementById(n);if(!t)throw new Error(`缺少界面元素 #${n}`);return t}const Jo=dl("dialog"),OS=dl("dialog-title"),yd=dl("dialog-body");let Qo=!1,ru=()=>{};function BS(n){ru=n}function Ss(){return Qo}function ul(){Qo&&(Qo=!1,Jo.hidden=!0,yd.replaceChildren(),ru(!1))}function Vr(n,t){OS.textContent=n,yd.replaceChildren(),t(yd),Jo.hidden=!1,Qo=!0,ru(!0)}dl("dialog-close").addEventListener("click",()=>ul());Jo.addEventListener("pointerdown",n=>{n.target===Jo&&ul()});function ee(n,t,e){const i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i}function Gp(n){const t=e=>String(e).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function kS(n,t){Vr("观测设置",e=>{const i=ee("section","field-group");i.append(ee("h3",void 0,"观测点（已锁定）"));const s=ee("div","field-row"),a=ee("label",void 0,"纬度 °"),r=ee("input");r.type="number",r.step="0.01",r.value=n.latitude.toFixed(2),r.disabled=!0,a.append(r);const o=ee("label",void 0,"经度 °"),l=ee("input");l.type="number",l.step="0.01",l.value=n.longitude.toFixed(2),l.disabled=!0,o.append(l),s.append(a,o),i.append(s),i.append(ee("p","muted","坐标随所在地变化。可以在电脑的「地点」里买机票换站点；出发前所有望远镜会自动装箱。"));const c=ee("section","field-group");c.append(ee("h3",void 0,"观测时间（实时，不可修改）")),c.append(ee("p","readout-line",Gp(n.time)),ee("p","muted","星空按真实时间实时推进，观测时刻不能手动修改。"));const d=ee("section","field-group");d.append(ee("h3",void 0,"望远镜"));const u=ee("p","muted",`${n.telescopeName} · 口径 ${n.apertureMm} mm · 焦距 ${n.focalLengthMm} mm`);d.append(u);const h=ee("div","chip-row"),p=[],g=ee("p","readout-line",""),v=()=>{const R=Ia.find(y=>y.focalLengthMm===n.eyepieceMm)??Ia[0],S=pp({apertureMm:n.apertureMm,focalLengthMm:n.focalLengthMm},R);g.textContent=`${S.magnification.toFixed(0)}× · 视场 ${S.trueFovDeg.toFixed(2)}° · 出瞳 ${S.exitPupilMm.toFixed(1)} mm · 极限星等 ${S.limitingMagnitude.toFixed(1)}`,p.forEach((y,L)=>{y.classList.toggle("active",Ia[L].focalLengthMm===n.eyepieceMm)})};Ia.forEach(R=>{const S=ee("button","chip",`${R.focalLengthMm} mm 目镜`);S.type="button",S.addEventListener("click",()=>{n.eyepieceMm=R.focalLengthMm,t.onEyepieceChange(R.focalLengthMm),v()}),p.push(S),h.append(S)}),d.append(h,g),v();const m=ee("section","field-group");m.append(ee("h3",void 0,"画质设置"));const f=ee("div","chip-row"),x=ee("p","muted",""),M=[],_=["low","standard","high"],C=()=>{const R=Zi[n.quality];x.textContent=R.detail,M.forEach((S,y)=>{S.classList.toggle("active",_[y]===n.quality)})};_.forEach(R=>{const S=ee("button","chip",Zi[R].label);S.type="button",S.addEventListener("click",()=>{n.quality=R,t.onQualityChange(R),C()}),M.push(S),f.append(S)}),m.append(f,x),C();const w=ee("section","field-group");w.append(ee("h3",void 0,"观测数据"));const A=ee("button","chip danger","清空观测日志");A.type="button",A.addEventListener("click",()=>{t.onResetLog(),A.textContent="已清空",A.disabled=!0}),w.append(A),e.append(i,c,d,m,w)})}function Hp(n){Vr("社团任务",t=>{const e=ee("p","muted","天文社今晚的入门清单。完成后会自动打勾，记录保存在本机。");t.append(e);const i=ee("div","mission-list");for(const a of jo){const r=n.isComplete(a.id),o=ee("div",`mission${r?" done":""}`),l=ee("span","mission-check",r?"✓":""),c=ee("div","mission-text");c.append(ee("strong",void 0,a.title),ee("p",void 0,a.detail)),o.append(l,c),i.append(o)}t.append(i);const s=ee("p","readout-line",`进度 ${n.completedCount} / ${jo.length}`);t.append(s)})}function Vp(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Wp(n,t){const s=Math.min(window.devicePixelRatio||1,2);n.width=132*s,n.height=168*s,n.style.width="132px",n.style.height="168px";const a=n.getContext("2d");if(!a)return;a.setTransform(s,0,0,s,0,0);let r=Vp(t.id)%1e5+1;const o=()=>(r=(r*1103515245+12345)%2147483648,r/2147483648);a.fillStyle="#e0d9c4",a.fillRect(0,0,132,168);const l=a.createRadialGradient(132/2,168*.45,10,132/2,168*.45,168*.7);l.addColorStop(0,"rgba(255, 253, 244, 0.35)"),l.addColorStop(1,"rgba(120, 106, 84, 0.22)"),a.fillStyle=l,a.fillRect(0,0,132,168);const c=132/2,d=68,u=42;a.strokeStyle="rgba(96, 82, 62, 0.45)",a.lineWidth=.9,a.beginPath(),a.arc(c,d,u,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(96, 82, 62, 0.18)",a.beginPath(),a.arc(c,d,u-3.5,0,Math.PI*2),a.stroke(),a.save(),a.beginPath(),a.arc(c,d,u-2,0,Math.PI*2),a.clip();const h=(v,m,f,x)=>{const M=a.createRadialGradient(v,m,0,v,m,f);M.addColorStop(0,`rgba(58, 50, 40, ${x})`),M.addColorStop(.45,`rgba(58, 50, 40, ${x*.45})`),M.addColorStop(1,"rgba(58, 50, 40, 0)"),a.fillStyle=M,a.beginPath(),a.arc(v,m,f,0,Math.PI*2),a.fill()};if(t.kind==="星系")a.save(),a.translate(c,d),a.rotate((o()-.5)*1.4),a.scale(1,.42+o()*.2),h(0,0,u*.8,.5),a.restore(),h(c,d,5,.6);else if(t.kind==="星云")for(let v=0;v<5;v+=1)h(c+(o()-.5)*34,d+(o()-.5)*30,12+o()*14,.3);else if(t.kind==="星团"||t.kind==="球状星团")for(let v=0;v<46;v+=1){const m=o()*Math.PI*2,f=Math.pow(o(),.6)*u*.85;a.fillStyle=`rgba(48, 42, 34, ${.3+o()*.5})`,a.beginPath(),a.arc(c+Math.cos(m)*f,d+Math.sin(m)*f,.7+o()*.9,0,Math.PI*2),a.fill()}else if(t.kind==="行星状星云")a.strokeStyle="rgba(58, 50, 40, 0.5)",a.lineWidth=3.5,a.beginPath(),a.arc(c,d,u*.34,0,Math.PI*2),a.stroke(),h(c,d,8,.2);else if(t.kind==="星空照片"){a.fillStyle="rgba(36, 42, 56, 0.9)",a.beginPath(),a.arc(c,d,u,0,Math.PI*2),a.fill();for(let v=0;v<110;v+=1){const m=o()*Math.PI*2,f=Math.sqrt(o())*u;a.fillStyle=`rgba(226, 233, 245, ${.25+o()*.6})`,a.beginPath(),a.arc(c+Math.cos(m)*f,d+Math.sin(m)*f,.4+o()*.7,0,Math.PI*2),a.fill()}for(let v=0;v<4;v+=1){const m=o()*Math.PI*2,f=c+(o()-.5)*u*1.2,x=d+(o()-.5)*u*1.2,M=14+o()*16;a.strokeStyle=`rgba(236, 242, 255, ${.5+o()*.35})`,a.lineWidth=.9,a.beginPath(),a.moveTo(f,x),a.lineTo(f+Math.cos(m)*M,x+Math.sin(m)*M),a.stroke()}}else if(t.kind==="月球"){a.fillStyle="rgba(58, 50, 40, 0.5)",a.beginPath(),a.arc(c,d,u*.62,0,Math.PI*2),a.fill();for(let v=0;v<12;v+=1)a.fillStyle=`rgba(210, 202, 182, ${.25+o()*.35})`,a.beginPath(),a.arc(c+(o()-.5)*u,d+(o()-.5)*u,1+o()*3,0,Math.PI*2),a.fill()}else{h(c,d,16,.4),a.strokeStyle="rgba(58, 50, 40, 0.45)",a.lineWidth=.8;for(const[v,m]of[[1,0],[-1,0],[0,1],[0,-1]])a.beginPath(),a.moveTo(c+v*3,d+m*3),a.lineTo(c+v*(10+o()*12),d+m*(10+o()*12)),a.stroke()}for(let v=0;v<6;v+=1)a.fillStyle=`rgba(48, 42, 34, ${.25+o()*.35})`,a.beginPath(),a.arc(c+(o()-.5)*u*1.7,d+(o()-.5)*u*1.7,.8,0,Math.PI*2),a.fill();a.restore();const p=new Date(t.isoTime);a.fillStyle="rgba(62, 54, 42, 0.9)",a.textAlign="center",a.font="600 9px system-ui, sans-serif",a.fillText(t.targetName,132/2,126),a.font="8px system-ui, sans-serif",a.fillStyle="rgba(92, 80, 62, 0.85)",a.fillText(t.catalog,132/2,138);const g=v=>String(v).padStart(2,"0");a.fillText(`${g(p.getMonth()+1)}.${g(p.getDate())} ${g(p.getHours())}:${g(p.getMinutes())}`,132/2,152)}let sc=null;function GS(){return sc||(sc=new Promise(n=>{const t=new Image;t.onload=()=>n(t),t.onerror=()=>n(null),t.src="./promo.png"})),sc}function HS(n){const t=bi(n.targetId);return t?t.description:n.kind==="星空照片"?"三脚架长曝光拍下的星空，曝光期间的流星轨迹会叠进同一张照片里。":n.note}function VS(n,t,e,i){const s=[];let a="";for(const r of t){if(r===`
`){s.push(a),a="";continue}const o=a+r;a&&n.measureText(o).width>e?(s.push(a),a=r):a=o}if(a&&s.push(a),s.length>i){const r=s.slice(0,i);return r[i-1]=`${r[i-1].slice(0,-1)}…`,r}return s}async function WS(n,t){const e=await GS(),i=3,s=10*i,a=12*i,r=132*i,o=168*i,l=168*i,c=e?Math.round(l*(e.naturalHeight/Math.max(e.naturalWidth,1))):0,d=document.createElement("canvas");d.width=s+r+a+l+s,d.height=s+o+s;const u=d.getContext("2d");if(!u)return;u.imageSmoothingQuality="high";const h=u.createLinearGradient(0,0,0,d.height);h.addColorStop(0,"#0c1524"),h.addColorStop(1,"#050a13"),u.fillStyle=h,u.fillRect(0,0,d.width,d.height),u.save(),u.shadowColor="rgba(0, 0, 0, 0.55)",u.shadowBlur=12*i,u.shadowOffsetY=3*i,u.drawImage(n,s,s,r,o),u.restore();const p=s+r+a;let g=s;e&&c>0&&(u.drawImage(e,p,g,l,c),g+=c+8*i);const m=bi(t.targetId)?.catalog??t.catalog;u.textBaseline="top",u.textAlign="left",u.fillStyle="#eef4ff",u.font=`700 ${10*i}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`,u.fillText(t.targetName,p,g);const f=u.measureText(t.targetName).width;if(m){const A=p+f+6*i,R=l-f-6*i;R>12*i&&(u.fillStyle="rgba(170, 188, 214, 0.9)",u.font=`${8*i}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`,u.save(),u.beginPath(),u.rect(A,g,R,14*i),u.clip(),u.fillText(m,A,g+1.5*i),u.restore())}g+=15*i;const x=HS(t);u.fillStyle="rgba(186, 202, 226, 0.92)",u.font=`${8*i}px system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif`;const M=10.5*i,_=Math.max(1,Math.floor((s+o-g)/M));VS(u,x,l,_).forEach((A,R)=>{u.fillText(A,p,g+R*M)});const w=A=>String(A).padStart(2,"0");d.toBlob(A=>{if(!A)return;const R=new Date(t.isoTime),S=URL.createObjectURL(A),y=document.createElement("a");y.href=S,y.download=`${t.targetName}-${R.getFullYear()}${w(R.getMonth()+1)}${w(R.getDate())}-${w(R.getHours())}${w(R.getMinutes())}.png`,document.body.append(y),y.click(),y.remove(),window.setTimeout(()=>URL.revokeObjectURL(S),1e3)},"image/png")}function $p(n){Vr("观测日志",t=>{if(n.entries.length===0){t.append(ee("p","muted","软木板上还空着。把目标放进目镜视场后按 R 键，就会钉上一张手绘卡片。"));return}t.append(ee("p","muted","每记录一次目标，墙上就多一张观测草图。"));const e=ee("div","sketch-board");for(const i of n.entries){const s=ee("div","sketch-card"),a=(Vp(i.id)%7-3)*.7;s.style.transform=`rotate(${a.toFixed(2)}deg)`,s.title=`${Gp(new Date(i.isoTime))} · ${i.site} · ${i.gear}`;const r=ee("span","sketch-pin"),o=ee("canvas","sketch-canvas");Wp(o,i);const l=ee("p","sketch-note",i.note),c=ee("button","sketch-save","存成图片");if(c.type="button",c.addEventListener("click",()=>void WS(o,i)),s.append(r,o),i.grade){const d=`评级 ${i.grade}`+(i.frames&&i.frames>1?` · ${i.frames} 帧堆栈`:"")+(i.event?` · ${i.event}`:"");s.append(ee("span",`sketch-grade grade-${i.grade.toLowerCase()}`,d))}s.append(l,c),e.append(s)}t.append(e)})}const Kn=420,$S="rgba(52, 45, 36, 0.92)",rf="rgba(94, 84, 68, 0.9)",of="rgba(150, 58, 46, 0.92)";function XS(n,t){const e=n.getContext("2d");if(!e)return;const i=Kn/2,s=i-30,a=An(t.jd,t.longitude);e.fillStyle="#d8d2c1",e.fillRect(0,0,Kn,Kn);const r=e.createRadialGradient(i,i,s*.4,i,i,Kn*.75);r.addColorStop(0,"rgba(255, 252, 240, 0.25)"),r.addColorStop(1,"rgba(120, 108, 88, 0.22)"),e.fillStyle=r,e.fillRect(0,0,Kn,Kn);let o=7919;const l=()=>(o=(o*1103515245+12345)%2147483648,o/2147483648);e.fillStyle="rgba(110, 96, 74, 0.05)";for(let m=0;m<700;m+=1)e.fillRect(l()*Kn,l()*Kn,1,1);const c=(m,f)=>{const x=(90-m)/90*s,M=f*Dt;return[i+x*Math.sin(M),i-x*Math.cos(M)]};e.save(),e.beginPath(),e.arc(i,i,s,0,Math.PI*2),e.clip(),e.strokeStyle="rgba(96, 86, 70, 0.22)",e.lineWidth=.8,e.setLineDash([2,4]);for(const m of[30,60])e.beginPath(),e.arc(i,i,(90-m)/90*s,0,Math.PI*2),e.stroke();e.setLineDash([]);const d=[];e.strokeStyle="rgba(78, 66, 50, 0.6)",e.lineWidth=1;for(const m of FS){const f=m.stars.map(([M,_])=>{const C=We(M,_,a,t.latitude);return C.altitude>0?c(C.altitude,C.azimuth):null});for(const[M,_]of m.lines){const C=f[M],w=f[_];!C||!w||(e.beginPath(),e.moveTo(C[0],C[1]),e.lineTo(w[0],w[1]),e.stroke())}const x=f.filter(M=>M!==null);x.length>0&&d.push({name:m.name,x:x.reduce((M,_)=>M+_[0],0)/x.length,y:x.reduce((M,_)=>M+_[1],0)/x.length})}for(const m of t.stars){if(m.mag>5.2)continue;const f=We(m.ra,m.dec,a,t.latitude);if(f.altitude<0)continue;const[x,M]=c(f.altitude,f.azimuth),_=Math.max(0,6.4-m.mag);e.globalAlpha=Math.min(.96,.42+_*.11),e.fillStyle="#221e18",e.beginPath(),e.arc(x,M,.5+_*.26,0,Math.PI*2),e.fill()}e.globalAlpha=1;const[u,h]=c(t.aim.altitude,t.aim.azimuth);e.strokeStyle="rgba(58, 88, 128, 0.75)",e.lineWidth=1.2,e.setLineDash([3,3]),e.beginPath(),e.arc(u,h,13,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.beginPath(),e.moveTo(u-18,h),e.lineTo(u-8,h),e.moveTo(u+8,h),e.lineTo(u+18,h),e.moveTo(u,h-18),e.lineTo(u,h-8),e.moveTo(u,h+8),e.lineTo(u,h+18),e.stroke();const p=[];for(const m of t.targets){const f=m.kind==="moon"&&t.moon?t.moon:m.kind==="planet"&&t.planets[m.id]?t.planets[m.id]:{ra:m.ra,dec:m.dec},x=We(f.ra,f.dec,a,t.latitude);if(x.altitude<0)continue;const[M,_]=c(x.altitude,x.azimuth),C=m.id===t.selectedId;e.strokeStyle=C?of:"rgba(96, 74, 58, 0.85)",e.lineWidth=C?1.6:1,e.beginPath(),e.arc(M,_,C?6:3.4,0,Math.PI*2),e.stroke(),C&&(e.beginPath(),e.arc(M,_,10,0,Math.PI*2),e.stroke());const w=_-(C?14:8),A=m.name.length*9,R=p.some(([S,y,L,D])=>Math.abs(M-S)<(A+L)/2+2&&Math.abs(w-y)<(8+D)/2+1);p.push([M,w,A,8]),!(R&&!C)&&(e.fillStyle=C?of:"rgba(80, 68, 54, 0.9)",e.font=C?"600 9px system-ui, sans-serif":"9px system-ui, sans-serif",e.textAlign="center",e.fillText(m.name,M,w))}e.fillStyle=rf,e.font="600 8px system-ui, sans-serif",e.textAlign="center";for(const m of d){const f=m.name.length*5.2;p.some(([M,_,C,w])=>Math.abs(m.x-M)<(f+C)/2+2&&Math.abs(m.y-_)<(8+w)/2+1)||(e.fillText(m.name,m.x,m.y),p.push([m.x,m.y,f,8]))}e.restore(),e.strokeStyle="rgba(84, 72, 56, 0.5)",e.lineWidth=1,e.beginPath(),e.arc(i,i,s,0,Math.PI*2),e.stroke(),e.fillStyle=$S,e.font="10px system-ui, sans-serif",e.textAlign="center",e.fillText("北",i,i-s+12),e.fillText("南",i,i+s-4),e.textAlign="left",e.fillText("东",i+s-14,i+4),e.textAlign="right",e.fillText("西",i-s+14,i+4);const g=new Date((t.jd-24405875e-1)*864e5),v=m=>String(m).padStart(2,"0");e.fillStyle=rf,e.font="600 10px system-ui, sans-serif",e.textAlign="left",e.fillText("全天星图 · J2000",22,22),e.textAlign="right",e.fillText(`${v(g.getHours())}:${v(g.getMinutes())} · ${t.latitude.toFixed(1)}°N`,Kn-22,22)}function qS(n){Vr("星图",t=>{const e=ee("div","chart-layout"),i=ee("canvas","chart-canvas"),s=Math.min(window.devicePixelRatio||1,2);i.width=Kn*s,i.height=Kn*s,i.style.width=`${Kn}px`,i.style.height=`${Kn}px`,i.getContext("2d")?.setTransform(s,0,0,s,0,0);const r=ee("div","target-list"),o=ee("h3",void 0,"今晚可选目标"),l=ee("div","chip-row"),c=ee("div","target-items"),d=f=>{XS(i,{...n,selectedId:f})},u=An(n.jd,n.longitude),h=n.targets.map(f=>{const x=f.kind==="moon"&&n.moon?n.moon:f.kind==="planet"&&n.planets[f.id]?n.planets[f.id]:{ra:f.ra,dec:f.dec},M=We(x.ra,x.dec,u,n.latitude);return{target:f,horizontal:M,visible:M.altitude>0}}).sort((f,x)=>Number(x.visible)-Number(f.visible)||x.horizontal.altitude-f.horizontal.altitude);o.textContent=`今晚可选目标 · ${h.filter(f=>f.visible).length}`;let p=n.selectedId,g="all";const v=()=>{c.replaceChildren();const f=h.filter(x=>g==="all"||x.target.kind===g);if(f.length===0){c.append(ee("p","muted","这个分类今晚没有可显示的目标"));return}for(const x of f){const{target:M,horizontal:_,visible:C}=x,w=ee("button",`target${C?"":" below"}${M.id===p?" active":""}`);w.type="button";const A=ee("span","target-name",M.name),R=M.kind==="planet"?` · 视直径 ${aa(M.id,n.jd).angularDiameterArcsec.toFixed(1)}″`:"",S=ee("span","target-meta",C?`${xs(M.kind)}${R} · ${_.altitude.toFixed(0)}° 高度 · ${M.magnitude.toFixed(1)} 等`:`${xs(M.kind)}${R} · 在地平线下`);w.append(A,S),w.addEventListener("click",()=>{p=M.id,n.onSelect(M.id),c.querySelectorAll(".target").forEach(y=>y.classList.remove("active")),w.classList.add("active"),d(p)}),c.append(w)}},m=["all","star","planet","nebula","cluster","galaxy","planetary","moon"];for(const f of m){const x=ee("button",`chip${g===f?" active":""}`,f==="all"?"全部":xs(f));x.type="button",x.addEventListener("click",()=>{g=f,l.querySelectorAll(".chip").forEach(M=>M.classList.remove("active")),x.classList.add("active"),v()}),l.append(x)}v(),d(p),r.append(o,l,c),e.append(i,r),t.append(e),t.append(ee("p","muted","蓝圈是望远镜当前指向。选好目标后，进目镜模式用鼠标拖动镜筒，让它靠近目标标记。"))})}const YS={id:"barlow",name:"2× 巴洛增倍镜",price:1400,description:"接在目镜前把有效焦距翻倍：放大倍率 ×2、视场减半，看月面和行星细节更从容。目镜里按 B 开关。"},ZS={id:"goto",name:"GoTo 自动寻星模块",price:5200,description:"装在赤道仪上的电动寻星组件：先在星图里选好目标，进目镜后按 T 自动转到目标位置，不用再手动一点点对。"},Xp=[YS,ZS],KS={星系:340,星云:290,星团:170,行星状星云:240,月球:110,恒星:60,行星:180,星空照片:130};function qp(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function wr(n){let t=KS[n.kind]??110;n.kind==="星空照片"&&(t+=Math.min(8,n.meteors??0)*110,t+=(n.fireballs??0)*520);const e=qp(n.id)%41/100,i=n.valueBonus??1;return Math.round(t*(.85+e)*i/5)*5}function Sd(n){return 8+qp(n.id)%61}function U(n,t,e){const i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.textContent=e),i}function mn(n){return`¥ ${n.toLocaleString("zh-CN")}`}function lf(n){const t=new Date(n),e=i=>String(i).padStart(2,"0");return`${e(t.getMonth()+1)}.${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}class jS{constructor(t,e){this.session=t,this.handlers=e,this.element=U("div","laptop"),this.element.hidden=!0;const i=U("div","laptop-frame"),s=U("div","laptop-bar");s.append(U("span","laptop-brand","STARGAZER OS"),this.moneyLabel);const a=U("button","laptop-close","×");a.type="button",a.addEventListener("click",()=>this.close()),s.append(a);const r=U("div","laptop-main"),o=U("nav","laptop-dock"),l=[["shop","商店"],["plan","观测计划"],["review","今晚回顾"],["achievements","成就"],["community","天文社区"],["locations","地点"],["commissions","委托"],["codex","图鉴"],["saves","存档"]];for(const[c,d]of l){const u=U("button","dock-button",d);u.type="button",u.dataset.app=c,u.addEventListener("click",()=>this.switchTo(c)),this.dockButtons.push(u),o.append(u)}r.append(o,this.content),i.append(s,r),this.element.append(i)}element;moneyLabel=U("span","laptop-money");content=U("div","laptop-content");dockButtons=[];app="shop";open=!1;isOpen(){return this.open}openWith(t="shop"){this.app=t,this.element.hidden=!1,this.open=!0,this.render()}close(){this.open&&(this.open=!1,this.element.hidden=!0,this.handlers.onClose())}switchTo(t){this.app=t,this.render()}render(){this.moneyLabel.textContent=mn(this.session.money),this.dockButtons.forEach(t=>{t.classList.toggle("active",t.dataset.app===this.app)}),this.content.replaceChildren(),this.app==="shop"?this.renderShop():this.app==="plan"?this.renderPlan():this.app==="review"?this.renderReview():this.app==="achievements"?this.renderAchievements():this.app==="community"?this.renderCommunity():this.app==="locations"?this.renderLocations():this.app==="commissions"?this.renderCommissions():this.app==="saves"?this.renderSaves():this.renderCodex()}renderPlan(){const t=this.handlers.getTonightPlan();this.content.append(U("h3","laptop-title","今晚观测计划"),U("p","laptop-note","按当前地点、实时天气、月相和光污染，从未来 12 小时里挑出地平高度 ≥ 15° 且天色够暗的目标。点目标可同步到星图选择。"));const e=U("div","commission-status"),i=U("div","status-card"),s=t.darkStart&&t.darkEnd?`天黑时段 ${us(t.darkStart)} – ${us(t.darkEnd)}`:"未来 12 小时内没有完全天黑，深空观测会受影响";i.append(U("strong",void 0,`今晚天空 · ${s}`),U("span","status-meta",t.weather),U("span","status-meta",`月相：${t.moon.text}`),U("span","status-meta",t.moon.note)),e.append(i);const a=this.handlers.getIssPasses(),r=U("div","status-card");if(a.length>0){const d=a.slice(0,3).map(u=>{const h=new Date(u.start),p=new Date(u.end);return`${us(h)}–${us(p)} · 最高 ${u.maxAltitude.toFixed(0)}° · ${fS(u)}`});r.append(U("strong",void 0,"国际空间站过境（SGP4 实时 TLE 预报）"),...d.map(u=>U("span","status-meta",u)))}else r.append(U("strong",void 0,"国际空间站过境"),U("span","status-meta","暂时没有可见过境，或 TLE 数据尚未取得"));e.append(r);const o=zp(this.handlers.getTime(),120).slice(0,4),l=U("div","status-card");if(o.length>0){l.append(U("strong",void 0,"天象倒计时"));for(const d of o){const u=d.date,h=`${u.getUTCMonth()+1} 月 ${u.getUTCDate()} 日`;l.append(U("span","status-meta",`· ${h} ${d.title} · ${Fp(d.daysAway)}`))}}else l.append(U("strong",void 0,"天象倒计时"),U("span","status-meta","未来四个月没有重大的日月食、流星雨极大或行星冲日"));if(e.append(l),this.content.append(e),t.items.length===0){this.content.append(U("p","laptop-note","这段时间没有特别合适的目标，等天黑后再来看看。"));return}const c=U("div","commission-list");t.items.forEach((d,u)=>{const h=U("div","commission"),p=U("div","commission-head");p.append(U("strong",void 0,`${u+1}. ${d.name}`),U("span","commission-reward",`最高 ${d.maxAltitude.toFixed(0)}°`));const g=d.startTime&&d.endTime?`${us(d.startTime)}–${us(d.endTime)}`:us(d.bestTime);h.append(p,U("p","commission-detail",`${d.kind} · 星等 ${d.magnitude.toFixed(1)} · 最佳 ${us(d.bestTime)} 在${d.direction}方 · ${g}`),U("span","commission-state",d.note)),h.style.cursor="pointer",h.title="点击在星图中选中该目标",h.addEventListener("click",()=>{this.handlers.onSelectTarget(d.targetId)}),c.append(h)}),this.content.append(c)}renderReview(){const t=[...this.session.entries].sort((f,x)=>f.isoTime.localeCompare(x.isoTime)),e=this.handlers.getTime(),i=`${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`,s=f=>{const x=new Date(f);return`${x.getFullYear()}-${x.getMonth()}-${x.getDate()}`},a=t.filter(f=>s(f.isoTime)===i),r=a.length>0?a:t.slice(-8);if(this.content.append(U("h3","laptop-title","今晚观测回顾"),U("p","laptop-note",a.length>0?"按时间顺序回看今晚写下的每一条记录，照片的评级与流星统计也在里面。":"今晚还没有观测记录，先列出最近写下的几条，等今晚有收获了再回来看。")),r.length===0){const f=U("div","status-card");f.append(U("strong",void 0,"还没有任何观测记录"),U("span","status-meta","架上望远镜，把目标放进目镜中心按 R，就会写进这里。")),this.content.append(f);return}const o=r.filter(f=>f.kind==="星空照片"),l=new Set(r.map(f=>f.kind)),c=r.reduce((f,x)=>f+(x.meteors??0),0),d=r.reduce((f,x)=>f+(x.fireballs??0),0),u=o.reduce((f,x)=>f+(x.frames??1),0),h=["C","B","A","S"],p=o.map(f=>f.grade??"").filter(f=>h.includes(f)).sort((f,x)=>h.indexOf(x)-h.indexOf(f))[0],g=U("div","commission-status"),v=U("div","status-card");v.append(U("strong",void 0,a.length>0?`今晚记录 ${r.length} 条`:`最近记录 ${r.length} 条`),U("span","status-meta",`${l.size} 种目标类型 · 星空照片 ${o.length} 张 · 累计曝光 ${u} 帧`),U("span","status-meta",`流星 ${c} 条 · 火流星 ${d} 颗${p?` · 最高评级 ${p}`:""}`)),g.append(v),this.content.append(g);const m=U("div","review-list");r.forEach((f,x)=>{const M=new Date(f.isoTime),_=`${String(M.getHours()).padStart(2,"0")}:${String(M.getMinutes()).padStart(2,"0")}`,C=U("div","review-item"),w=U("div","review-main");w.append(U("strong",void 0,f.targetName),U("span","status-meta",`${f.kind} · ${f.catalog||"—"} · ${f.site}`)),C.append(U("span","review-time",_),w,U("span","review-tag",f.grade?`${f.grade} 级`:`第 ${x+1} 条`)),m.append(C)}),this.content.append(m)}renderSaves(){this.content.append(U("h3","laptop-title","存档"),U("p","laptop-note","三个槽位各自独立、互不影响。切换槽位会重新载入页面；导出的 JSON 可以备份到别的设备再导入。"));const t=U("div","commission-list");for(const e of kp){const i=PS(e),s=e===this.session.slot,a=U("div",`commission${s?" done":""}`),r=U("div","commission-head");r.append(U("strong",void 0,`存档 ${e}${s?" · 当前":""}`),U("span","commission-reward",i.exists?mn(i.money):"空槽位")),a.append(r),i.exists?a.append(U("span","status-meta",`日志 ${i.records} 条 · 累计观测 ${i.observations} 次`),U("span","status-meta",i.updatedAt?`保存于 ${lf(new Date(i.updatedAt).toISOString())}`:"保存时间未知")):a.append(U("span","status-meta","还没有存档，开始观测后会自动写入"));const o=U("div","save-actions");if(!s){const d=U("button","chip",i.exists?"载入此存档":"切换到空档位");d.type="button",d.addEventListener("click",()=>{RS(e),window.location.reload()}),o.append(d)}if(i.exists){const d=U("button","chip","导出");d.type="button",d.addEventListener("click",()=>{const h=LS(e);if(!h)return;const p=new Blob([h],{type:"application/json"}),g=URL.createObjectURL(p),v=document.createElement("a");v.href=g,v.download=`stargazer-save-${e}.json`,v.click(),URL.revokeObjectURL(g)}),o.append(d);const u=U("button","chip danger","清空");u.type="button",u.addEventListener("click",()=>{window.confirm(`清空存档 ${e} 后无法恢复，确定吗？`)&&(DS(e),s?window.location.reload():this.render())}),o.append(u)}const l=document.createElement("input");l.type="file",l.accept="application/json,.json",l.hidden=!0,l.addEventListener("change",()=>{const d=l.files?.[0];d&&d.text().then(u=>{if(!IS(e,u)){window.alert("这个文件不像有效的存档 JSON");return}s?window.location.reload():this.render()})});const c=U("button","chip","导入");c.type="button",c.addEventListener("click",()=>l.click()),o.append(c,l),a.append(o),t.append(a)}this.content.append(t)}renderAchievements(){const t=this.handlers.getAchievementStats(),e=Fa.filter(s=>this.session.isAchievementClaimed(s.id)).length;this.content.append(U("h3","laptop-title","观测成就"),U("p","laptop-note",`全部进度都来自你的观测记录、照片、委托和挑战，已领取 ${e} / ${Fa.length} 项奖励。`));const i=U("div","commission-list");for(const s of Fa){const a=Math.min(s.goal,s.progress(t)),r=this.session.isAchievementClaimed(s.id),o=a>=s.goal,l=U("div",`commission${r?" done":""}`),c=U("div","commission-head");c.append(U("strong",void 0,s.title),U("span","commission-reward",`¥${s.reward}`)),l.append(c,U("p","commission-detail",s.detail));const d=U("div","achv-bar"),u=U("div","achv-fill");if(u.style.width=`${Math.round(a/s.goal*100)}%`,d.append(u),l.append(d,U("span","commission-state",`${a} / ${s.goal}`)),r)l.append(U("span","commission-state","已领取"));else if(o){const h=U("button","chip buy","领取奖励");h.type="button",h.style.marginTop="8px",h.addEventListener("click",()=>{this.handlers.onClaimAchievement(s.id)!==null&&this.render()}),l.append(h)}i.append(l)}this.content.append(i)}renderShop(){this.content.append(U("h3","laptop-title","望远镜"),U("p","laptop-note","全部整套出售：三脚架（道布森为木底座）、赤道仪和镜筒一起带走，买回来就摆在场地上。用社区打赏攒钱，别指望几张照片就能换一台。"));const t=U("div","shop-grid");Hr.forEach(e=>{const i=this.session.isOwned(e.id),s=U("article",`scope-card${i?" equipped":""}`),a=U("div","scope-head");a.append(U("strong","scope-name",e.name),U("span","scope-type",Sp(e.type)));const r=U("span","scope-bundle",e.type==="dob"?"整套 · 木质底座 + 镜筒":"整套 · 三脚架 + 赤道仪 + 镜筒"),o=U("div","scope-specs"),l=[["口径",`${e.apertureMm} mm`],["焦距",`${e.focalLengthMm} mm`],["焦比",`f/${(e.focalLengthMm/e.apertureMm).toFixed(1)}`]];for(const[u,h]of l){const p=U("div","scope-row");p.append(U("span",void 0,u),U("span",void 0,h)),o.append(p)}const c=U("p","scope-desc",e.description),d=U("button","scope-action");if(d.type="button",i)d.textContent="已摆放在观测场",d.disabled=!0,d.classList.add("done");else{const u=this.session.money>=e.price;d.textContent=u?`购买 ${mn(e.price)}`:`${mn(e.price)} · 余额不足`,d.disabled=!u,d.classList.toggle("buy",u),d.addEventListener("click",()=>{this.handlers.onBuy(e)&&this.render()})}s.append(a,r,o,c,d),t.append(s)}),this.content.append(t),this.renderCameras(),this.renderAccessories()}renderCameras(){this.content.append(U("h3","laptop-title","相机"),U("p","laptop-note","每台相机都会单独架在三脚架上摆在观测场，买回来就能走过去用；越好的相机曝光越短、出片打赏越高。"));const t=U("div","shop-grid");for(const e of Lr){const i=this.session.isOwned(e.id),s=U("article",`scope-card${i?" equipped":""}`),a=U("div","scope-head");a.append(U("strong","scope-name",e.name),U("span","scope-type",`打赏 ×${e.tipBonus.toFixed(1)}`));const r=U("div","scope-specs"),o=[["曝光时间",`×${e.exposureScale.toFixed(2)}`],["照片打赏",`×${e.tipBonus.toFixed(1)}`]];for(const[d,u]of o){const h=U("div","scope-row");h.append(U("span",void 0,d),U("span",void 0,u)),r.append(h)}const l=U("p","scope-desc",e.description),c=U("button","scope-action");if(c.type="button",i)c.textContent="已架在场地上",c.disabled=!0,c.classList.add("done");else{const d=this.session.money>=e.price;c.textContent=d?`购买 ${mn(e.price)}`:`${mn(e.price)} · 余额不足`,c.disabled=!d,c.classList.toggle("buy",d),c.addEventListener("click",()=>{this.handlers.onBuyCamera(e)&&this.render()})}s.append(a,r,l,c),t.append(s)}this.content.append(t)}renderAccessories(){this.content.append(U("h3","laptop-title","配件"),U("p","laptop-note","巴洛镜按 B 开关；GoTo 在星图里选好目标后进目镜按 T 自动转过去。"));const t=U("div","shop-grid");for(const e of Xp){const i=this.session.isOwned(e.id),s=U("article",`scope-card${i?" equipped":""}`),a=U("div","scope-head");a.append(U("strong","scope-name",e.name),U("span","scope-type","器材升级"));const r=U("div","scope-specs"),o=e.id==="barlow"?[["倍率","有效焦距 ×2"],["代价","视场减半"]]:[["操作","目镜里按 T"],["前提","先在星图选中目标"]];for(const[d,u]of o){const h=U("div","scope-row");h.append(U("span",void 0,d),U("span",void 0,u)),r.append(h)}const l=U("p","scope-desc",e.description),c=U("button","scope-action");if(c.type="button",i)c.textContent=e.id==="barlow"?"已拥有 · 目镜里按 B 开关":"已拥有 · 目镜里按 T 自动寻星",c.disabled=!0,c.classList.add("done");else{const d=this.session.money>=e.price;c.textContent=d?`购买 ${mn(e.price)}`:`${mn(e.price)} · 余额不足`,c.disabled=!d,c.classList.toggle("buy",d),c.addEventListener("click",()=>{this.handlers.onBuyAccessory(e.id,e.price)&&this.render()})}s.append(a,r,l,c),t.append(s)}this.content.append(t)}renderCommissions(){const t=this.handlers.getTime(),e=this.handlers.getSkyEvents(),i=this.handlers.getWeather();this.content.append(U("h3","laptop-title","今日委托"),U("p","laptop-note","每天 0 点刷新三条观测委托，完成后自动结算赏金；今晚天象与天气也会影响观测收益。"));const s=U("div","commission-status"),a=U("div","status-card"),r=[`云量 ${Math.round(i.cloud*100)}%`,`视宁度 ${i.seeingLabel}`,i.temperatureC!==void 0?`${Math.round(i.temperatureC)}°C`:"",i.windKmh!==void 0?`风 ${Math.round(i.windKmh)} km/h`:"",i.humidity!==void 0?`湿度 ${Math.round(i.humidity)}%`:""].filter(Boolean);a.append(U("strong",void 0,`天气 · ${i.cloudLabel} · ${i.live?"实时":"模拟"}`),U("span","status-meta",r.join(" · "))),i.live&&(a.title=`实时天气来源：${i.source??"Open-Meteo"}`);const o=hn[this.handlers.getLocation()],l=this.handlers.getBlackMarble(),c=U("div","status-card");if(c.append(U("strong",void 0,`光污染 · Bortle ${o.bortle}`),U("span","status-meta",`天空亮度 ${o.sqm.toFixed(2)} mag/arcsec²`+(l?` · NASA VIIRS 夜光：${l.label}（${l.index}/100）`:" · NASA VIIRS 夜光采样中…")),U("span","status-meta",xd)),s.append(a,c),e.length>0)for(const h of e){const p=U("div","status-card event");p.append(U("strong",void 0,`今晚天象 · ${h.title}`),U("span","status-meta",`${h.detail}（收益 ×${h.bonus.toFixed(2)}）`)),s.append(p)}else{const h=U("div","status-card");h.append(U("strong",void 0,"今晚天象 · 无特殊天象"),U("span","status-meta","适合按自己的节奏慢慢看")),s.append(h)}this.content.append(s);const d=U("div","commission-list"),u=Ap(t);for(const h of u){const p=this.session.isCommissionClaimed(h.id),g=U("div",`commission${p?" done":""}`),v=U("div","commission-head");v.append(U("strong",void 0,h.title),U("span","commission-reward",mn(h.reward))),g.append(v,U("p","commission-detail",h.detail),U("span","commission-state",p?"已完成 · 赏金已到账":"待完成")),d.append(g)}this.content.append(d)}renderCodex(){const t=this.session.discovered,e=_i.length,i=_i.filter(c=>t.has(c.id)).length;this.content.append(U("h3","laptop-title","天体图鉴"),U("p","laptop-note",`每记录一个新目标就会点亮图鉴。已收集 ${i} / ${e}，收集到一定数量会自动发放奖励。已点亮的目标可以点开查看 NASA 图库实拍照片。`));const s=U("div","codex-progress"),a=U("div","codex-bar"),r=U("div","codex-fill");r.style.width=`${e>0?i/e*100:0}%`,a.append(r),s.append(a,U("span","codex-count",`${Math.round(i/Math.max(e,1)*100)}%`)),this.content.append(s);const o=U("div","codex-milestones");for(const c of Tp){const d=this.session.isCodexClaimed(c.id),u=i>=c.count,h=U("div",`codex-milestone${d?" done":u?" ready":""}`);h.append(U("strong",void 0,c.title),U("span",void 0,`${c.count} 种 · ${mn(c.reward)}`)),o.append(h)}this.content.append(o);const l=["star","nebula","cluster","galaxy","planetary","planet","moon"];for(const c of l){const d=_i.filter(g=>g.kind===c);if(d.length===0)continue;const u=d.filter(g=>t.has(g.id)).length,h=U("div","codex-section");h.append(U("h4","codex-heading",`${xs(c)} · ${u}/${d.length}`));const p=U("div","codex-grid");for(const g of d){const v=t.has(g.id),m=U("div",`codex-item${v?" seen":""}`);m.append(U("span","codex-name",g.name),U("span","codex-meta",v?g.catalog:"未观测")),v?(m.classList.add("clickable"),m.title=`${g.name} · ${g.catalog} · 点击查看 NASA 实拍与介绍`,m.addEventListener("click",()=>this.openTargetDetail(g))):m.title=`${g.name}：还没有观测记录`,p.append(m)}h.append(p),this.content.append(h)}}openTargetDetail(t){Vr(`${t.name} · ${t.catalog}`,e=>{e.append(U("p","laptop-note",t.description),U("p","muted",`视星等 ${t.magnitude.toFixed(1)} · 视大小 ${t.sizeArcmin>0?`${t.sizeArcmin}′`:"点源"}`));const i=U("div","nasa-card");i.append(U("p","muted","正在从 NASA Image Library 检索实拍照片…")),e.append(i);const s=Op(t);AS(t).then(a=>{if(!i.isConnected)return;if(!a){i.replaceChildren(U("p","muted",`NASA 图库暂时没有找到「${s}」的实拍照片。`));const c=U("a","nasa-link","在 NASA 图库中搜索 ↗");c.href=wS(s),c.target="_blank",c.rel="noopener noreferrer",i.append(c);return}const r=U("img","nasa-image");r.src=a.thumbnailUrl,r.alt=a.title,r.loading="lazy",r.referrerPolicy="no-referrer";const o=[a.credit,a.dateCreated.slice(0,10)].filter(Boolean),l=U("a","nasa-link","在 NASA 图库查看大图 ↗");l.href=a.pageUrl,l.target="_blank",l.rel="noopener noreferrer",i.replaceChildren(r,U("strong","nasa-title",a.title),U("span","nasa-meta",o.join(" · ")),U("p","nasa-desc",a.description.slice(0,420)),l)})})}renderLocations(){const t=this.handlers.getLocation();this.content.append(U("h3","laptop-title","地点"),U("p","laptop-note","机票从余额里扣。出发前场地上的望远镜会全部拆回铝箱，相机也一起收走，到了新地方再重新架。"));const e=U("div","shop-grid");for(const i of Object.values(hn)){const s=i.id===t,a=U("article",`scope-card${s?" equipped":""}`),r=U("div","scope-head");r.append(U("strong","scope-name",i.name),U("span","scope-type",i.region));const o=U("span","scope-bundle",`${i.latitude.toFixed(2)}°${i.latitude>=0?"N":"S"} · ${Math.abs(i.longitude).toFixed(2)}°${i.longitude>=0?"E":"W"} · 海拔 ${i.altitudeM} m`),l=U("span","scope-bundle",`光污染 Bortle ${i.bortle} · 天空亮度 ${i.sqm.toFixed(2)} mag/arcsec²`);l.title=xd;const c=xy(i.id),d=U("a","lp-map-link");d.href=c,d.target="_blank",d.rel="noopener noreferrer",d.title="NASA GIBS · VIIRS Black Marble 夜光图（点击查看原图）";const u=U("img","lp-map");u.src=c,u.alt=`${i.name} 附近 VIIRS 夜光图`,u.loading="lazy",u.referrerPolicy="no-referrer",d.append(u);const h=i.id===t?this.handlers.getBlackMarble():null,p=U("span","lp-map-caption",h?`NASA GIBS VIIRS 夜光：${h.label}（${h.index}/100）`:"NASA GIBS · VIIRS Black Marble 夜光图"),g=U("p","scope-desc",i.description),v=U("p","laptop-note",i.aurora?"夜够黑时，北天会挂起极光；当地入夜后（约比北京时间晚 10 小时）最容易看到。":"看不到极光，但银河和深空目标条件很好。"),m=U("button","scope-action");if(m.type="button",s)m.textContent="当前所在地",m.disabled=!0,m.classList.add("done");else{const f=this.session.money>=i.travelCost,x=i.id==="lijiang";m.textContent=f?`${x?"返回":"飞往"} · ${mn(i.travelCost)}`:`${mn(i.travelCost)} · 余额不足`,m.disabled=!f,m.classList.toggle("buy",f),m.addEventListener("click",()=>{this.handlers.onTravel(i.id)&&this.render()})}a.append(r,o,l,d,p,g,v,m),e.append(a)}this.content.append(e)}renderCommunity(){if(this.content.append(U("h3","laptop-title","天文社区"),U("p","laptop-note","把你的观测草图发到社区，其他爱好者会点赞并打赏。同一张草图只能发一次；拍到悬赏目标还能额外领一笔赏金。想省事可以直接一键上传全部草图。A / S 级星空照片当天第一张上传会入选「每日一图」，额外奖励 ¥300。")),this.session.entries.length===0){this.renderBounties(),this.content.append(U("p","laptop-empty","还没有观测记录。先去目镜里按 R 记录一个目标，再回来发帖。"));return}this.renderBounties();const t=this.session.entries.filter(a=>!this.session.isPublished(a.id)),e=U("div","community-toolbar"),i=U("button","post-action upload-all");if(i.type="button",t.length===0)i.textContent="草图都已上传",i.disabled=!0,i.classList.add("done");else{const a=new Set(this.session.claimedBounties);let r=0;for(const o of t){r+=wr(o);const l=Ko(o,a);l&&(r+=l.reward,a.add(l.id))}i.textContent=`一键上传全部草图（${t.length} 张 · 预计 ${mn(r)}）`,i.classList.add("buy"),i.addEventListener("click",()=>{this.handlers.onPublishMany(t)&&this.render()})}e.append(i),this.content.append(e);const s=U("div","post-list");for(const a of this.session.entries){const r=this.session.isPublished(a.id),o=r?void 0:Ko(a,this.session.claimedBounties),l=U("div",`post-row${r?" published":""}`),c=U("canvas","post-thumb");Wp(c,a),c.style.width="64px",c.style.height="82px";const d=U("div","post-info"),u=[`${a.kind} · ${lf(a.isoTime)}`];a.grade&&u.push(`评级 ${a.grade}`),a.frames&&a.frames>1&&u.push(`${a.frames} 帧堆栈`),a.event&&u.push(a.event),d.append(U("strong",void 0,a.targetName),U("span","post-meta",u.join(" · ")));const h=U("button","post-action");h.type="button",r?(h.textContent=`已发布 · ${Sd(a)} 赞`,h.disabled=!0,h.classList.add("done")):(h.textContent=o?`上传 · 预计 ${mn(wr(a))} + 悬赏 ${mn(o.reward)}`:`上传草图 · 预计 ${mn(wr(a))}`,h.classList.add("buy"),h.addEventListener("click",()=>{this.handlers.onPublish(a)&&this.render()})),l.append(c,d,h),s.append(l)}this.content.append(s)}renderBounties(){this.content.append(U("h4","bounty-title","社区悬赏"));const t=U("div","bounty-list");for(const e of wp){const i=this.session.isBountyClaimed(e.id),s=U("div",`bounty${i?" done":""}`),a=U("div","bounty-head");a.append(U("strong",void 0,e.title),U("span","bounty-reward",mn(e.reward))),s.append(a,U("p","bounty-detail",e.detail),U("span","bounty-status",i?"已完成":"待完成 · 上传对应观测记录即可领取")),t.append(s)}this.content.append(t)}}const JS={8:.45,25:.7,50:1,85:1.25},QS={C:1,B:1.12,A:1.3,S:1.55},bd=300;function tb(n){const t=Math.max(1,n.frames),e=t*.5+(JS[n.lensMm]??.8)+(n.cameraBonus-1)*1.8+Math.min(6,n.meteors)*.28+n.fireballs*.9+(n.eventBonus-1)*1.6+(n.seeing-3)*.08,i=e>=4.2?"S":e>=3.2?"A":e>=2.1?"B":"C",s=1+(t-1)*.12,a=n.cameraBonus*s*n.eventBonus*QS[i];return{grade:i,valueBonus:Math.round(a*100)/100,stackBonus:s}}function ac(n){let t=2166136261;for(let e=0;e<n.length;e+=1)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return Math.abs(t)}function Yp(n){return n<.15?"晴朗":n<.35?"少云":n<.6?"多云":n<.8?"阴天":"浓云"}const Zp=["","很差","较差","一般","良好","极佳"];function Kp(n,t){const e=g=>String(g).padStart(2,"0"),i=`${n}-${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`,s=t.getHours()+t.getMinutes()/60,a=ac(i),r=a%1e3/1e3,o=ac(`${i}-${Math.floor(s)}`)%1e3/1e3,l=.5+.5*Math.sin(s*.55+a%17),c=.04+.42*r*r+.22*(o-.5)+.08*l,d=Math.max(0,Math.min(1,n==="desert"?c*.45:c)),h=1+(ac(`${i}-seeing`)+Math.floor(s/6)*2)%5,p=n==="desert"?Math.min(5,Math.max(3,h)):h;return{cloud:d,seeing:p,transparency:Math.max(.1,1-d*.75),cloudLabel:Yp(d),seeingLabel:Zp[p],live:!1,source:"离线模拟"}}async function eb(n,t){const e=hn[n],i=new URLSearchParams({latitude:e.latitude.toFixed(4),longitude:e.longitude.toFixed(4),hourly:"cloud_cover,visibility,temperature_2m,relative_humidity_2m,wind_speed_10m,dew_point_2m",timezone:"GMT",timeformat:"unixtime",past_days:"1",forecast_days:"3"});try{const s=await fetch(`https://api.open-meteo.com/v1/forecast?${i.toString()}`,{signal:t});if(!s.ok)return null;const r=(await s.json()).hourly;if(!r?.time||!r.cloud_cover)return null;const o=[];for(let l=0;l<r.time.length;l+=1){const c=r.cloud_cover[l],d=r.temperature_2m?.[l],u=r.relative_humidity_2m?.[l],h=r.wind_speed_10m?.[l],p=r.dew_point_2m?.[l];typeof c!="number"||typeof d!="number"||typeof u!="number"||typeof h!="number"||typeof p!="number"||o.push({time:r.time[l]*1e3,cloud:Math.max(0,Math.min(1,c/100)),visibilityKm:Math.max(0,(r.visibility?.[l]??24e3)/1e3),temperatureC:d,humidity:u,windKmh:h,dewPointC:p})}return o.length===0?null:{location:n,fetchedAt:Date.now(),samples:o}}catch{return null}}function nb(n,t){if(!n||n.samples.length===0)return null;const e=t.getTime();let i=n.samples[0];for(const d of n.samples)Math.abs(d.time-e)<Math.abs(i.time-e)&&(i=d);if(Math.abs(i.time-e)>2*36e5)return null;const s=i.cloud,a=Math.max(0,Math.min(1,i.visibilityKm/24)),r=Math.max(.1,Math.min(1,(1-s*.75)*(.55+.45*a)));let o=4.1;i.windKmh>35?o-=2:i.windKmh>22?o-=1.3:i.windKmh>12?o-=.7:i.windKmh<5&&(o+=.3),i.humidity>90?o-=1.2:i.humidity>78?o-=.7:i.humidity<45&&(o+=.3);const l=i.temperatureC-i.dewPointC;l<1.5?o-=1:l<4?o-=.4:l>12&&(o+=.3),s>.85?o-=1.2:s>.6?o-=.6:s<.15&&(o+=.2);const c=Math.max(1,Math.min(5,Math.round(o)));return{cloud:s,seeing:c,transparency:r,cloudLabel:Yp(s),seeingLabel:Zp[c],live:!0,temperatureC:i.temperatureC,humidity:i.humidity,windKmh:i.windKmh,visibilityKm:i.visibilityKm,updatedAt:n.fetchedAt,source:"Open-Meteo"}}function ue(n){const t=document.getElementById(n);if(!t)throw new Error(`缺少界面元素 #${n}`);return t}const Wr=ue("scene"),ib=ue("start"),jp=ue("resume"),sb=ue("start-sub"),qs=ue("prompt"),cf=ue("prompt-text"),Bs=ue("guide"),ab=ue("guide-step"),rb=ue("guide-title"),ob=ue("guide-text"),lb=ue("guide-close"),Io=ue("toast"),cb=ue("mission-text"),db=ue("wallet-value"),Qa=ue("crosshair"),Jp=ue("scope"),ub=ue("scope-mode"),Do=ue("scope-title"),hb=ue("scope-distance"),fb=ue("scope-meta"),Ra=ue("scope-guide"),tl=ue("photo"),pb=ue("photo-lens"),mb=ue("photo-exif"),rc=ue("photo-status"),oc=ue("photo-trails"),lc=ue("photo-fill"),pr=ue("camera-status"),df=ue("camera-status-text"),Xa=ue("fade"),Er=ue("loader"),uf=ue("weather-chip"),cc=ue("event-chip"),Qp=ue("binocular"),hf=ue("binocular-title"),gb=ue("binocular-coord"),No=ue("binocular-guide"),Si=window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0&&window.matchMedia("(hover: none)").matches;Si&&document.body.classList.add("touch");document.body.dataset.mode="walk";let ta=o2(Si?"low":"high");const Dr=()=>Math.min(window.devicePixelRatio||1,Zi[ta].pixelRatio);let qi;try{qi=new X_({canvas:Wr,antialias:ta!=="low",powerPreference:"high-performance"})}catch(n){const t=Er.querySelector(".loader-ring");t&&(t.style.display="none");const e=Er.querySelector(".loader-title");e&&(e.textContent="浏览器没有可用的 3D 画面");const i=Er.querySelector(".loader-sub");throw i&&(i.textContent="请换用最新版 Chrome / Safari，并关闭省电模式或隐私限制后刷新重试"),n}qi.setPixelRatio(Dr());qi.outputColorSpace=De;const xn=new q_;xn.background=new re(198156);const be=new kn(62,1,.05,400);be.rotation.order="YXZ";const _s=uy();_s.group.visible=!1;_s.spot.visible=!1;be.add(_s.group,_s.spot,_s.spot.target);xn.add(be);const zt=new zS,Ms={lijiang:ec("lijiang"),greenland:ec("greenland"),desert:ec("desert")};let Ue=zt.location,Oe=Ms[Ue];xn.add(Ms.lijiang.group,Ms.greenland.group,Ms.desert.group);for(const n of Object.keys(Ms))Ms[n].group.visible=!1;const Li=gy();xn.add(Li.group);Li.group.visible=!0;const oe=new j2;oe.position.set(ai.spawn.x,0,ai.spawn.z);oe.yaw=Math.PI;oe.pitch=-.08;oe.setRectBounds(Li.bounds);const ci=[];let _n=null;const vb=new Mp;function hl(){return _n?.mount??ci[0]?.mount??vb}function wd(n,t,e,i,s,a){const r=Oe.addTelescope(n,t,e,i),o=new Mp,l={id:n.id,spec:n,view:r,mount:o,state:s?"assembled":"placed",x:t,z:e,rotation:i,assembling:!1};if(s){const c=a?.yaw??0,d=a?.pitch??35;o.aimYaw=c,o.aimPitch=d,Oe.setRigStage(n.id,6),r.setAim(c,d)}return ci.push(l),l}function tm(n){const[t,e,i]=n.mount.pointing(),{yaw:s,pitch:a}=Gr(t,e,i);n.view.setAim(s,a)}function em(n){const[t,e,i]=n.mount.pointing(),{yaw:s,pitch:a}=Gr(t,e,i);zt.setDeployment(n.id,{x:n.x,z:n.z,rotation:n.rotation,state:n.state,aimYaw:s,aimPitch:a})}function Ed(){return Hr.filter(n=>{if(!zt.isOwned(n.id))return!1;const t=zt.getDeployment(n.id);return!t||t.state==="packed"})}const Ze={visible:!1,x:0,z:0,rotation:0};function xb(){return new Date}const Zt={latitude:hn[Ue].latitude,longitude:hn[Ue].longitude,time:xb(),eyepieceMm:25,telescopeId:"newton150",cameraId:"stock"};let de="walk",Hn="room",Wn=!1,Ee=!1,Wo=50+Math.random()*50,ou=0,ke=null,Ui=null,we=null,Vn=null,ji=null,Ji=null,Ii=null,nn=null,Qn=null,In=null,$o=[],Nr=!1,ea=0,dc=0,vn=0,uc=-90,ff=0,Ys=!1,He=Kp(Ue,new Date),Gn=Up(new Date,Ue),lu=1,pf=1,hc=0,ms=null,mf=0,fc=!1,pc=600,xi=null,gf=0,mc=6*3600,Ur=[],vf=0,gc=0,vc=1800,en=null;const qa=new q2,el={opened:!1},_b=6.8,Mb=15.2,bs=[{mm:8,fov:112,label:"8 mm 全天",seconds:30},{mm:25,fov:51,label:"25 mm",seconds:45},{mm:50,fov:27,label:"50 mm",seconds:60},{mm:85,fov:16,label:"85 mm",seconds:90}],fl=7.5,pl=[];let oi=null;function cu(n){const t=Oe.addCameraRig(n.id),e={id:n.id,spec:n,view:t,x:t.x,z:t.z,rotation:t.rotation,yaw:Ln.radToDeg(t.rotation),pitch:40};return pl.push(e),e}const kt={lens:2,state:"idle",elapsed:0,unit:null};let xf=0;function Vt(n,t=!1){Io.textContent=n,Io.classList.toggle("good",t),Io.classList.add("show"),window.clearTimeout(xf),xf=window.setTimeout(()=>Io.classList.remove("show"),3400)}function ml(){const n=jo.find(t=>!zt.isComplete(t.id));cb.textContent=n?n.title:"今晚的清单全部完成，继续自由观测吧"}function pi(){db.textContent=`¥ ${zt.money.toLocaleString("zh-CN")}`}let Oa=!1;function oa(){const n=Oa&&de==="walk"&&!Ee;_s.group.visible=n,_s.spot.visible=n,_s.spot.intensity=n?160:0}function nm(){Oa=!Oa,oa(),Vt(Oa?"打开手电筒":"关掉手电筒")}function yb(){return Ia.find(n=>n.focalLengthMm===Zt.eyepieceMm)??Ia[0]}function gl(){return Q2(Zt.telescopeId)}function im(){return Sy(Zt.cameraId)}function Qi(){return Math.max(8,Math.round(bs[kt.lens].seconds*im().exposureScale))}function vl(){const n=gl();return pp({apertureMm:n.apertureMm,focalLengthMm:n.focalLengthMm*(Ys?2:1)},yb())}function $r(){return Wn?E2:vl().trueFovDeg}function Sb(){const n=Xn(Zt.time),t=Es(n),e=An(n,Zt.longitude),i=We(t.ra,t.dec,e,Zt.latitude),s=je((i.altitude+2)/30,0,1);return Math.pow(t.phase,2.2)*s*(1-vn)}function sm(){return!xi||xi.location!==Ue?0:je(Math.log10(1+xi.warmMean*10)*.16,0,.35)}function du(){return je((hn[Ue].sqm-21.8)*1.6,-1.2,.6)-sm()}function bb(){return je((21.9-hn[Ue].sqm)*.5+sm()*1.2,0,.7)}function zr(){const n=_b+du();return Math.max(-3,n-ea*2.8-He.cloud*2.6-vn*16)}function wb(){const n=Math.min(10.4,2.7+5*Math.log10(50))+du()*.6;return Math.max(-3,n-ea*2.2-He.cloud*2-vn*16)}function Eb(){const n=Math.min(vl().limitingMagnitude,Mb);return Math.max(-3,n-ea*2.2-He.cloud*2-vn*16)}function na(){const n=.8+du()*.25;return Math.max(.05,n*(1-He.cloud*.7)*(1-ea*.3))}function Fi(){if(we)if(Ee)we.setLimitMagnitude(wb());else if(de==="scope")we.setLimitMagnitude(Eb());else if(de==="camera"&&kt.state==="exposing"){const n=Math.min(1,kt.elapsed/Qi());we.setLimitMagnitude(zr()+n*.7)}else we.setLimitMagnitude(zr())}function la(){Ii?.setContrast({apertureMm:Ee?50:gl().apertureMm,skyBrightness:je(ea+He.cloud*.4+bb(),0,1),daylight:vn})}async function uu(n=!1){const t=Ue;if(!n&&ms&&ms.location===t&&Date.now()-ms.fetchedAt<10*6e4||fc)return;fc=!0;const e=++mf;try{const i=await eb(t,AbortSignal.timeout(8e3));if(e!==mf)return;i&&(ms=i),t===Ue&&(Xr(),Fi(),la(),we?.setMilkyWayOpacity(na()))}finally{fc=!1}}async function hu(){const n=Ue,t=++gf,e=await yy(n);t===gf&&(!e||n!==Ue||(xi=e,Xr(),Fi(),la(),we?.setMilkyWayOpacity(na())))}async function fu(){const n=++gc,t=await lS();if(n!==gc)return;if(!t){Ur=[];return}const e=uS(t,Zt.latitude,Zt.longitude,new Date,48);n===gc&&(Ur=e)}function Xr(){He=(ms&&ms.location===Ue?nb(ms,Zt.time):null)??Kp(Ue,Zt.time),Gn=Up(Zt.time,Ue),lu=mS(Gn),pf=gS(Gn),nn?.setActivity(pf),Qn?.setStorm(Gn.some(s=>s.kind==="aurora-storm")?1.7:1);const t=hn[Ue],e=He.live?"实时":"模拟",i=He.temperatureC!==void 0?` · ${Math.round(He.temperatureC)}°C`:"";uf.textContent=`${e} · Bortle ${t.bortle} · 云量 ${Math.round(He.cloud*100)}% · 视宁度 ${He.seeingLabel}${i}`,uf.title=[He.live?`实时天气：${He.source??"Open-Meteo"}`:"实时天气暂不可用，当前为离线模拟",`天空亮度 ${t.sqm.toFixed(2)} mag/arcsec²（Bortle ${t.bortle}）`,He.windKmh!==void 0?`风速 ${Math.round(He.windKmh)} km/h`:"",He.humidity!==void 0?`湿度 ${Math.round(He.humidity)}%`:"",He.visibilityKm!==void 0?`能见度 ${He.visibilityKm.toFixed(0)} km`:"",xi&&xi.location===Ue?`NASA GIBS VIIRS 夜光：${xi.label}（${xi.index}/100）`:"",xd].filter(Boolean).join(" · "),Gn.length>0?(cc.hidden=!1,cc.textContent=`今晚天象：${Gn.map(s=>s.title).join(" · ")}`):cc.hidden=!0}function Ad(){const n={};for(const a of zt.discovered){const r=bi(a);r&&(n[r.kind]=(n[r.kind]??0)+1)}let t=0,e=0,i=0;const s=new Set;for(const a of zt.entries)(a.grade==="A"||a.grade==="S")&&(t+=1),e+=a.meteors??0,i+=a.fireballs??0,a.site&&s.add(a.site);return{observations:zt.totalObservations,galaxies:n.galaxy??0,nebulae:(n.nebula??0)+(n.planetary??0),clusters:n.cluster??0,planets:n.planet??0,moons:n.moon??0,stars:n.star??0,goodPhotos:t,published:zt.published.size,commissions:zt.claimedCommissions.size,bounties:[...zt.claimedBounties].filter(a=>!a.startsWith("daily-")).length,locations:s.size,meteors:e,fireballs:i}}const xc=new Set;let _f=!1;function nl(){const n=Ad();if(!_f){for(const t of Fa)t.progress(n)>=t.goal&&xc.add(t.id);_f=!0;return}for(const t of Fa)zt.isAchievementClaimed(t.id)||xc.has(t.id)||t.progress(n)>=t.goal&&(xc.add(t.id),Vt(`成就达成：「${t.title}」，打开电脑的「成就」领取奖励`,!0))}const Mf="stargazer.eventReminder.v1";function am(){const n=_S(Zt.time,10);if(n){try{if(window.localStorage.getItem(Mf)===n.id)return;window.localStorage.setItem(Mf,n.id)}catch{}Vt(`天象提醒：${n.title}将在${Fp(n.daysAway)}到来，记得提前看天气`,!0)}}function rm(n){const t=[],e=Ap(Zt.time),i=Ay(n,e,zt.claimedCommissions);i&&zt.claimCommission(i.id)&&(zt.addMoney(i.reward),t.push(`委托完成：${i.title} +¥${i.reward}`));for(const s of Tp)zt.discoveredCount>=s.count&&zt.claimCodex(s.id)&&(zt.addMoney(s.reward),t.push(`图鉴里程碑「${s.title}」+¥${s.reward}`));return t.length>0&&pi(),nl(),t}function om(){if(!zt.isOwned("barlow")){Vt("还没有巴洛镜：按 1 打开电脑，在商店的「配件」里购买");return}Ys=!Ys,Ts(),Vt(Ys?"接上 2× 巴洛镜：放大倍率翻倍，视场减半":"取下巴洛镜")}function lm(){if(!zt.isOwned("goto")){Vt("还没有 GoTo 自动寻星模块：在商店的「配件」里购买");return}if(!Ui){Vt("先在星图里选一个目标，再按 T 自动寻星");return}const n=bi(Ui);if(!n)return;const t=qr(n);if(!t){Vt(`${n.name} 现在在地平线下，等它升起来再来`);return}const e=_n?.mount;if(!e)return;Wn=!0;const i=e.aimYaw,s=e.aimPitch;let a=-t.azimuth;for(;a-i>180;)a-=360;for(;a-i<-180;)a+=360;const r=je(t.altitude,-8,89.5),o=Math.hypot(a-i,r-s),l=je(o/45,.9,3);ke={targetId:n.id,targetName:n.name,elapsed:0,duration:l,fromYaw:i,fromPitch:s,toYaw:a,toPitch:r},Ts(),Vt(`GoTo 自动寻星：切换到寻星镜，转向 ${n.name}…`)}function Ab(n){if(!ke||!_n)return;ke.elapsed+=n;const t=Math.min(1,ke.elapsed/ke.duration),e=t*t*(3-2*t);if(_n.mount.aimYaw=ke.fromYaw+(ke.toYaw-ke.fromYaw)*e,_n.mount.aimPitch=ke.fromPitch+(ke.toPitch-ke.fromPitch)*e,t>=1){const i=bi(ke.targetId),s=i?qr(i):null;if(s){const r=Gr(...Ki(s.altitude,s.azimuth));_n.mount.aimYaw=r.yaw,_n.mount.aimPitch=je(r.pitch,-8,89.5)}else _n.mount.aimYaw=ke.toYaw,_n.mount.aimPitch=ke.toPitch;const a=ke.targetName;ke=null,Wn=!1,Ts(),Vt(`GoTo 已对准 ${a}，切回主镜`,!0)}}function Tb(){Vt(qa.toggleMute()?"环境音已静音":"恢复环境音")}function yf(n){if(n.kind!=="星空照片"||n.grade!=="A"&&n.grade!=="S")return!1;const t=`daily-${Ep(Zt.time)}`;return zt.claimBounty(t)?(zt.addMoney(bd),!0):!1}const ei=new jS(zt,{onBuy(n){return zt.isOwned(n.id)||!zt.spend(n.price)?!1:(zt.own(n.id),zt.packDeployment(n.id),pi(),Vt(`买下 ${n.name}，已经装进铝箱；按 3 放下箱子再取出来`,!0),!0)},onBuyCamera(n){return zt.isOwned(n.id)||!zt.spend(n.price)?!1:(zt.own(n.id),cu(n),pi(),Vt(`买下 ${n.name}，已经单独架在观测场的三脚架上，走过去按 E 使用`,!0),!0)},onBuyAccessory(n,t){if(zt.isOwned(n)||!zt.spend(t))return!1;zt.own(n),pi();const e=Xp.find(s=>s.id===n)?.name??"配件";return Vt(`买下 ${e}${n==="barlow"?"，进目镜后按 B 开关":"，在星图选好目标后进目镜按 T 自动寻星"}`,!0),!0},getLocation(){return Ue},getTime(){return Zt.time},getSkyEvents(){return Gn},getWeather(){return He},getBlackMarble(){return xi&&xi.location===Ue?xi:null},getTonightPlan(){return Ly(Zt.time,Zt.latitude,Zt.longitude,He)},getIssPasses(){const n=Date.now();return Ur.filter(t=>t.end>=n)},onSelectTarget(n){Ui=n;const t=bi(n);t&&Vt(`已选中 ${t.name}，按 M 打开星图查看位置`)},getAchievementStats(){return Ad()},onClaimAchievement(n){const t=Fa.find(i=>i.id===n);if(!t)return null;const e=Ad();return t.progress(e)<t.goal||!zt.claimAchievement(n)?null:(zt.addMoney(t.reward),pi(),Vt(`领取成就「${t.title}」奖励 ¥${t.reward}`,!0),t.reward)},onTravel(n){return $b(n)},onPublish(n){if(!zt.publish(n.id))return null;const t=wr(n),e=Sd(n);zt.addMoney(t);const i=Ko(n,zt.claimedBounties);let s;i&&zt.claimBounty(i.id)&&(zt.addMoney(i.reward),s={title:i.title,reward:i.reward});const a=yf(n);return pi(),nl(),Vt(`《${n.targetName}》${a?"入选今日每日一图！":""}打赏 ${t} 元`+(s?`，完成悬赏《${s.title}》再得 ${s.reward} 元`:"")+(a?`，每日一图奖励 ${bd} 元`:""),!0),{likes:e,tips:t,bounty:s}},onPublishMany(n){let t=0,e=0,i=0,s=0;const a=[];for(const o of n){if(!zt.publish(o.id))continue;const l=wr(o),c=Sd(o);zt.addMoney(l),i+=l,e+=c,t+=1;const d=Ko(o,zt.claimedBounties);d&&zt.claimBounty(d.id)&&(zt.addMoney(d.reward),a.push({title:d.title,reward:d.reward})),yf(o)&&(s+=1)}if(t===0)return null;pi(),nl();const r=a.reduce((o,l)=>o+l.reward,0);return Vt(`一键上传 ${t} 张草图：收到 ${e} 个赞，打赏 ${i} 元`+(a.length>0?`，完成悬赏 ${a.length} 项再得 ${r} 元`:"")+(s>0?`，入选每日一图 ${s} 张再得 ${s*bd} 元`:""),!0),{count:t,likes:e,tips:i,bounties:a}},onClose(){As()}});document.body.append(ei.element);const Sf=[{x:0,z:-1.6,rotation:0},{x:-3.4,z:-2.4,rotation:.5},{x:3.4,z:-4.2,rotation:-.4},{x:-4.4,z:2.3,rotation:.9},{x:4.9,z:1.4,rotation:-.8},{x:-6.2,z:-.8,rotation:.2}];let bf=0;for(const n of Hr){if(!zt.isOwned(n.id))continue;const t=zt.getDeployment(n.id);if(t&&t.state!=="packed"){wd(n,t.x,t.z,t.rotation,t.state==="assembled",{yaw:t.aimYaw??0,pitch:t.aimPitch??35});continue}if(!t&&zt.isAssembled(n.id)){const e=Sf[bf%Sf.length];bf+=1,wd(n,e.x,e.z,e.rotation,!0,{yaw:0,pitch:35}),zt.setDeployment(n.id,{...e,state:"assembled",aimYaw:0,aimPitch:35})}}for(const n of Lr)(n.price===0||zt.isOwned(n.id))&&cu(n);function qr(n){const t=Xn(Zt.time),e=An(t,Zt.longitude);let i=n.ra,s=n.dec;if(n.kind==="moon"){const r=Es(t);i=r.ra,s=r.dec}else if(n.kind==="planet"){const r=aa(n.id,t);i=r.ra,s=r.dec}const a=We(i,s,e,Zt.latitude);return a.altitude<-.5?null:{direction:Ki(a.altitude,a.azimuth),altitude:a.altitude,azimuth:a.azimuth}}function cm(n){const t=(n%360+360)%360/15,e=Math.floor(t),i=Math.floor((t-e)*60);return`RA ${String(e).padStart(2,"0")}h ${String(i).padStart(2,"0")}m`}function dm(n){const t=n>=0?"+":"−",e=Math.abs(n),i=Math.floor(e),s=Math.round((e-i)*60);return`Dec ${t}${String(i).padStart(2,"0")}° ${String(s).padStart(2,"0")}′`}function Cb(n){return n.assembling?`${n.spec.name} 正在装配…`:n.state==="placed"?`装配 ${n.spec.name}`:`用 ${n.spec.name} 观测`}function Rb(){const n=Ed()[0];return n?`从铝箱取出 ${n.name}`:"铝箱已经空了"}function Pb(n){if(kt.unit===n){if(kt.state==="ready"){const t=en?.frames??1,e=en?` · ${en.grade} 级`:"";return`取照片 · ${n.spec.name}（${t} 帧${e}）`}if(kt.state==="exposing")return`${n.spec.name} 曝光中 ${kt.elapsed.toFixed(0)} s`}return`用 ${n.spec.name} 拍星野`}function Lb(){const n=ci.map(t=>({kind:"telescope",x:t.x,z:t.z,rig:t,label:()=>Cb(t)}));return Ze.visible&&n.push({kind:"case",x:Ze.x,z:Ze.z,label:Rb}),n.push({kind:"table",x:3.1,z:2.2,label:()=>"查看星图"},...pl.map(t=>({kind:"camera",x:t.x,z:t.z,camera:t,label:()=>Pb(t)})),{kind:"houseDoor",x:-5.9,z:8.2,label:()=>"回到装备间"}),n}const Ib=[{kind:"case",x:ai.case.x,z:ai.case.z,label:()=>el.opened?"铝箱（望远镜已经带在身上）":"打开铝箱"},{kind:"board",x:ai.board.x,z:ai.board.z,label:()=>"查看社团任务"},{kind:"notebook",x:ai.notebook.x,z:ai.notebook.z,label:()=>"翻阅观测日志"},{kind:"door",x:ai.door.x,z:ai.door.z,label:()=>"推门出去，到观测点"}];let Dn=null;function Db(){return Hn==="room"?Ib:Lb()}function Nb(){const n=oe.viewDirection();let t=null,e=1/0;for(const i of Db()){const s=i.x-oe.position.x,a=i.z-oe.position.z,r=Math.hypot(s,a);r>2.4||r>=e||(n.x*s+n.z*a)/(r||1)<.25||(t=i,e=r)}return t}function Ub(){if(!(!Dn||!$n()))switch(Dn.kind){case"telescope":{const n=Dn.rig;if(!n)break;n.assembling?Vt("正在自动装配，看着就好"):n.state==="assembled"?qb(n):Ob(n);break}case"table":Xb();break;case"board":Hp(zt);break;case"notebook":$p(zt);break;case"camera":Dn.camera&&Zb(Dn.camera);break;case"case":Hn==="room"?el.opened?Vt("出门以后按 3，把铝箱摆到脚边再取出三脚架"):(el.opened=!0,Li.openCase(),Vt("社团留下的铝箱：150 mm 镜筒、赤道仪和两只目镜")):Fb();break;case"door":Gb();break;case"houseDoor":Hb();break}}function zb(){const n=new I(-Math.sin(oe.yaw),0,-Math.cos(oe.yaw));for(const t of[1.7,2.2,2.7]){const e=oe.position.x+n.x*t,i=oe.position.z+n.z*t;if(Math.hypot(e,i)>15.5||e>-12&&e<-5&&i>5.4&&i<11||Math.hypot(e-3.1,i-2.2)<1.5||Math.hypot(e-6.4,i+3.4)<1.2||Ze.visible&&Math.hypot(e-Ze.x,i-Ze.z)<1)continue;let s=!1;for(const a of ci)Math.hypot(e-a.x,i-a.z)<1.9&&(s=!0);for(const a of pl)Math.hypot(e-a.x,i-a.z)<1.8&&(s=!0);if(!s)return{x:e,z:i,rotation:oe.yaw}}return null}function Fb(){const n=Ed()[0];if(!n){Vt("铝箱已经空了，所有望远镜都在场上");return}const t=Ed().length===1;t&&Ze.visible&&(Oe.hideCase(),Ze.visible=!1);const e=zb();if(!e){t&&pu(),Vt("前面太挤了，退后一步找块空地把箱子放下再取");return}wd(n,e.x,e.z,e.rotation,!1),zt.setDeployment(n.id,{x:e.x,z:e.z,rotation:e.rotation,state:"placed"}),Vt(`取出 ${n.name} 的三脚架，走近按 E 自动装配`,!0)}function Ob(n){n.assembling||(n.assembling=!0,n.view.startAssembly(),Vt("自动装配中：赤道仪 → 配重 → 镜筒 → 寻星镜 → 目镜 → 激光",!0))}function Bb(n){n.assembling=!1,n.state="assembled",tm(n),zt.markAssembled(n.id),em(n),zt.complete("setup")?(ml(),Vt("任务完成：望远镜架好了，走近按 E 进目镜",!0)):Vt(`${n.spec.name} 装好了，按 E 进目镜`,!0)}function pu(){const n=new I(-Math.sin(oe.yaw),0,-Math.cos(oe.yaw)),t=oe.position.x+n.x*1.15,e=oe.position.z+n.z*1.15,i=Math.hypot(t,e),s=i>16.5?16.5/i:1;Ze.x=t*s,Ze.z=e*s,Ze.rotation=oe.yaw,Ze.visible=!0,Oe.showCase(Ze)}function kb(n){Oe.removeTelescope(n.id);const t=ci.indexOf(n);t>=0&&ci.splice(t,1),_n===n&&(_n=null),Dn?.rig===n&&(Dn=null),zt.packDeployment(n.id),Ze.visible||pu(),Vt(`把 ${n.spec.name} 拆开装进铝箱`,!0)}function um(){if(Hn!=="field"){Vt("出门到观测点再摆铝箱");return}let n=null,t=2.4;for(const e of ci){const i=Math.hypot(e.x-oe.position.x,e.z-oe.position.z);i<t&&(t=i,n=e)}if(n&&!n.assembling){kb(n);return}if(Ze.visible){Oe.hideCase(),Ze.visible=!1,Vt("收起铝箱");return}pu(),Vt("铝箱放在脚边了，走近按 E 取出三脚架")}function Gb(){Xa.classList.add("on"),window.setTimeout(()=>{Hn="field",Li.group.visible=!1,Oe.group.visible=!0,we&&(we.group.visible=!0),Vn&&(Vn.group.visible=!0),ji&&(ji.group.visible=!0),Ji&&(Ji.group.visible=!0),nn&&(nn.group.visible=!0),In&&(In.group.visible=!0),Qn&&(Qn.group.visible=hn[Ue].aurora),oe.position.set(-5.3,0,8.2),oe.yaw=-Math.PI/2,oe.pitch=.12,oe.setCircleBounds(17),Xa.classList.remove("on"),qa.setIndoor(!1);const n=Gn.length>0?`；今晚天象：${Gn[0].title}`:"";Vt(`按 3 把铝箱放在脚边，按 E 取出三脚架；装好后按 E 进目镜${n}`)},420)}function Hb(){Xa.classList.add("on"),window.setTimeout(()=>{hm(),Xa.classList.remove("on")},420)}function hm(){Yr(!0),Hn="room",Li.group.visible=!0,Oe.group.visible=!1,we&&(we.group.visible=!1),Vn&&(Vn.group.visible=!1),ji&&(ji.group.visible=!1),Ji&&(Ji.group.visible=!1),nn&&(nn.group.visible=!1),In&&(In.group.visible=!1),Qn&&(Qn.group.visible=!1),Li.openCase(),oe.position.set(ai.spawn.x,0,ai.spawn.z),oe.yaw=Math.PI,oe.pitch=-.05,oe.setRectBounds(Li.bounds),qa.setIndoor(!0)}function Vb(){Yr(!0);for(const n of[...ci])Oe.removeTelescope(n.id),zt.packDeployment(n.id);ci.length=0,_n=null,Dn=null,Ze.visible&&(Oe.hideCase(),Ze.visible=!1),Oe.resetCameraRigs(),pl.length=0,oi=null,kt.state="idle",kt.elapsed=0,kt.unit=null,en=null}function Wb(n){Ms[Ue].group.visible=!1,Ue=n;const t=hn[n];Zt.latitude=t.latitude,Zt.longitude=t.longitude,Oe=Ms[n],Oe.group.visible=Hn==="field",ou=0,Wo=40+Math.random()*50,Qn?.setEnabled(t.aurora);for(const e of Lr)(e.price===0||zt.isOwned(e.id))&&cu(e);Xr(),Fi(),la(),fm(),uu(),hu(),fu(),am()}function fm(){const n=hn[Ue];sb.textContent=`天文爱好者模拟器 · ${n.region}${n.name}观测点 · 当前北京时间实时星空`}function $b(n){if(n===Ue)return Vt("你已经在这里了"),!1;if(kt.state==="exposing")return Vt("相机正在曝光，等曝光结束再出发"),!1;const t=hn[n];return zt.spend(t.travelCost)?(Vb(),zt.setLocation(n),pi(),Fr(),Xa.classList.add("on"),window.setTimeout(()=>{Wb(n),hm(),Xa.classList.remove("on");const e=Gn.length>0?`；今晚天象：${Gn[0].title}`:"";Vt(`飞抵${t.region} · ${t.name}：望远镜已全部装箱，相机也收好了${e}`,!0)},420),!0):(Vt(`余额不足：去${t.region}的机票要 ${t.travelCost.toLocaleString("zh-CN")} 元`),!1)}function Xb(){const n=Xn(Zt.time),t=hl().pointing(),e=iu(t[0],t[1],t[2]),i=Es(n),s={};for(const a of _i)if(a.kind==="planet"){const r=aa(a.id,n);s[a.id]={ra:r.ra,dec:r.dec}}qS({latitude:Zt.latitude,longitude:Zt.longitude,jd:n,stars:$o,targets:_i,moon:{ra:i.ra,dec:i.dec},planets:s,aim:{altitude:e.altitude,azimuth:e.azimuth},selectedId:Ui,onSelect(a){Ui=a;const r=bi(a);r&&Vt(`已选中 ${r.name}，进目镜后按提示把它对准中心`)}})}function qb(n){de!=="scope"&&(de="scope",Wn=!1,ke=null,_n=n,Zt.telescopeId=n.spec.id,n.view.group.visible=!1,Jp.hidden=!1,Qa.hidden=!0,qs.hidden=!0,Ii?.setVisible(!0),Fi(),la(),oa(),xl())}function Yb(){if(de==="walk")return;ke=null;const n=_n;if(de="walk",n&&(n.view.group.visible=!0),Jp.hidden=!0,Qa.hidden=!1,Ii?.setVisible(!1),Fi(),n){const[t,e,i]=n.mount.pointing(),{yaw:s,pitch:a}=Gr(t,e,i);oe.yaw=s*Dt,oe.pitch=je(a*Dt,-1.15,1.15),n.view.setAim(s,a),em(n)}oa()}function pm(n){if(!(n<0||n>=bs.length||n===kt.lens)){if(kt.state!=="idle"){Vt("等这次曝光结束再换镜头");return}kt.lens=n,tl.classList.toggle("fisheye",bs[n].mm===8)}}function Zb(n){if(de!=="camera"){if(kt.state==="exposing"&&kt.unit&&kt.unit!==n){Vt(`${kt.unit.spec.name} 还在曝光，等它拍完再来`);return}if(kt.state==="ready"&&kt.unit&&kt.unit!==n){Vt("另一台相机上有拍好的照片，先回去取");return}kt.state==="ready"&&kt.unit===n&&(mu(),Vt("照片已经存进观测日志")),de="camera",oi=n,Zt.cameraId=n.id,n.view.group.visible=!1,tl.hidden=!1,tl.classList.toggle("fisheye",bs[kt.lens].mm===8),Qa.hidden=!0,qs.hidden=!0,oa(),xl()}}function Kb(){de==="camera"&&(kt.state==="ready"&&mu(),de="walk",oi&&(oi.view.group.visible=!0),oi=null,tl.hidden=!0,Qa.hidden=!1,Fi(),we?.setMilkyWayOpacity(na()),oa())}function mm(){if(!oi||kt.state==="exposing")return;if(kt.state==="ready"){if(!en||en.lensIndex!==kt.lens)mu();else if(en.frames>=4){Vt("这张已经叠到 4 帧了，按 E 收起相机");return}}kt.unit=oi,kt.state="exposing",kt.elapsed=0,nn?.clearTrails(),nn?.startRecording(),Oe.setCameraAlert(kt.unit.id,"busy"),qa.shutter();const n=en?`（第 ${en.frames+1} 帧）`:"";Vt(`开始曝光 ${Qi()} 秒${n}，可以先去干别的`)}function mu(){kt.state==="ready"&&(kt.state="idle",kt.elapsed=0,kt.unit&&Oe.setCameraAlert(kt.unit.id,"off"),kt.unit=null,en=null,nn?.clearTrails())}function jb(){if(kt.state!=="exposing")return;kt.state="ready",nn?.stopRecording(),kt.unit&&Oe.setCameraAlert(kt.unit.id,"ready");const n=bs[kt.lens],t=Qi(),e=kt.unit?.spec??im(),i=nn?.trailCount??0,s=nn?.fireballCount??0;de==="camera"&&(Fi(),we?.setMilkyWayOpacity(na()));const a=en&&en.lensIndex===kt.lens?zt.getEntry(en.entryId):void 0,r=a?(a.frames??1)+1:1,o=(a?.meteors??0)+i,l=(a?.fireballs??0)+s,c=tb({frames:r,lensMm:n.mm,cameraBonus:e.tipBonus,meteors:o,fireballs:l,eventBonus:lu,seeing:He.seeing}),d=t*r,u=Gn[0]?.title,h=`长曝光 ${d} 秒（${r} 帧堆栈），记录到 ${o} 条流星轨迹`+(l>0?`，其中 ${l} 颗火流星。`:"。");let p;a?(p=zt.updateEntry(a.id,{catalog:`ISO 1600 · ${d} s · ${r} 帧`,note:h,meteors:o,fireballs:l,frames:r,grade:c.grade,valueBonus:c.valueBonus,event:u??a.event})??a,en={entryId:p.id,frames:r,lensIndex:kt.lens,grade:c.grade}):(p=zt.addEntry({targetId:`photo-${n.mm}`,targetName:`${n.mm} mm 星空`,catalog:`ISO 1600 · ${d} s`,kind:"星空照片",isoTime:Zt.time.toISOString(),site:`${Zt.latitude.toFixed(1)}°N ${Zt.longitude.toFixed(1)}°E`,gear:`三脚架相机 · ${n.label} · ${e.name}`,magnitude:0,note:h,meteors:o,fireballs:l,frames:r,grade:c.grade,valueBonus:c.valueBonus,event:u}),en={entryId:p.id,frames:r,lensIndex:kt.lens,grade:c.grade});const g=[];zt.complete("photo")?(ml(),g.push("任务完成：第一张星空照片已存进日志")):l>0?g.push(`拍到 ${l} 颗火流星，照片评级 ${c.grade}`):g.push(`曝光完成：${r} 帧堆栈 · 评级 ${c.grade}`),g.push(...rm(p)),Vt(g.join("；"),!0)}let _c=0;function Jb(n){if(_c-=n,_c>0)return;_c=.08;const t=bs[kt.lens];if(pb.textContent=t.label,mb.textContent=`f/2.8 · ISO 1600 · 视场 ${t.fov}°`,kt.state==="exposing"){const e=Qi(),i=Math.min(1,kt.elapsed/e),s=en?` · 第 ${en.frames+1} 帧`:"";rc.textContent=`曝光中 ${kt.elapsed.toFixed(0)} / ${e} s${s}`,lc.style.width=`${(i*100).toFixed(1)}%`;const a=nn?.fireballCount??0;oc.textContent=`流星 ${nn?.trailCount??0} 条`+(a>0?` · 火流星 ${a}`:"")}else if(kt.state==="ready"){const e=en?.frames??1,i=en?.grade??"C";rc.textContent=Si?`拍摄完成 · ${e} 帧 · 评级 ${i} · 可继续叠加或退出相机`:`拍摄完成 · ${e} 帧 · 评级 ${i} · 空格叠加一帧 / E 收起`,lc.style.width="100%",oc.textContent=`已存入日志 · 当前评级 ${i}`}else rc.textContent=Si?`点右下快门开始曝光（约 ${Qi()} s）`:`按 空格 开始曝光（约 ${Qi()} s）`,lc.style.width="0%",oc.textContent=""}let Mc=0;function Qb(n){if(Mc-=n,!(Mc>0))if(Mc=.2,kt.state==="exposing")pr.hidden=!1,df.textContent=`相机曝光中 ${kt.elapsed.toFixed(0)} / ${Qi()} s`,pr.classList.remove("ready");else if(kt.state==="ready"){pr.hidden=!1;const t=en?.frames??1;df.textContent=`相机拍摄完成 · ${t} 帧 · 回相机处按 E 取照片`,pr.classList.add("ready")}else pr.hidden=!0}function gm(){ke=null,Wn=!Wn,Ts(),Vt(Wn?"切换到寻星镜：视场 6°，用来粗对准":`切换到主镜：视场 ${$r().toFixed(2)}°`)}function tw(){if(!(Ee||de!=="walk")){if(Hn!=="field"){Vt("到户外再举起双筒镜");return}Ee=!0,Qp.hidden=!1,Qa.hidden=!0,qs.hidden=!0,Dn=null,Ii?.setVisible(!0),Fi(),la(),oa(),Ts(),Vt("举起 7×50 双筒镜：视场 7.5°，适合巡天、看银河和流星雨；按 R 记录目标")}}function Yr(n=!1){Ee&&(Ee=!1,Qp.hidden=!0,Qa.hidden=!1,Ii?.setVisible(!1),Fi(),we?.setMilkyWayOpacity(na()),oa(),Ts(),n||Vt("放下双筒镜"))}function ew(n){const t=Math.random(),e=vn<.4;if(t<.32&&In&&!In.isActive){const i=["天宫空间站","一颗星链卫星","一颗气象卫星"],s=In.startPass(i[Math.floor(Math.random()*i.length)]);Vt(`${s}正从夜空划过，像一颗不闪的亮星慢慢移动`,!0);return}if(t<.48&&hn[Ue].aurora&&e){ou=n+55,Vt("极光突然增强，绿色光帘铺满了北方的天空",!0);return}if(t<.72){const i=[{amount:80+Math.floor(Math.random()*6)*20,text:"路过的同学凑过来看了一眼目镜，临走前打赏了"},{amount:120+Math.floor(Math.random()*5)*30,text:"一位夜跑的摄影爱好者被你的望远镜吸引，赞助了"},{amount:60+Math.floor(Math.random()*5)*15,text:"隔壁帐篷的观星同好送来一杯热茶和"}],s=i[Math.floor(Math.random()*i.length)];zt.addMoney(s.amount),pi(),Vt(`${s.text} ¥${s.amount}`,!0);return}if(t<.88){Vt(Ue==="desert"?"干燥的夜风卷起细沙，远处的沙丘轮廓被月光勾了出来":e?"夜风裹着湿气吹过，镜片上开始结露——记得用吹气球吹一吹":"一阵风卷起地上的落叶，远处的山脊更清楚了");return}Vt("云层裂开一道缝，头顶的星星忽然清晰了不少")}function vm(){Ee?Yr():tw()}let yc=0;function nw(n){if(yc-=n,yc>0)return;yc=.1,la();const t=Math.cos(oe.pitch),e=-Math.sin(oe.yaw)*t,i=Math.sin(oe.pitch),s=-Math.cos(oe.yaw)*t,a=iu(e,i,s),r=Xn(Zt.time),o=An(r,Zt.longitude),l=fp(a.altitude,a.azimuth,o,Zt.latitude);gb.textContent=`${cm(l.ra)} · ${dm(l.dec)}`;const c=Ui?bi(Ui):null;if(!c){hf.textContent="自由巡天",No.textContent="在星图里选一个目标，或者慢慢扫过银河";return}hf.textContent=c.name;const d=qr(c);if(!d){No.textContent="目标在地平线下";return}const h=su([e,i,s],d.direction);if(h<fl*.25){No.textContent="目标已在双筒镜中心 · 按 R 记录";return}const p=(d.azimuth-a.azimuth+540)%360-180,g=d.altitude-a.altitude,v=[];Math.abs(p)>.05&&v.push(`${p>0?"右":"左"} ${Math.abs(p).toFixed(1)}°`),Math.abs(g)>.05&&v.push(`${g>0?"上":"下"} ${Math.abs(g).toFixed(1)}°`),No.textContent=`角距 ${h.toFixed(1)}° · ${v.join(" ")}`}function xm(){if(Wn){Vt("寻星镜视场太宽，切回主镜（F）再记录观测");return}const n=Ee?fl:$r(),t=Math.max(.12,n*.32);let e;if(Ee){const d=Math.cos(oe.pitch);e=[-Math.sin(oe.yaw)*d,Math.sin(oe.pitch),-Math.cos(oe.yaw)*d]}else e=hl().pointing();let i=null;for(const d of _i){if(Ee&&(d.kind==="galaxy"||d.kind==="nebula"||d.kind==="planetary")&&d.sizeArcmin<15)continue;const u=qr(d);if(!u)continue;const h=su(e,u.direction);if(!(h>t)){if(Ui===d.id){i={target:d,distance:h};break}(!i||h<i.distance)&&(i={target:d,distance:h})}}if(!i){Vt("视场里没有可记录的目标，先把天体调到中心再按 R");return}const s=vl(),a=gl();let r=lu;(i.target.kind==="moon"||i.target.kind==="planet")&&He.seeing>=4&&(r*=1.15);const o=Ee?"7×50 双筒镜 · 7×":`${a.apertureMm} mm ${Sp(a.type)} · ${Zt.eyepieceMm} mm 目镜 · ${s.magnification.toFixed(0)}×`,l=zt.addEntry({targetId:i.target.id,targetName:i.target.name,catalog:i.target.catalog,kind:xs(i.target.kind),isoTime:Zt.time.toISOString(),site:`${Zt.latitude.toFixed(1)}°N ${Zt.longitude.toFixed(1)}°E`,gear:o,magnitude:i.target.magnitude,note:Ee?`双筒镜里看到 ${i.target.name}，与视野中心角距 ${i.distance.toFixed(2)}°。${i.target.description}`:`天体位于视场中心，与视野中心角距 ${i.distance.toFixed(2)}°。${i.target.description}`,valueBonus:Math.round(r*100)/100,event:Gn[0]?.title}),c=[];i.target.kind==="star"&&zt.complete("star")&&c.push("任务完成：把一颗亮星放进主镜"),i.target.kind==="moon"&&zt.complete("moon")&&c.push("任务完成：记录一次月球"),by.has(i.target.id)&&zt.complete("deepsky")&&c.push("任务完成：第一次深空天体"),c.push(...rm(l)),c.length>0&&pi(),Vt(c.length>0?c.join("；"):`已记录 ${i.target.name}`,!0),ml()}let Sc=0;function iw(n){if(Sc-=n,Sc>0)return;Sc=.1;const t=vl();ub.textContent=Wn?"寻星镜":`主镜 ${Zt.eyepieceMm} mm${Ys?" · 2× 巴洛":""}`,fb.textContent=Wn?"视场 6.00° · 粗对准用":`${t.magnification.toFixed(0)}× · 视场 ${t.trueFovDeg.toFixed(2)}°`,la();const e=hl().pointing(),i=iu(e[0],e[1],e[2]),s=Xn(Zt.time),a=An(s,Zt.longitude),r=fp(i.altitude,i.azimuth,a,Zt.latitude);hb.textContent=`${cm(r.ra)} · ${dm(r.dec)}`;const o=Ui?bi(Ui):null;if(ke){const p=Math.min(1,ke.elapsed/ke.duration);Do.textContent=`GoTo 转向 ${ke.targetName}`,Ra.textContent=`正在转动镜筒（${Math.round(p*100)}%）· 尚未对准`;return}if(!o){Do.textContent="自由观测",Ra.textContent="在星图里选一个目标";return}if(Do.textContent=o.name,o.kind==="planet"&&!Wn){const p=aa(o.id,s);Do.textContent=`${o.name} · 视直径 ${p.angularDiameterArcsec.toFixed(1)}″`}const l=qr(o);if(!l){Ra.textContent="目标在地平线下";return}if(o.kind==="moon"&&!Wn){const p=Vn?.selenographicCoordinates(e);if(p){const g=QM(p.lon,p.lat);Ra.textContent=`月面坐标 ${t2(p.lon,p.lat)}`+(g?` · ${g.name}`:"");return}}const c=su(e,l.direction),d=(l.azimuth-i.azimuth+540)%360-180,u=l.altitude-i.altitude;if(c<Math.max(.1,$r()*.25)){Ra.textContent="目标已在视场中心 · 按 R 记录";return}const h=[];Math.abs(d)>.03&&h.push(`${d>0?"右":"左"} ${Math.abs(d).toFixed(2)}°`),Math.abs(u)>.03&&h.push(`${u>0?"上":"下"} ${Math.abs(u).toFixed(2)}°`),Ra.textContent=`角距 ${c.toFixed(2)}° · ${h.join(" ")}`}const On=new Set;let gu=!1;function $n(){return Si?gu&&!Ss()&&!ei.isOpen():document.pointerLockElement===Wr}function xl(){if($n())return;if(qa.start(),qa.setIndoor(Hn==="room"),Si){gu=!0,As();return}const n=Wr.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>{})}function As(){const n=$n();ib.hidden=n||Ss()||ei.isOpen(),jp.textContent=Nr?"继续观测":"进入观测点"}let _m=!1,Uo="";lb.addEventListener("click",()=>{_m=!0,Bs.hidden=!0});function sw(){if(!Nr||jo.every(t=>zt.isComplete(t.id)))return null;const n=zt.totalObservations===0;return Hn==="room"?n?el.opened?{id:"room-exit",index:2,title:"推门去野外观测点",text:"走到门口按 E 出去；观测点的小屋里有公告板和观测日志。"}:{id:"room-case",index:1,title:"打开社团的铝箱",text:"走近木地板上的铝箱，按 E 看看社团给你留了什么。"}:null:ci.length===0?Ze.visible?{id:"case-open",index:3,title:"取出一台望远镜",text:"走近铝箱按 E，先把三脚架立起来。"}:{id:"case-place",index:2,title:"先把铝箱放下",text:"按 3 把铝箱摆在脚边，再走过去取望远镜。"}:ci.some(t=>t.state==="placed"&&!t.assembling)?{id:"assemble",index:4,title:"让望远镜自动装配",text:"走近三脚架按 E，赤道仪、配重、镜筒和目镜会依次装好。"}:zt.totalObservations===0?{id:"first-record",index:5,title:"记录第一个目标",text:"走近装好的望远镜按 E 进目镜，用 F 切寻星镜找目标，对准后按 R 记录。"}:zt.isComplete("photo")?null:{id:"first-photo",index:6,title:"拍一张星空照片",text:"场地里有架好的相机，走近按 E 取景；1–4 换镜头，空格开始长曝光。"}}function aw(){if(_m||!$n()||Ss()||ei.isOpen()||de!=="walk"){Bs.hidden||(Bs.hidden=!0),Uo="";return}const n=sw();if(!n){Bs.hidden||(Bs.hidden=!0),Uo="";return}n.id===Uo&&!Bs.hidden||(Uo=n.id,ab.textContent=`新手引导 ${n.index} / 6`,rb.textContent=n.title,ob.textContent=n.text,Bs.hidden=!1)}function rw(){de!=="walk"||Ee||(ei.openWith("shop"),$n()&&document.exitPointerLock(),qs.hidden=!0,Dn=null)}function Fr(){ei.close(),As()}function Mm(){ei.isOpen()?Fr():rw()}document.addEventListener("pointerlockchange",()=>{$n()?Nr=!0:On.clear(),As()});function ym(n,t,e=!1){if(de==="walk"&&Ee){const i=fl/Math.max(window.innerHeight,1)*2,s=e?6:1;oe.yaw-=n*i*Dt*s,oe.pitch=je(oe.pitch-t*i*Dt*s,-1.15,1.15);return}if(de==="walk")oe.look(n*(e?1.6:1),t*(e?1.6:1));else if(de==="scope"){if(ke)return;const s=$r()/Math.max(window.innerHeight,1)*2,a=e?12:1;_n?.mount.slew(-n*s*a,-t*s*a)}else{if(kt.state==="exposing"||!oi)return;const s=bs[kt.lens].fov/Math.max(window.innerHeight,1)*2,a=e?2.5:1;oi.yaw-=n*s*a,oi.pitch=je(oi.pitch-t*s*a,-3,88)}}window.addEventListener("mousemove",n=>{$n()&&ym(n.movementX,n.movementY)});let Or=null,Td=0,Cd=0;function ow(n){return n instanceof Element&&!!n.closest("button, input, select, textarea, #joystick, #start, #dialog, .laptop")}document.addEventListener("pointerdown",n=>{!Si||n.pointerType==="mouse"||!$n()||ow(n.target)||Or!==null||(Or=n.pointerId,Td=n.clientX,Cd=n.clientY)},{passive:!0});document.addEventListener("pointermove",n=>{if(n.pointerId!==Or)return;const t=n.clientX-Td,e=n.clientY-Cd;Td=n.clientX,Cd=n.clientY,ym(t,e,!0)},{passive:!0});const Sm=n=>{n.pointerId===Or&&(Or=null)};document.addEventListener("pointerup",Sm);document.addEventListener("pointercancel",Sm);Wr.addEventListener("contextmenu",n=>{Si&&n.preventDefault()});function bm(){Ee?Yr():de==="scope"?Yb():de==="camera"?Kb():Ub()}window.addEventListener("keydown",n=>{if(n.code==="Escape"){if(Ee){Yr();return}if(Ss()){ul();return}if(ei.isOpen()){Fr();return}}if(Ss()||ei.isOpen()||n.repeat){n.code==="Digit1"&&ei.isOpen()&&Fr();return}$n()&&(On.add(n.code),n.code==="KeyE"?(bm(),n.preventDefault()):n.code==="KeyF"&&de==="scope"?gm():n.code==="KeyB"&&de==="scope"?om():n.code==="KeyT"&&de==="scope"?lm():n.code==="KeyR"&&(de==="scope"||de==="walk"&&Ee)?xm():n.code==="KeyV"&&de==="walk"?vm():n.code==="KeyM"?Tb():n.code==="Space"&&de==="camera"?(kt.state==="exposing"?Vt("曝光进行中，可以先离开相机去干别的"):mm(),n.preventDefault()):de==="camera"&&/^Digit[1-4]$/.test(n.code)?pm(Number(n.code.slice(5))-1):n.code==="Digit1"&&de==="walk"&&!Ee?Mm():n.code==="Digit2"&&de==="walk"&&!Ee?nm():n.code==="Digit3"&&de==="walk"&&!Ee&&um())});window.addEventListener("keyup",n=>{On.delete(n.code)});window.addEventListener("blur",()=>{On.clear(),tr(0,0)});const Ya=ue("joystick"),lw=ue("joystick-knob"),fs={x:0,y:0},zo=42;let Br=null;function tr(n,t){const e=Math.hypot(n,t),i=e>zo?zo/e:1,s=n*i,a=t*i;lw.style.transform=`translate(${s.toFixed(1)}px, ${a.toFixed(1)}px)`,fs.x=s/zo,fs.y=a/zo}function wm(){const n=Ya.getBoundingClientRect();return{x:n.left+n.width/2,y:n.top+n.height/2}}Ya.addEventListener("pointerdown",n=>{if(Br!==null)return;Br=n.pointerId,Ya.setPointerCapture(n.pointerId);const t=wm();tr(n.clientX-t.x,n.clientY-t.y),n.preventDefault()});Ya.addEventListener("pointermove",n=>{if(n.pointerId!==Br)return;const t=wm();tr(n.clientX-t.x,n.clientY-t.y)});const Em=n=>{n.pointerId===Br&&(Br=null,tr(0,0))};Ya.addEventListener("pointerup",Em);Ya.addEventListener("pointercancel",Em);const wf=ue("touch-interact"),Ef=ue("touch-shutter");document.querySelectorAll("[data-touch]").forEach(n=>{n.addEventListener("click",()=>{const t=n.dataset.touch;if(t==="menu"){ei.isOpen()&&Fr(),Ss()&&ul(),gu=!1,tr(0,0),As();return}if($n())switch(t){case"interact":bm();break;case"laptop":Mm();break;case"light":nm();break;case"case":um();break;case"finder":gm();break;case"record":xm();break;case"barlow":om();break;case"goto":lm();break;case"binocular":vm();break;case"lens":pm(Number(n.dataset.lens??0));break;case"shutter":kt.state==="exposing"?Vt("曝光进行中，可以先离开相机去干别的"):mm();break}})});let Af="";function Ts(){if(!Si)return;document.body.dataset.mode=Ee?"binocular":de,(de!=="walk"||Ee)&&tr(0,0);const n=Ee?"放下双筒":de==="walk"?"互动":de==="scope"?"退出目镜":"退出相机";wf.textContent!==n&&(wf.textContent=n);const t=kt.state==="ready"?"叠加一帧":kt.state==="exposing"?"曝光中…":"开始曝光";Ef.textContent!==t&&(Ef.textContent=t),document.querySelectorAll('[data-touch="lens"]').forEach(e=>{e.classList.toggle("active",Number(e.dataset.lens)===kt.lens)}),document.querySelectorAll('[data-touch="finder"]').forEach(e=>{e.classList.toggle("active",Wn)}),document.querySelectorAll('[data-touch="barlow"]').forEach(e=>{e.classList.toggle("active",Ys)}),document.querySelectorAll('[data-touch="light"]').forEach(e=>{e.classList.toggle("active",Oa)}),document.querySelectorAll('[data-touch="binocular"]').forEach(e=>{e.classList.toggle("active",Ee)}),document.querySelectorAll('[data-touch="case"]').forEach(e=>{e.classList.toggle("active",Ze.visible)})}Wr.addEventListener("click",()=>{!Ss()&&!ei.isOpen()&&xl()});jp.addEventListener("click",()=>{const n=!Nr;xl(),n&&(Nr=!0,window.setTimeout(()=>Vt(Si?"推门出去，点右下角「铝箱」放下箱子，再点「互动」取出三脚架":"推门出去，按 3 把铝箱放在脚边再取出三脚架"),500)),As()});document.querySelectorAll("[data-panel]").forEach(n=>{n.addEventListener("click",()=>{const t=n.dataset.panel;t==="settings"&&cw(),t==="missions"&&Hp(zt),t==="log"&&$p(zt)})});function cw(){const n=gl();kS({latitude:Zt.latitude,longitude:Zt.longitude,time:Zt.time,eyepieceMm:Zt.eyepieceMm,telescopeName:n.name,apertureMm:n.apertureMm,focalLengthMm:n.focalLengthMm,quality:ta},{onEyepieceChange(t){Zt.eyepieceMm=t},onResetLog(){zt.clearEntries(),Vt("观测日志已清空")},onQualityChange(t){dw(t)}})}function dw(n){const t=n==="low"!=(ta==="low");ta=n,l2(n),qi.setPixelRatio(Dr()),we?.setPixelRatio(Dr()),we?.setQuality(n),Vn?.setQuality(n),vu(),Vt(`画质已切换为「${Zi[n].label}」`+(t?"：抗锯齿设置刷新页面后生效":""),!0)}BS(n=>{n&&$n()&&document.exitPointerLock(),As()});function vu(){const n=window.innerWidth,t=window.innerHeight;qi.setSize(n,t,!1),be.aspect=n/Math.max(t,1),be.updateProjectionMatrix(),we?.setPixelRatio(Dr())}window.addEventListener("resize",vu);const Tf=new OM;function Am(){requestAnimationFrame(Am);const n=Math.min(Tf.getDelta(),.05),t=Tf.elapsedTime;if(kt.state==="exposing"){if(kt.elapsed+=n,de==="camera"){const r=Math.min(1,kt.elapsed/Qi());we?.setLimitMagnitude(zr()+r*.7),we?.setMilkyWayOpacity(Math.min(1,na()+r*.25))}kt.elapsed>=Qi()&&jb()}Qb(n),hc-=n,hc<=0&&(hc=5,Xr()),pc-=n,pc<=0&&(pc=ms?600:120,uu(!0)),vc-=n,vc<=0&&(vc=1800,fu()),mc-=n,mc<=0&&(mc=6*3600,hu()),Zt.time=new Date;const e=Xn(Zt.time);if(Hn==="field"){if(dc-=n,dc<=0){dc=.3;const r=ns(e),o=We(r.ra,r.dec,An(e,Zt.longitude),Zt.latitude);uc=o.altitude,ff=o.azimuth,vn=je((uc+6)/10,0,1),ea=Sb(),we?.setDaylight(vn),we?.setMoonlight(ea),ji?.update(e,Zt.latitude,Zt.longitude),Vn?.setDaylight(vn),Oe.setDaylight(vn,uc,ff),Fi(),we?.setMilkyWayOpacity(na())}if(we?.update(e,Zt.latitude,Zt.longitude),Vn?.update(e,Zt.latitude,Zt.longitude),Ji?.update(e,Zt.latitude,Zt.longitude,de==="scope"?0:.6,vn),Ii?.update(e,Zt.latitude,Zt.longitude),nn&&(nn.group.visible=vn<.45,vn<.45&&nn.update(n)),Qn){const r=Gn.some(l=>l.kind==="aurora-storm")?1.7:1,o=t<ou&&hn[Ue].aurora?2:1;Qn.setStorm(Math.max(r,o)),Qn.update(t,vn)}if(In?.update(n,vn),Ur.length>0&&In&&!In.isActive){const r=Date.now(),o=hS(Ur,new Date(r));o&&r>=o.start&&r<=o.end&&vf!==o.start&&(vf=o.start,In.startIssPass(o),Vt(`国际空间站过境开始：最高约 ${o.maxAltitude.toFixed(0)}°，像一颗不闪的亮星划过夜空`,!0))}Wo-=n,Wo<=0&&$n()&&!Ss()&&!ei.isOpen()&&vn<.4&&(Wo=38+Math.random()*55,ew(t))}Oe.update(t,n),Li.update(t,n);for(const r of ci)r.assembling&&!r.view.assembling&&Bb(r),r.view.parts.laser.visible=de==="walk"&&Hn==="field"&&r.state==="assembled"&&!r.assembling;if(de==="walk"){const r=$n()&&!Ee;oe.update(n,{forward:r&&(On.has("KeyW")||On.has("ArrowUp")||fs.y<-.3),back:r&&(On.has("KeyS")||On.has("ArrowDown")||fs.y>.3),left:r&&(On.has("KeyA")||On.has("ArrowLeft")||fs.x<-.3),right:r&&(On.has("KeyD")||On.has("ArrowRight")||fs.x>.3),run:r&&(On.has("ShiftLeft")||On.has("ShiftRight")||Math.hypot(fs.x,fs.y)>.85)},Hn==="room"?Li.obstacles:Oe.obstacles,Hn==="room"?[]:Oe.boxes),oe.applyTo(be);const o=Ee?fl:62;if(Math.abs(be.fov-o)>1e-4&&(be.fov=o,be.updateProjectionMatrix()),Hn==="field"&&(Oe.headlamp.position.set(be.position.x,1.72,be.position.z),Oe.headlamp.intensity=Ee?0:4.2*(1-vn)),Ee)Dn=null,qs.hidden=!0,nw(n);else{const l=$n()?Nb():null;l!==Dn?(Dn=l,l?(cf.textContent=l.label(),qs.hidden=!1):qs.hidden=!0):l&&(cf.textContent=l.label())}}else if(de==="scope"){Ab(n),_n&&tm(_n),Oe.headlamp.intensity=0;const[r,o,l]=hl().pointing(),{yaw:c,pitch:d}=Gr(r,o,l);be.position.set(oe.position.x,yp,oe.position.z),be.rotation.set(d*Dt,c*Dt,0,"YXZ");const u=$r();Math.abs(be.fov-u)>1e-4&&(be.fov=u),be.updateProjectionMatrix(),iw(n),Dn=null}else{Oe.headlamp.intensity=0;const r=oi;be.position.set(r?r.x:0,1.22,r?r.z:0),be.rotation.set((r?r.pitch:40)*Dt,(r?r.yaw:0)*Dt,0,"YXZ");const o=bs[kt.lens].fov;Math.abs(be.fov-o)>1e-4&&(be.fov=o),be.updateProjectionMatrix(),Jb(n),Dn=null}const i=be.position.x,s=be.position.z;for(const r of[we?.group,Vn?.group,ji?.group,Ji?.group,Ii?.group,nn?.group,In?.group,Qn?.group])r&&r.position.set(i,be.position.y,s);if(aw(),be.layers.set(0),qi.render(xn,be),Vn&&Vn.group.visible){const r=xn.background;xn.background=null,be.layers.set(1),qi.autoClear=!1,qi.render(xn,be),qi.autoClear=!0,xn.background=r}be.layers.set(0),be.layers.enable(1);const a=`${de}|${kt.state}|${kt.lens}|${Ys}|${Wn}|${Ee}|${Oa}|${Ze.visible}`;a!==Af&&(Af=a,Ts())}async function uw(){vu();try{$o=await GM("./data/stars.deep.bin")}catch{Vt("星表加载失败，只有太阳系天体可见"),$o=[]}we=new b2($o,{quality:ta}),we.setPixelRatio(Dr()),we.setLimitMagnitude(zr()),xn.add(we.group),Vn=new R2({quality:ta}),xn.add(Vn.group),be.layers.enable(1),ji=new I2,xn.add(ji.group),Qn=new W2,Qn.setEnabled(hn[Ue].aurora),xn.add(Qn.group),Ji=new B2(_i),xn.add(Ji.group),Ii=new N2(_i),Ii.setVisible(!1),xn.add(Ii.group),nn=new G2,xn.add(nn.group),In=new X2,xn.add(In.group),Xr(),we.setLimitMagnitude(zr()),uu(),hu(),fu(),we.group.visible=!1,Vn.group.visible=!1,ji.group.visible=!1,Ji.group.visible=!1,nn.group.visible=!1,In.group.visible=!1,ml(),pi(),As(),fm(),Ts(),Am(),window.requestAnimationFrame(()=>{Er.classList.add("done"),window.setTimeout(()=>Er.remove(),700)}),nl(),window.setTimeout(am,6e3),Vt(Si?"开局在装备间：点「互动」推门出去，再用「铝箱」和「互动」架望远镜":"开局在装备间：推门出去，按 3 放下铝箱，再按 E 取出三脚架")}uw();
