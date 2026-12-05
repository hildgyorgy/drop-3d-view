import{$n as e,Ar as t,Bt as n,C as r,Ct as i,Dr as a,Er as o,Et as s,Fn as c,Ft as l,Gt as u,H as d,Hn as f,Hr as p,Ht as m,In as h,Jt as g,Kt as _,L as v,M as y,Mt as b,P as x,Pn as S,Pt as C,Qn as w,R as T,Rn as ee,Tr as E,Tt as D,U as te,Ut as ne,Vn as re,Vt as ie,Zn as ae,c as O,d as k,dt as oe,fr as se,ft as ce,h as le,ht as ue,m as de,mr as fe,nn as pe,nr as me,ot as he,p as ge,pr as _e,st as ve,tn as ye,u as be,ur as xe,ut as Se,w as Ce,wt as A,xr as we,xt as Te,zn as Ee}from"./HDRLoader-mF08Uvcr.js";import{$ as De,$t as Oe,At as ke,B as Ae,Bt as je,C as Me,Ct as Ne,Dt as Pe,Et as Fe,F as Ie,Ft as Le,G as Re,Gt as ze,Ht as Be,I as Ve,It as He,J as Ue,Jt as We,K as Ge,Kt as Ke,L as qe,Lt as Je,Mt as Ye,Nt as Xe,O as Ze,Ot as Qe,Pt as $e,Q as et,Qt as tt,R as nt,Rt as rt,S as it,St as at,T as ot,Tt as st,U as ct,Ut as lt,V as ut,Vt as dt,W as ft,Wt as pt,X as mt,Xt as ht,Y as gt,Yt as _t,Z as vt,Zt as yt,_n as bt,_t as xt,a as St,an as j,at as Ct,b as wt,bn as M,bt as Tt,cn as Et,ct as Dt,d as Ot,dn as kt,dt as At,en as jt,et as Mt,f as Nt,fn as Pt,ft as Ft,gn as It,gt as Lt,hn as Rt,ht as zt,i as Bt,in as Vt,it as N,jt as Ht,kt as P,l as Ut,ln as Wt,lt as Gt,mn as F,mt as Kt,nn as qt,nt as Jt,o as Yt,on as Xt,ot as Zt,p as Qt,pn as $t,pt as en,qt as tn,r as nn,rn,rt as I,s as L,sn as an,st as on,tn as sn,un as cn,ut as ln,v as un,vn as dn,vt as fn,w as pn,wt as mn,x as hn,xt as gn,y as R,yn as _n,yt as vn,z as yn,zt as bn}from"./raycast-hit-filter-bGx9-U_Y.js";var xn=document.querySelector(`#startScreen`),Sn=document.querySelector(`#showAllButton`),Cn=document.querySelector(`#groupMenu`),wn=document.querySelector(`#groupMenuButton`),Tn=document.querySelector(`#groupList`),En=document.querySelector(`#showAllGroupsButton`),Dn=document.querySelector(`#hideAllGroupsButton`),On=document.querySelector(`#openButton`),kn=document.querySelector(`#demoButton`),An=document.querySelector(`#demo2Button`);document.querySelector(`#openAgain`);var jn=document.querySelector(`#fileInput`),Mn=document.querySelector(`#sidePanel`),Nn=document.querySelector(`#panelButton`),Pn=document.querySelector(`#perspectiveButton`),Fn=document.querySelector(`#axonButton`),In=document.querySelector(`#orthoButton`),Ln=document.querySelector(`#orthoMenu`),Rn=document.querySelector(`#sectionMenu`),zn=document.querySelector(`#sectionMenuButton`),Bn=document.querySelector(`#sectionButton`),Vn=document.querySelector(`#sunAngle`),Hn=document.querySelector(`#sunHeight`),Un=document.querySelector(`#shadowToggle`),Wn=document.querySelector(`#cameraFov`),Gn=document.querySelector(`#transparency`),Kn=document.querySelector(`#windowLightsToggle`),qn=document.querySelector(`#windowLightsIntensity`),Jn=document.querySelector(`#photo1Button`),Yn=document.querySelector(`#lightSection`),Xn=document.querySelector(`#sectionSlider`),Zn=document.querySelector(`#sectionFlip`),Qn=document.querySelector(`#sectionDebug`),$n=document.querySelector(`#sectionFill`),er=document.querySelectorAll(`[data-section-color]`),tr=document.querySelector(`#sectionDebugStats`),nr=document.querySelector(`#status`),rr=document.querySelector(`#modelStats`),ir=document.querySelector(`#materialList`),ar=document.querySelector(`#elementTypeList`),or=document.querySelector(`#retainedControls`),sr=`enabled`,cr=`disabled`;function lr(e){return e?.parser?.json?.asset?.extras?.dropView?.materialWorkbench?.policy===`disabled`?cr:sr}function ur({embedded:e=!1,policy:t=sr,sourceKind:n=null}={}){if(e)return{visible:!1,canEdit:!1,canSave:!1};let r=t!==cr;return{visible:!0,canEdit:r,canSave:r&&n===`user`}}function dr(e){return e==null}var fr=1.25,pr=65535,mr=2**-24,hr=Symbol(`SKIP_GENERATION`),gr={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[hr]:!1};function z(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function _r(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function vr(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function yr(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function B(e,t){return t[e+15]===pr}function br(e,t){return t[e+6]}function xr(e,t){return t[e+14]}function V(e){return e+8}function H(e,t){return e+t[e+6]*8}function Sr(e,t){return t[e+7]}function U(e){return e}function Cr(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var wr=8,Tr=8,Er=new Int32Array(wr),Dr=new Float32Array(48),Or=new Float32Array(48),kr=new Float32Array(6),Ar=new Float32Array(6),jr=new Int32Array(Tr),Mr=new Float32Array(48);function Nr(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function Pr(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function Fr(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=_r(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=_r(e),o!==-1&&(s=Ir(n,r,i,o));else if(a===2){let a=yr(e),c=fr*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/wr;if(i<Tr){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[jr[a-1]+2*e]>i;)jr[a]=jr[a-1],a--;jr[a]=r}for(let e=0;e<3;e++)kr[e]=1/0,kr[e+3]=-1/0,Ar[e]=1/0,Ar[e+3]=-1/0;for(let e=i-1;e>=0;e--)vr(jr[e],n,Ar),Mr.set(Ar,e*6);for(let t=0;t<i-1;t++){vr(jr[t],n,kr);let r=n[jr[t+1]+2*e];if(n[jr[t]+2*e]===r)continue;let l=t+1,u=i-l,d=yr(kr)/a,f=Pr(Mr,l*6)/a,p=1+fr*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<wr;e++){Er[e]=0;for(let t=0;t<3;t++)Dr[e*6+t]=1/0,Dr[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=wr&&(i=7),Er[i]++,Nr(t,n,Dr,i*6)}for(let e=0;e<6;e++)Or[42+e]=Dr[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)Or[t+e]=Math.min(Dr[t+e],Or[n+e]),Or[t+e+3]=Math.max(Dr[t+e+3],Or[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=Er[n];if(d!==0)for(let e=0;e<3;e++)t===0?(kr[e]=Dr[u+e],kr[e+3]=Dr[u+e+3]):(kr[e]=Math.min(kr[e],Dr[u+e]),kr[e+3]=Math.max(kr[e+3],Dr[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=yr(kr)/a);let m=i-t;m!==0&&(p=Pr(Or,u+6)/a);let h=1+fr*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Ir(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function Lr(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Rr=2**32,zr=new Float32Array(6),Br=new Float32Array(6);function Vr(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return Cr(t,n,r,zr,Br),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=pr,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(zr,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=Fr(zr,Br,t,e,n,u),h=f.axis===-1?-1:Lr(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,_r(zr)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;Cr(t,e,v,zr,Br),C(e,v,r+1);let x=y-i;if(x>Rr)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;Cr(t,h,w,zr,Br),C(h,w,r+1)}}function Hr(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>Vr(e,o,n.offset,n.count,t,a))}var Ur=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},W=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Wr,Gr,Kr=[],qr=new Ur(()=>new O);function Jr(e,t,n,r,i,a){Wr=qr.getPrimitive(),Gr=qr.getPrimitive(),Kr.push(Wr,Gr),W.setBuffer(e._roots[t]);let o=Yr(0,e.geometry,n,r,i,a);W.clearBuffer(),qr.releasePrimitive(Wr),qr.releasePrimitive(Gr),Kr.pop(),Kr.pop();let s=Kr.length;return s>0&&(Gr=Kr[s-1],Wr=Kr[s-2]),o}function Yr(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=W,u=e*2;if(B(u,c)){let t=br(e,l),n=xr(u,c);return z(U(e),s,Wr),r(t,n,!1,o,a+e/8,Wr)}{let u=V(e),d=H(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Wr,_=Gr,z(U(f),s,g),z(U(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Wr,z(U(f),s,g));let v=B(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Yr(f,t,n,r,i,a,o+1);if(b)return!0;_=Gr,z(U(p),s,_);let x=B(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Yr(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=W,r=e*2;for(;!B(r,t);)e=V(e),r=e*2;return br(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=W,r=e*2;for(;!B(r,t);)e=H(e,n),r=e*2;return br(e,n)+xr(r,t)}}}var Xr=new W.constructor,Zr=new W.constructor,Qr=new Ur(()=>new O),$r=new O,ei=new O,ti=new O,ni=new O,ri=!1;function ii(e,t,n,r){if(ri)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);ri=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new A().copy(n).invert();for(let e=0,t=i.length;e<t;e++){Xr.setBuffer(i[e]),c=0;let t=Qr.getPrimitive();z(U(0),Xr.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(Zr.setBuffer(a[e]),o=ai(0,0,n,l,r,s,c,0,0,t),Zr.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Qr.releasePrimitive(t),Xr.clearBuffer(),s+=i[e].byteLength/32,o)break}return ri=!1,o}function ai(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=Zr,f=Xr):(d=Xr,f=Zr);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=B(y,h),S=B(b,v),C=!1;if(S&&x)C=u?i(br(t,_),xr(t*2,v),br(e,m),xr(e*2,h),c,o+t/8,s,a+e/8):i(br(e,m),xr(e*2,h),br(t,_),xr(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Qr.getPrimitive();z(U(t),g,l),l.applyMatrix4(n);let d=V(e),f=H(e,m);z(U(d),p,$r),z(U(f),p,ei);let h=l.intersectsBox($r),_=l.intersectsBox(ei);C=h&&ai(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&ai(t,f,r,n,i,o,a,c,s+1,l,!u),Qr.releasePrimitive(l)}else{let d=V(t),f=H(t,_);z(U(d),g,ti),z(U(f),g,ni);let h=l.intersectsBox(ti),v=l.intersectsBox(ni);if(h&&v)C=ai(e,d,n,r,i,a,o,s,c+1,l,u)||ai(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=ai(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Qr.getPrimitive();t.copy(ti).applyMatrix4(n);let l=V(e),f=H(e,m);z(U(l),p,$r),z(U(f),p,ei);let h=t.intersectsBox($r),g=t.intersectsBox(ei);C=h&&ai(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&ai(d,f,r,n,i,o,a,c,s+1,t,!u),Qr.releasePrimitive(t)}}else if(v){if(x)C=ai(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Qr.getPrimitive();t.copy(ni).applyMatrix4(n);let l=V(e),d=H(e,m);z(U(l),p,$r),z(U(d),p,ei);let h=t.intersectsBox($r),g=t.intersectsBox(ei);C=h&&ai(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&ai(f,d,r,n,i,o,a,c,s+1,t,!u),Qr.releasePrimitive(t)}}}return C}var oi=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!B(r,n);)e=V(e),r=e*2;return br(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!B(r,n);)e=H(e,t),r=e*2;return br(e,t)+xr(r,n)};let i=(e,r,a)=>{let o=B(r*2,n);if(!e(a,o,r)&&!o){let n=V(r),o=H(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=Sr(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},si=`0.10.0`,ci=new O,li=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=si);var ui=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...gr,...e},Hr(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,li,0);let[e,t,r,u,d,f]=li;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,li,0);let[e,t,a,o,s,c]=li,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*mr,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*mr,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*mr}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;B(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){oi.setBVH(this,t),oi.traverse(e),oi.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(B(n,i)){let e=br(t,r),o=xr(n,i);this.writePrimitiveRangeBounds(e,o,li,0),a.set(li,t)}else{let e=V(t),n=H(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{z(0,new Float32Array(t),ci),e.union(ci)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Jr(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return ii(this,e,t,r)}};function di(){return typeof SharedArrayBuffer<`u`}function fi(e,t){for(let n=0,r=e.length;n<r;n++)e[n]+=t}function pi(e,t=ArrayBuffer,n=0,r=e.count){let{itemSize:i}=e,a=e.isInterleavedBufferAttribute,o=a?e.data.array:e.array,s=a?e.data.stride:i,c=n*s+(a?e.offset:0),l=r*i,u=new o.constructor(new t(l*o.BYTES_PER_ELEMENT));if(s===i)u.set(o.subarray(c,c+l));else for(let e=0;e<r;e++)for(let t=0;t<i;t++)u[e*i+t]=o[e*s+c+t];return u}function mi(e,t=ArrayBuffer,n=0,r=e.count){let{array:i,itemSize:a}=e;return!e.isInterleavedBufferAttribute&&i.buffer.constructor===t?i.subarray(n*a,(n+r)*a):pi(e,t,n,r)}function hi(e){return e.index?e.index.count:e.attributes.position.count}function gi(e){return hi(e)/3}function _i(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function vi(e,t){if(!e.index){let n=e.attributes.position.count,r=_i(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new be(r,1));for(let e=0;e<n;e++)r[e]=e}}function yi(e,t,n){let r=hi(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function bi(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function xi(e,t,n){let r=yi(e,t,n),i=bi(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=hi(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function Si(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var Ci=class extends ui{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!di())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...gr,...t},t[hr]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=Si(xi(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else vi(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new O))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:xi(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},wi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};wi.prototype.setFromBox=(function(){let e=new o;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var Ti=(function(){let e=new o,t=new o,n=new o;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),Ei=(function(){let e=new E,t=new o,n=new o;return function(r,i,a,o){Ti(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1){r.at(s,a),i.at(c,o);return}if(s>=0&&s<=1){c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}if(c>=0&&c<=1){s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),Di=(function(){let e=new o,t=new o,n=new m,r=new he;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),Oi=[`x`,`y`,`z`],ki=1e-15,Ai=ki*ki;function ji(e){return Math.abs(e)<ki}var Mi=class extends fe{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new o),this.satBounds=[,,,,].fill().map(()=>new wi),this.points=[this.a,this.b,this.c],this.plane=new m,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new he,this.needsUpdate=!0}intersectsSphere(e){return Di(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<ki?h<ki||g<ki?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<ki?g<ki?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<ki&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Mi.prototype.closestPointToSegment=(function(){let e=new o,t=new o,n=new he;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),Ei(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),Mi.prototype.intersectsTriangle=(function(){let e=new Mi,t=new wi,n=new wi,r=new o,i=new o,a=new o,s=new o,c=new he,l=new he,u=new o,d=new E,f=new E;function p(e,i,a,o){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],o=u[r];if(t.setFromPoints(o,i.points),a.isSeparated(t)||(s.copy(c).cross(o),t.setFromPoints(s,e.points),n.setFromPoints(s,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],o=f[r];if(t.setFromPoints(o,e.points),a.isSeparated(t)||(s.crossVectors(c,o),t.setFromPoints(s,e.points),n.setFromPoints(s,i.points),t.isSeparated(n)))return!1}return a&&(o||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function m(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function h(e,t,n,r,i,a,o,s,c,l,u){if(i>0)m(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)m(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)m(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)m(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)m(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function g(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return ji(o)?ji(s)?p(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):ji(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function _(e,t,n){let r=t.a;return ji(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function v(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<Ai&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function y(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(ji(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:ji(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?v(e,t,n):g(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<Ai&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?v(t,e,n):_(t,e,n);if(t.isDegenerateIntoPoint)return _(e,t,n);if(t.isDegenerateIntoSegment)return g(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=y(this,t,n,r);if(o!==void 0)return o;let s=this.plane,m=t.plane,g=m.distanceToPoint(this.a),_=m.distanceToPoint(this.b),v=m.distanceToPoint(this.c);ji(g)&&(g=0),ji(_)&&(_=0),ji(v)&&(v=0);let b=g*_,x=g*v;if(b>0&&x>0)return!1;let S=s.distanceToPoint(t.a),C=s.distanceToPoint(t.b),w=s.distanceToPoint(t.c);ji(S)&&(S=0),ji(C)&&(C=0),ji(w)&&(w=0);let T=S*C,ee=S*w;if(T>0&&ee>0)return!1;i.copy(s.normal),a.copy(m.normal);let E=i.cross(a),D=0,te=Math.abs(E.x),ne=Math.abs(E.y);ne>te&&(te=ne,D=1),Math.abs(E.z)>te&&(D=2);let re=Oi[D],ie=this.a[re],ae=this.b[re],O=this.c[re],k=t.a[re],oe=t.b[re],se=t.c[re];if(h(this,ie,ae,O,b,x,g,_,v,d,c)||h(t,k,oe,se,T,ee,S,C,w,f,l))return p(this,t,n,r);if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,u.copy(c.start),c.start.copy(c.end),c.end.copy(u)}if(f.y<f.x){let e=f.y;f.y=f.x,f.x=e,u.copy(l.start),l.start.copy(l.end),l.end.copy(u)}return d.y<f.x||f.y<d.x?!1:(n&&(f.x>d.x?n.start.copy(l.start):n.start.copy(c.start),f.y<d.y?n.end.copy(l.end):n.end.copy(c.end)),!0)}})(),Mi.prototype.distanceToPoint=(function(){let e=new o;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Mi.prototype.distanceToTriangle=(function(){let e=new o,t=new o,n=[`a`,`b`,`c`],r=new he,i=new he;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),Ei(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var Ni=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new o,this.max=new o,this.matrix=new A,this.invMatrix=new A,this.points=Array(8).fill().map(()=>new o),this.satAxes=[,,,].fill().map(()=>new o),this.satBounds=[,,,].fill().map(()=>new wi),this.alignedSatBounds=[,,,].fill().map(()=>new wi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ni.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),Ni.prototype.intersectsBox=(function(){let e=new wi;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),Ni.prototype.intersectsTriangle=(function(){let e=new Mi,t=[,,,],n=new wi,r=new wi,i=new o;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),Ni.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),Ni.prototype.distanceToPoint=(function(){let e=new o;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Ni.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new he),n=Array(12).fill().map(()=>new he),r=new o,i=new o;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];Ei(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var Pi=new class extends Ur{constructor(){super(()=>new Mi)}},Fi=new o,Ii=new o;function Li(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(Fi.copy(t).clamp(e.min,e.max),Fi.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,Fi);let r=t.distanceToSquared(Fi);return r<s&&(Ii.copy(Fi),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(Ii):n.point=Ii.clone(),n.distance=l,n.faceIndex=c,n}var Ri=!0,zi=new o,Bi=new o,Vi=new o,Hi=new E,Ui=new E,Wi=new E,Gi=new o,Ki=new o,qi=new o,Ji=new o;function Yi(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Xi(e,t,n,r,i,a,s,c,l,u,d){zi.fromBufferAttribute(t,a),Bi.fromBufferAttribute(t,s),Vi.fromBufferAttribute(t,c);let f=Yi(e,zi,Bi,Vi,Ji,l,u,d);if(f){if(r){Hi.fromBufferAttribute(r,a),Ui.fromBufferAttribute(r,s),Wi.fromBufferAttribute(r,c),f.uv=new E;let e=fe.getInterpolation(Ji,zi,Bi,Vi,Hi,Ui,Wi,f.uv);Ri||(f.uv=e)}if(i){Hi.fromBufferAttribute(i,a),Ui.fromBufferAttribute(i,s),Wi.fromBufferAttribute(i,c),f.uv1=new E;let e=fe.getInterpolation(Ji,zi,Bi,Vi,Hi,Ui,Wi,f.uv1);Ri||(f.uv1=e)}if(n){Gi.fromBufferAttribute(n,a),Ki.fromBufferAttribute(n,s),qi.fromBufferAttribute(n,c),f.normal=new o;let t=fe.getInterpolation(Ji,zi,Bi,Vi,Gi,Ki,qi,f.normal);f.normal.dot(e.direction)>0&&f.normal.multiplyScalar(-1),Ri||(f.normal=t)}let t={a,b:s,c,normal:new o,materialIndex:0};if(fe.getNormal(zi,Bi,Vi,t.normal),f.face=t,f.faceIndex=a,Ri){let e=new o;fe.getBarycoord(Ji,zi,Bi,Vi,e),f.barycoord=e}}return f}function Zi(e){return e&&e.isMaterial?e.side:e}function Qi(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Zi(t[v]),s=Xi(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Zi(t),s=Xi(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function $i(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function ea(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Qi(c,t,n,e,a,o,s)}function ta(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Qi(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function na(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,$i(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function ra(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(B(l,s)){let t=br(e,o),n=xr(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=V(e),i=H(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function ia(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function aa(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Qi(c,t,n,l?l[e]:e,a,o,s)}function oa(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Qi(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function sa(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),$i(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function ca(e,t,n,r,i,a,o){W.setBuffer(e._roots[t]),ia(0,W.float32Array,r,a,o)&&la(0,e,n,r,i,a,o),W.clearBuffer()}function la(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=W,u=e*2;if(B(u,c))ea(t,n,r,br(e,l),xr(u,c),i,a,o);else{let c=V(e);ia(c,s,r,a,o)&&la(c,t,n,r,i,a,o);let u=H(e,l);ia(u,s,r,a,o)&&la(u,t,n,r,i,a,o)}}var ua=[`x`,`y`,`z`];function da(e,t,n,r,i,a){W.setBuffer(e._roots[t]);let o=null;return ia(0,W.float32Array,r,i,a)&&(o=fa(0,e,n,r,i,a)),W.clearBuffer(),o}function fa(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=W,l=e*2;if(B(l,s))return ta(t,n,r,br(e,c),xr(l,s),i,a);{let s=Sr(e,c),l=ua[s],u=r.direction[l]>=0,d,f;u?(d=V(e),f=H(e,c)):(d=H(e,c),f=V(e));let p=ia(d,o,r,i,a)?fa(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=ia(f,o,r,i,a)?fa(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var pa=new O,ma=new Mi,ha=new Mi,ga=new A,_a=new Ni,va=new Ni;function ya(e,t,n,r){W.setBuffer(e._roots[t]);let i=ba(0,e,n,r);return W.clearBuffer(),i}function ba(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=W,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),_a.set(n.boundingBox.min,n.boundingBox.max,r),i=_a),B(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=br(e,s),m=xr(c,o);if(ga.copy(r).invert(),n.boundsTree)return z(U(e),a,va),va.matrix.copy(ga),va.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>va.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if($i(ha,t,l,u),ha.needsUpdate=!0,e.intersectsTriangle(ha))return!0;return!1}});{let e=gi(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){$i(ma,t,l,u),ma.a.applyMatrix4(ga),ma.b.applyMatrix4(ga),ma.c.applyMatrix4(ga),ma.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if($i(ha,t,d,f),ha.needsUpdate=!0,ma.intersectsTriangle(ha))return!0}}}else{let o=V(e),c=H(e,s);return z(U(o),a,pa),!!(i.intersectsBox(pa)&&ba(o,t,n,r,i)||(z(U(c),a,pa),i.intersectsBox(pa)&&ba(c,t,n,r,i)))}}var xa=new A,Sa=new Ni,Ca=new Ni,wa=new o,Ta=new o,Ea=new o,Da=new o;function Oa(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Sa.set(t.boundingBox.min,t.boundingBox.max,n),Sa.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Pi.getPrimitive(),p=Pi.getPrimitive(),m=wa,h=Ta,g=null,_=null;i&&(g=Ea,_=Da);let v=1/0,y=null,b=null;return xa.copy(n).invert(),Ca.matrix.copy(xa),e.shapecast({boundsTraverseOrder:e=>Sa.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Ca.min.copy(e.min),Ca.max.copy(e.max),Ca.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>Ca.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){$i(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){$i(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=gi(t);for(let t=0,o=i;t<o;t++){$i(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){$i(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),Pi.releasePrimitive(f),Pi.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(xa),h.applyMatrix4(xa),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function ka(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(B(u,s)){let t=br(n,o),a=xr(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=V(n),r=H(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function Aa(e,t,n,r,i,a,o){W.setBuffer(e._roots[t]),ia(0,W.float32Array,r,a,o)&&ja(0,e,n,r,i,a,o),W.clearBuffer()}function ja(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=W,u=e*2;if(B(u,c))aa(t,n,r,br(e,l),xr(u,c),i,a,o);else{let c=V(e);ia(c,s,r,a,o)&&ja(c,t,n,r,i,a,o);let u=H(e,l);ia(u,s,r,a,o)&&ja(u,t,n,r,i,a,o)}}var Ma=[`x`,`y`,`z`];function Na(e,t,n,r,i,a){W.setBuffer(e._roots[t]);let o=null;return ia(0,W.float32Array,r,i,a)&&(o=Pa(0,e,n,r,i,a)),W.clearBuffer(),o}function Pa(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=W,l=e*2;if(B(l,s))return oa(t,n,r,br(e,c),xr(l,s),i,a);{let s=Sr(e,c),l=Ma[s],u=r.direction[l]>=0,d,f;u?(d=V(e),f=H(e,c)):(d=H(e,c),f=V(e));let p=ia(d,o,r,i,a)?Pa(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=ia(f,o,r,i,a)?Pa(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Fa=new O,Ia=new Mi,La=new Mi,Ra=new A,za=new Ni,Ba=new Ni;function Va(e,t,n,r){W.setBuffer(e._roots[t]);let i=Ha(0,e,n,r);return W.clearBuffer(),i}function Ha(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=W,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),za.set(n.boundingBox.min,n.boundingBox.max,r),i=za),B(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=br(e,s),m=xr(c,o);if(Ra.copy(r).invert(),n.boundsTree)return z(U(e),a,Ba),Ba.matrix.copy(Ra),Ba.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Ba.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if($i(La,3*t.resolveTriangleIndex(n),l,u),La.needsUpdate=!0,e.intersectsTriangle(La))return!0;return!1}});{let e=gi(n);for(let n=p,r=m+p;n<r;n++){$i(Ia,3*t.resolveTriangleIndex(n),l,u),Ia.a.applyMatrix4(Ra),Ia.b.applyMatrix4(Ra),Ia.c.applyMatrix4(Ra),Ia.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if($i(La,t,d,f),La.needsUpdate=!0,Ia.intersectsTriangle(La))return!0}}}else{let o=V(e),c=H(e,s);return z(U(o),a,Fa),!!(i.intersectsBox(Fa)&&Ha(o,t,n,r,i)||(z(U(c),a,Fa),i.intersectsBox(Fa)&&Ha(c,t,n,r,i)))}}var Ua=new A,Wa=new Ni,Ga=new Ni,Ka=new o,qa=new o,Ja=new o,Ya=new o;function Xa(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Wa.set(t.boundingBox.min,t.boundingBox.max,n),Wa.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Pi.getPrimitive(),p=Pi.getPrimitive(),m=Ka,h=qa,g=null,_=null;i&&(g=Ja,_=Ya);let v=1/0,y=null,b=null;return Ua.copy(n).invert(),Ga.matrix.copy(Ua),e.shapecast({boundsTraverseOrder:e=>Wa.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Ga.min.copy(e.min),Ga.max.copy(e.max),Ga.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>Ga.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);$i(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);$i(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=gi(t);for(let t=0,s=o;t<s;t++){$i(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);$i(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),Pi.releasePrimitive(f),Pi.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Ua),h.applyMatrix4(Ua),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Za(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Qa=new Ni,$a=new c,eo=new o,to=new A,no=new o,ro=[`getX`,`getY`,`getZ`],io=class e extends Ci{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[hr]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new be(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;B(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[ro[e]](c),i=a[ro[e]](l),o=a[ro[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*mr}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;to.copy(e.matrixWorld).invert(),$a.copy(t.ray).applyMatrix4(to),no.setFromMatrixScale(e.matrixWorld),eo.copy($a.direction).multiply(no);let i=eo.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst($a,r,a,o);i=Za(i,e,t),i&&n.push(i)}else{let i=this.raycast($a,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Za(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?ka:ra)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?Aa:ca;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?Na:da;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?Va:ya;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=Pi.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?sa:na});return Pi.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=Pi.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=Pi.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);$i(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if($i(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Qa.set(e.min,e.max,t),Qa.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Qa.intersectsBox(e),intersectsTriangle:e=>Qa.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Xa:Oa)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return Li(this,e,t,n,r)}};function ao(e,t){if(e.isInstancedMesh)for(let n=0,r=e.count;n<r;n++)t(n);else if(e.isBatchedMesh){let{instanceCount:n,maxInstanceCount:r}=e,i=0;for(let a=0;a<r&&i<n;a++)oo(e,a)&&(t(a),i++)}else t(0)}function oo(e,t){try{return e.getVisibleAt(t),!0}catch{return!1}}var so=new o,co=new o,lo=new o,uo=new c,fo=new A,po=new o,mo=new o,ho=[`x`,`y`,`z`],go=!0,_o=new E,vo=new E,yo=new E,bo=new o,xo=new o,So=new o,Co=class extends Ci{get primitiveStride(){return 3}constructor(e,t={}){if(!e.isMesh)throw Error(`SkinnedMeshBVH: First argument must be a Mesh.`);super(e.geometry,{...t,[hr]:!0}),this.mesh=e,t[hr]||this.init(t)}writePrimitiveBounds(e,t,n){let{mesh:r,geometry:i}=this,a=this._indirectBuffer,o=i.index?i.index.array:null,s=(a?a[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]),r.getVertexPosition(c,so),r.getVertexPosition(l,co),r.getVertexPosition(u,lo);for(let e=0;e<3;e++){let r=ho[e],i=so[r],a=co[r],o=lo[r],s=i;a<s&&(s=a),o<s&&(s=o);let c=i;a>c&&(c=a),o>c&&(c=o),t[n+e]=s,t[n+e+3]=c}return t}shapecast(e){let t=new Mi;return super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:wo})}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;let{matrixWorld:i}=e,{firstHitOnly:a}=t;fo.copy(i).invert(),uo.copy(t.ray).applyMatrix4(fo);let s=null,c=1/0;return this.shapecast({boundsTraverseOrder:e=>e.distanceToPoint(uo.origin),intersectsBounds:e=>{if(a){if(!uo.intersectBox(e,mo))return 0;let n;return e.containsPoint(uo.origin)?n=0:(mo.applyMatrix4(i),n=t.ray.origin.distanceTo(mo)),+(n<c)}return+!!uo.intersectsBox(e)},intersectsTriangle:(l,u)=>{let d=null;if(d=r.side===0?uo.intersectTriangle(l.a,l.b,l.c,!0,po):r.side===1?uo.intersectTriangle(l.c,l.b,l.a,!0,po):uo.intersectTriangle(l.a,l.b,l.c,!1,po),!d)return;d=d.clone().applyMatrix4(i);let f=t.ray.origin.distanceTo(d);if(f>=t.near&&f<=t.far){if(a&&f>=c)return;let{geometry:t}=this,{index:r}=t,i=this.resolvePrimitiveIndex(u),p=i*3,m=p+0,h=p+1,g=p+2;r&&(m=r.array[m],h=r.array[h],g=r.array[g]);let _={distance:f,point:d.clone(),object:e,uv:null,uv1:null,normal:null,face:{a:m,b:h,c:g,normal:fe.getNormal(l.a,l.b,l.c,new o),materialIndex:0},faceIndex:i};if(go){let e=new o;fe.getBarycoord(po,l.a,l.b,l.c,e),_.barycoord=e}let v=t.attributes.uv,y=t.attributes.uv1,b=t.attributes.normal;if(v){_o.fromBufferAttribute(v,m),vo.fromBufferAttribute(v,h),yo.fromBufferAttribute(v,g),_.uv=new E;let e=fe.getInterpolation(po,l.a,l.b,l.c,_o,vo,yo,_.uv);go||(_.uv=e)}if(y){_o.fromBufferAttribute(y,m),vo.fromBufferAttribute(y,h),yo.fromBufferAttribute(y,g),_.uv1=new E;let e=fe.getInterpolation(po,l.a,l.b,l.c,_o,vo,yo,_.uv1);go||(_.uv1=e)}if(b){bo.fromBufferAttribute(b,m),xo.fromBufferAttribute(b,h),So.fromBufferAttribute(b,g),_.normal=new o;let e=fe.getInterpolation(po,l.a,l.b,l.c,bo,xo,So,_.normal);_.normal.dot(uo.direction)>0&&_.normal.multiplyScalar(-1),go||(_.normal=e)}c=_.distance,s=_,a||n.push(_)}}}),a&&s&&n.push(s),n}};function wo(e,t,n,r,i,a,o){let{mesh:s,geometry:c}=n,l=c.index?c.index.array:null;for(let c=e,u=t+e;c<u;c++){let e=n.resolvePrimitiveIndex(c),t=3*e+0,u=3*e+1,d=3*e+2;if(l&&(t=l[t],u=l[u],d=l[d]),s.getVertexPosition(t,o.a),s.getVertexPosition(u,o.b),s.getVertexPosition(d,o.c),o.needsUpdate=!0,r(o,c,i,a))return!0}return!1}var To=class extends et{static get type(){return`ProxyCallNode`}constructor(e,t){super(),this.proxyNode=e,this.params=t}setup(){return this.proxyNode.proxyNode.call(...this.params)}},Eo=class{get isNode(){return!0}get proxyNode(){let{proxyObject:e,proxyProperty:t}=this,n=t.split(`.`),r=e;for(let e=0,t=n.length;e<t;e++)r=r?.[n[e]];return r&&`functionNode`in r?r.functionNode:r??null}constructor(e,t=null){return this.proxyObject=t,this.proxyProperty=e,new Proxy(this,{get(e,t){if(t in e)return Reflect.get(e,t);{let n=e.proxyNode;if(!n)return;let r=Reflect.get(n,t);return typeof r==`function`?r.bind(n):r}},set(e,t,n){if(t in e)return Reflect.set(e,t,n);throw Error(`NodeProxy: Cannot set members of proxied nodes.`)}})}},Do=(...e)=>new Eo(...e),Oo=(...e)=>{let t=new Eo(...e);return Ct.nodeProxyConstructor((...e)=>new To(t,e),t)},ko=class extends Eo{get proxyNode(){return super.proxyNode||this.fallbackNode}constructor(e,t){super(e,null),Object.defineProperty(this,"fallbackNode",{value:t})}setup(e){return this.proxyObject=e.getContext(),this.proxyNode.setup(e)}},G=(...e)=>new ko(...e),K=(...e)=>{let t=new ko(...e);return Ct.nodeProxyConstructor((...e)=>new To(t,e),t)},Ao=new N({min:`array<f32, 3>`,max:`array<f32, 3>`},`BVHBoundingBox`);Ao.getLength=()=>6;var jo=new N({leftBounds:`BVHBoundingBox`,rightBounds:`BVHBoundingBox`,rightChildOrTriangleOffset:`uint`,splitAxisOrTriangleCount:`uint`,_alignment0:`uint`,_alignment1:`uint`},`BVHNode`);jo.getLength=()=>2*Ao.getLength()+4;var Mo=new N({matrixWorld:`mat4x4f`,inverseMatrixWorld:`mat4x4f`,visible:`uint`,indexOffset:`uint`,attributesOffset:`uint`,_alignment0:`uint`},`ObjectRecord`),q=new N({origin:`vec3f`,direction:`vec3f`,maxDist:`float`},`Ray`),No=new N({indices:`vec4u`,normal:`vec3f`,didHit:`bool`,barycoord:`vec3f`,objectIndex:`uint`,side:`float`,dist:`float`},`IntersectionResult`),Po=new N({faceIndices:`vec4u`,closestPoint:`vec3f`,found:`bool`,barycoord:`vec3f`,objectIndex:`uint`,faceNormal:`vec3f`,side:`float`,distanceSq:`float`},`PointQueryResult`),Fo=new a,Io=new a,Lo=[0,0,0,0];function Ro(e,t,n,r){let i=t*8;for(let t=0;t<3;t++){let a=e[i+t],o=e[i+t+3];a>o?(n[r+t]=1,n[r+t+3]=-1):(n[r+t]=a,n[r+t+3]=o)}}function zo(e,t,n,r,i){let a=n*8;Ro(e,n+1,r,i),Ro(e,n+t[a+6],r,i+6)}function Bo(e,t){let n=e?e.array:null,r=new Uint32Array(t.length*3);for(let e=0,i=t.length;e<i;e++){let i=3*e,a=3*t[e];for(let e=0;e<3;e++)r[i+e]=n?n[a+e]:a+e}return r}function Vo(e,t,n,r){let i=new Uint32Array(r),a=new Float32Array(r);e._roots.forEach(e=>{let r=new Uint16Array(e),o=new Uint32Array(e),s=new Float32Array(e);for(let c=0,l=e.byteLength/32;c<l;c++){let e=c*8,l=e*2,u=n*16,d=B(l,r);if(d||zo(s,o,c,a,u),t===null){n++;continue}if(d){let n=o[e+6],{objectIndex:a,nodeOffset:s}=r[l+14]===0?{objectIndex:0,nodeOffset:0}:t[n];if(a>16777215)throw Error(`packBVHBufferUtils: object index ${a} exceeds the 24-bit TLAS leaf limit.`);i[u+12]=s,i[u+13]=4278190080|a&16777215}else i[u+12]=o[e+6],i[u+13]=o[e+7];n++}})}function Ho(e,t){return Wo(new Uint16Array(e),new Uint32Array(e),t)}function Uo(e){let t=new Uint16Array(e),n=new Uint32Array(e),r=1/0,i=0;for(let e=0,a=n.length;e<a;e+=8)B(e*2,t)&&(r=Math.min(r,n[e+6]),i+=t[e*2+14]);return{offset:i===0?0:r,count:i}}function Wo(e,t,n){if(B(n*8*2,e))return 1;let r=t[n*8+6];return r+Wo(e,t,n+r)}function Go(e,t=0){let n=new Uint16Array(e),r=new Uint32Array(e),i=0;return a(t*8,1),i;function a(e,t){let o=e;if(B(e*2,n))i=Math.max(t,i);else{let e=H(o,r);a(V(o),t+1),a(e,t+1)}}}function Ko(e,t,n,r,i,a){let o=new Uint16Array(a),s=new Uint32Array(a),c=new Float32Array(a),l=new Uint16Array(e),u=new Uint32Array(e),d=new Float32Array(e);for(let e=0;e<n;e++){let n=t+e,a=n*8,f=a*2,p=i*16,m=p*2;B(f,l)?(s[p+12]=u[a+6]+r,o[m+26]=l[f+14],o[m+27]=pr):(zo(d,u,n,c,p),s[p+12]=u[a+6],s[p+13]=u[a+7]),i++}}function qo(e,t,n,r,i){let{geometry:a}=e,{start:o,count:s,vertexStart:c}=t;if(e.indirect){let t=Bo(a.index,e._indirectBuffer);for(let e=0;e<t.length;e++)i[e+r]=t[e]-c+n}else if(a.index)for(let e=0;e<s;e++)i[e+r]=a.index.getX(e+o)-c+n;else for(let e=0;e<s;e++)i[e+r]=e+o+n}var Jo={f32:{size:1,structType:`f32`},vec2f:{size:2,structType:`vec2f`},vec3f:{size:3,structType:`vec3f`},vec4f:{size:4,structType:`vec4f`},oct16:{size:1,structType:`vec4f`},"2x16float":{size:1,structType:`vec2f`},"4x16float":{size:2,structType:`vec4f`}};function Yo(e){let t=[],n=0;for(let r in e){let i=e[r],a=Jo[i];if(!a)throw Error(`BVHComputeData: Unsupported attribute type "${i}" for "${r}".`);let{size:o,structType:s}=a;t.push({name:r,type:i,structType:s,offset:n,size:o}),n+=o}return{members:t,stride:n}}function Xo(e,t,n,r,i,a){let{geometry:o,mesh:s=null}=e,{vertexStart:c,vertexCount:l}=t,{members:u,stride:d}=i,f=new Uint32Array(r.buffer,r.byteOffset,r.length);u.forEach(({name:e,type:t,structType:i,offset:u,size:p})=>{let m=o.attributes[e];a.getDefaultAttributeValue(e,Fo);let h=s&&(e===`position`||e===`normal`||e===`tangent`);if(m&&!h&&i===t&&!m.normalized&&!m.isFloat16BufferAttribute){let{itemSize:e}=m,t=m.isInterleavedBufferAttribute?m.data.array:m.array,i=m.isInterleavedBufferAttribute?m.data.stride:e,a=m.isInterleavedBufferAttribute?m.offset:0,o=Math.min(e,p);Fo.toArray(Lo);for(let e=0;e<l;e++){let s=(e+c)*i+a,l=(n+e)*d+u;for(let e=0;e<p;e++)r[l+e]=e<o?t[s+e]:Lo[e]}return}for(let e=0;e<l;e++){if(m){switch(Io.fromBufferAttribute(m,e+c),m.itemSize){case 1:Io.y=Fo.y,Io.z=Fo.z,Io.w=Fo.w;break;case 2:Io.z=Fo.z,Io.w=Fo.w;break;case 3:Io.w=Fo.w}h&&s.applyBoneTransform(e+c,Io)}else Io.copy(Fo);let i=(n+e)*d+u;if(t===`oct16`)f[i]=Qo(Io);else if(t===`2x16float`)f[i]=Zo(Io.x)|Zo(Io.y)<<16;else if(t===`4x16float`)f[i]=Zo(Io.x)|Zo(Io.y)<<16,f[i+1]=Zo(Io.z)|Zo(Io.w)<<16;else for(let e=0;e<p;e++)r[i+e]=Io.getComponent(e)}})}function Zo(e){return Ce.toHalfFloat(Math.max(-65504,Math.min(65504,e)))}function Qo(e){let{x:t,y:n,z:r,w:i}=e,a=Math.abs(t)+Math.abs(n)+Math.abs(r),o=a===0?0:t/a,s=a===0?0:n/a;if(r<0){let e=o;o=(1-Math.abs(s))*(e>=0?1:-1),s=(1-Math.abs(e))*(s>=0?1:-1)}let c=Math.round(Math.max(-1,Math.min(1,o))*32767),l=Math.round(Math.max(-1,Math.min(1,s))*16383);return(c&65535|(l&32767)<<16|(i<0?2147483648:0))>>>0}var $o=class extends et{constructor(e){super(),this.literal=e}build(){return this.literal}},es=class extends et{constructor(e,t=`property`){super(),this.node=e,this.output=t}build(e){return this.node.build(e,this.output)}};function ts(e){return e.isNode?new es(e):null}function ns(e){let t=[];for(let n of e)if(Array.isArray(n))for(let e of n){let n=ts(e);n&&t.push(n)}return t}function rs(e,t){return e.map(e=>(e&&!e.isNode&&e instanceof Function&&(e=e(t)),e&&e.isNode?(e.setup(t),e.isWGSLTagCodeNode?new es(e,`inline`):new es(e)):e))}function is(e,t,n){let r=``;for(let i=0,a=e.length;i<a;i++)if(r+=e[i],i<t.length){let e=t[i];Array.isArray(e)||(r+=typeof e==`string`||typeof e==`number`?String(e):e.build(n))}return r}var as=class extends vt{static get type(){return`WGSLTagFnNode`}constructor(e,t,n=`wgsl`){super(``,ns(t),n),this.isWGSLTagFnNode=!0,this.tokens=e,this.args=t}setup(e){super.setup(e),this._normalizedArgs=rs(this.args,e)}getNodeFunction(e){let{tokens:t,_normalizedArgs:n}=this,r=e.getDataFromNode(this),i=r.nodeFunction;if(i===void 0){let a=``;for(let r=0,i=t.length;r<i;r++)if(a+=t[r],r<n.length){let t=n[r];Array.isArray(t)||(typeof t==`string`||typeof t==`number`?a+=String(t):t.isStructLayoutNode?a+=t.getNodeType(e):t.isStruct?a+=t.layout.getNodeType(e):a+=`_arg`+r)}a=a.replace(/\/\/.*[\n\r]/g,``),i=e.parser.parseFunction(a),r.nodeFunction=i}return i}generate(e,t){let n=super.generate(e,t),{_normalizedArgs:r}=this,i=is(this.tokens,r,e),{type:a}=this.getNodeFunction(e),o=e.getCodeFromNode(this,a);return o.code=i.replace(/\/\/.+[\n\r]/g,``).replace(/->\s*void/,``).trim(),n}},os=class extends Ue{static get type(){return`WGSLTagCodeNode`}constructor(e,t,n=`wgsl`){super(``,ns(t),n),this.isWGSLTagCodeNode=!0,this.tokens=e,this.args=t}setup(e){super.setup(e),this._normalizedArgs=rs(this.args,e)}build(e,t){return t===`inline`?is(this.tokens,this._normalizedArgs,e):super.build(e,t)}generate(e){super.generate(e);let t=e.getCodeFromNode(this,this.getNodeType(e));return t.code=is(this.tokens,this._normalizedArgs,e),t.code}},ss=e=>Ct.nodeProxyConstructor((...t)=>{if(t.length===1&&t[0]&&typeof t[0]==`object`&&!t[0].isNode){let e=t[0];for(let t in e)typeof e[t]==`string`&&(e[t]=new $o(e[t]))}return e.call(...t)},e),J=(e,...t)=>ss(new as(e,t)),Y=(e,...t)=>new os(e,t),cs=new gt(60,`uint`);function ls(e,t){let{name:n=`bvh_shapecast_fn_${Math.random().toString(36).substring(2,7)}`,shapeStruct:r,resultStruct:i=null,prefixFn:a=null,boundsOrderFn:o=null,intersectsBoundsFn:s,intersectRangeFn:c,transformShapeFn:l=null,transformResultFn:u=null,resetShapeFn:d=null}=t,{nodes:f,objects:p}=e.storage,m=``;a&&(m=Y`${a}();`);let h=``;u&&(h=Y`${u}( result, objectIndex );`);let g=``;l&&(g=Y`enterObject = ${l}( &localShape, objectIndex );`);let _=``;d&&(_=Y`${d}( objectIndex );`);let v=``;o&&(v=Y`
			let leftToRight = ${o}( localShape, splitAxis, node );
			c1 = select( rightIndex, leftIndex, leftToRight );
			c2 = select( leftIndex, rightIndex, leftToRight );
			hit1 = select( hitRight, hitLeft, leftToRight );
			hit2 = select( hitLeft, hitRight, leftToRight );
		`);let y=i?Y`result: ptr<function, ${i}>`:``,b=i?`result`:``,x=J`
		// fn
		fn ${n}( shape: ${r}, ${y} ) -> bool {

			${m}

			var didHit = false;

			var isTLAS = true;
			var pointer: i32 = 0;
			var stack: array<u32, ${cs}>;
			stack[ 0 ] = 0u;

			var blasDidHit: bool = false;
			var objectIndex: u32 = 0;
			var indexOffset: u32 = 0;
			var attributesOffset: u32 = 0;
			var localShape: ${r} = shape;

			// the stack depth the current cluster's BLAS drains back down to once it is complete
			var tlasReset: i32 = 0;

			loop {

				// The cluster's BLAS has drained back to its TLAS leaf. Finalize the cluster that
				// was just traversed and resume the TLAS.
				if ( ! isTLAS && tlasReset == pointer ) {

					if ( blasDidHit ) {

						blasDidHit = false;
						didHit = true;
						${h}

					}

					${_}

					objectIndex = 0;
					isTLAS = true;
					localShape = shape;

				}

				// check if we've finished all nodes on the stack (or overrun the stack)
				if ( pointer < 0 || pointer >= i32( ${cs} ) ) {

					break;

				}

				// a node's bounds were tested by its parent, so the popped node is always entered
				let nodeIndex = stack[ pointer ];
				let node = ${f}[ nodeIndex ];
				pointer = pointer - 1;

				let infoX = node.splitAxisOrTriangleCount;
				let infoY = node.rightChildOrTriangleOffset;
				let isLeaf = ( infoX & 0xffff0000u ) != 0u;

				if ( isLeaf ) {

					if ( isTLAS ) {

						// the leaf encodes the object index in the low 24 bits of infoX
						// and the cluster subtree's absolute node offset in infoY, which is pushed
						// directly as the BLAS entry node. Each TLAS leaf references one cluster.
						objectIndex = infoX & 0x00ffffffu;

						let objectRecord = ${p}[ objectIndex ];
						if ( objectRecord.visible != 0u ) {

							// Transform shape into object local space. A hook that returns false leaves
							// the shape and any per-object state untouched so the TLAS walk continues as is.
							var enterObject = true;
							localShape = shape;
							${g}

							if ( enterObject ) {

								tlasReset = pointer;
								isTLAS = false;
								blasDidHit = false;

								// where the object's geometry starts, passed to the range function
								indexOffset = objectRecord.indexOffset;
								attributesOffset = objectRecord.attributesOffset;

								pointer = pointer + 1;
								stack[ pointer ] = infoY;

							}

						}

					} else {

						let count = infoX & 0x0000ffffu;
						let offset = infoY;
						// Cast bool callbacks to u32 to preserve their existing hit / miss behavior.
						let rangeResult = u32( ${c}( localShape, offset, count, indexOffset, attributesOffset, ${b} ) );
						blasDidHit = rangeResult != ${0}u || blasDidHit;
						if ( rangeResult == ${3}u ) {

							${h}
							${_}
							return true;

						}

					}

				} else {

					// test both children here, pushing the farther one first so the nearer is popped next
					let leftIndex = nodeIndex + 1u;
					let splitAxis = infoX & 0x0000ffffu;
					let rightIndex = nodeIndex + infoY;
					let hitLeft = ${s}( localShape, node.leftBounds, ${b} ) != 0u;
					let hitRight = ${s}( localShape, node.rightBounds, ${b} ) != 0u;

					var c1 = rightIndex;
					var c2 = leftIndex;
					var hit1 = hitRight;
					var hit2 = hitLeft;
					${v}

					if ( hit2 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c2;

					}

					if ( hit1 ) {

						pointer = pointer + 1;
						stack[ pointer ] = c1;

					}

				}

			}

			return didHit;

		}
	`;return x.outputType=i,x.functionName=n,x}var us=J`
	// fn
	fn closestPointToTriangle(
		p: vec3f,
		v0: vec3f,
		v1: vec3f,
		v2: vec3f
	) -> vec3f {

		let v10 = v1 - v0;
		let v21 = v2 - v1;
		let v02 = v0 - v2;
		let p0 = p - v0;
		let p1 = p - v1;
		let p2 = p - v2;

		let nor = cross( v10, v02 );
		let q = cross( nor, p0 );
		let d = 1.0 / dot( nor, nor );
		var u = d * dot( q, v02 );
		var v = d * dot( q, v10 );
		var w = 1.0 - u - v;

		if ( u < 0.0 ) {

			w = clamp( dot( p2, v02 ) / dot( v02, v02 ), 0.0, 1.0 );
			u = 0.0;
			v = 1.0 - w;

		} else if ( v < 0.0 ) {

			u = clamp( dot( p0, v10 ) / dot( v10, v10 ), 0.0, 1.0 );
			v = 0.0;
			w = 1.0 - u;

		} else if ( w < 0.0 ) {

			v = clamp( dot( p1, v21 ) / dot( v21, v21 ), 0.0, 1.0 );
			w = 0.0;
			u = 1.0 - v;

		}

		return vec3f( w, u, v );

	}
`,ds=J`
	// fn
	fn intersectRayTriangle( ray: ${q}, a: vec3f, b: vec3f, c: vec3f, threshold: f32 ) -> ${No} {

		const DET_EPSILON = 1e-15;

		var result: ${No};
		result.didHit = false;

		let edge1 = b - a;
		let edge2 = c - a;
		let n = cross( edge1, edge2 );

		let det = - dot( ray.direction, n );
		if ( abs( det ) < DET_EPSILON ) {

			return result;

		}

		let invdet = 1.0 / det;

		let AO = ray.origin - a;
		let DAO = cross( AO, ray.direction );

		let u = dot( edge2, DAO ) * invdet;
		if ( u < 0.0 || u > 1.0 ) {

			return result;

		}

		let v = - dot( edge1, DAO ) * invdet;
		if ( v < 0.0 || u + v > 1.0 ) {

			return result;

		}

		let t = dot( AO, n ) * invdet;
		let w = 1.0 - u - v;
		if ( t < threshold ) {

			return result;

		}

		result.didHit = true;
		result.barycoord = vec3f( w, u, v );
		result.dist = t;
		result.side = sign( det );
		result.normal = result.side * normalize( n );

		return result;

	}
`,fs=J`
	// fn
	fn ndcToCameraRay( ndc: vec2f, cameraToWorld: mat4x4f, inverseProjection: mat4x4f ) -> ${q} {

		var homogeneous = vec4f();
		var ray: ${q};

		// unproject in camera space: folding the camera translation into the inverse projection
		// loses the direction to float precision once the camera is far from the world origin
		homogeneous = inverseProjection * vec4f( ndc, 0.0, 1.0 );
		let nearPoint = homogeneous.xyz / homogeneous.w;

		// take the direction from the z = 0.5 point rather than the far plane, whose w loses
		// precision for large far / near ratios
		homogeneous = inverseProjection * vec4f( ndc, 0.5, 1.0 );
		let toMidPoint = ( cameraToWorld * vec4f( ( homogeneous.xyz / homogeneous.w ) - nearPoint, 0.0 ) ).xyz;

		homogeneous = inverseProjection * vec4f( ndc, 1.0, 1.0 );
		let toFarPlane = ( cameraToWorld * vec4f( ( homogeneous.xyz / homogeneous.w ) - nearPoint, 0.0 ) ).xyz;

		ray.origin = ( cameraToWorld * vec4f( nearPoint, 1.0 ) ).xyz;
		ray.direction = normalize( toMidPoint );
		ray.maxDist = length( toFarPlane );

		return ray;

	}
`,ps=J`
	fn bvh_rayBoundsDistance( ray: ${q}, bounds: ${Ao} ) -> f32 {

		let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
		let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

		// Avoid 0 * infinity for rays parallel to a slab and on its boundary.
		let parallel = ray.direction == vec3f( 0.0 );
		if ( any( parallel & ( ( ray.origin < boundsMin ) | ( ray.origin > boundsMax ) ) ) ) {

			return - 1.0;

		}

		let invDir = 1.0 / select( ray.direction, vec3f( 1.0 ), parallel );
		let tMinPlane = ( boundsMin - ray.origin ) * invDir;
		let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

		// parallel axes never limit the slab interval
		const FLT_MAX = 3.402823e38;
		let tMinHit = select( min( tMinPlane, tMaxPlane ), vec3f( - FLT_MAX ), parallel );
		let tMaxHit = select( max( tMinPlane, tMaxPlane ), vec3f( FLT_MAX ), parallel );

		let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
		let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

		let dist = max( t0, 0.0 );
		return select( dist, - 1.0, t1 < dist );

	}
`;function ms(e){let{objects:t}=e.storage,{getTriangleIndices:n,getVertexPosition:r}=e.fns,i=Pe(1).toVar(`bvh_rayScalarAnyHit`);return e.getShapecastFn({name:`bvh_RaycastAnyHit`,shapeStruct:q,intersectsBoundsFn:J`
			fn rayIntersectsBoundsAnyHit( ray: ${q}, bounds: ${Ao} ) -> u32 {

				let dist = ${ps}( ray, bounds ) * ${i};
				return u32( dist >= 0.0 && ( ray.maxDist <= 0.0 || dist < ray.maxDist ) );

			}
		`,intersectRangeFn:J`
			fn intersectRangeAnyHit( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32 ) -> u32 {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${n}( ti, indexOffset );
					let a = ${r}( indices.x, attributesOffset );
					let b = ${r}( indices.y, attributesOffset );
					let c = ${r}( indices.z, attributesOffset );

					let triResult = ${ds}( ray, a, b, c, 0.0 );
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist * ${i} < ray.maxDist ) ) {

						return ${3}u;

					}

				}

				return ${0}u;

			}
		`,transformShapeFn:J`
			fn transformRayAnyHit( ray: ptr<function, ${q}>, objectIndex: u32 ) -> bool {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${i} = 1.0 / len;
				return true;

			}
		`,resetShapeFn:J`
			fn resetRayScalarAnyHit( objectIndex: u32 ) -> void {

				${i} = 1.0;

			}
		`})}function hs(e){let{objects:t}=e.storage,{getTriangleIndices:n,getVertexPosition:r}=e.fns,i=Pe(1).toVar(`bvh_rayScalar`);return e.getShapecastFn({name:`bvh_RaycastFirstHit`,shapeStruct:q,resultStruct:No,boundsOrderFn:J`
			fn getBoundsOrder( ray: ${q}, splitAxis: u32, node: ${jo} ) -> bool {

				return ray.direction[ splitAxis ] >= 0.0;

			}
		`,intersectsBoundsFn:J`
			fn rayIntersectsBounds( ray: ${q}, bounds: ${Ao}, result: ptr<function, ${No}> ) -> u32 {

				let dist = ${ps}( ray, bounds ) * ${i};
				if ( dist < 0.0 ) {

					return 0u;

				} else if ( ray.maxDist > 0.0 && dist >= ray.maxDist ) {

					return 0u;

				} else if ( result.didHit && dist >= result.dist ) {

					return 0u;

				} else {

					return 1u;

				}

			}

		`,intersectRangeFn:J`
			fn intersectRange( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${No}> ) -> bool {

				var didHit = false;
				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${n}( ti, indexOffset );
					let a = ${r}( indices.x, attributesOffset );
					let b = ${r}( indices.y, attributesOffset );
					let c = ${r}( indices.z, attributesOffset );

					var triResult = ${ds}( ray, a, b, c, 0.0 );
					triResult.dist *= ${i};
					if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

						result.didHit = true;
						result.dist = triResult.dist;
						result.normal = triResult.normal;
						result.side = triResult.side;
						result.barycoord = triResult.barycoord;
						result.indices = vec4u( indices, ti );

						didHit = true;

					}

				}

				return didHit;

			}
		`,transformShapeFn:J`
			fn transformRay( ray: ptr<function, ${q}>, objectIndex: u32 ) -> bool {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
				ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

				let len = length( ray.direction );
				ray.direction /= len;
				${i} = 1.0 / len;
				return true;

			}
		`,transformResultFn:J`
			fn transformResult( hit: ptr<function, ${No}>, objectIndex: u32 ) -> void {

				let toLocal = ${t}[ objectIndex ].inverseMatrixWorld;
				hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
				hit.objectIndex = objectIndex;

			}
		`,resetShapeFn:J`
			fn resetRayScalar( objectIndex: u32 ) -> void {

				${i} = 1.0;

			}
		`})}function gs(e){let{fns:t,structs:n}=e,r=n.attributes.membersLayout.map(({name:e})=>`result.${e} = a0.${e} * barycoord.x + a1.${e} * barycoord.y + a2.${e} * barycoord.z;`).join(`
`);return J`
		// fn
		fn bvh_sampleTrianglePoint( barycoord: vec3f, indices: vec3u, attributesOffset: u32 ) -> ${n.attributes} {

			var result: ${n.attributes};
			var a0 = ${t.getVertex}( indices.x, attributesOffset );
			var a1 = ${t.getVertex}( indices.y, attributesOffset );
			var a2 = ${t.getVertex}( indices.z, attributesOffset );
			${r}
			return result;

		}
	`}function _s(e){let{storage:t}=e;return J`
		// fn
		fn bvh_getTriangleIndices( triIndex: u32, indexOffset: u32 ) -> vec3u {

			let base = indexOffset + triIndex * 3u;
			return vec3u(
				${t.geometry}[ base ],
				${t.geometry}[ base + 1u ],
				${t.geometry}[ base + 2u ],
			);

		}
	`}function vs(e,t){let{storage:n,structs:r}=e,i=t.members.map(({name:e,type:t,offset:n,size:r})=>{let i=n,a=n+1,o=n+2,s=n+3;return t===`oct16`?`
					{
						let word = ( *attributes )[ base + ${i}u ];
						let u = unpack2x16snorm( word ).x;
						let v = max( f32( bitcast<i32>( word << 1u ) >> 17u ) / 16383.0, - 1.0 );
						var n = vec3f( u, v, 1.0 - abs( u ) - abs( v ) );
						let t = max( - n.z, 0.0 );
						n.x += select( t, - t, n.x >= 0.0 );
						n.y += select( t, - t, n.y >= 0.0 );
						result.${e} = vec4f( normalize( n ), select( 1.0, - 1.0, ( word & 0x80000000u ) != 0u ) );
					}
				`:t===`2x16float`?`
					result.${e} = unpack2x16float( ( *attributes )[ base + ${i}u ] );
				`:t===`4x16float`?`
					result.${e} = vec4f(
						unpack2x16float( ( *attributes )[ base + ${i}u ] ),
						unpack2x16float( ( *attributes )[ base + ${a}u ] ),
					);
				`:r===1?`
					result.${e} = bitcast<f32>( ( *attributes )[ base + ${i}u ] );
				`:r===2?`
					result.${e} = bitcast<vec2f>( vec2u(
						( *attributes )[ base + ${i}u ],
						( *attributes )[ base + ${a}u ],
					) );
				`:r===3?`
					result.${e} = bitcast<vec3f>( vec3u(
						( *attributes )[ base + ${i}u ],
						( *attributes )[ base + ${a}u ],
						( *attributes )[ base + ${o}u ],
					) );
				`:`
					result.${e} = bitcast<vec4f>( vec4u(
						( *attributes )[ base + ${i}u ],
						( *attributes )[ base + ${a}u ],
						( *attributes )[ base + ${o}u ],
						( *attributes )[ base + ${s}u ],
					) );
				`}).join(`
`);return J`
		// fn
		fn bvh_getVertex( index: u32, attributesOffset: u32 ) -> ${r.attributes} {

			let attributes = &${n.geometry};
			let base = attributesOffset + index * ${t.stride}u;

			var result: ${r.attributes};
			${i}
			return result;

		}
	`}function ys(e,t){let{storage:n}=e,{offset:r}=t.members.find(e=>e.name===`position`);return J`
		// fn
		fn bvh_getVertexPosition( index: u32, attributesOffset: u32 ) -> vec3f {

			let base = attributesOffset + index * ${t.stride}u;
			return bitcast<vec3f>( vec3u(
				${n.geometry}[ base + ${r}u ],
				${n.geometry}[ base + ${r+1}u ],
				${n.geometry}[ base + ${r+2}u ],
			) );

		}
	`}function bs(e){let{objects:t}=e.storage,{getTriangleIndices:n,getVertexPosition:r}=e.fns,i=Le().toVar(`bvh_toWorldMat`);return e.getShapecastFn({name:`bvh_ClosestPointToPoint`,shapeStruct:`vec3f`,resultStruct:Po,boundsOrderFn:J`
			fn cppBoundsOrder( shape: vec3f, splitAxis: u32, node: ${jo} ) -> bool {

				let toWorld = ${i};
				let absX = abs( toWorld[ 0 ].xyz );
				let absY = abs( toWorld[ 1 ].xyz );
				let absZ = abs( toWorld[ 2 ].xyz );

				// squared distance from the point to each child's bounds in world space
				let lMin = vec3f( node.leftBounds.min[ 0 ], node.leftBounds.min[ 1 ], node.leftBounds.min[ 2 ] );
				let lMax = vec3f( node.leftBounds.max[ 0 ], node.leftBounds.max[ 1 ], node.leftBounds.max[ 2 ] );
				let lHalf = ( lMax - lMin ) * 0.5;
				let lCenter = ( toWorld * vec4f( ( lMin + lMax ) * 0.5, 1.0 ) ).xyz;
				let lExtent = absX * lHalf.x + absY * lHalf.y + absZ * lHalf.z;
				let lDelta = shape - clamp( shape, lCenter - lExtent, lCenter + lExtent );

				let rMin = vec3f( node.rightBounds.min[ 0 ], node.rightBounds.min[ 1 ], node.rightBounds.min[ 2 ] );
				let rMax = vec3f( node.rightBounds.max[ 0 ], node.rightBounds.max[ 1 ], node.rightBounds.max[ 2 ] );
				let rHalf = ( rMax - rMin ) * 0.5;
				let rCenter = ( toWorld * vec4f( ( rMin + rMax ) * 0.5, 1.0 ) ).xyz;
				let rExtent = absX * rHalf.x + absY * rHalf.y + absZ * rHalf.z;
				let rDelta = shape - clamp( shape, rCenter - rExtent, rCenter + rExtent );

				// the nearer child is traversed first
				return dot( lDelta, lDelta ) <= dot( rDelta, rDelta );

			}
		`,intersectsBoundsFn:J`
			fn cppIntersectsBounds( shape: vec3f, bounds: ${Ao}, result: ptr<function, ${Po}> ) -> u32 {

				// return 1u;
				// we need to check this no matter what if the result has not been found yet
				if ( ! result.found ) {

					return 1u;

				}

				let toWorld = ${i};

				// transform to world space
				let bMin = vec3f( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
				let bMax = vec3f( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );
				let center = ( bMin + bMax ) * 0.5;
				let halfExtent = ( bMax - bMin ) * 0.5;
				let worldCenter = ( toWorld * vec4f( center, 1.0 ) ).xyz;
				let worldHalfExtent =
					abs( toWorld[ 0 ].xyz ) * halfExtent.x +
				    abs( toWorld[ 1 ].xyz ) * halfExtent.y +
				    abs( toWorld[ 2 ].xyz ) * halfExtent.z;
				let worldMin = worldCenter - worldHalfExtent;
				let worldMax = worldCenter + worldHalfExtent;

				// intersect if the distance to the bounds is not bigger than the already found
				let d = shape - clamp( shape, worldMin, worldMax );
				return select( 0u, 1u, dot( d, d ) < result.distanceSq );

			}
		`,intersectRangeFn:J`
			fn cppIntersectsRange( shape: vec3f, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${Po}> ) -> bool {

				var didHit = false;
				let toWorld = ${i};

				for ( var i = offset; i < offset + count; i ++ ) {

					// transform the triangle to world space
					let indices = ${n}( i, indexOffset );
					let a = ( toWorld * vec4f( ${r}( indices.x, attributesOffset ), 1.0 ) ).xyz;
					let b = ( toWorld * vec4f( ${r}( indices.y, attributesOffset ), 1.0 ) ).xyz;
					let c = ( toWorld * vec4f( ${r}( indices.z, attributesOffset ), 1.0 ) ).xyz;

					let barycoord = ${us}( shape, a, b, c );
					let closestPoint = barycoord.x * a + barycoord.y * b + barycoord.z * c;
					let delta = shape - closestPoint;
					let distSq = dot( delta, delta );

					// copy the content over
					if ( ! result.found || distSq < result.distanceSq ) {

						let normal = normalize( cross( a - b, b - c ) );

						result.closestPoint = closestPoint;
						result.barycoord = barycoord;
						result.distanceSq = distSq;
						result.faceNormal = normal;
						result.side = sign( dot( normal, delta ) );
						result.faceIndices = vec4u( indices, i );
						result.found = true;
						didHit = true;

					}

				}

				return didHit;

			}
		`,resetShapeFn:J`
				fn cppResetShape( objectIndex: u32 ) -> void {

					// node bounds are transformed by "toWorld" during the bounds tests. Only the
					// object-local BLAS bounds need the object's world matrix - the top-level bounds
					// are already in world space - so restore identity before top-level traversal resumes.
					${i} = mat4x4f(
						1.0, 0.0, 0.0, 0.0,
						0.0, 1.0, 0.0, 0.0,
						0.0, 0.0, 1.0, 0.0,
						0.0, 0.0, 0.0, 1.0
					);

				}
			`,transformShapeFn:J`
			fn cppTransformShape( shape: ptr<function, vec3f>, objectIndex: u32 ) -> bool {

				${i} = ${t}[ objectIndex ].matrixWorld;
				return true;

			}
		`,transformResultFn:J`
			fn cppTransformResult( result: ptr<function, ${Po}>, objectIndex: u32 ) -> void {

				result.objectIndex = objectIndex;

			}
		`})}var xs=24,Ss=(1<<xs)-1,Cs=7,ws=127,Ts=new A,Es=new O,Ds=new A,Os=class extends ui{constructor(e,t){super(),t={getBVH:(e,t)=>{throw Error(`ClusteredBVH: getBVH callback must be provided `)},shouldCluster:e=>e.isSkinnedMesh||e.isInstancedMesh||e.isBatchedMesh,primitiveLimit:64,matrixWorld:Array.isArray(e)?new A:e.matrixWorld,includeInstances:!0,_strictLeafSize:1,...t};let n=Array.from(As(e)),r=Math.ceil(Math.log2(n.length)),i=(1<<r)-1;this.objects=n,this.getBVH=t.getBVH,this.shouldCluster=t.shouldCluster,this.includeInstances=t.includeInstances,this.primitiveLimit=t.primitiveLimit,this.matrixWorld=t.matrixWorld,this.bvhMap=new WeakMap,this.idBits=r,this.idMask=i,this.primitiveBufferStride=2,this.init(t)}init(e){let t=0,{objects:n,bvhMap:r,matrixWorld:i,includeInstances:a}=this;Ts.copy(i).invert(),n.forEach(e=>{let n=[],i=r=>{let i=this.getBVH(e,r);n[r]=i,i&&(t+=this.shouldCluster(e)?i._roots.length:this._countRelevantLeafNodes(i))};a?ao(e,i):i(0),r.set(e,n)}),this.primitiveBuffer=new Uint32Array(t*2),this._fillPrimitiveBuffer(this.primitiveBuffer),super.init(e)}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length/this.primitiveBufferStride}]}refit(...e){Ts.copy(this.matrixWorld).invert(),super.refit(...e)}writePrimitiveBounds(e,t,n){let{primitiveBuffer:r,bvhMap:i,objects:a}=this,o=r[2*e+0],s=r[2*e+1],c=a[this.getObjectId(o)],l=this.getInstanceId(o),u=i.get(c)[l],d=this.getBVHRootIndex(s),f=this.getBVHNodeIndex(s);c.isInstancedMesh||c.isBatchedMesh?(c.getMatrixAt(l,Ds),Ds.premultiply(c.matrixWorld)):Ds.copy(c.matrixWorld),Ds.premultiply(Ts),z(f,new Float32Array(u._roots[d]),Es),Es.applyMatrix4(Ds);let{min:p,max:m}=Es;t[n+0]=p.x,t[n+1]=p.y,t[n+2]=p.z,t[n+3]=m.x,t[n+4]=m.y,t[n+5]=m.z}getInstanceId(e){let{idMask:t,idBits:n}=this;return(e&~t)>>>n}getObjectId(e){let{idMask:t}=this;return e&t}getBVHRootIndex(e){return e>>>xs}getBVHNodeIndex(e){return(e&Ss)*8}_fillPrimitiveBuffer(e){let{objects:t,bvhMap:n,idBits:r,primitiveLimit:i}=this,a=0,o=(t,n,i,o)=>{if(o>Ss)throw Error(`ClusteredBVH: cluster node index ${o} exceeds the ${xs}-bit packing limit and cannot be represented.`);if(i>ws)throw Error(`ClusteredBVH: bvh root index ${i} exceeds the ${Cs}-bit packing limit and cannot be represented.`);e[2*a+0]=t<<r|n,e[2*a+1]=i<<xs|o&Ss,a++};t.forEach((e,t)=>{n.get(e).forEach((n,r)=>{if(n){if(this.shouldCluster(e))for(let e=0,i=n._roots.length;e<i;e++)o(r,t,e,0);else ks(n,i,(e,n)=>{o(r,t,e,n/8)})}})})}_countRelevantLeafNodes(e){let{primitiveLimit:t}=this,n=0;return ks(e,t,(e,r,i,a)=>{n++,a&&i>=t&&console.warn(`ClusteredBVH: a leaf node with ${i} primitives exceeds the cluster primitive limit of ${t} and cannot be subdivided further.`)}),n}};function ks(e,t,n){let r=e._roots.length;for(let i=0;i<r;i++)oi.setBVH(e,i),oi.traverseBuffer((e,r,a)=>{let o=oi.getRangeStart(a),s=oi.getRangeEnd(a)-o;return s<t||r?(n(i,a,s,r),!0):!1});oi.reset()}function As(e,t=new Set){return Array.isArray(e)?e.forEach(e=>As(e,t)):e.traverse(e=>{e.isMesh&&t.add(e)}),t}var js=new A,Ms=new A,Ns={start:0,count:0,vertexStart:0,vertexCount:0};function Ps(e){let t=e;for(;t;){if(t.visible===!1)return!1;t=t.parent}return!0}function Fs(e){return e._roots.reduce((e,t)=>e+t.byteLength/32,0)}function Is(e,t){return`${e}_${t}`}function Ls(e){if(e.isObject3D)return e;if(e.isBufferGeometry)return new D(e);if(e instanceof Ci){let t=new D(e.geometry);return t.boundsTree=e,t}throw Error(`BVHComputeData: Objects must be Object3D, BufferGeometry, or GeometryBVH instances.`)}var Rs=class{constructor(e,t={}){let{attributes:n={position:`vec4f`},autogenerateBvh:r=!0}=t;Array.isArray(e)||(e=[e]),e=e.map(Ls),this._bvhCache=new Map,this.autogenerateBvh=r,this.attributes=n,this.objects=e,this.bvh=null,this.attributeLayout=null,this.storage=new zs,this.structs=new zs({objectRecord:Mo}),this.fns=new zs({sampleTrianglePoint:null,getTriangleIndices:null,getVertex:null,getVertexPosition:null},Oo),this._packedObjects=[],this._updateId=0,this.fns.getTriangleIndices=_s(this),this.fns.raycastFirstHit=hs(this),this.fns.raycastAnyHit=ms(this),this.fns.closestPointToPoint=bs(this)}getRootObject(){let{objects:e}=this;if(e.isObject3D)return e;Array.isArray(e)||(e=[e]),e=e.map(Ls);let t=new d;return t.children=e,t}getShapecastFn(e){return ls(this,e)}async update(){let e=++this._updateId,t=[];if(this.getRootObject().traverse(e=>{e.isMesh&&ao(e,n=>{t.push(this.getBVH(e,n,Ns))})}),await Promise.all(t),e!==this._updateId)return;let n=this.getRootObject(),r=0;n.traverse(e=>{e.isMesh&&r++}),this.bvh=new Os(n,{strategy:2,getBVH:(e,t)=>this._getBVHSync(e,t,Ns),primitiveLimit:r<3?1/0:64}),this.dispose();let{attributes:i,structs:a,bvh:o}=this,s=[],c=[],l=new Map,u=Fs(o)*64,d=0,f=0,p=[],m=0,h=this._getTransformMap(o),{primitiveBuffer:g,primitiveBufferStride:_}=o;for(let e=0,t=g.length;e<t;e+=_){let t=g[e],n=g[e+1],r=o.objects[o.getObjectId(t)],i=o.getInstanceId(t),a={start:0,count:0,vertexStart:0,vertexCount:0},_=this._getBVHSync(r,i,a);if(!_)throw Error(`BVHComputeData: BVH not found.`);let v=s.find(e=>e.bvh===_);v||(v={index:s.length,bvh:_,range:a,indexOffset:0,attributesOffset:0},d+=v.range.count,f+=v.range.vertexCount,s.push(v));let y=o.getBVHRootIndex(n),b=o.getBVHNodeIndex(n)/8,x=`${v.index}_${y}_${b}`,S=l.get(x);if(S===void 0){let e=Ho(_._roots[y],b);S={data:v,root:y,node:b,size:e,base:0},l.set(x,S),c.push(S),u+=e*64,m=Math.max(m,Go(_._roots[y],b))}p.push({objectIndex:h.get(Is(t,y)).objectIndex,subtree:S})}if(Go(o._roots[0])+m-1>cs.value)throw Error(`BVHComputeData: BVH depth overruns the compute stack depth.`);let v=Math.max(h.size,2),y=Yo(i);this.attributeLayout=y;let b=new N(Object.fromEntries(y.members.map(e=>[e.name,e.structType])),`bvh_GeometryStruct`),x=f*y.stride,S=new Uint32Array(Math.max(d+x,2)),C=new ArrayBuffer(u),w=0;s.forEach(e=>{let{bvh:t,range:n}=e,r=n.vertexCount*y.stride;e.indexOffset=w,e.attributesOffset=w+n.count;let i=new Float32Array(S.buffer,e.attributesOffset*4,r);qo(t,n,0,e.indexOffset,S),Xo(t,n,0,i,y,this),w+=n.count+r});let T=Fs(o);c.forEach(e=>{let{bvh:t,range:n}=e.data,r=t.indirect?0:-n.start/3;e.base=T,Ko(t._roots[e.root],e.node,e.size,r,T,C),T+=e.size}),p.forEach(e=>e.nodeOffset=e.subtree.base),Vo(o,p,0,C);let ee=new ArrayBuffer(a.objectRecord.getLength()*v*4),E=j(new I(new Uint32Array(C),1),jo).toReadOnly().setName(`bvh_nodes`),D=new I(new Uint32Array(ee),1),te=j(D,a.objectRecord).toReadOnly().setName(`bvh_objects`),ne=j(new I(S,1),`uint`).toReadOnly().setName(`bvh_geometry`);this.storage.objects=te,this.storage.nodes=E,this.storage.geometry=ne,this.structs.attributes=b;let re=[];h.forEach(({object:e,instanceId:t,group:n,objectIndex:r})=>{re[r]={object:e,instanceId:t,group:n,data:null,primitiveRange:null}}),p.forEach(e=>{re[e.objectIndex].data=e.subtree.data}),this._packedObjects=re,Ms.copy(o.matrixWorld).invert(),h.forEach(e=>{this.writeObjectRecord(e,Ms,e.objectIndex,ee)}),this.fns.getVertex=vs(this,y),this.fns.getVertexPosition=ys(this,y),this.fns.sampleTrianglePoint=gs(this),this._bvhCache.clear()}updateTransforms(){let{bvh:e,storage:t}=this;e.refit();let n=t.nodes.proxyNode.value;Vo(e,null,0,n.array.buffer),n.needsUpdate=!0;let r=t.objects.proxyNode.value,i=r.array.buffer;Ms.copy(e.matrixWorld).invert(),this._getTransformMap(e).forEach(e=>{this.writeObjectRecord(e,Ms,e.objectIndex,i)}),r.needsUpdate=!0}writeObjectRecord(e,t,n,r){let{structs:i}=this,a=new Float32Array(r),o=new Uint32Array(r),{object:s,instanceId:c}=e;s.isInstancedMesh||s.isBatchedMesh?(s.getMatrixAt(c,js),js.premultiply(s.matrixWorld)):js.copy(s.matrixWorld),js.premultiply(t),js.toArray(a,n*i.objectRecord.getLength()),js.invert(),js.toArray(a,n*i.objectRecord.getLength()+16);let l=Ps(s);s.isBatchedMesh&&(l&&=s.getVisibleAt(c)),o[n*i.objectRecord.getLength()+32]=+!!l;let{indexOffset:u,attributesOffset:d}=this._packedObjects[n].data;o[n*i.objectRecord.getLength()+33]=u,o[n*i.objectRecord.getLength()+34]=d}getBVH(e,t,n){let{autogenerateBvh:r,_bvhCache:i}=this,a=null;if(e.boundsTree||e.isSkinnedMesh){let t=e.geometry;if(n.start=0,n.count=t.index?t.index.count:t.attributes.position.count,n.vertexStart=0,n.vertexCount=t.attributes.position.count,a=e.boundsTree||null,a===null&&r){let t=e.uuid;a=i.get(t)||new Co(e,{strategy:2}),i.set(t,a)}}else if(e.isBatchedMesh){let o=e.getGeometryIdAt(t),s=e.getGeometryRangeAt(o);if(Object.assign(n,s),a=e.boundsTrees?.[o]||null,a===null&&r){let t=`batched_${e.geometry.uuid}_${s.start}_${s.count}`;a=i.get(t)||new io(e.geometry,{strategy:2,range:{...n}}),i.set(t,a)}}else{let t=e.geometry;if(n.start=0,n.count=t.index?t.index.count:t.attributes.position.count,n.vertexStart=0,n.vertexCount=t.attributes.position.count,a=e.geometry.boundsTree||null,a===null&&r){let e=t.uuid;a=i.get(e)||new io(t,{strategy:2}),i.set(e,a)}}return a}getObjectInfo(e,t=0,n=0){let r=this._packedObjects.findIndex(r=>r.object===e&&r.instanceId===t&&r.group===n);return r===-1?null:this._getObjectInfoAt(r)}getAllObjectInfo(){return this._packedObjects.map((e,t)=>this._getObjectInfoAt(t))}_getObjectInfoAt(e){let t=this._packedObjects[e],{object:n,instanceId:r,group:i}=t,{bvh:a,range:o,indexOffset:s,attributesOffset:c}=t.data;t.primitiveRange===null&&(t.primitiveRange=Uo(a._roots[i]));let l=a.indirect?0:-o.start/3;return{object:n,instanceId:r,group:i,objectIndex:e,indexOffset:s,attributesOffset:c,primitiveOffset:t.primitiveRange.offset+l,primitiveCount:t.primitiveRange.count}}getDefaultAttributeValue(e,t){switch(e){case`position`:case`color`:t.set(1,1,1,1);break;default:t.set(0,0,0,0)}return t}dispose(){this._updateId++;let{storage:e}=this;for(let t in e)e[t].value?.dispose()}_getBVHSync(e,t,n){let r=this.getBVH(e,t,n);if(r instanceof Promise)throw Error(`BVHComputeData: "getBVH" returned a promise after it was awaited.`);return r}_getTransformMap(e){let{primitiveBuffer:t,primitiveBufferStride:n}=e,r=new Map;for(let i=0,a=t.length;i<a;i+=n){let n=t[i],a=e.getBVHRootIndex(t[i+1]),o=Is(n,a);if(r.has(o))continue;let s=r.size,c=e.objects[e.getObjectId(n)],l=e.getInstanceId(n);r.set(o,{object:c,instanceId:l,compositeId:n,group:a,objectIndex:s})}return r}},zs=class{constructor(e={},t=Do){let n={};return new Proxy({...e},{get(e,r){return n[r]||(n[r]=t(r,e)),n[r]},set(e,t,n){return e[t]=n,!0}})}},Bs=new n(-1,1,1,-1,0,1),Vs=new class extends k{constructor(){super(),this.setAttribute(`position`,new v([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new v([0,2,0,0,2,0],2))}},Hs=class{constructor(e){this._mesh=new D(Vs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},X=_n(`

	const PI: f32 = 3.141592653589793;
	const EPSILON: f32 = 1e-5;
	const ONE_MINUS_EPSILON: f32 = 0.99999994; // the largest f32 below 1
	const MIN_ROUGHNESS: f32 = 1e-3;
	const MIN_INCIDENT_COS: f32 = 1e-3;

`),Us=new N({color:`vec3f`,isTransmissive:`bool`,direction:`vec3f`,pdf:`float`},`ScatterRecord`),Ws=new N({extinction:`vec3f`,fogVolume:`bool`,multiscatterColor:`vec3f`,scatterStrength:`float`,scatterAnisotropy:`float`,volume:`bool`},`MaterialMedium`),Gs=new N({reflectance:`vec3f`,transmittance:`vec3f`,reflectProbability:`float`},`TransmissionFresnel`),Ks=new N({color:`vec3`,map:`int`,metalness:`float`,metalnessMap:`int`,roughness:`float`,roughnessMap:`int`,ior:`float`,transmission:`float`,transmissionMap:`int`,emissiveIntensity:`float`,emissive:`vec3`,emissiveMap:`int`,normalMap:`int`,normalScale:`vec2`,clearcoat:`float`,clearcoatMap:`int`,clearcoatNormalMap:`int`,clearcoatNormalScale:`vec2`,clearcoatRoughness:`float`,clearcoatRoughnessMap:`int`,iridescenceMap:`int`,iridescenceThicknessMap:`int`,iridescence:`float`,iridescenceIor:`float`,iridescenceThicknessMinimum:`float`,iridescenceThicknessMaximum:`float`,diffuseRoughness:`float`,dispersion:`float`,specularColor:`vec3`,specularColorMap:`int`,specularIntensity:`float`,specularIntensityMap:`int`,thinWall:`int`,attenuationColor:`vec3`,attenuationDistance:`float`,alphaMap:`int`,opacity:`float`,alphaTest:`float`,side:`float`,matte:`int`,sheen:`float`,sheenColor:`vec3`,sheenColorMap:`int`,sheenRoughness:`float`,sheenRoughnessMap:`int`,vertexColors:`int`,flatShading:`int`,transparent:`int`,fogVolume:`int`,anisotropy:`float`,anisotropyRotation:`float`,anisotropyMap:`int`,bumpMap:`int`,bumpScale:`float`,mapTransform:`mat3`,metalnessMapTransform:`mat3`,roughnessMapTransform:`mat3`,transmissionMapTransform:`mat3`,emissiveMapTransform:`mat3`,normalMapTransform:`mat3`,clearcoatMapTransform:`mat3`,clearcoatNormalMapTransform:`mat3`,clearcoatRoughnessMapTransform:`mat3`,sheenColorMapTransform:`mat3`,sheenRoughnessMapTransform:`mat3`,iridescenceMapTransform:`mat3`,iridescenceThicknessMapTransform:`mat3`,specularColorMapTransform:`mat3`,specularIntensityMapTransform:`mat3`,alphaMapTransform:`mat3`,anisotropyMapTransform:`mat3`,bumpMapTransform:`mat3`,multiscatterColor:`vec3`,scatterStrength:`float`,scatterAnisotropy:`float`,graphIndex:`int`},`Material`),qs=new N({barycoord:`vec3f`,objectIndex:`int`,normal:`vec3f`,side:`float`,indices:`vec3u`,dist:`float`,bounce:`uint`},`HitRecord`),Js=new N({volumeParticle:`bool`,faceNormal:`vec3f`,frontFace:`bool`,normal:`vec3f`,normalBasis:`mat3x3f`,normalInvBasis:`mat3x3f`,eta:`f32`,f0:`f32`,roughness:`f32`,diffuseRoughness:`f32`,metalness:`f32`,anisotropy:`f32`,anisotropyVector:`vec2f`,color:`vec3f`,emission:`vec3f`,opacity:`f32`,matte:`bool`,ior:`f32`,transmission:`f32`,thinWall:`bool`,dispersion:`f32`,clearcoatNormal:`vec3f`,clearcoatBasis:`mat3x3f`,clearcoatInvBasis:`mat3x3f`,clearcoat:`f32`,clearcoatRoughness:`f32`,sheen:`f32`,sheenColor:`vec3f`,sheenRoughness:`f32`,iridescence:`f32`,iridescenceIor:`f32`,iridescenceThickness:`f32`,specularColor:`vec3f`,specularIntensity:`f32`},`SurfaceRecord`),Ys=new N({color:`vec3f`,direction:`vec3f`,pdf:`float`},`EnvironmentSample`),Xs=new N({position:`vec3f`,lightType:`int`,color:`vec3f`,intensity:`float`,u:`vec3f`,visibleToCameraRays:`int`,v:`vec3f`,area:`float`,radius:`float`,decay:`float`,distance:`float`,coneCos:`float`,penumbraCos:`float`,iesProfile:`int`},`Light`),Zs=new N({dist:`float`,direction:`vec3f`,pdf:`float`,emission:`vec3f`,lightType:`int`},`LightRecord`),Qs=new N({boundsMin:`vec3f`,power:`float`,boundsMax:`vec3f`,isLeaf:`bool`,firstChildIndex:`uint`,secondChildIndex:`uint`,emissiveTriangleIndex:`uint`},`LightTreeNode`),$s=new N({objectIndex:`uint`,triangleIndex:`uint`,leafNodeIndex:`uint`,area:`float`},`EmissiveTriangle`),ec=new N({diffuse:`float`,specular:`float`,transmission:`float`,clearcoat:`float`},`LobeWeights`),tc=new N({V:`vec3f`,L:`vec3f`,H:`vec3f`,VdotH:`float`},`BxDFContext`),nc=J`

	fn isAuxSurface( surface: SurfaceRecord, scatterRec: ${Us} ) -> bool {

		let isMirror = surface.roughness <= ${.02} && surface.metalness >= ${.98};
		return ! scatterRec.isTransmissive && ! isMirror;

	}

`,rc=J`

	fn unpackAuxAlbedo( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.x ), unpack2x16float( packed.y ).x );

	}

`,ic=J`

	fn unpackAuxNormal( packed: vec3u ) -> vec3f {

		return vec3f( unpack2x16float( packed.z ), unpack2x16float( packed.y ).y );

	}

`,ac=J`

	fn blendAux( packed: vec3u, albedo: vec3f, normal: vec3f, weight: f32 ) -> vec3u {

		let meanAlbedo = mix( ${rc}( packed ), albedo, weight );
		let meanNormal = mix( ${ic}( packed ), normal * 0.5 + 0.5, weight );
		return vec3u(
			pack2x16float( meanAlbedo.rg ),
			pack2x16float( vec2f( meanAlbedo.b, meanNormal.z ) ),
			pack2x16float( meanNormal.xy ),
		);

	}

`;function oc(e=``){let t=new ft(1,1,4);return t.format=ee,t.type=T,t.colorSpace=le.workingColorSpace,t.name=e,t.generateMipmaps=!1,t}function sc(e=``){let t=new Re(1,1);return t.format=Ee,t.type=we,t.name=e,t.generateMipmaps=!1,t}function cc(e=``){let t=new ft(1,1,3);return t.format=Ee,t.type=we,t.name=e,t.generateMipmaps=!1,t}var lc=M(`
	fn loadOutput( outputTarget: texture_storage_2d_array<r32float, read_write>, pixel: vec2u ) -> vec4f {

		return vec4f(
			textureLoad( outputTarget, pixel, 0 ).r,
			textureLoad( outputTarget, pixel, 1 ).r,
			textureLoad( outputTarget, pixel, 2 ).r,
			textureLoad( outputTarget, pixel, 3 ).r,
		);

	}
`),uc=M(`
	fn storeOutput( outputTarget: texture_storage_2d_array<r32float, read_write>, pixel: vec2u, color: vec4f ) -> void {

		textureStore( outputTarget, pixel, 0, vec4f( color.r ) );
		textureStore( outputTarget, pixel, 1, vec4f( color.g ) );
		textureStore( outputTarget, pixel, 2, vec4f( color.b ) );
		textureStore( outputTarget, pixel, 3, vec4f( color.a ) );

	}
`),dc=M(`
	fn loadTexel( tex: texture_2d<f32>, pixel: vec2u ) -> vec4f {

		return textureLoad( tex, pixel, 0 );

	}
`);function fc(e,t,n){return J`
		fn ${e}( tex: ${t}, coord: vec2f, nearest: u32 ) -> vec4f {

			// Manual bilinear filtering using textureLoad to support filterable float32 textures
			// on all devices
			let size = vec2f( textureDimensions( tex ) );

			// the path tracer stores its color rows top down
			let texelCoord = vec2f( coord.x, 1.0 - coord.y ) * size;
			if ( nearest != 0u ) {

				return ${n}( tex, vec2u( clamp( vec2i( floor( texelCoord ) ), vec2i( 0 ), vec2i( size ) - 1 ) ) );

			}

			let pxCoord = texelCoord - 0.5;
			let px = vec2i( floor( pxCoord ) );
			let fr = fract( pxCoord );

			// get the four sibling samples
			let s00 = ${n}( tex, vec2u( clamp( px,                 vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s10 = ${n}( tex, vec2u( clamp( px + vec2i( 1, 0 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s01 = ${n}( tex, vec2u( clamp( px + vec2i( 0, 1 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );
			let s11 = ${n}( tex, vec2u( clamp( px + vec2i( 1, 1 ), vec2i( 0 ), vec2i( size ) - 1 ) ) );

			// interpolate on the x axis
			let y0 = mix( s00, s10, fr.x );
			let y1 = mix( s01, s11, fr.x );

			// then y
			return mix( y0, y1, fr.y );

		}
	`}var pc=fc(`sampleArrayTexel`,`texture_storage_2d_array<r32float, read_write>`,lc),mc=fc(`sampleTexel`,`texture_2d<f32>`,dc),hc=M(`
	fn clampColor( color: vec4f, maxValue: f32, clampNegative: u32 ) -> vec4f {

		var result = color;
		if ( maxValue > 0.0 ) {

			result = min( result, vec4f( maxValue ) );

		}

		if ( clampNegative != 0u ) {

			result = max( result, vec4f( 0.0 ) );

		}

		return result;

	}
`),gc=class extends Ae{get texture(){return this._texNode.value}set texture(e){!!e.isArrayTexture!=!!this.texture.isArrayTexture&&(this.needsUpdate=!0),this._texNode.value=e,this._outputTexNode.value=e}get fromTexture(){return this._fromTexNode.value}set fromTexture(e){this._fromTexNode.value=e}get toneMapping(){return this._toneMapping.toneMapping}set toneMapping(e){this._toneMapping.setToneMapping(e)}get transition(){return this._transitionUniform.value}set transition(e){this._transitionUniform.value=e}get nearest(){return this._nearestUniform.value===1}set nearest(e){this._nearestUniform.value=+!!e}get showPreview(){return this._showPreviewUniform.value===1}set showPreview(e){this._showPreviewUniform.value=+!!e}get blending(){return this._blending}set blending(e){this._blending!==e&&(this._blending=e,this.needsUpdate=!0)}get maxValue(){return this._maxValueUniform.value}set maxValue(e){this._maxValueUniform.value=e}get clampNegative(){return this._clampNegativeUniform.value===1}set clampNegative(e){this._clampNegativeUniform.value=+!!e}get exposure(){return this._toneMapping.exposureNode.value}set exposure(e){this._toneMapping.exposureNode.value=e}customProgramCacheKey(){return super.customProgramCacheKey()+(this.texture.isArrayTexture?`-output`:`-rgba`)}constructor(e){super();let t=oc(),n=Et(t);this._texNode=n;let r=Xt(t).toReadWrite();this._outputTexNode=r;let i=Xt(oc()).toReadWrite();this._fromTexNode=i;let a=It(Rt()),o=F(1);this._transitionUniform=o;let s=F(0,`uint`);this._nearestUniform=s;let c=F(0,`uint`);this._showPreviewUniform=c;let l=F(0);this._maxValueUniform=l;let u=F(0,`uint`);this._clampNegativeUniform=u;let d=mt(()=>this.texture.isArrayTexture?pc(r,a,s):mc(n,a,s)),f=J`
			fn fade( color: vec4f, uv: vec2f ) -> vec4f {

				if ( ${c} == 0u ) {

					return color;

				}

				let preview = ${pc}( ${i}, uv, ${s} );
				let colorAlpha = color.a * ${o};
				return vec4f( mix( preview.rgb, color.rgb, colorAlpha ), mix( preview.a, 1.0, colorAlpha ) );

			}
		`,p=kt(0,1,f(d(),a));this._toneMapping=p,this.transparent=!0,this.colorNode=hc(dn(p.rgb,p.a),l,u),this.outputNode=dn(this.colorNode.rgb,this.colorNode.a.mul(He)),this.setValues(e)}},_c=J`
	fn debugHeatColor( t: f32 ) -> vec3f {

		let r = clamp( 1.5 - abs( 4.0 * t - 3.0 ), 0.0, 1.0 );
		let g = clamp( 1.5 - abs( 4.0 * t - 2.0 ), 0.0, 1.0 );
		let b = clamp( 1.5 - abs( 4.0 * t - 1.0 ), 0.0, 1.0 );
		return vec3f( r, g, b );

	}
`,vc=new N({tlasCount:`uint`,blasCount:`uint`,didHit:`bool`,dist:`float`},`DebugBoundsResult`);function yc(e,t){let{objects:n}=e.storage,{getTriangleIndices:r,getVertexPosition:i}=e.fns,{materials:a}=t.storage,o=F(new A),s=F(new A),c=F(1),l=F(1),u=F(0),d=F(64),f=$t(0).toVar(`bvh_debugBoundsLevel`),p=Pe(1).toVar(`bvh_debugRayScalar`),m=Pe(0).toVar(`bvh_debugMaterialSide`),h=J`
		fn debugGetBoundsOrder( ray: ${q}, splitAxis: u32, node: ${jo} ) -> bool {

			return ray.direction[ splitAxis ] >= 0.0;

		}
	`,g=J`
		fn debugIntersectsBounds( ray: ${q}, bounds: ${Ao}, result: ptr<function, ${vc}> ) -> u32 {

			let boundsMin = vec3( bounds.min[ 0 ], bounds.min[ 1 ], bounds.min[ 2 ] );
			let boundsMax = vec3( bounds.max[ 0 ], bounds.max[ 1 ], bounds.max[ 2 ] );

			let invDir = 1.0 / ray.direction;
			let tMinPlane = ( boundsMin - ray.origin ) * invDir;
			let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

			let tMinHit = min( tMinPlane, tMaxPlane );
			let tMaxHit = max( tMinPlane, tMaxPlane );

			let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
			let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

			let dist = max( t0, 0.0 );
			if ( t1 < dist ) {

				return 0u;

			} else if ( result.didHit && dist * ${p} >= result.dist ) {

				return 0u;

			}

			if ( ${f} == 1u ) {

				result.blasCount = result.blasCount + 1u;

			} else {

				result.tlasCount = result.tlasCount + 1u;

			}

			return 1u;

		}
	`,_=J`
		fn debugIntersectRange( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${vc}> ) -> bool {

			var didHit = false;
			if ( ${u} > 0.5 ) {

				for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

					let indices = ${r}( ti, indexOffset );
					let a = ${i}( indices.x, attributesOffset );
					let b = ${i}( indices.y, attributesOffset );
					let c = ${i}( indices.z, attributesOffset );

					var triResult = ${ds}( ray, a, b, c, 0.0 );
					triResult.dist *= ${p};
					if ( triResult.didHit && ( ! result.didHit || triResult.dist < result.dist ) ) {

						// cull faces that don't match the material side
						if ( ${m} != 0.0 && triResult.side != ${m} ) {

							continue;

						}

						result.didHit = true;
						result.dist = triResult.dist;
						didHit = true;

					}

				}

			}

			return didHit;

		}
	`,v=J`
		fn debugTransformRay( ray: ptr<function, ${q}>, objectIndex: u32 ) -> bool {

			let objectInfo = ${n}[ objectIndex ];
			let toLocal = objectInfo.inverseMatrixWorld;
			ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
			ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

			let len = length( ray.direction );
			ray.direction = ray.direction / len;
			${p} = 1.0 / len;

			${m} = ${a}[ objectInfo.materialIndex ].side;
			${f} = 1u;
			return true;

		}
	`,y=J`
		fn debugResetLevel( objectIndex: u32 ) -> void {

			${p} = 1.0;
			${f} = 0u;

		}
	`,b=J`
		fn debugBounds( vUv: vec2f ) -> vec4f {

			let ndc = vUv * 2.0 - vec2f( 1.0 );
			var ray = ${fs}( ndc, ${o}, ${s} );

			// count the boxes the ray crosses, pruning those behind the nearest hit surface
			var result: ${vc};
			${e.getShapecastFn({name:`debugBoundsCount`,shapeStruct:q,resultStruct:vc,boundsOrderFn:h,intersectsBoundsFn:g,intersectRangeFn:_,transformShapeFn:v,resetShapeFn:y})}( ray, &result );

			let tlas = select( 0u, result.tlasCount, ${c} > 0.5 );
			let blas = select( 0u, result.blasCount, ${l} > 0.5 );
			let count = tlas + blas;

			let t = clamp( f32( count ) / max( ${d}, 1.0 ), 0.0, 1.0 );

			return vec4f( ${_c}( t ), 1.0 );

		}
	`;return b.uniforms={cameraToModelMatrix:o,inverseProjectionMatrix:s,displayTLAS:c,displayBLAS:l,stopAtSurface:u,saturationCount:d},b}var Z=class{get computeNode(){return this.kernel.computeNode}get workgroupSize(){return this.kernel.workgroupSize}set needsUpdate(e){this.setWorkgroupSize(...this.workgroupSize)}constructor(e,t={}){let{workgroupSize:n=[64],context:r={}}=t;this._fn=e,this.kernel=null,this.context=r,this.setWorkgroupSize(...n)}defineUniformAccessors(e){for(let t in e){if(t in this)throw Error(`ComputeNode: Uniform name ${t} is already defined.`);let n=e[t];n.isStorageBufferNode&&!n.name&&n.setName(`kernel_${t}`),`value`in n&&Object.defineProperty(this,t,{get(){return e[t].value},set(n){e[t].value=n}})}}setWorkgroupSize(e=64,t=1,n=1){let r=this._fn.context(this.context);return r.parameters=this._fn.parameters,this.kernel?.dispose(),this.kernel=r.computeKernel([e,t,n]),this}dispose(){this.kernel?.dispose(),this.kernel=null}getDispatchSize(e=1,t=1,n=1,r=[]){let[i,a,o]=this.workgroupSize;return r.length=3,r[0]=Math.ceil(e/i),r[1]=Math.ceil(t/a),r[2]=Math.ceil(n/o),r}},bc=p({rand1:()=>Fc,rand2:()=>Ic,rand3:()=>Lc,rand4:()=>Rc,rngInit:()=>zc,rngNextBounce:()=>Bc}),xc=Pe(1/16777216),Sc=_n(`

	const SOBOL_DIRECTIONS_1 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const SOBOL_DIRECTIONS_2 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const SOBOL_DIRECTIONS_3 = array<u32, 32>(
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const SOBOL_DIRECTIONS_4 = array<u32, 32>(
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

`),Cc=$t(0).toVar(`sobolPixelIndex`),wc=$t(0).toVar(`sobolPathIndex`),Tc=$t(0).toVar(`sobolBounceIndex`),Ec=$t(0).toVar(`sobolGlobalSeed`),Dc=M(`
	fn getMaskedSobol( index: u32, directions: array<u32, 32> ) -> u32 {

		var X = 0u;
		for ( var bit = 0u; bit < 32u; bit ++ ) {

			let mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}
`),Oc=(e=1)=>{if(e<=0)return;let t=e>1?`vec${e}u`:`u32`,n=M(`
		fn sobolReverseBits_${t}( in: ${t} ) -> ${t} {

			var x = in;
			x = ( ( ( x & ${t}( 0xaaaaaaaau ) ) >> ${t}( 1 ) ) | ( ( x & ${t}( 0x55555555u ) ) << ${t}( 1 ) ) );
			x = ( ( ( x & ${t}( 0xccccccccu ) ) >> ${t}( 2 ) ) | ( ( x & ${t}( 0x33333333u ) ) << ${t}( 2 ) ) );
			x = ( ( ( x & ${t}( 0xf0f0f0f0u ) ) >> ${t}( 4 ) ) | ( ( x & ${t}( 0x0f0f0f0fu ) ) << ${t}( 4 ) ) );
			x = ( ( ( x & ${t}( 0xff00ff00u ) ) >> ${t}( 8 ) ) | ( ( x & ${t}( 0x00ff00ffu ) ) << ${t}( 8 ) ) );
			return ( ( x >> ${t}( 16 ) ) | ( x << ${t}( 16 ) ) );

		}
	`),r=M(`
		fn sobolHashCombine_${t}( seed: u32, v: ${t} ) -> ${t} {

			return ${t}( seed ) ^ ( v + ${t}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}
	`),i=M(`
		fn sobolLaineKarrasPermutation_${t}( in: ${t}, seed: ${t} ) -> ${t} {

			var x = in;
			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}
	`);return{reverseBits:n,hashCombine:r,lkPermutation:i,scramble:J`
		fn nestedUniformScrambleBase2_${t}( x: ${t}, seed: ${t} ) -> ${t} {

			var res = ${i}( x, seed );
			res = ${n}( res );
			return res;

		}
	`}},kc=Array.from({length:5},(e,t)=>Oc(t)),Ac=e=>{let t=e>1?`vec${e}f`:`f32`,n=e=>Y`f32( ${kc[1].reverseBits}( ${Dc}( index, ${e} ) ) & 0x00ffffffu )`,r;return r=e===1?n(`SOBOL_DIRECTIONS_1`):e===2?Y`vec2f(
			${n(`SOBOL_DIRECTIONS_1`)},
			${n(`SOBOL_DIRECTIONS_2`)},
		)`:e===3?Y`vec3f(
			${n(`SOBOL_DIRECTIONS_1`)},
			${n(`SOBOL_DIRECTIONS_2`)},
			${n(`SOBOL_DIRECTIONS_3`)},
		)`:Y`vec4f(
			${n(`SOBOL_DIRECTIONS_1`)},
			${n(`SOBOL_DIRECTIONS_2`)},
			${n(`SOBOL_DIRECTIONS_3`)},
			${n(`SOBOL_DIRECTIONS_4`)},
		)`,J`
		${[Sc]}
		fn generateSobolPoint${e}( index: u32 ) -> ${t} {

			return ${r} * ${xc};

		}
	`},jc=Array.from({length:5},(e,t)=>t>0?Ac(t):null),Mc=M(`
	fn sobolHash( in: u32 ) -> u32 {

		var x = in;
		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}
`),Nc=J`
	fn sobolGetSeed( effect: u32 ) -> u32 {

		return ${Mc}(
			${kc[1].hashCombine}(
				${kc[1].hashCombine}(
					${kc[1].hashCombine}(
						${Mc}( ${Tc} ),
						${Cc}
					),
					${Ec}
				),
				effect
			)
		);

	}
`,Pc=(e=1)=>{if(e<=0)return;let t=e>1?`vec${e}u`:`u32`,n=e>1?`vec${e}f`:`f32`,r=`1u`;return e===2?r=`vec2( 1u, 2u )`:e===3?r=`vec3( 1u, 2u, 3u )`:e===4&&(r=`vec4( 1u, 2u, 3u, 4u )`),J`
		fn sobol${e}( effect: u32 ) -> ${n} {

			let seed = ${Nc}( effect );
			let index = ${wc};

			let shuffle_seed = ${kc[1].hashCombine}( seed, 0u );
			let shuffled_index = ${kc[1].scramble}( ${kc[1].reverseBits}( index ), shuffle_seed );
			let sobol_pt = ${jc[e]}( shuffled_index );
			var result = ${t}( sobol_pt * 16777216.0 );

			let seed2 = ${kc[e].hashCombine}( seed, ${r} );
			result = ${kc[e].scramble}( result, seed2 );

			return ${xc} * ${n}( result >> ${t}( 8 ) );

		}
	`},Fc=Pc(1),Ic=Pc(2),Lc=Pc(3),Rc=Pc(4),zc=J`
	fn sobolInit( globalSeed: u32, pixel: vec2u, pathIndex: u32, bounceIndex: u32 ) -> void {

		${Cc} = ( pixel.x << 16 ) | pixel.y;
		${wc} = pathIndex;
		${Tc} = bounceIndex;
		${Ec} = globalSeed;

	}
`,Bc=J`
	fn sobolNextBounce() -> void {

		${Tc}++;

	}
`,Vc=K(`random.rngInit`,zc),Hc=K(`random.rngNextBounce`,Bc),Uc=K(`random.rand1`,Fc),Wc=K(`random.rand2`,Ic);K(`random.rand3`,Lc);var Gc=K(`random.rand4`,Rc),Kc=M(`

	fn inverse(m: mat3x3f) -> mat3x3f {
		var adj: mat3x3f;
		adj[0][0] =   (m[1][1] * m[2][2] - m[2][1] * m[1][2]);
		adj[1][0] = - (m[1][0] * m[2][2] - m[2][0] * m[1][2]);
		adj[2][0] =   (m[1][0] * m[2][1] - m[2][0] * m[1][1]);
		adj[0][1] = - (m[0][1] * m[2][2] - m[2][1] * m[0][2]);
		adj[1][1] =   (m[0][0] * m[2][2] - m[2][0] * m[0][2]);
		adj[2][1] = - (m[0][0] * m[2][1] - m[2][0] * m[0][1]);
		adj[0][2] =   (m[0][1] * m[1][2] - m[1][1] * m[0][2]);
		adj[1][2] = - (m[0][0] * m[1][2] - m[1][0] * m[0][2]);
		adj[2][2] =   (m[0][0] * m[1][1] - m[1][0] * m[0][1]);

		let det = ( m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
			- m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
			+ m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]));

		return adj * ( 1.0 / det );
	}

`),qc=M(`

	fn getBasisFromNormal( normal: vec3f ) -> mat3x3f {

		var other: vec3f;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3f( 0.0, 1.0, 0.0 );

		} else {

			other = vec3f( 1.0, 0.0, 0.0 );

		}

		let ortho = normalize( cross( normal, other ) );
		let ortho2 = normalize( cross( normal, ortho ) );
		return mat3x3f( ortho2, ortho, normal );

	}

`),Jc=M(`

	fn iorToF0( ior: f32 ) -> f32 {
		return pow( ( 1 - ior ) / ( 1 + ior ), 2 );
	}

`),Yc=M(`

	fn iorToF0General( transmittedIor: f32, incidentIor: f32 ) -> f32 {

		return pow( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ), 2 );

	}

`),Xc=M(`

	fn iorToF0GeneralVec( transmittedIor: vec3f, incidentIor: vec3f ) -> vec3f {

		let v = ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor );
		return v * v;

	}

`),Zc=M(`

	fn fresnel0ToIor( f0: vec3f ) -> vec3f {

		let sqrtF0 = sqrt( f0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

`),Qc=M(`

	fn schlickFresnel( cosine: f32, f0: f32 ) -> f32 {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),$c=M(`

	fn schlickFresnelVec( cosine: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

`),el=M(`

	fn totalInternalReflection( cosTheta: f32, eta: f32 ) -> bool {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

`),tl=M(`

	fn totalInternalReflectionVec( cosTheta: f32, eta: vec3f ) -> vec3<bool> {

		let sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > vec3f( 1.0 );

	}

`);M(`

	fn evaluateFresnel( cosine: f32, eta: f32, f0: vec3f, f90: vec3f ) -> vec3f {

		if ( totalInternalReflection( cosine, eta ) ) {

			return f90;

		}

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );
	}

`,[el]);var nl=M(`

	fn dielectricFresnel( cosThetaI: f32, eta: f32 ) -> f32 {

		// https://schuttejoe.github.io/post/disneybsdf/
		let ni = eta;
		let nt = 1.0;

		// Check for total internal reflection
		let sinThetaISq = 1.0 - cosThetaI * cosThetaI;
		let sinThetaTSq = eta * eta * sinThetaISq;
		if ( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		let sinThetaT = sqrt( sinThetaTSq );
		let cosThetaT = sqrt( max( 0.0, 1.0 - sinThetaT * sinThetaT ) );
		let rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		let rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

`),rl=M(`

	fn disneyFresnel( wo: vec3f, wi: vec3f, wh: vec3f, f0: f32, eta: f32, metalness: f32 ) -> f32 {

		let dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		let dotHL = dot( wi, wh );
		let dielectricF = dielectricFresnel( abs( dotHV ), eta );
		let metallicF = schlickFresnel( dotHL, f0 );

		return mix( dielectricF, metallicF, metalness );

	}

`,[el,nl,Qc]),il=M(`

	fn isTerminatingScatter( scatterRec: ScatterRecord ) -> bool {

		return scatterRec.pdf <= 0;

	}

`,[Us]),al=J`

	fn clampPathContribution( contribution: vec3f, pathDepth: u32 ) -> vec3f {

		let limit = select( ${G(`clampIndirect`)}, ${G(`clampDirect`)}, pathDepth <= 1u ) * 3.0;
		if ( limit <= 0.0 ) {

			return contribution;

		}

		let strength = dot( abs( contribution ), vec3f( 1.0 ) );
		if ( strength > limit ) {

			return contribution * ( limit / strength );

		}

		return contribution;

	}

`,ol=M(`

	fn applyWrap( v: f32, wrapMode: i32 ) -> f32 {

		var res = v;
		if ( wrapMode == 1 ) {

			// ClampToEdge
			res = clamp( res, 0.0, 1.0 );

		} else if ( wrapMode == 2 ) {

			// MirroredRepeat
			res = 1.0 - abs( 2.0 * fract( res * 0.5 ) - 1.0 );

		} else {

			// Repeat
			res = fract( res );

		}

		return res;

	}

`),sl=M(`

	fn offsetRayOrigin( point: vec3f, direction: vec3f, geometricNormal: vec3f ) -> vec3f {

		let normal = normalize( select( -geometricNormal, geometricNormal, dot( direction, geometricNormal ) >= 0.0 ) );
		let intScale = 256.0;
		let integerOffset = vec3i( intScale * normal );
		let pointBits = bitcast<vec3i>( point );
		let signedOffset = select( integerOffset, -integerOffset, point < vec3f( 0.0 ) );
		let offsetPoint = bitcast<vec3f>( pointBits + signedOffset );
		let origin = 1.0 / 32.0;
		let floatScale = 1.0 / 65536.0;
		return select( offsetPoint, point + floatScale * normal, abs( point ) < vec3f( origin ) );

	}

`),cl=J`
	fn linearTextureLoad( tex: texture_2d<f32>, index: u32 ) -> vec4f {

		let width = textureDimensions( tex ).x;
		return textureLoad( tex, vec2u( index % width, index / width ), 0 );

	}
`,ll=J`
	fn linearTextureLoadUint( tex: texture_2d<u32>, index: u32 ) -> vec4u {

		let width = textureDimensions( tex ).x;
		return textureLoad( tex, vec2u( index % width, index / width ), 0 );

	}
`,ul=M(`

	fn wrapTexelIndex( i: i32, size: i32, wrapMode: i32 ) -> i32 {

		if ( wrapMode == 0 ) {

			// Repeat wraps to the opposite edge
			return ( ( i % size ) + size ) % size;

		}

		// ClampToEdge and MirroredRepeat both fold back onto the edge texel
		return clamp( i, 0, size - 1 );

	}

`),dl=(e,t=`getTextureSize`)=>J`

	fn ${t}( packed: i32 ) -> vec2f {

		let info = textureLoad( ${e}, vec2i( packed & 0x3FFFFF, 0 ), 0 );
		return vec2f( vec2u( info.y & 0xFFFFu, info.y >> 16u ) );

	}
`,fl=(e,t,n=`sampleTexel`)=>J`

	fn ${n}( uv: vec2f, packed: i32, lod: f32 ) -> vec4f {

		let texIndex = packed & 0x3FFFFF;
		let wrapS    = ( packed >> 25 ) & 0x3;
		let wrapT    = ( packed >> 27 ) & 0x3;
		let nearest  = ( packed >> 29 ) & 0x1;
		let srgb     = ( packed >> 30 ) & 0x1;

		// look up the texture's rect and page within the atlas
		let info   = textureLoad( ${e}, vec2i( texIndex, 0 ), 0 );
		let offset = vec2f( vec2u( info.x & 0xFFFFu, info.x >> 16u ) );
		let size   = vec2f( vec2u( info.y & 0xFFFFu, info.y >> 16u ) );
		let page   = i32( info.z & 0xFFFFu );

		// wrap is applied on the logical uv first, then remapped into the tile
		let wrappedUv = vec2f(
			${ol}( uv.x, wrapS ),
			${ol}( uv.y, wrapT ),
		);

		if ( nearest == 1 ) {

			let tileTexel = clamp( vec2i( wrappedUv * size ), vec2i( 0 ), vec2i( size ) - vec2i( 1 ) );
			var texel = textureLoad( ${t}, vec2i( offset ) + tileTexel, page, 0 );
			if ( srgb == 1 ) {

				texel = vec4f( ${_t(Fe(`texel.rgb`,`vec3`))}, texel.a );

			}

			return texel;

		} else {

			// The tile's neighbors in the atlas are unrelated textures, so hardware
			// filtering cannot supply the taps that fall outside it. Filter here instead
			// and resolve each tap through the wrap mode.
			let texelPos = wrappedUv * size - vec2f( 0.5 );
			let basePos = floor( texelPos );
			let base = vec2i( basePos );
			let f = texelPos - basePos;

			let intSize = vec2i( size );
			let x0 = ${ul}( base.x,     intSize.x, wrapS );
			let x1 = ${ul}( base.x + 1, intSize.x, wrapS );
			let y0 = ${ul}( base.y,     intSize.y, wrapT );
			let y1 = ${ul}( base.y + 1, intSize.y, wrapT );

			let tile = vec2i( offset );
			var c00 = textureLoad( ${t}, tile + vec2i( x0, y0 ), page, 0 );
			var c10 = textureLoad( ${t}, tile + vec2i( x1, y0 ), page, 0 );
			var c01 = textureLoad( ${t}, tile + vec2i( x0, y1 ), page, 0 );
			var c11 = textureLoad( ${t}, tile + vec2i( x1, y1 ), page, 0 );
			if ( srgb == 1 ) {

				c00 = vec4f( ${_t(Fe(`c00.rgb`,`vec3`))}, c00.a );
				c10 = vec4f( ${_t(Fe(`c10.rgb`,`vec3`))}, c10.a );
				c01 = vec4f( ${_t(Fe(`c01.rgb`,`vec3`))}, c01.a );
				c11 = vec4f( ${_t(Fe(`c11.rgb`,`vec3`))}, c11.a );

			}

			return mix(
				mix( c00, c10, f.x ),
				mix( c01, c11, f.x ),
				f.y,
			);

		}

	}
`,Q=e=>(t,...n)=>{let r=Y(t,...n);return t=>t.getContext().shadingModel.features.isUsed(e)?r:``},pl=M(`

	fn sampleSphere( uv: vec2f ) -> vec3f {

		let u = ( uv.x - 0.5 ) * 2.0;
		let t = uv.y * PI * 2.0;
		let f = sqrt( 1.0 - u * u );

		return vec3f( f * cos( t ), f * sin( t ), u );

	}

`,[X]),ml=M(`

	fn diffuseDirection( wo: vec3f, uv: vec2f ) -> vec3f {

		var lightDirection = sampleSphere( uv );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

`,[pl]),hl=J`

	// TODO: replace the fixed clearcoat weight and "woClearcoat" with generic layers, each taking its share of the weight
	// in turn from an array of layers
	fn getLobeWeights( wo: vec3f, wi: vec3f, woClearcoat: vec3f, wh: vec3f, clearcoatIor: f32, surf: SurfaceRecord ) -> ${ec} {

		var weights: ${ec};
		var remaining = 1.0;

		// without clearcoat the weight keeps its zero initial value, so the lobe is never selected
		${Q(`CLEARCOAT`)`
			let clearcoatF0 = ${Jc}( clearcoatIor );
			let clearcoatFresnel = ${Qc}( saturate( woClearcoat.z ), clearcoatF0 );
			weights.clearcoat = surf.clearcoat * clearcoatFresnel;
			remaining -= weights.clearcoat;
		`}

		// this specular lobe only handles the opaque portion of the specular
		let fEstimate = ${rl}( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		weights.specular = remaining * ( surf.metalness + ( 1.0 - surf.metalness ) * ( 1.0 - surf.transmission ) * fEstimate );
		remaining -= weights.specular;

		// the transmission lobe covers both the reflected and refracted halves of the transmissive portion
		weights.transmission = remaining * surf.transmission;
		remaining -= weights.transmission;

		weights.diffuse = remaining;

		return weights;

	}

`,gl=M(`

	fn equirectDirectionToUv(direction: vec3f) -> vec2f {

		// from Spherical.setFromCartesianCoords
		var uv = vec2f( atan2( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2f( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

`),_l=M(`

	fn sampleHemisphere( n: vec3f, uv: vec2f ) -> vec3f {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( n.z ), 1.0, n.z == 0.0 );
		let a = - 1.0 / ( sign + n.z );
		let b = n.x * n.y * a;
		let b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		let b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		let r = sqrt( uv.x );
		let theta = 2.0 * PI * uv.y;
		let x = r * cos( theta );
		let y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

`,[X]),vl=.001,yl=M(`

	fn sampleHenyeyGreenstein( d: vec3f, g: f32, uv: vec2f ) -> vec3f {

		var cosTheta = 1.0 - 2.0 * uv.x;
		if ( abs( g ) > ${vl} ) {

			let sqrTerm = ( 1.0 - g * g ) / ( 1.0 - g + 2.0 * g * uv.x );
			cosTheta = clamp( ( 1.0 + g * g - sqrTerm * sqrTerm ) / ( 2.0 * g ), - 1.0, 1.0 );

		}

		// orthonormal basis around "d", from https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		let sign = select( sign( d.z ), 1.0, d.z == 0.0 );
		let a = - 1.0 / ( sign + d.z );
		let b = d.x * d.y * a;
		let b1 = vec3( 1.0 + sign * d.x * d.x * a, sign * b, - sign * d.x );
		let b2 = vec3( b, sign + d.y * d.y * a, - d.y );

		let sinTheta = sqrt( max( 0.0, 1.0 - cosTheta * cosTheta ) );
		let phi = 2.0 * PI * uv.y;
		return normalize( sinTheta * cos( phi ) * b1 + sinTheta * sin( phi ) * b2 + cosTheta * d );

	}

`,[X]),bl=M(`

	fn henyeyGreensteinPdf( cosTheta: f32, g: f32 ) -> f32 {

		if ( abs( g ) <= ${vl} ) {

			return 1.0 / ( 4.0 * PI );

		}

		let denom = 1.0 + g * g - 2.0 * g * cosTheta;
		return ( 1.0 - g * g ) / ( 4.0 * PI * denom * sqrt( denom ) );

	}

`,[X]),xl=M(`

	fn misHeuristic( a: f32, b: f32 ) -> f32 {

		// computed as a ratio so squaring large pdfs can't overflow to Inf / Inf
		if ( a >= b ) {

			let r = b / a;
			return 1.0 / ( 1.0 + r * r );

		}

		let r = a / b;
		return r * r / ( 1.0 + r * r );

	}

`),Sl=M(`

	fn luminance( color: vec3f ) -> f32 {

		return dot( color, vec3f( 0.2126, 0.7152, 0.0722 ) );

	}

`),Cl=M(`

	fn equirectUvToDirection( uvIn: vec2f ) -> vec3f {

		// undo the adjustments applied in equirectDirectionToUv
		var uv = uvIn;
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		let theta = uv.x * 2.0 * PI;
		let phi = uv.y * PI;
		let sinPhi = sin( phi );

		return vec3f( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

`,[X]);M(`

	fn equirectDirectionPdf( direction: vec3f ) -> f32 {

		let uv = equirectDirectionToUv( direction );
		let theta = uv.y * PI;
		let sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

`,[X,gl]);var wl=M(`

	fn weightedAlphaBlend( prevColor: vec4f, newColor: vec4f, weight: f32 ) -> vec4f {

		let invWeight = 1.0 - weight;
		let totalAlpha = prevColor.a * invWeight + newColor.a * weight;
		var blendedColor = vec4f( 0 );
		if ( totalAlpha != 0.0 ) {

			let prevContrib = prevColor.rgb * invWeight * prevColor.a / totalAlpha;
			let resContrib = newColor.rgb * weight * newColor.a / totalAlpha;
			blendedColor = vec4f( prevContrib + resContrib, totalAlpha );

		}

		return blendedColor;

	}

`),Tl=1e30,El=1/65536,Dl=J`
	fn writeLightPoint( lightRec: ptr<function, ${Zs}>, rayOrigin: vec3f, lightPoint: vec3f, lightNormal: vec3f ) -> void {

		let toLight = ${sl}( lightPoint, rayOrigin - lightPoint, lightNormal ) - rayOrigin;
		lightRec.dist = length( toLight );
		lightRec.direction = toLight / max( lightRec.dist, ${1e-5} );

	}
`,Ol=M(`

	fn getShadowRay( hitPoint: vec3f, hitNormal: vec3f, lightDirection: vec3f, lightDist: f32, outRay: ptr<function, Ray> ) -> void {

		var rayStart = hitPoint;
		if ( any( hitNormal != vec3f( 0.0 ) ) ) {

			rayStart = offsetRayOrigin( hitPoint, lightDirection, hitNormal );

		}

		outRay.origin = rayStart;
		outRay.direction = lightDirection;
		outRay.maxDist = lightDist;

		// lights at infinity have no point to end at
		if ( lightDist < ${Tl} ) {

			let toLight = hitPoint + lightDirection * lightDist - rayStart;
			let dist = length( toLight );
			outRay.maxDist = dist * ( 1.0 - ${El} );
			outRay.direction = toLight / dist;

		}

	}

`,[q,sl]),kl=M(`

	fn isMISWeightLight( lightType: i32 ) -> bool {

		return lightType == 5 ||
			lightType == 1 ||
			lightType == 0 ||
			lightType == 6;

	}

`),Al=M(`

	fn getSpotAttenuation( coneCosine: f32, penumbraCosine: f32, angleCosine: f32 ) -> f32 {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

`),jl=M(`

	fn getDistanceAttenuation( lightDistance: f32, cutoffDistance: f32, decayExponent: f32 ) -> f32 {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		var distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );
		if ( cutoffDistance > 0.0 ) {

			let window = clamp( 1.0 - pow( lightDistance / cutoffDistance, 4.0 ), 0.0, 1.0 );
			distanceFalloff *= window * window;

		}

		return distanceFalloff;

	}

`,[X]),Ml=M(`

	fn intersectsRectangle( center: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let p = rayOrigin + rayDirection * t;
			let vi = p - center;

			let a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				let a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					return t;

				}

			}

		}

		return - 1.0;

	}

`,[X]),Nl=M(`

	fn intersectsCircle( position: vec3f, normal: vec3f, u: vec3f, v: vec3f, rayOrigin: vec3f, rayDirection: vec3f ) -> f32 {

		let t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );
		if ( t > EPSILON ) {

			let hit = rayOrigin + rayDirection * t;
			let vi = hit - position;

			let a1 = dot( u, vi );
			let a2 = dot( v, vi );
			if ( length( vec2f( a1, a2 ) ) <= 0.5 ) {

				return t;

			}

		}

		return - 1.0;

	}

`,[X]),Pl=M(`

	fn randomAreaLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		var randomPos = vec3f( 0.0 );
		if ( light.lightType == 0 ) {

			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if ( light.lightType == 1 ) {

			let r = 0.5 * sqrt( ruv.x );
			let theta = ruv.y * 2.0 * PI;
			randomPos = light.position + light.u * ( r * cos( theta ) ) + light.v * ( r * sin( theta ) );

		}

		let toLight = randomPos - rayOrigin;
		let lightDistSq = dot( toLight, toLight );
		let dist = sqrt( lightDistSq );
		let direction = toLight / dist;
		let lightNormal = normalize( cross( light.u, light.v ) );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		lightRec.emission = light.color * light.intensity;
		writeLightPoint( &lightRec, rayOrigin, randomPos, lightNormal );

		// points behind or edge-on to the light receive no contribution
		let cosTheta = dot( direction, lightNormal );
		if ( cosTheta <= 0.0 ) {

			lightRec.pdf = 0.0;

		} else {

			lightRec.pdf = lightDistSq / ( light.area * cosTheta );

		}

		return lightRec;

	}

`,[Xs,Zs,X,Dl]),Fl=M(`

	fn randomSpotLightSample( light: Light, rayOrigin: vec3f, ruv: vec2f ) -> LightRecord {

		let radius = light.radius * sqrt( ruv.x );
		let theta = ruv.y * 2.0 * PI;
		let x = radius * cos( theta );
		let y = radius * sin( theta );

		let u = light.u;
		let v = light.v;
		let normal = normalize( cross( u, v ) );

		let angle = acos( light.coneCos );
		let angleTan = tan( angle );
		let startDistance = light.radius / max( angleTan, EPSILON );

		let randomPos = light.position - normal * startDistance + u * x + v * y;
		let dist = length( randomPos - rayOrigin );
		let distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );

		var lightRec: LightRecord;
		lightRec.lightType = light.lightType;
		writeLightPoint( &lightRec, rayOrigin, randomPos, normal );
		lightRec.emission = light.color * light.intensity * distanceAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

`,[Xs,Zs,X,jl,Dl]),Il=M(`

	fn getSpotLightNearest( light: Light, position: vec3f ) -> vec2f {

		let normal = normalize( cross( light.u, light.v ) );
		let startDistance = light.radius / max( tan( acos( light.coneCos ) ), EPSILON );
		let discCenter = light.position - normal * startDistance;

		let toPosition = position - discCenter;
		let along = dot( toPosition, - normal );
		let across = max( length( toPosition + normal * along ) - light.radius, 0.0 );
		let dist = length( vec2f( along, across ) );
		return vec2f( along / max( dist, EPSILON ), dist );

	}

`,[Xs,X]),Ll=class extends N{constructor(e,t,n=[]){super(e,t),this.dependencies=n}setup(e){for(let t of this.dependencies)t.build(e);super.setup(e)}},Rl=1e-6,zl=1e-6,Bl=.999,Vl=4,Hl=4294967295,Ul=new N({ids:`array<u32, ${Vl}>`},`MediumStack`),Wl=8,Gl=.5*Tl,Kl={extinction:`vec3f`,scatters:`uint`,albedo:`vec3f`,anisotropy:`float`,subsurface:`uint`},ql=new Ll({stack:Ul.name,...Kl},`Medium`,[Ul]),Jl={};for(let e=0;e<Vl;e++)Jl[`stack${e}`]=`uint`;ql.getLength=()=>new N({...Jl,...Kl}).getLength();var Yl=J`

	fn getSingleScatterAlbedo( multiscatterAlbedo: vec3f, anisotropy: f32 ) -> vec3f {

		let a = multiscatterAlbedo;
		let s = clamp( 4.09712 + 4.20863 * a - sqrt( 9.59217 + 41.6808 * a + 17.7126 * a * a ), vec3f( 0.0 ), vec3f( 1.0 ) );
		let s2 = select( s * s, vec3f( 1.0 ), a <= vec3f( 0.0 ) );
		return ( 1.0 - s2 ) / ( 1.0 - anisotropy * s2 );

	}

`,Xl=K(`shadingModel.fns.getMaterialMedium`),Zl=G(`bvhData.fns.raycastFirstHit.outputType`),Ql=G(`bvhData.fns.raycastFirstHit`),$l=J`

	fn getMaterialExtinction( attenuationColor: vec3f, attenuationDistance: f32 ) -> vec3f {

		return - log( max( attenuationColor, vec3f( ${Rl} ) ) ) / attenuationDistance;

	}

`,eu=J`

	fn isSubsurfaceMaterial( materialIndex: u32 ) -> bool {

		let material = ${Xl}( materialIndex );
		return material.scatterStrength > 0.0 && any( material.multiscatterColor > vec3f( 0.0 ) ) && any( material.extinction > vec3f( 0.0 ) );

	}

`,tu=J`

	fn getSubsurfaceMedium( materialIndex: u32 ) -> ${ql} {

		let material = ${Xl}( materialIndex );
		let anisotropy = clamp( material.scatterAnisotropy, - ${Bl}, ${Bl} );

		var medium: ${ql};
		medium.extinction = material.extinction;
		medium.albedo = ${Yl}( material.multiscatterColor * material.scatterStrength, anisotropy );
		medium.anisotropy = anisotropy;
		medium.scatters = 1u;
		medium.subsurface = 1u;
		return medium;

	}

`,nu=J`

	fn addToMediumStack( stack: ptr<function, ${Ul}>, materialIndex: u32 ) -> void {

		if ( all( ${Xl}( materialIndex ).extinction <= vec3f( 0.0 ) ) || ${eu}( materialIndex ) ) {

			return;

		}

		for ( var i = 0u; i < ${Vl}u; i ++ ) {

			if ( stack.ids[ i ] == materialIndex ) {

				return;

			}

		}

		for ( var i = 0u; i < ${Vl}u; i ++ ) {

			if ( stack.ids[ i ] == ${Hl}u ) {

				stack.ids[ i ] = materialIndex;
				return;

			}

		}

	}

`,ru=J`

	fn removeFromMediumStack( stack: ptr<function, ${Ul}>, materialIndex: u32 ) -> void {

		for ( var i = 0u; i < ${Vl}u; i ++ ) {

			if ( stack.ids[ i ] == materialIndex ) {

				stack.ids[ i ] = ${Hl}u;

			}

		}

	}

`,iu=J`

	fn getEmptyMediumStack() -> ${Ul} {

		var stack: ${Ul};
		for ( var i = 0u; i < ${Vl}u; i ++ ) {

			stack.ids[ i ] = ${Hl}u;

		}

		return stack;

	}

`,au=J`

	fn getMediumStackAtPoint( point: vec3f ) -> ${Ul} {

		var ray: ${q};
		ray.origin = point;
		ray.direction = vec3f( 0.0, 0.0, 1.0 );
		ray.maxDist = 0.0;

		var stack = ${iu}();

		// the volumes entered along the ray
		var enclosed: ${Ul};
		var enclosedCount = 0u;

		// negative so a hit at the point itself counts
		var minDist = - 1.0;
		for ( var step = 0u; step < ${Wl}u && enclosedCount < ${Vl}u; step ++ ) {

			var hit: ${G(`bvhData.fns.raycastVolumeHit.outputType`)};
			hit.didHit = false;
			hit.minDist = minDist;
			${G(`bvhData.fns.raycastVolumeHit`)}( ray, &hit );
			if ( ! hit.didHit ) {

				break;

			}

			if ( hit.side < 0.0 ) {

				// exiting a volume that wasn't entered: the point is inside it
				var wasEntered = false;
				for ( var i = 0u; i < enclosedCount; i ++ ) {

					wasEntered = wasEntered || enclosed.ids[ i ] == hit.materialIndex;

				}

				if ( ! wasEntered ) {

					${nu}( &stack, hit.materialIndex );

				}

			} else {

				enclosed.ids[ enclosedCount ] = hit.materialIndex;
				enclosedCount ++;

			}

			minDist = hit.dist;

		}

		return stack;

	}

`,ou=J`

	fn getCombinedMedium( stack: ${Ul} ) -> ${ql} {

		var extinction = vec3f( 0.0 );
		var scattering = vec3f( 0.0 );
		var maxAlbedo = vec3f( 0.0 );
		var anisotropy = 0.0;
		var anisotropyWeight = 0.0;
		var ids = stack.ids;
		for ( var i = 0u; i < ${Vl}u; i ++ ) {

			if ( ids[ i ] == ${Hl}u ) {

				continue;

			}

			let material = ${Xl}( ids[ i ] );
			let entryAnisotropy = clamp( material.scatterAnisotropy, - ${Bl}, ${Bl} );
			let entryExtinction = material.extinction;

			// a fog volume's color is its single scatter albedo already
			let entryAlbedo = select( vec3f( 0.0 ), material.multiscatterColor, material.fogVolume );
			let entryScattering = entryAlbedo * entryExtinction;
			let weight = dot( entryScattering, vec3f( 1.0 / 3.0 ) );
			extinction += entryExtinction;
			scattering += entryScattering;
			maxAlbedo = max( maxAlbedo, entryAlbedo );
			anisotropy += entryAnisotropy * weight;
			anisotropyWeight += weight;

		}

		// channels without extinction keep the largest albedo for the channel choice
		var medium: ${ql};
		medium.stack = stack;
		medium.subsurface = 0u;
		medium.extinction = extinction;
		medium.albedo = select( maxAlbedo, scattering / extinction, extinction > vec3f( 0.0 ) );
		medium.anisotropy = select( 0.0, anisotropy / anisotropyWeight, anisotropyWeight > 0.0 );
		medium.scatters = select( 0u, 1u, any( medium.albedo > vec3f( 0.0 ) ) && any( extinction > vec3f( 0.0 ) ) );
		return medium;

	}

`,su=J`

	fn getShadowMediumStack(
		stack: ${Ul}, materialIndex: u32, side: f32, thinWall: bool,
		direction: vec3f, lightDirection: vec3f, normal: vec3f,
	) -> ${Ul} {

		var result = stack;
		let crossesSurface = dot( direction, normal ) * dot( lightDirection, normal ) > 0.0;
		if ( crossesSurface && ! thinWall ) {

			if ( side > 0.0 ) {

				${nu}( &result, materialIndex );

			} else {

				${ru}( &result, materialIndex );

			}

		}

		return result;

	}

`,cu=J`

	fn getFogShadowDistance( maxDist: f32 ) -> f32 {

		return select( maxDist, 0.0, maxDist >= ${Gl} );

	}

`,lu=J`

	fn getShadowMediumDepth( stack: ${Ul}, maxDist: f32 ) -> vec3f {

		return ${ou}( stack ).extinction * ${cu}( maxDist );

	}

`,uu=J`

	fn getShadowTransmittance( depth: vec3f, occlusion: f32 ) -> vec3f {

		return ( 1.0 - occlusion ) * exp( - max( depth, vec3f( 0.0 ) ) );

	}

`,du=J`

	fn getMediumChannelPdf( throughput: vec3f, albedo: vec3f ) -> vec3f {

		let weights = abs( throughput * albedo );
		let weightSum = weights.r + weights.g + weights.b;
		if ( weightSum > 0.0 ) {

			return weights / weightSum;

		}

		return vec3f( 1.0 / 3.0 );

	}

`,fu=J`

	fn sampleMediumDistance( medium: ${ql}, channelPdf: vec3f, u: vec2f ) -> f32 {

		var channel = 2u;
		if ( u.x < channelPdf.r ) {

			channel = 0u;

		} else if ( u.x < channelPdf.r + channelPdf.g ) {

			channel = 1u;

		}

		// a channel with no extinction never scatters, and WGSL doesn't guarantee an infinite quotient
		let extinction = medium.extinction[ channel ];
		if ( extinction <= 0.0 ) {

			return ${Tl};

		}

		return - log( 1.0 - u.y ) / extinction;

	}

`,pu=J`

	fn getMediumDistancePdf( medium: ${ql}, dist: f32, scattered: bool ) -> vec3f {

		let transmittance = exp( - medium.extinction * dist );
		return select( transmittance, medium.extinction * transmittance, scattered );

	}

`,mu=J`

	fn sampleFogDistance( medium: ${ql}, throughput: vec3f, u: vec2f ) -> f32 {

		if ( medium.scatters == 0u || medium.subsurface != 0u ) {

			return 0.0;

		}

		return ${fu}( medium, ${du}( throughput, medium.albedo ), u );

	}

`,hu=J`

	fn getMediumSegmentWeight( medium: ${ql}, throughput: vec3f, scatterDist: f32, surfaceDist: f32 ) -> vec3f {

		if ( medium.scatters == 0u ) {

			return exp( - medium.extinction * surfaceDist );

		}

		if ( scatterDist <= 0.0 ) {

			return vec3f( 1.0 );

		}

		let scattered = scatterDist < surfaceDist;
		let segmentDist = select( surfaceDist, scatterDist, scattered );
		let transmittance = exp( - medium.extinction * segmentDist );
		let distancePdf = dot( ${du}( throughput, medium.albedo ), ${pu}( medium, segmentDist, scattered ) );
		if ( distancePdf <= 0.0 ) {

			return vec3f( 0.0 );

		}

		return select( transmittance, medium.albedo * medium.extinction * transmittance, scattered ) / distancePdf;

	}

`,gu=J`

	fn walkMediumStep(
		medium: ${ql}, throughput: vec3f, maxSubsurfaceBounces: u32,
		ray: ptr<function, ${q}>, hitResult: ptr<function, ${Zl}>,
		weight: ptr<function, vec3f>, subsurfaceBounces: ptr<function, u32>,
	) -> u32 {

		// only trace up to the sampled scatter event
		let channelPdf = ${du}( throughput, medium.albedo );
		let scatterDist = ${fu}( medium, channelPdf, ${Wc}( ${8} ) );
		ray.maxDist = scatterDist;

		let didHit = ${Ql}( *ray, hitResult );
		let surfaceDist = select( ${Tl}, hitResult.dist, didHit );

		let scattered = scatterDist < surfaceDist;
		let segmentDist = select( surfaceDist, scatterDist, scattered );
		let transmittance = exp( - medium.extinction * segmentDist );
		let distancePdf = dot( channelPdf, ${pu}( medium, segmentDist, scattered ) );
		if ( distancePdf <= 0.0 ) {

			return ${2}u;

		}

		if ( ! scattered ) {

			// reaching the surface, weighted by the chance of not scattering before it
			*weight = transmittance / distancePdf;
			return ${1}u;

		}

		*weight = medium.albedo * medium.extinction * transmittance / distancePdf;
		ray.origin += ray.direction * scatterDist;
		ray.direction = ${yl}( ray.direction, medium.anisotropy, ${Wc}( ${9} ) );

		// capped separately from bounces, and ends once the throughput is negligible
		*subsurfaceBounces += 1u;
		let walkThroughput = throughput * ( *weight );
		if ( *subsurfaceBounces >= maxSubsurfaceBounces || max( max( walkThroughput.r, walkThroughput.g ), walkThroughput.b ) < ${zl} ) {

			return ${2}u;

		}

		return ${0}u;

	}

`,_u=M(`

	fn ggxDirection( incidentDir: vec3f, alpha: vec2f, uv: vec2f ) -> vec3f {

		// Implementation from reference [1]
		// stretch view
		let V = normalize( vec3f( alpha * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		var T1: vec3f;
		if ( V.z < 0.9999 ) {

			T1 = normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) );

		} else {

			T1 = vec3( 1.0, 0.0, 0.0 );

		}

		let T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		let a = 1.0 / ( 1.0 + V.z );
		let r = sqrt( uv.x );
		var phi: f32;
		if ( uv.y < a ) {

			phi = uv.y / a * PI;

		} else {

			phi = PI + ( uv.y - a ) / ( 1.0 - a ) * PI;

		}

		let P1 = r * cos( phi );
		var P2 = r * sin( phi );
		if ( uv.y >= a ) {

			P2 *= V.z;

		}

		// compute normal
		var N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( alpha * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

`,[X]),vu=M(`

	fn ggxLambda( V: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		// abs v.z to support transmitted rays
		let NdotV = max( abs( V.z ), MIN_INCIDENT_COS );
		let cos2 = NdotV * NdotV;
		let t = ( alphaT * alphaT * V.x * V.x + alphaB * alphaB * V.y * V.y ) / cos2;
		let numerator = - 1.0 + sqrt( 1.0 + t );
		return numerator / 2.0;

	}

`,[X]),yu=M(`

	fn ggxShadowMaskG1( V: vec3f, alpha: vec2f ) -> f32 {

		// TODO: this could be collapsed to a simpler form as an optimization
		return 1.0 / ( 1.0 + ggxLambda( V, alpha ) );

	}

`,[vu]),bu=M(`

	fn ggxSmithVisibility( V: vec3f, L: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let NdotL = max( L.z, MIN_INCIDENT_COS );

		let TdotV = V.x;
		let TdotL = L.x;

		let BdotV = V.y;
		let BdotL = L.y;

		let GGXV = NdotL * length( vec3f( alphaT * TdotV, alphaB * BdotV, NdotV ) );
		let GGXL = NdotV * length( vec3f( alphaT * TdotL, alphaB * BdotL, NdotL ) );

		return 0.5 / ( GGXV + GGXL );

	}

`,[X]),xu=M(`

	fn ggxDistribution( H: vec3f, alpha: vec2f ) -> f32 {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let NdotH = H.z;
		let TdotH = H.x;
		let BdotH = H.y;

		let a2 = alphaT * alphaB;
		let v = vec3f( alphaB * TdotH, alphaT * BdotH, a2 * NdotH );
		let v2 = dot( v, v );
		let w2 = a2 / v2;

		return a2 * w2 * w2 / PI;

	}

`,[X]),Su=M(`

	fn ggxReflectionAdjustedPDF( V: vec3f, H: vec3f, alpha: vec2f ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		return D * G1 / ( 4 * NdotV );

	}
`,[xu,yu]),Cu=M(`

	fn ggxRefractionAdjustedPDF( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> f32 {

		let NdotV = max( V.z, MIN_INCIDENT_COS );
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );
		let D = ggxDistribution( H, alpha );
		let G1 = ggxShadowMaskG1( V, alpha );

		let denom = eta * HdotV + HdotL;
		return D * G1 * abs( HdotV ) * abs( HdotL ) / ( NdotV * denom * denom );

	}
`,[xu,yu]),wu=K(`shadingModel.materialGraphs.evaluateFn`),Tu=J`

	fn ensureValidReflectionNormal( n: vec3f, ng: vec3f, i: vec3f ) -> vec3f {

		// reflected ray
		let R = 2.0 * dot( n, i ) * n - i;

		let Iz = dot( i, ng );

		// reflection rays may always be at least as shallow as the incoming ray
		let threshold = min( 0.9 * Iz, 0.01 );
		if ( dot( ng, R ) >= threshold ) {

			return n;

		}

		// Form coordinate system with Ng as the Z axis and N inside the X-Z-plane.
   		// The X axis is found by normalizing the component of N that's orthogonal to Ng.
   		// The Y axis isn't actually needed.
		let orthoN = n - dot( n, ng ) * ng;
		let orthoLen = length( orthoN );
		let X = select( n, orthoN / orthoLen, orthoLen != 0.0 );

		// Calculate N.z and N.x in the local coordinate system.
		//
		// The goal of this computation is to find a N' that is rotated towards Ng just enough
   		// to lift R' above the threshold (here called t), therefore dot(R', Ng) = t.
		//
		// See the Blender implementation for a full description of the solution.
		let Ix = dot( i, X );

		let a = Ix * Ix + Iz * Iz;
		let b = 2.0 * ( a + Iz * threshold );
		let c = ( threshold + Iz ) * ( threshold + Iz );

		// only one root is valid; the sign of Ix selects it
		var Nz2: f32;
		if ( Ix < 0.0 ) {

			Nz2 = 0.25 * ( b + sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		} else {

			Nz2 = 0.25 * ( b - sqrt( max( b * b - 4.0 * a * c, 0.0 ) ) ) / a;

		}

		let Nx = sqrt( max( 1.0 - Nz2, 0.0 ) );
		let Nz = sqrt( max( Nz2, 0.0 ) );

		return Nx * X + Nz * ng;

	}

`,Eu=J`

	fn ensureValidViewNormal( n: vec3f, ng: vec3f, view: vec3f ) -> vec3f {

		// ensure the view is at least slightly above the surface normal hemisphere
		const MIN_VIEW_COS = 1e-6;

		// if we're positive already then early out
		let c = dot( n, view );
		if ( c > MIN_VIEW_COS ) {

			return n;

		}

		// perpendicular vector to normal and view
		var perp = n - c * view;
		let perpLen = length( perp );

		// if we reach here that means that he view is nearly the opposite direction and
		// we can't derive plan to rotate on towards the view, so just use the geometry
		// normal. This could likely only really happen with a severe normal map application.
		if ( perpLen <= 1e-6 ) {

			return ng;

		}

		perp = perp / perpLen;

		// rotate the normal to be at larger than the above threshold - pythagorean
		// theorem for generating normal with threshold*view component
		return MIN_VIEW_COS * view + sqrt( 1.0 - MIN_VIEW_COS * MIN_VIEW_COS ) * perp;

	}

`,Du=3402823466e29,Ou=({materialStruct:e,surfaceRecordStruct:t,attributesStruct:n,getVertex:r,objectsStorage:i,sampleTexel:a,getTextureSize:o,getUvFromChannel:s,getColor:c})=>J`
	${[X]}
	fn getSurfaceRecord(
		material: ${e},
		objectColor: vec4f,
		vertexData: ${n},
		hit: ${qs},
		view: vec3f,
		blurRoughness: f32,
	) -> ${t} {

		let side = hit.side;
		let faceNormal = hit.normal;

		var surf: ${t};

		// "faceNormal" is provided on the hit side so flip it back to the geometric side
		var normal = faceNormal * side;
		if ( material.flatShading == 0 ) {

			normal = normalize( vertexData.normal.xyz );

		}

		var baseNormal = normal;
		if ( material.normalMap != -1 ) {

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				// TODO: consider re-orthonormalizing against the normal here since attribute
				// interpolation could result in drift.
				let tangent = normalize( vertexData.tangent.xyz );
				let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
				let vTBN = mat3x3f( tangent, bitangent, baseNormal );

				let uvPrime = material.normalMapTransform * vec3( ${s}( vertexData,material.normalMap ), 1.0 );
				var texNormal = ${a}( uvPrime.xy,material.normalMap, 0 ).xyz;
				texNormal = texNormal * 2.0 - 1.0;
				texNormal = texNormal * vec3f( material.normalScale, 1.0 );
				normal = normalize( vTBN * texNormal );

			}

		} else if ( material.bumpMap != -1 ) {

			// "Bump Mapping Unparametrized Surfaces on the GPU" by Morten S. Mikkelsen, as in three.js, with the
			// triangle's edges in place of the screen-space derivatives
			// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf
			let objectInfo = ${i}[ hit.objectIndex ];
			let a0 = ${r}( hit.indices.x, objectInfo.attributesOffset );
			let a1 = ${r}( hit.indices.y, objectInfo.attributesOffset );
			let a2 = ${r}( hit.indices.z, objectInfo.attributesOffset );

			// the triangle's edges in world space, and in the bump map's uv space
			let sigmaX = ( objectInfo.matrixWorld * vec4f( a1.position.xyz - a0.position.xyz, 0.0 ) ).xyz;
			let sigmaY = ( objectInfo.matrixWorld * vec4f( a2.position.xyz - a0.position.xyz, 0.0 ) ).xyz;
			let uv0 = ( material.bumpMapTransform * vec3f( ${s}( a0, material.bumpMap ), 1.0 ) ).xy;
			let uv1 = ( material.bumpMapTransform * vec3f( ${s}( a1, material.bumpMap ), 1.0 ) ).xy;
			let uv2 = ( material.bumpMapTransform * vec3f( ${s}( a2, material.bumpMap ), 1.0 ) ).xy;

			// the height gradient in uv space, with central differences one texel apart
			let uv = ( material.bumpMapTransform * vec3f( ${s}( vertexData, material.bumpMap ), 1.0 ) ).xy;
			let texelSize = 1.0 / ${o}( material.bumpMap );
			let dx = vec2f( texelSize.x, 0.0 );
			let dy = vec2f( 0.0, texelSize.y );
			let gradU = ( ${a}( uv + dx, material.bumpMap, 0 ).x - ${a}( uv - dx, material.bumpMap, 0 ).x ) / ( 2.0 * texelSize.x );
			let gradV = ( ${a}( uv + dy, material.bumpMap, 0 ).x - ${a}( uv - dy, material.bumpMap, 0 ).x ) / ( 2.0 * texelSize.y );

			// bumpScale is a height in local units, so it follows the object's scale along the normal
			let scale = material.bumpScale * length( ( transpose( objectInfo.matrixWorld ) * vec4f( baseNormal, 0.0 ) ).xyz );
			let dBx = scale * dot( vec2f( gradU, gradV ), uv1 - uv0 );
			let dBy = scale * dot( vec2f( gradU, gradV ), uv2 - uv0 );

			let R1 = cross( sigmaY, baseNormal );
			let R2 = cross( baseNormal, sigmaX );
			let det = dot( sigmaX, R1 );
			let grad = sign( det ) * ( dBx * R1 + dBy * R2 );
			normal = normalize( abs( det ) * baseNormal - grad );

		}

		normal *= side;

		// the object and vertex colors tint the material's color, applied after the material graphs
		var albedo = vec4( material.color, material.opacity );
		var tint = objectColor;
		if ( material.vertexColors == 1 ) {

			tint *= ${c}( vertexData );

		}

		if ( material.map != -1 ) {

			let uvPrime = material.mapTransform * vec3f( ${s}( vertexData,material.map ), 1 );
			albedo *= ${a}( uvPrime.xy,material.map, 0 );

		}

		if ( material.alphaMap != -1 ) {

			let uvPrime = material.alphaMapTransform * vec3f( ${s}( vertexData,material.alphaMap ), 1 );
			albedo.a *= ${a}( uvPrime.xy,material.alphaMap, 0 ).g;

		}

		var roughness = material.roughness;
		if ( material.roughnessMap != -1 ) {

			let uvPrime = material.roughnessMapTransform * vec3f( ${s}( vertexData,material.roughnessMap ), 1 );
			let texColor = ${a}( uvPrime.xy,material.roughnessMap, 0 );
			roughness *= texColor.g;

		}

		var metalness = material.metalness;
		if ( material.metalnessMap != -1 ) {

			let uvPrime = material.metalnessMapTransform * vec3f( ${s}( vertexData,material.metalnessMap ), 1 );
			let texColor = ${a}( uvPrime.xy,material.metalnessMap, 0 );
			metalness *= texColor.b;

		}

		var emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != -1 ) {

			let uvPrime = material.emissiveMapTransform * vec3f( ${s}( vertexData,material.emissiveMap ), 1 );
			let texColor = ${a}( uvPrime.xy,material.emissiveMap, 0 );
			emission *= texColor.rgb;

		}

		${Q(`TRANSMISSION`)`
			surf.transmission = material.transmission;
			if ( material.transmissionMap != -1 ) {

				let uvPrime = material.transmissionMapTransform * vec3f( ${s}( vertexData,material.transmissionMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.transmissionMap, 0 );
				surf.transmission *= texColor.r;

			}

			surf.thinWall = material.thinWall == 1;
			surf.dispersion = material.dispersion;
		`}

		${Q(`CLEARCOAT`)`
			surf.clearcoat = material.clearcoat;
			if ( material.clearcoatMap != -1 ) {

				let uvPrime = material.clearcoatMapTransform * vec3f( ${s}( vertexData,material.clearcoatMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.clearcoatMap, 0 );
				surf.clearcoat *= texColor.r;

			}

			surf.clearcoatRoughness = material.clearcoatRoughness;
			if ( material.clearcoatRoughnessMap != -1 ) {

				let uvPrime = material.clearcoatRoughnessMapTransform * vec3f( ${s}( vertexData,material.clearcoatRoughnessMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.clearcoatRoughnessMap, 0 );
				surf.clearcoatRoughness *= texColor.g;

			}

			var clearcoatNormal = baseNormal;
			if ( material.clearcoatNormalMap != -1 ) {

				// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
				// resulting in NaNs and slow path tracing.
				if ( length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

					// TODO: consider re-orthonormalizing against the normal here since attribute
					// interpolation could result in drift.
					let tangent = normalize( vertexData.tangent.xyz );
					let bitangent = normalize( cross( baseNormal, tangent ) * vertexData.tangent.w );
					let vTBN = mat3x3f( tangent, bitangent, baseNormal );

					let uvPrime = material.clearcoatNormalMapTransform * vec3( ${s}( vertexData,material.clearcoatNormalMap ), 1.0 );
					var texNormal = ${a}( uvPrime.xy,material.clearcoatNormalMap, 0 ).xyz;
					texNormal = texNormal * 2.0 - 1.0;
					texNormal = texNormal * vec3f( material.clearcoatNormalScale, 1.0 );
					clearcoatNormal = normalize( vTBN * texNormal );

				}

			}

			surf.clearcoatNormal = clearcoatNormal * side;
		`}

		${Q(`SHEEN`)`
			surf.sheen = material.sheen;
			surf.sheenColor = material.sheenColor;
			if ( material.sheenColorMap != -1 ) {

				let uvPrime = material.sheenColorMapTransform * vec3f( ${s}( vertexData,material.sheenColorMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.sheenColorMap, 0 );
				surf.sheenColor *= texColor.rgb;

			}

			surf.sheenRoughness = material.sheenRoughness;
			if ( material.sheenRoughnessMap != -1 ) {

				let uvPrime = material.sheenRoughnessMapTransform * vec3f( ${s}( vertexData,material.sheenRoughnessMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.sheenRoughnessMap, 0 );
				surf.sheenRoughness *= texColor.a;

			}
		`}

		// without iridescence these stay zero, so the film mix in the specular lobe drops out
		${Q(`IRIDESCENCE`)`
			surf.iridescence = material.iridescence;
			if ( material.iridescenceMap != -1 ) {

				let uvPrime = material.iridescenceMapTransform * vec3f( ${s}( vertexData,material.iridescenceMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.iridescenceMap, 0 );
				surf.iridescence *= texColor.r;

			}

			surf.iridescenceIor = material.iridescenceIor;
			surf.iridescenceThickness = material.iridescenceThicknessMaximum;
			if ( material.iridescenceThicknessMap != -1 ) {

				let uvPrime = material.iridescenceThicknessMapTransform * vec3f( ${s}( vertexData,material.iridescenceThicknessMap ), 1 );
				let texColor = ${a}( uvPrime.xy,material.iridescenceThicknessMap, 0 );

				surf.iridescenceThickness = mix(
					material.iridescenceThicknessMinimum,
					material.iridescenceThicknessMaximum,
					texColor.g,
				);

			}
		`}

		var specularColor = material.specularColor;
		if ( material.specularColorMap != -1 ) {

			let uvPrime = material.specularColorMapTransform * vec3f( ${s}( vertexData,material.specularColorMap ), 1 );
			let texColor = ${a}( uvPrime.xy,material.specularColorMap, 0 );
			specularColor *= texColor.rgb;

		}

		var specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != -1 ) {

			let uvPrime = material.specularIntensityMapTransform * vec3f( ${s}( vertexData,material.specularIntensityMap ), 1 );
			let texColor = ${a}( uvPrime.xy,material.specularIntensityMap, 0 );
			specularIntensity *= texColor.a;

		}

		// without anisotropy the strength stays zero and the frame follows the normal
		${Q(`ANISOTROPY`)`
			// extract the anisotropy magnitude vector in tangent space
			surf.anisotropyVector = material.anisotropy * vec2f( cos( material.anisotropyRotation ), sin( material.anisotropyRotation ) );
			if ( material.anisotropyMap != -1 ) {

				let uvPrime = material.anisotropyMapTransform * vec3f( ${s}( vertexData,material.anisotropyMap ), 1.0 );
				let aniTex = ${a}( uvPrime.xy,material.anisotropyMap, 0 );

				// map rg encode the direction ([-1,1]), b the strength; rotate + scale by the material anisotropy.
				let mapDir = aniTex.rg * 2.0 - vec2f( 1.0 );
				let mapStr = aniTex.b;
				let mapLen = length( mapDir );
				if ( mapLen > EPSILON ) {

					surf.anisotropyVector = mat2x2f(
						surf.anisotropyVector.x, surf.anisotropyVector.y,
						- surf.anisotropyVector.y, surf.anisotropyVector.x
					) * mapStr * mapDir / mapLen;

				}

			}
		`}

		surf.volumeParticle = false;
		surf.faceNormal = faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.diffuseRoughness = material.diffuseRoughness;
		surf.color = albedo.rgb;
		surf.emission = emission;
		surf.opacity = albedo.a;
		surf.roughness = roughness;

		surf.ior = material.ior;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// node material graphs replace the surface values. A point a graph discards passes through
		// TODO: build three.js' "setupDiffuseColor" in the graphs now that they can discard, so its color cascade applies
		var discarded = false;
		${Q(`MATERIAL_GRAPHS`)`
			${wu}( hit, vertexData, view, &surf, &discarded );
		`}

		surf.normal = ${Eu}( surf.normal, faceNormal, view );
		surf.normal = ${Tu}( surf.normal, faceNormal, view );

		var surfaceBasis = ${qc}( surf.normal );
		${Q(`ANISOTROPY`)`
			// adjust the surface basis to be oriented along the anisotropic vector, after the graphs that may replace it.
			// The strength is saturated as in three.js
			let anisotropyLength = length( surf.anisotropyVector );
			surf.anisotropy = saturate( anisotropyLength );
			if ( anisotropyLength > 0.0 && length( vertexData.tangent.xyz ) > 0.0 && vertexData.tangent.w != 0.0 ) {

				let anisotropyDir = surf.anisotropyVector / anisotropyLength;

				// re-orthonormalize the tangent against the shading normal so the frame stays orthonormal -
				// normal map adjustments will cause the normal and tangent to become non-orthonormal.
				let tangent = normalize( vertexData.tangent.xyz - surf.normal * dot( surf.normal, vertexData.tangent.xyz ) );
				let bitangent = cross( surf.normal, tangent ) * vertexData.tangent.w;

				surfaceBasis = mat3x3f(
					tangent * anisotropyDir.x + bitangent * anisotropyDir.y,
					bitangent * anisotropyDir.x - tangent * anisotropyDir.y,
					surf.normal
				);

			}
		`}

		// discarded and alpha tested surfaces below the cutoff are passed, like in "getHitOpacity"
		surf.color *= tint.rgb;
		let opacity = surf.opacity * tint.a;
		let alphaTested = discarded || opacity < material.alphaTest || opacity <= 0.0;
		surf.opacity = select( select( 1.0, opacity, material.transparent != 0 ), 0.0, alphaTested );
		surf.matte = material.matte != 0;

		let minRoughness = max( MIN_ROUGHNESS, blurRoughness );
		surf.roughness = clamp( surf.roughness, minRoughness, 1.0 );
		${Q(`SHEEN`)`
			surf.sheenRoughness = clamp( surf.sheenRoughness, minRoughness, 1.0 );
		`}

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = side == 1.0 || surf.transmission == 0.0;
		if ( surf.thinWall || surf.frontFace ) {

			surf.eta = 1.0 / surf.ior;

		} else {

			surf.eta = surf.ior;

		}
		surf.f0 = ${Jc}( surf.eta );

		// get the normal frames
		surf.normalBasis = surfaceBasis;
		surf.normalInvBasis = ${Kc}( surf.normalBasis );

		// the clearcoat's normal checks, roughness clamp and frame, after the graphs as for the base surface
		${Q(`CLEARCOAT`)`
			surf.clearcoatNormal = ${Eu}( surf.clearcoatNormal, faceNormal, view );
			surf.clearcoatNormal = ${Tu}( surf.clearcoatNormal, faceNormal, view );
			surf.clearcoatRoughness = clamp( surf.clearcoatRoughness, minRoughness, 1.0 );
			surf.clearcoatBasis = ${qc}( surf.clearcoatNormal );
			surf.clearcoatInvBasis = ${Kc}( surf.clearcoatBasis );
		`}

		return surf;
	}

`;M(`

	fn diffuseBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
		// See equation (4)

		let fl = schlickFresnel( NdotL, 0.0 );
		let fv = schlickFresnel( NdotV, 0.0 );

		let alpha = surf.roughness * surf.roughness;
		let bias = mix( 0.0, 0.5, alpha ) - 1;
		let energyFactor = mix( 1.0, 1.0 / 1.51, alpha );

		let rr = 2.0 * alpha * VdotH * VdotH;
		let retro = rr * ( fl + fv + fl * fv * ( rr + 2.0 * bias ) );
		let fresnel = ( 1.0 + bias * fl ) * ( 1.0f + bias * fv );

		// TODO: subsurface approx?

		return energyFactor * ( surf.color / PI ) * ( retro + fresnel );

	}

`,[X,Qc,Js]),M(`

	fn lambertBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		return surf.color / PI;

	}

`,[X,Js]);var ku=M(`

	fn specularBrdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f ) -> vec3f {

		let alphaT = alpha.x;
		let alphaB = alpha.y;

		let Vis = ggxSmithVisibility( V, L, alpha );
		let D = ggxDistribution( H, alpha );

		return vec3f( D * Vis );

	}

`,[bu,xu]),Au=M(`

	fn isMatchedIor( eta: f32 ) -> bool {

		return abs( eta - 1.0 ) < EPSILON;

	}

`,[X]),ju=M(`

	fn specularBtdf( V: vec3f, L: vec3f, H: vec3f, alpha: vec2f, eta: f32 ) -> vec3f {

		let NdotV = V.z;
		let NdotL = L.z;
		let HdotV = dot( V, H );
		let HdotL = dot( L, H );

		// Heaviside function for G term
		if ( NdotV * HdotV < 0.0 || NdotL * HdotL < 0.0 || HdotV * HdotL > 0.0 ) {

			return vec3f( 0.0 );

		}

		let G1_i = ggxShadowMaskG1( V, alpha );
		let G1_o = ggxShadowMaskG1( L, alpha );

		// separable G2 product, no height correlation
		let denom = eta * HdotV + HdotL;
		let Vis = G1_i * G1_o * abs( HdotV ) * abs( HdotL ) /
			( abs( NdotV ) * abs( NdotL ) * denom * denom );

		let F = dielectricFresnel( abs( HdotV ), eta );

		let D = ggxDistribution( H, alpha );

		return vec3f( ( 1 - F ) * D * Vis );

	}

`,[yu,xu,nl]),Mu=M(`

	fn thinWallTransmissionRoughness( alpha: f32, eta: f32 ) -> f32 {

		let t = 3.4 * ( eta - 1.0 ) * ( eta - 0.5 ) * ( eta - 0.5 ) / ( eta * eta * eta );
		return saturate( alpha * sqrt( max( t, 0.0 ) ) );

	}

`),Nu=`
	const WAVELENGTH_FIT_A = 21.71348444564851;
	const WAVELENGTH_FIT_X0 = 0.5554867905834258;
	const WAVELENGTH_FIT_Y0 = 0.021659159132699574;
	const WAVELENGTH_FIT_N = 0.9707633294863183;
`,Pu=M(`

	fn sampleDispersionWavelength( rand: f32 ) -> f32 {

		${Nu}
		let r = WAVELENGTH_FIT_N * rand + WAVELENGTH_FIT_Y0;
		let micrometers = - log( 1.0 / r - 1.0 ) / WAVELENGTH_FIT_A + WAVELENGTH_FIT_X0;
		return clamp( 1000.0 * micrometers, 380.0, 780.0 );

	}

`),Fu=M(`

	fn dispersionWavelengthPdf( wavelength: f32 ) -> f32 {

		${Nu}
		let cdf = 1.0 / ( 1.0 + exp( - WAVELENGTH_FIT_A * ( wavelength / 1000.0 - WAVELENGTH_FIT_X0 ) ) );
		let range = ( 780.0 - 380.0 ) / 1000.0;
		return WAVELENGTH_FIT_A * cdf * ( 1.0 - cdf ) * range / WAVELENGTH_FIT_N;

	}

`),Iu=M(`

	fn dispersionIor( ior: f32, dispersion: f32, wavelength: f32 ) -> f32 {

		let nd = max( ior, 1.0 );
		let scale = ( nd - 1.0 ) * max( dispersion, 0.0 ) / 20.0;
		let lambda = clamp( wavelength, 380.0, 780.0 );
		return max( nd + scale * ( 523655.0 / ( lambda * lambda ) - 1.5168 ), 1.0 );

	}

`),Lu=G(`shadingModel.storage.materials`),Ru=K(`bvhData.fns.sampleTrianglePoint`),zu=K(`shadingModel.fns.sampleTexel`),Bu=K(`bvhData.fns.getUvFromChannel`),Vu=J`

	fn getHitOpacity( materialIndex: u32, objectAlpha: f32, indices: vec3u, attributesOffset: u32, barycoord: vec3f, side: f32 ) -> f32 {

		let material = &${Lu}[ materialIndex ];
		if ( side != 0.0 && material.side != 0.0 && side != material.side ) {

			return 0.0;

		}

		if ( material.transparent == 0 && material.alphaTest <= 0.0 ) {

			return 1.0;

		}

		let vertex = ${Ru}( barycoord, indices, attributesOffset );
		var opacity = material.opacity * objectAlpha;
		if ( material.vertexColors == 1 ) {

			opacity *= ${K(`bvhData.fns.getColor`)}( vertex ).a;

		}

		if ( material.map != - 1 ) {

			let uv = ${Bu}( vertex, material.map );
			// TODO: the transform is read by index to work around a WebKit bug, which fails to compile a
			// matrix read through a storage pointer times a vector. Use "material" once it's fixed.
			let uvPrime = ${Lu}[ materialIndex ].mapTransform * vec3f( uv, 1 );
			opacity *= ${zu}( uvPrime.xy, material.map, 0 ).a;

		}

		if ( material.alphaMap != - 1 ) {

			let uv = ${Bu}( vertex, material.alphaMap );
			let uvPrime = ${Lu}[ materialIndex ].alphaMapTransform * vec3f( uv, 1 );
			opacity *= ${zu}( uvPrime.xy, material.alphaMap, 0 ).g;

		}

		// alpha tested surfaces below the cutoff and fully transparent ones are passed, and opaque alpha tested
		// surfaces are fully opaque
		if ( opacity < material.alphaTest || opacity <= 0.0 ) {

			return 0.0;

		}

		return select( 1.0, opacity, material.transparent != 0 );

	}

`,Hu=J`

	fn getHitTransmission( materialIndex: u32, indices: vec3u, attributesOffset: u32, barycoord: vec3f ) -> f32 {

		let material = &${Lu}[ materialIndex ];
		if ( material.transmission == 0.0 ) {

			return 0.0;

		}

		let vertex = ${Ru}( barycoord, indices, attributesOffset );
		var transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			// the transform is read by index, as in "getHitOpacity"
			let uv = ${Bu}( vertex, material.transmissionMap );
			let uvPrime = ${Lu}[ materialIndex ].transmissionMapTransform * vec3f( uv, 1 );
			transmission *= ${zu}( uvPrime.xy, material.transmissionMap, 0 ).r;

		}

		var metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			let uv = ${Bu}( vertex, material.metalnessMap );
			let uvPrime = ${Lu}[ materialIndex ].metalnessMapTransform * vec3f( uv, 1 );
			metalness *= ${zu}( uvPrime.xy, material.metalnessMap, 0 ).b;

		}

		return transmission * ( 1.0 - metalness );

	}

`,Uu=G(`bvhData.storage.objects`),Wu=K(`shadingModel.fns.getSurfaceRecord`),Gu=K(`shadingModel.materialGraphs.hasEmissionFn`),Ku=J`

	fn getHitEmission( objectIndex: u32, indices: vec3u, barycoord: vec3f, side: f32, faceNormal: vec3f, view: vec3f ) -> vec3f {

		let materialIndex = ${Uu}[ objectIndex ].materialIndex;
		let attributesOffset = ${Uu}[ objectIndex ].attributesOffset;
		let material = &${Lu}[ materialIndex ];
		if ( material.side != 0.0 && side != material.side ) {

			return vec3f( 0.0 );

		}

		// an emission graph runs with the rest of the material, at the point as a hit
		// TODO: only evaluate the graph fields the emission uses rather than the full surface record
		${Q(`MATERIAL_GRAPHS`)`
			if ( ${Gu}( material.graphIndex ) ) {

				var hit: ${qs};
				hit.barycoord = barycoord;
				hit.objectIndex = i32( objectIndex );
				hit.normal = faceNormal;
				hit.side = side;
				hit.indices = indices;

				var vertexData = ${Ru}( barycoord, indices, attributesOffset );
				let matrixWorld = ${Uu}[ objectIndex ].matrixWorld;
				vertexData.normal = normalize( transpose( ${Uu}[ objectIndex ].inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
				vertexData.tangent = vec4f( ( matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
				vertexData.position = ( matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

				let objectColor = ${Uu}[ objectIndex ].color;
				return ${Wu}( ${Lu}[ materialIndex ], objectColor, vertexData, hit, view, 0.0 ).emission;

			}
		`}

		var emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			let vertex = ${Ru}( barycoord, indices, attributesOffset );
			let uv = ${Bu}( vertex, material.emissiveMap );
			let uvPrime = ${Lu}[ materialIndex ].emissiveMapTransform * vec3f( uv, 1.0 );
			emission *= ${zu}( uvPrime.xy, material.emissiveMap, 0.0 ).rgb;

		}

		return emission;

	}

`,qu=J`

	fn applyDispersion( surf: ptr<function, SurfaceRecord>, wavelength: f32 ) -> bool {

		if ( surf.dispersion <= 0.0 || surf.ior <= 1.0 || surf.transmission <= 0.0 || surf.thinWall ) {

			return false;

		}

		surf.ior = ${Iu}( surf.ior, surf.dispersion, wavelength );
		surf.eta = select( surf.ior, 1.0 / surf.ior, surf.thinWall || surf.frontFace );
		surf.f0 = ${Jc}( surf.eta );
		return true;

	}

`,Ju=[[.362,442,.0624,.0374],[1.056,599.8,.0264,.0323],[-.065,501.1,.049,.0382]],Yu=[[.821,568.8,.0213,.0247],[.286,530.9,.0613,.0322]],Xu=[[1.217,437,.0845,.0278],[.681,459,.0385,.0725]],Zu=$e(le.spaces[ue].fromXYZ),Qu=[2.2719377,3.4647771,3.6605261],$u=M(`

	fn cieLobe( lambda: f32, center: f32, widthBelow: f32, widthAbove: f32 ) -> f32 {

		let t = ( lambda - center ) * select( widthAbove, widthBelow, lambda < center );
		return exp( - 0.5 * t * t );

	}

`),ed=e=>e.map(([e,t,n,r])=>`${e} * cieLobe( lambda, ${t}, ${n}, ${r} )`).join(` + `),td=J`

	${[$u]}
	fn dispersionColorWeight( wavelength: f32 ) -> vec3f {

		let lambda = clamp( wavelength, ${380}.0, ${780}.0 );
		let xyz = vec3f(
			${ed(Ju)},
			${ed(Yu)},
			${ed(Xu)},
		);

		let linearRgb = max( ${Zu} * xyz, vec3f( 0.0 ) );
		return linearRgb * vec3f( ${Qu.join(`, `)} ) / ${Fu}( lambda );

	}

`,nd=M(`

	fn fresnelMix( VdotH: f32, f0Color: vec3f, ior: f32, eta: f32, weight: f32, base: vec3f, layer: vec3f ) -> vec3f {

		var f0 = iorToF0( ior ) * f0Color;
		f0 = min( f0, vec3f( 1.0 ) );

		// reflect all light on total internal reflection, matching the WebGL evaluateFresnel function
		var fr = vec3f( 1.0 );
		if ( ! totalInternalReflection( abs( VdotH ), eta ) ) {

			fr = schlickFresnelVec( abs( VdotH ), f0, vec3f( 1.0 ) );

		}

		let maxFr = max( max( fr.r, fr.g ), fr.b );

		return ( 1.0 - weight * maxFr ) * base + weight * fr * layer;

	}

`,[$c,Jc,el]),rd=J`

	fn evalSensitivity( OPD: f32, shift: vec3f ) -> vec3f {

		let phase = 2.0 * ${Math.PI} * OPD * 1.0e-9;
		const val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
		const pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
		const _var = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);

		var xyz = val * sqrt(2.0 * ${Math.PI} * _var) * cos(pos * phase + shift) * exp(-phase * phase * _var);
		xyz.x += 9.7470e-14 * sqrt(2.0 * ${Math.PI} * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
		xyz /= 1.0685e-7;

		let rgb = ${Zu} * xyz;
		return rgb;

	}

`,id=M(`

	fn iridescentFresnel(
		cosTheta1: f32, baseF0: vec3f, iridescenceIor: f32,
		outsideIor: f32, iridescenceThickness: f32,
	) -> vec3f {

		let sinTheta2Sq = pow( outsideIor / iridescenceIor, 2.0 ) * ( 1.0 - pow( cosTheta1, 2.0 ) );
		let cosTheta2Sq = 1.0 - sinTheta2Sq;

		// Handle total internal reflection
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		let cosTheta2 = sqrt( cosTheta2Sq );

		// First interface: air -> iridescent thin film
		let R0 = iorToF0General( iridescenceIor, outsideIor );
		let R12 = schlickFresnel( cosTheta1, R0 );
		let R21 = R12;
		let T121 = 1.0 - R12;
		let phi12 = select( 0.0, PI, iridescenceIor < outsideIor );
		let phi21 = PI - phi12;

		// Second interface: iridescent thin film -> base material
		let baseIor = fresnel0ToIor( clamp( baseF0, vec3( 0.0 ), vec3( 0.9999 ) ) ); // guard against 1.0
		let R1 = iorToF0GeneralVec( baseIor, vec3( iridescenceIor ) );
		var R23 = schlickFresnelVec( cosTheta2, R1, vec3( 1.0 ) );

		// Handle total internal reflection at the film -> base interface
		// NOTE: Added separately from the original implementation. Is this correct?
		R23 = select( R23, vec3( 1.0 ), totalInternalReflectionVec( cosTheta2, vec3( iridescenceIor ) / baseIor ) );
		let phi23 = select( vec3( 0.0 ), vec3( PI ), baseIor < vec3( iridescenceIor ) );

		// Phase shift
		let OPD = 2.0 * iridescenceIor * iridescenceThickness * cosTheta2;
		let phi = vec3( phi21 ) + phi23;

		// Analytical integration
		// Compound terms
		let R123 = clamp( R12 * R23, vec3( 1e-5 ), vec3( 0.9999 ) );
		let r123 = sqrt( R123 );
		let Rs = T121 * T121 * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		let C0 = R12 + Rs;
		var I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		var Cm = Rs - T121;
		for (var m = 1; m <= 2; m += 1) {

			Cm *= r123;
			let Sm = 2.0 * evalSensitivity( f32( m ) * OPD, f32( m ) * phi );
			I += Cm * Sm;

		}

		return max( I, vec3(0.0) );

	}

`,[Yc,Xc,Qc,Zc,rd,tl]),ad=(e=id)=>J`

	fn transmissionFresnel( cosTheta: f32, surf: ${Js} ) -> ${Gs} {

		var result: ${Gs};
		let cosine = saturate( abs( cosTheta ) );
		let matchedIor = ${Au}( surf.eta );
		let airIncident = surf.thinWall || surf.frontFace;
		let dielectricFresnel = ${nl}( cosine, surf.eta );

		// Keep matched media transparent unless a real thin-film layer is present. This avoids
		// introducing the non-physical Schlick F90 reflection produced by KHR_materials_specular
		// when the substrate itself has no IOR boundary.
		var reflectance = vec3f( 0.0 );
		if ( ! matchedIor ) {

			let specularF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
			let dielectricReflectance = select(
				vec3f( dielectricFresnel ),
				${$c}( cosine, specularF0, vec3f( 1.0 ) ),
				airIncident,
			);
			reflectance = surf.specularIntensity * dielectricReflectance;

		}

		reflectance = clamp( reflectance, vec3f( 0.0 ), vec3f( 1.0 ) );
		var transmittance = vec3f( 1.0 ) - reflectance;

		${Q(`IRIDESCENCE`)`
			if ( surf.iridescence > 0.0 ) {

				// The media on either side of the film are air outside and the volume interior as
				// the base. Swap them on interior hits so film-interface TIR remains possible.
				let outsideIor = select( surf.ior, 1.0, airIncident );
				let filmBaseIor = select( 1.0, surf.ior, airIncident );
				let filmReflectance = clamp( ${e}(
					cosine,
					vec3f( ${Jc}( filmBaseIor ) ),
					surf.iridescenceIor,
					outsideIor,
					surf.iridescenceThickness,
				), vec3f( 0.0 ), vec3f( 1.0 ) );

				reflectance = mix( reflectance, filmReflectance, surf.iridescence );
				transmittance = mix( transmittance, vec3f( 1.0 ) - filmReflectance, surf.iridescence );

			}
		`}

		result.reflectance = reflectance;
		result.transmittance = transmittance;

		// Include the base-color tint in the transmission energy, as Cycles does when it
		// computes the glass reflection probability from its two tinted coefficients.
		let reflectEnergy = dot( reflectance, vec3f( 1.0 / 3.0 ) );
		let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
		let transmitEnergy = dot( transmittance * transmissionTint, vec3f( 1.0 / 3.0 ) );
		let totalEnergy = reflectEnergy + transmitEnergy;
		result.reflectProbability = select( 0.0, reflectEnergy / max( totalEnergy, EPSILON ), totalEnergy > EPSILON );

		return result;

	}

`,od=M(`

	fn conductorFresnel( VdotH: f32, f0: vec3f, specular: vec3f ) -> vec3f {

		return specular * schlickFresnelVec( abs( VdotH ), f0, vec3f( 1 ) );

	}

`,[$c]),sd=M(`

	fn fresnelCoat( VdotNc: f32, ior: f32, base: vec3f, layer: vec3f, weight: f32 ) -> vec3f {

		let f0 = iorToF0( ior );
		let F = schlickFresnel( abs( VdotNc ), f0 );

		return mix( base, layer, weight * F );

	}

`,[Jc,Qc]),cd=e=>J`

	fn albedo(
		eta: f32,
		includeFresnel: bool,
		includeRefraction: bool,
		globalId: vec3u,
		layer: u32,
	) -> void {

		// The matched-IOR limit is a unit-energy delta transmission event, so it cannot
		// be integrated with the rough BTDF below.
		if ( includeRefraction && ${Au}( eta ) ) {

			textureStore( ${e}, vec3( globalId.xy, layer ), vec4( 1.0 ) );
			return;

		}

		// sample the brdf directions in a grid pattern
		const GRID_SIZE = 64u;

		// TODO: this sampling means that energy at 0.0 & 1.0 roughness (and 0 and 90deg cos) are never
		// written to the texture due to the half texel inset, resulting in small, though possibly noticeable,
		// error in common cases.
		let dimensions = textureDimensions( ${e} ).xy;
		let uv = ( vec2f( globalId.xy ) + vec2f( 0.5 ) ) / vec2f( dimensions );

		let cosThetaO = uv.x;
		let roughness = uv.y;
		let alpha = roughness * roughness;

		let wo = vec3( sqrt( 1 - cosThetaO * cosThetaO ), 0 , cosThetaO );

		let f0 = ${Jc}( eta );

		var result = 0.0;
		for ( var x = 0u; x < GRID_SIZE; x++ ) {

			for ( var y = 0u; y < GRID_SIZE; y++ ) {

				// calculate the half vector to sample
				let gridPoint = vec2f( vec2u( x, y ) ) + vec2f( 0.5 );
				let sampleUv = gridPoint / f32( GRID_SIZE );
				let wh = ${_u}( wo, vec2( alpha ), sampleUv );

				var f = 1.0;
				if ( includeFresnel ) {

					// use the exact dielectric fresnel so the table agrees with the fresnel used
					// for lobe sampling
					f = ${nl}( dot( wo, wh ), eta );

				}

				// air-incident reflection is evaluated with schlick in bsdfEval - only the
				// volume-incident ( TIR ) glass reflection uses the exact fresnel
				var reflectionF = f;
				if ( eta < 1.0 ) {

					reflectionF = ${Qc}( dot( wo, wh ), f0 );

				}

				// reflection lobe - samples landing below the surface are lost
				let wi = - reflect( wo, wh );
				let reflectionPdf = ${Su}( wo, wh, vec2f( alpha ) );
				if ( wi.z > 0.0 && reflectionPdf != 0.0 ) {

					let specular = ${ku}( wo, wi, wh, vec2f( alpha ) );
					result += reflectionF * specular.x * wi.z / reflectionPdf;

				}

				// refraction lobe - the btdf carries its own ( 1 - F ) fresnel weight, and
				// samples landing back above the surface are lost
				if ( includeRefraction ) {

					let wiRefract = refract( - wo, wh, eta );
					if ( wiRefract.z < 0.0 ) {

						let transmission = ${ju}( wo, wiRefract, wh, vec2f( alpha ), eta );
						let pdf = ${Cu}( wo, wiRefract, wh, vec2f( alpha ), eta );
						if ( pdf != 0.0 ) {

							result += transmission.x * abs( wiRefract.z ) / pdf;

						}

					}

				}

			}

		}

		result /= f32( GRID_SIZE * GRID_SIZE );

		textureStore( ${e}, vec3( globalId.xy, layer ), vec4( result ) );

	}

`,ld=bc,ud=2147483648,dd=1073741824,fd=1073741823,pd=class extends Z{constructor(){let e={envInfo:{value:null},lightsInfo:{value:null},outputTarget:cn(oc()).toReadWrite(),sampleCountTarget:cn(sc()).toReadWrite(),offset:F(new E),tileSize:F(new E),globalSeed:F(0,`uint`),maxBounces:F(5,`uint`),maxTransparentBounces:F(5,`uint`),maxSubsurfaceBounces:F(256,`uint`),maxFogBounces:F(0,`uint`),cameraInVolume:F(1,`uint`),misEnabled:F(1,`uint`),maxSamples:F(0,`uint`),filterGlossy:F(1),backgroundInfo:{value:null},transmissiveBackground:F(1),accumulateAux:F(0,`uint`),auxTarget:cn(cc()).toReadWrite(),textures:Et(new r),textureSampler:yt(new r),globalId:P},t=G(`bvhData.fns.raycastFirstHit.outputType`),n=K(`bvhData.fns.raycastFirstHit`),i=K(`bvhData.fns.raycastShadow`),a=K(`bvhData.fns.sampleTrianglePoint`),o=K(`shadingModel.fns.getSurfaceRecord`),s=K(`bvhData.fns.getCameraRay`),c=K(`shadingModel.fns.bsdfSample`),l=K(`shadingModel.fns.bsdfEvalPdf`),u=K(`shadingModel.fns.getMaterialMedium`),d=K(`shadingModel.fns.applyDispersion`),f=K(`shadingModel.fns.isAuxSurface`),p=K(`shadingModel.fns.isMatte`),m=G(`shadingModel.storage.materials`),h=G(`bvhData.storage.objects`),g=Do(`envInfo.value.getTotalSum`,e),_=Do(`envInfo.value.intensityNode`,e),v=Do(`envInfo.value.sampleColor`,e),y=Do(`envInfo.value.getDirPdf`,e),b=Do(`backgroundInfo.value.sampleColor`,e),x=Oo(`lightsInfo.value.getDirectLight`,e),S=Oo(`lightsInfo.value.getLightHits`,e),C=Oo(`lightsInfo.value.getEnvironmentPdf`,e),w=Oo(`lightsInfo.value.getEmissiveHitWeight`,e),T=Oo(`lightsInfo.value.sampleLight`,e),ee=J`
			fn getLightContribution(
				lightRec: ${Zs}, evalColor: vec3f, evalPdf: f32, hitPoint: vec3f, hitNormal: vec3f, stack: ${Ul},
				throughput: vec3f, bounce: u32, maxBounces: u32,
			) -> vec3f {

				if ( evalPdf <= 0.0 ) {

					return vec3f( 0.0 );

				}

				// the shadow ray toward the light
				var shadowRay: ${q};
				${Ol}( hitPoint, hitNormal, lightRec.direction, lightRec.dist, &shadowRay );
				let mediumDepth = ${lu}( stack, shadowRay.maxDist );

				// opaque occlusion, and the light let through by the partially transparent surfaces and the volumes passed
				var shadowHit: ${t};
				let occluded = ${i}( shadowRay, &shadowHit );
				let transmittance = ${uu}( mediumDepth + shadowHit.fogDepth, shadowHit.occlusion );
				if ( occluded ) {

					return vec3f( 0.0 );

				}

				return ${x}(
					lightRec.pdf, lightRec.emission, lightRec.lightType, evalColor, evalPdf,
					transmittance, shadowHit.skippedOcclusion, throughput, bounce + 1u, maxBounces,
				);

			}
		`,D=J`

			fn compute(

				// indices and target
				globalId: vec3u,

				// tiles
				offset: vec2u,
				tileSize: vec2u,

				// settings
				globalSeed: u32,
				maxBounces: u32,
				maxTransparentBounces: u32,
				maxSubsurfaceBounces: u32,
				maxFogBounces: u32,
				cameraInVolume: u32,
				misEnabled: u32,
				maxSamples: u32,
				filterGlossy: f32,

				transmissiveBackground: u32,
				accumulateAux: u32,

			) -> void {

				// make sure we don't bleed over the edge of our tile
				if ( globalId.x >= tileSize.x || globalId.y >= tileSize.y ) {

					return;

				}

				// to screen coordinates
				let indexUV = offset + globalId.xy;
				let targetDimensions = textureDimensions( ${e.outputTarget} );
				if ( indexUV.x >= targetDimensions.x || indexUV.y >= targetDimensions.y ) {

					return;

				}

				// skip the pixel once it has hit the sample limit
				let sampleCount = textureLoad( ${e.sampleCountTarget}, indexUV ).r & ${fd}u;
				if ( maxSamples != 0u && sampleCount >= maxSamples ) {

					return;

				}

				// the sample count indexes the pixel's sequence, as in the wavefront, and the global seed gives each render its own
				${Vc}( globalSeed, indexUV.xy, sampleCount, 0 );

				// scene ray
				var ray: ${q};
				if ( ! ${s}( indexUV, ${Wc}( ${0} ), vec2f( targetDimensions ), &ray ) ) {

					// a declined pixel never takes a sample, so with a cap it counts as finished
					if ( maxSamples != 0u ) {

						textureStore( ${e.sampleCountTarget}, indexUV, vec4( maxSamples ) );

					}

					return;

				}

				ray.direction = normalize( ray.direction );

				// CameraRayKernel
				// path state
				var resultColor = vec4f( 0, 0, 0, 1 );
				var throughputColor = vec3f( 1.0 );
				var scatterPdf = 1.0;
				var minPdf = 1.0;
				var isFullyTransmissive = true;

				// alpha pass throughs move the traversal start, "rayStart" along the ray, and keep the origin for MIS
				var alphaDepth = 0u;
				var rayStart = 0.0;
				var maxDist = ray.maxDist;
				var traceOrigin = ray.origin;

				// negative until the first dispersive hit applies its weight
				${Q(`TRANSMISSION`)`
					var dispersionWavelength = - ${Pu}( ${Uc}( ${7} ) );
				`}

				// scatter events in subsurface walks and fog, counted apart from bounces
				var subsurfaceBounces = 0u;
				var fogBounces = 0u;

				// set after a subsurface scatter, where no light is sampled
				var mediumScattered = false;

				// CameraMediumKernel
				// the medium the camera ray starts in
				var cameraStack = ${iu}();
				if ( cameraInVolume != 0u ) {

					cameraStack = ${au}( ray.origin );

				}

				var medium = ${ou}( cameraStack );

				// added last, a camera miss overwrites the pixel with the background
				var lightHitColor = vec3f( 0.0 );
				var cameraHitLight = false;

				// the denoiser's albedo and normal, from the first scatter, or the last mirror or transmission hit
				var auxFound = false;
				var auxAlbedo = vec3f( 0.0 );
				var auxNormal = vec3f( 0.0 );

				for ( var bounce = 0u; bounce < maxBounces; bounce ++ ) {

					// TraceRayKernel
					// trace the queued segment, in fog up to a sampled scatter distance as "queueRay" does
					var traceRay = Ray( traceOrigin, ray.direction, 0.0 );
					// the records declared in this loop are initialized explicitly: Chrome on Linux keeps a struct's values from the
					// previous iteration instead of zeroing it, and a stale hit would cull every surface farther than it
					var hitResult = ${t}();
					var didHitSurface = false;
					var scatterDist = 0.0;
					if ( medium.subsurface == 0u ) {

						${Q(`FOG`)`
							scatterDist = ${mu}( medium, throughputColor, ${Wc}( ${8} ) );
						`}
						traceRay.maxDist = select( maxDist, select( scatterDist, min( maxDist, scatterDist ), maxDist > 0.0 ), scatterDist > 0.0 );
						didHitSurface = ${n}( traceRay, &hitResult );

					}

					// SubsurfaceKernel
					// walk a path inside a subsurface medium, scatter by scatter, until it reaches a surface or ends
					if ( medium.subsurface != 0u ) {

						var isWalkTerminated = false;
						loop {

							var stepWeight = vec3f( 0.0 );
							let walkStep = ${gu}(
								medium, throughputColor, maxSubsurfaceBounces,
								&traceRay, &hitResult, &stepWeight, &subsurfaceBounces,
							);
							throughputColor *= stepWeight;

							if ( walkStep == ${1}u ) {

								didHitSurface = hitResult.didHit;
								break;

							} else if ( walkStep == ${2}u ) {

								isWalkTerminated = true;
								break;

							}

							mediumScattered = true;
							isFullyTransmissive = false;
							${Hc}();

						}

						if ( isWalkTerminated ) {

							break;

						}

						// the walk ends with a segment from its last scatter
						ray.origin = traceRay.origin;
						ray.direction = traceRay.direction;
						rayStart = 0.0;
						traceOrigin = ray.origin;

					}

					// LogicKernel
					let surfaceDist = select( ${Tl}, hitResult.dist, didHitSurface );

					// the segment's medium weight. In fog it scatters at its sampled distance unless a surface is nearer
					throughputColor *= ${hu}( medium, throughputColor, scatterDist, surfaceDist );
					var segmentDist = surfaceDist;
					var didHit = didHitSurface;
					${Q(`FOG`)`
						let isFogScatter = scatterDist > 0.0 && scatterDist < surfaceDist;
						segmentDist = select( surfaceDist, scatterDist, isFogScatter );
						didHit = didHitSurface || isFogScatter;
					`}

					// MIS against the light sampling at the previous vertex. None for camera segments or subsurface scatters
					let isMISWeighted = misEnabled != 0u && bounce > 0u && ! mediumScattered;

					// area lights crossed along the segment
					let segmentLightHits = ${S}( ray.origin, ray.direction, rayStart, rayStart + segmentDist, throughputColor, scatterPdf, isMISWeighted, bounce );
					lightHitColor += segmentLightHits.rgb;
					cameraHitLight = cameraHitLight || ( bounce == 0u && segmentLightHits.a > 0.0 );

					// next event estimation. The vertex below evaluates the bsdf or phase function toward the light. A fog
					// scatter has no surface, its position is measured along the ray from the origin
					var position = traceOrigin + ray.direction * segmentDist;
					${Q(`FOG`)`
						if ( isFogScatter ) {

							position = ray.origin + ray.direction * ( rayStart + scatterDist );

						}
					`}

					// the MIS weight of the hit's emission against sampling it as a light from the previous vertex
					var emissionWeight = 1.0;
					if ( isMISWeighted && didHitSurface ) {

						emissionWeight = ${w}( ray.origin, position, hitResult.normal, hitResult.objectIndex, hitResult.indices.w, scatterPdf );

					}

					var lightRec = ${Zs}();
					if ( didHit ) {

						if ( misEnabled != 0u ) {

							lightRec = ${T}( position, ${Gc}( ${5} ) );

						}

					} else {

						// escaped: the environment, or the background for camera segments and fully transmissive paths
						if ( bounce > 0u && ! isFullyTransmissive ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								// weighted against the light sampling choosing the environment
								let envPdf = ${C}( ray.origin, ray.direction );
								misWeight = select( 1.0, ${xl}( scatterPdf, envPdf ), envPdf > 0.0 );

							}

							let environment = ${v}( ray.direction ).rgb * throughputColor * misWeight;
							let environmentLight = ${al}( environment, bounce );
							resultColor += vec4f( environmentLight, 0.0 );

						} else {

							// the background, blended by the transmissive background mode
							let rng = ${Wc}( ${1} );
							let bg = ${b}( ray.direction, rng );
							if ( bounce == 0u ) {

								// camera ray
								let background = ${al}( bg.a * bg.rgb, bounce );
								resultColor = vec4f( background, bg.a );

							} else {

								// seen through transmissive surfaces
								let env = ${v}( ray.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;

								var misWeight = 1.0;
								if ( misEnabled != 0u && ${g}() > 0.0 && ${_} > 0.0 ) {

									let envPdf = ${y}( ray.direction );
									misWeight = ${xl}( scatterPdf, envPdf );

								}

								if ( transmissiveBackground == ${0}u ) {

									// display the env map through transmissive surfaces
									let background = ${al}( env.rgb * throughputColor * misWeight, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${2}u ) {

									// fade the background by the throughput color average
									let background = ${al}( bg.a * bg.rgb * throughputColor * misWeight, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * misWeight;
									let background = ${al}( light * throughputColor, bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						break;

					}

					// MaterialKernel
					// the vertex: its light evaluation, next direction, and where the bounce and shadow rays start. The shadow
					// ray leaves the hit point, offset off the surface along its normal, which stays zero in fog
					var scatterRec = ${Us}();
					var lightEvalColor = vec3f( 0.0 );
					var lightEvalPdf = 0.0;
					var bounceOrigin = position;
					var shadowHitPoint = position;
					var shadowHitNormal = vec3f( 0.0 );
					var shadowStack = medium.stack;
					var keepsScatterPdf = false;
					var emission = vec3f( 0.0 );
					var isTerminated = false;

					// the hit as staged by the wavefront. A fog scatter has no surface
					var hit = ${qs}();
					hit.bounce = bounce;

					// without fog the surface branch below is a plain block
					${Q(`FOG`)`
						if ( isFogScatter ) {

							// a fog scatter. The phase function is its own pdf. Out of fog bounces the path ends here
							lightEvalPdf = ${bl}( dot( ray.direction, lightRec.direction ), medium.anisotropy );
							lightEvalColor = vec3f( lightEvalPdf );
							scatterRec.direction = ${yl}( ray.direction, medium.anisotropy, ${Wc}( ${9} ) );
							scatterRec.pdf = ${bl}( dot( ray.direction, scatterRec.direction ), medium.anisotropy );
							scatterRec.color = vec3f( scatterRec.pdf );
							isTerminated = fogBounces >= maxFogBounces;
							isFullyTransmissive = false;
							fogBounces ++;

						} else
					`} {

						hit.barycoord = hitResult.barycoord;
						hit.objectIndex = i32( hitResult.objectIndex );
						hit.normal = hitResult.normal;
						hit.side = hitResult.side;
						hit.indices = hitResult.indices.xyz;
						hit.dist = hitResult.dist;

						// whole structs, not pointer aliases, which Safari fails to compile
						let objectInfo = ${h}[ hit.objectIndex ];
						let materialInfo = ${m}[ objectInfo.materialIndex ];

						var vertexData = ${a}( hit.barycoord, hit.indices, objectInfo.attributesOffset );
						vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
						vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
						vertexData.position = ( objectInfo.matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

						let view = - ray.direction;

						// blur glossy surfaces after low pdf bounces, Cycles' filter glossy
						let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * minPdf, 0.0, 1.0 ) ) * 0.5;

						var surface = ${o}( materialInfo, objectInfo.color, vertexData, hit, view, blurRoughness );
						let materialMedium = ${u}( objectInfo.materialIndex );

						// a matte surface hit by the camera renders transparent. Lights passed stay, added after the loop
						let isMatte = ${p}( surface ) && hit.bounce == 0u;
						if ( isMatte ) {

							resultColor = vec4f( 0.0 );
							break;

						}

						// pass through partially transparent surfaces by chance, and fog boundaries always, advancing the
						// alpha depth but not the bounce
						let passesThrough = ${Q(`FOG`)`materialMedium.fogVolume ||`} ${Uc}( ${50} ) > surface.opacity;
						if ( passesThrough ) {

							// out of transparent bounces
							if ( alphaDepth >= maxTransparentBounces ) {

								break;

							}

							${Q(`FOG`)`
								if ( materialMedium.fogVolume ) {

									var stack = medium.stack;
									if ( hit.side > 0.0 ) {

										${nu}( &stack, objectInfo.materialIndex );

									} else {

										${ru}( &stack, objectInfo.materialIndex );

									}

									medium = ${ou}( stack );

								}
							`}

							// restart the traversal past the surface. The ray keeps its origin
							traceOrigin = ${sl}( vertexData.position.xyz, ray.direction, hit.normal );
							maxDist = max( maxDist - hit.dist, 0.0 );
							rayStart += hit.dist;
							alphaDepth ++;
							${Hc}();
							bounce --;
							continue;

						}

						// dispersion, with the hero wavelength's weight applied at the first dispersive hit
						${Q(`TRANSMISSION`)`
							let wavelength = abs( dispersionWavelength );
							if ( ${d}( &surface, wavelength ) && dispersionWavelength < 0.0 ) {

								dispersionWavelength = wavelength;
								throughputColor *= ${td}( wavelength );

							}
						`}

						// emission, gathered below
						emission = surface.emission * emissionWeight;

						// the previous vertex's light sample already passed a surface hidden from shadow rays, so this one
						// skips lights behind it. Camera rays have no previous light sample
						let isShadowHidden = isMISWeighted && objectInfo.visibleToShadowRays == 0u;
						if ( isShadowHidden && dot( lightRec.direction, hit.normal ) < 0.0 ) {

							lightRec.pdf = 0.0;

						}

						// evaluate the bsdf toward the light. The pdf is 0 without NEE
						if ( lightRec.pdf > 0.0 ) {

							let evalRec = ${l}( hit, surface, view, lightRec.direction );
							lightEvalColor = evalRec.color;
							lightEvalPdf = evalRec.pdf;
							shadowHitPoint = vertexData.position.xyz;
							shadowHitNormal = hit.normal;
							shadowStack = ${su}(
								medium.stack, objectInfo.materialIndex, hit.side, ! materialMedium.volume,
								ray.direction, lightRec.direction, hit.normal,
							);

						}

						// sample the next bounce direction
						scatterRec = ${c}( hit, surface, view );

						// the denoiser's albedo and normal, from the first scatter
						if ( ! auxFound ) {

							auxFound = ${f}( surface, scatterRec );
							auxAlbedo = saturate( throughputColor * surface.color );
							auxNormal = surface.normal;

						}

						isTerminated = all( scatterRec.color == vec3f( 0.0 ) ) || ${il}( scatterRec );
						isFullyTransmissive = isFullyTransmissive && scatterRec.isTransmissive;

						// transmitting through a surface hidden from shadow rays keeps the previous vertex's pdf for MIS, like
						// an alpha pass through
						keepsScatterPdf = isShadowHidden && scatterRec.isTransmissive;

						// track the smallest pdf seen along the path for the glossy filter
						minPdf = min( minPdf, scatterRec.pdf );

						// refracting through a volume's surface enters or exits it
						if ( scatterRec.isTransmissive && materialMedium.volume ) {

							var stack = medium.stack;
							if ( hit.side > 0.0 ) {

								${nu}( &stack, objectInfo.materialIndex );

							} else {

								${ru}( &stack, objectInfo.materialIndex );

							}

							// a subsurface volume isn't on the stack, refracting into one starts a walk through it
							medium = ${ou}( stack );
							if ( hit.side > 0.0 && ${eu}( objectInfo.materialIndex ) ) {

								medium = ${tu}( objectInfo.materialIndex );
								medium.stack = stack;

							}

						}

						bounceOrigin = ${sl}( vertexData.position.xyz, scatterRec.direction, hit.normal );

					}

					// finished paths skip the bounce but still gather the vertex's light below
					let newBounce = hit.bounce + 1u;
					isTerminated = isTerminated || newBounce >= maxBounces;

					// Russian roulette from the second vertex on, as in Cycles' path_state_continuation_probability
					if ( ! isTerminated && hit.bounce >= 1u ) {

						let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
						let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
						isTerminated = rrProb <= 0.0 || ${Uc}( ${6} ) > rrProb;
						if ( ! isTerminated ) {

							// fold the survival boost into the scatter color
							scatterRec.color /= rrProb;

						}

					}

					// LogicKernel, resolving the vertex on its next pass
					// the vertex's light sample and emission, with the pre-scatter throughput, clamped at the segment's depth
					if ( lightRec.pdf > 0.0 ) {

						let directLight = ${ee}( lightRec, lightEvalColor, lightEvalPdf, shadowHitPoint, shadowHitNormal, shadowStack, throughputColor, bounce, maxBounces );
						resultColor += vec4f( directLight, 0.0 );

					}

					resultColor += vec4f( ${al}( throughputColor * emission, bounce ), 0.0 );

					if ( isTerminated ) {

						break;

					}

					// apply the scatter across the next segment
					throughputColor *= scatterRec.color / scatterRec.pdf;
					scatterPdf = select( scatterRec.pdf, scatterPdf, keepsScatterPdf );
					mediumScattered = false;
					if ( all( throughputColor == vec3f( 0.0 ) ) ) {

						break;

					}

					// MaterialKernel
					// the next segment starts at the bounce origin
					ray.origin = bounceOrigin;
					ray.direction = scatterRec.direction;
					rayStart = 0.0;
					maxDist = 0.0;
					traceOrigin = ray.origin;

					${Hc}();

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHitColor, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				let nextSampleCount = sampleCount + 1;
				// store the color rows top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, targetDimensions.y - 1u - indexUV.y );

				// the color is updated in place
				let prevColor = ${lc}( ${e.outputTarget}, colorIndex );
				let blendedColor = ${wl}( prevColor, resultColor, 1.0 / f32( nextSampleCount ) );
				textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${dd}u | nextSampleCount ) );
				${uc}( ${e.outputTarget}, colorIndex, blendedColor );

				// the auxiliary images are blended the same way, in the same row order
				if ( accumulateAux != 0u ) {

					var auxPacked: vec3u;
					for ( var layer = 0u; layer < ${3}u; layer ++ ) {

						auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

					}

					auxPacked = ${ac}( auxPacked, auxAlbedo, auxNormal, 1.0 / f32( nextSampleCount ) );
					for ( var layer = 0u; layer < ${3}u; layer ++ ) {

						textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

					}

				}

			}`;super(D(e)),this.defineUniformAccessors(e)}},md=class extends Z{constructor(){let e={globalId:P,outputTarget:cn(new Re(1,1)).toWriteOnly()},t=J`
			fn compute( globalId: vec3u ) -> void {

				textureStore( ${e.outputTarget}, ${()=>e.outputTarget.value.isArrayTexture?`globalId.xy, globalId.z`:`globalId.xy`}, vec4( 0, 0, 0, 0 ) );

			}
		`;super(t(e)),this.defineUniformAccessors({target:e.outputTarget})}},hd=4294967296,gd=new N({minSamples:{type:`uint`,atomic:!0},maxSamples:{type:`uint`,atomic:!0},totalLo:{type:`uint`,atomic:!0},totalHi:{type:`uint`,atomic:!0},pixelCount:{type:`uint`,atomic:!0},finishedCount:{type:`uint`,atomic:!0}},`SampleCounters`),_d=class extends Z{constructor(){let e={counters:j(new I(1,1),gd)},t=J`
			fn compute() -> void {

				atomicStore( &${e.counters}[ 0 ].minSamples, 0xFFFFFFFFu );
				atomicStore( &${e.counters}[ 0 ].maxSamples, 0u );
				atomicStore( &${e.counters}[ 0 ].totalLo, 0u );
				atomicStore( &${e.counters}[ 0 ].totalHi, 0u );
				atomicStore( &${e.counters}[ 0 ].pixelCount, 0u );
				atomicStore( &${e.counters}[ 0 ].finishedCount, 0u );

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},vd=class extends Z{constructor(){let e={globalId:P,maxSamples:F(0,`uint`),counters:j(new I(1,1),gd),sampleCountTarget:cn(new Re(1,1)).toReadOnly()},t=J`
			fn compute( globalId: vec3u, maxSamples: u32 ) -> void {

				let targetDimensions = textureDimensions( ${e.sampleCountTarget} );
				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				// pixels without a camera ray aren't part of the image, so skip rather than count zero
				let combinedField = textureLoad( ${e.sampleCountTarget}, globalId.xy ).r;
				if ( ( combinedField & ${dd}u ) == 0u ) {

					return;

				}

				let samples = combinedField & ${fd}u;

				atomicMin( &${e.counters}[ 0 ].minSamples, samples );
				atomicMax( &${e.counters}[ 0 ].maxSamples, samples );
				atomicAdd( &${e.counters}[ 0 ].pixelCount, 1u );

				if ( maxSamples != 0u && samples >= maxSamples ) {

					atomicAdd( &${e.counters}[ 0 ].finishedCount, 1u );

				}

				// the sum overflowed if it came out smaller than the value already there, so carry
				// the wrap into "totalHi"
				let previousTotal = atomicAdd( &${e.counters}[ 0 ].totalLo, samples );
				if ( previousTotal + samples < previousTotal ) {

					atomicAdd( &${e.counters}[ 0 ].totalHi, 1u );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},yd=0,bd=1,xd=class{constructor(e){this.renderer=e,this.maxBounces=15,this.frameBudget=25e4,this.maxTransparentBounces=15,this.maxSubsurfaceBounces=256,this.maxFogBounces=0,this.lowResMode=!1,this.stableNoise=!0,this.cameraInVolume=!0,this.clampDirect=F(0),this.clampIndirect=F(10),this.maxSamples=0,this.compiling=!1,this.timing={count:0,frameTime:0,frameBudget:0,frameWork:0},this._renderTask=null,this._compileState=new WeakMap,this._timestampUIDs=null,this._timingFrame=!1,this.gpuTimer=null,this.outputTarget=oc(`Output`),this.sampleCountTarget=sc(`Sample Count`),this.sampleCountClearKernel=new md().setWorkgroupSize(8,8,1),this.outputTargetClearKernel=new md().setWorkgroupSize(8,8,1),this.auxTargetClearKernel=new md().setWorkgroupSize(8,8,1),this.auxTarget=null,this._auxPlaceholder=cc(),this.sampleCountersStorage=new I(new Uint32Array(6),6),this.sampleCountersStorage.name=`Sample Counters`,this.primeSampleCountersKernel=new _d().setWorkgroupSize(1,1,1),this.tallySampleCountsKernel=new vd().setWorkgroupSize(8,8,1),this._samplesPromise=null}setAccumulateAux(e){if(!!this.auxTarget!==e){if(this.auxTarget?.dispose(),this.auxTarget=null,e){let{width:e,height:t}=this.outputTarget;this.auxTarget=cc(`Auxiliary Images`),this.auxTarget.setSize(e,t,3)}this.reset()}}setRandom(e){}setBVHData(e){}setTextures(e){}setShadingModel(e){}setCameraUniforms(e){}setFilterGlossy(e){}setClamping(e,t){this.clampDirect.value=e,this.clampIndirect.value=t,this.reset()}setLightsInfo(e){}setBackgroundInfo(e){}compileKernels(e){let{renderer:t,_compileState:n}=this;if(!t.compileComputeAsync||this._renderTask)return;let r=e.map(e=>e.kernel),i=r.filter(e=>!n.has(e));this.compiling&&i.length>0&&(i.forEach(e=>n.set(e,yd)),t.compileComputeAsync(i).catch(()=>{}).finally(()=>{i.forEach(e=>n.set(e,bd))})),this.compiling=r.some(e=>n.get(e)!==bd)}rebuild(){this._renderTask=null}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t);let{width:n,height:r}=this.outputTarget;return n===e&&r===t?!1:(this.outputTarget.dispose(),this.sampleCountTarget.dispose(),this.outputTarget=this.outputTarget.clone(),this.sampleCountTarget=this.sampleCountTarget.clone(),this.outputTarget.setSize(e,t,this.outputTarget.depth),this.sampleCountTarget.setSize(e,t),this.auxTarget?.setSize(e,t,3),this.reset(),!0)}getSize(e){let{width:t,height:n}=this.outputTarget;return e.x=t,e.y=n,e}getPreviewPixelBudget(){return this.frameBudget}update(){let{renderer:e}=this;if(!e.initialized)return;this._renderTask||=this.createRenderTask();let{gpuTimer:t}=this,n=this.canMeasureFrameTime()&&!this._timingFrame;this._timestampUIDs=n?[]:null,n&&t&&t.begin();let r=this._renderTask.next().value,i=n&&t?t.end():null;if(n&&this._timestampUIDs.length>0){let e=t?i.then(e=>e?e.delta:null):this._readTimestamps(this._timestampUIDs);this._measureFrameTime(e,r)}this._timestampUIDs=null}canMeasureFrameTime(){let{renderer:e}=this;return this.gpuTimer?e.hasFeature(`timestamp-query`):e.backend.trackTimestamp}dispatch(e,t){let{renderer:n}=this;n.compute(e.kernel,t),this._timestampUIDs?.push(n.backend.getTimestampUID(e.kernel))}async _measureFrameTime(e,t){let{timing:n,frameBudget:r}=this;this._timingFrame=!0;let i=await e;this._timingFrame=!1,i!==null&&(n.frameTime=i,n.frameBudget=r,n.frameWork=t,n.count++)}async _readTimestamps(e){let{renderer:t}=this,{backend:n}=t;return await t.resolveTimestampsAsync(_e.COMPUTE),e.every(e=>n.hasTimestampQuery(e))?e.reduce((e,t)=>e+n.getTimestamp(t),0):null}*createRenderTask(){}getSampleCountsAsync(){if(this._samplesPromise===null){let e=this._measureSampleCounts().finally(()=>{this._samplesPromise===e&&(this._samplesPromise=null)});this._samplesPromise=e}return this._samplesPromise}async _measureSampleCounts(){let{renderer:e,sampleCountTarget:t,sampleCountersStorage:n,primeSampleCountersKernel:r,tallySampleCountsKernel:i}=this;if(!e.initialized||this.lowResMode)return{min:0,max:0,avg:0,finished:0,unfinishedPixels:1/0};r.counters=n,e.compute(r.kernel,[1,1,1]),i.counters=n,i.sampleCountTarget=t,i.maxSamples=this.maxSamples,e.compute(i.kernel,i.getDispatchSize(t.width,t.height));let a=await e.getArrayBufferAsync(n),o=new Uint32Array(a),s=o[4];if(s===0)return{min:0,max:0,avg:0,finished:0,unfinishedPixels:1/0};let c=o[3]*hd+o[2],l=o[5];return{min:o[0],max:o[1],avg:c/s,finished:l/s,unfinishedPixels:s-l}}reset(){let{renderer:e,outputTargetClearKernel:t,sampleCountClearKernel:n,outputTarget:r,sampleCountTarget:i}=this;if(!e.initialized)return;let{width:a,height:o,depth:s}=r,c=t.getDispatchSize(a,o);if(t.target=r,e.compute(t.kernel,t.getDispatchSize(a,o,s)),n.target=i,e.compute(n.kernel,c),this.auxTarget){let{auxTargetClearKernel:t}=this;t.target=this.auxTarget,e.compute(t.kernel,t.getDispatchSize(a,o,3))}this._renderTask=null,this._samplesPromise=null}dispose(){this.outputTarget.dispose(),this.sampleCountTarget.dispose(),this.sampleCountClearKernel.dispose(),this.outputTargetClearKernel.dispose(),this.auxTargetClearKernel.dispose(),this.auxTarget?.dispose(),this._auxPlaceholder.dispose(),this.sampleCountersStorage.dispose(),this.primeSampleCountersKernel.dispose(),this.tallySampleCountsKernel.dispose(),this._renderTask=null}},Sd=new E,Cd=class extends xd{constructor(e){super(e),this.kernel=new pd().setWorkgroupSize(8,8,1),this.kernel.context.clampDirect=this.clampDirect,this.kernel.context.clampIndirect=this.clampIndirect}setBVHData(e){this.kernel.context.bvhData=e,this.rebuild()}rebuild(){super.rebuild(),this.kernel.needsUpdate=!0,this.reset()}setRandom(e){this.kernel.context.random=e,this.rebuild()}setShadingModel(e){this.kernel.context.shadingModel=e,this.rebuild()}setCameraUniforms(e){this.kernel.context.camera=e,this.rebuild()}setFilterGlossy(e){this.kernel.filterGlossy=e===0?Du:1/e,this.reset()}setLightsInfo(e){this.kernel.lightsInfo=e,this.kernel.envInfo=e.envInfo,this.rebuild()}setMultipleImportanceSampling(e){this.kernel.misEnabled=+!!e,this.reset()}setBackgroundInfo(e){this.kernel.backgroundInfo=e,this.rebuild()}setTransmissiveBackground(e){this.kernel.transmissiveBackground=e,this.reset()}compileKernels(){super.compileKernels([this.kernel])}*createRenderTask(){let{kernel:e,maxBounces:t,maxTransparentBounces:n,maxSubsurfaceBounces:r,maxFogBounces:i,cameraInVolume:a,outputTarget:o,sampleCountTarget:s,lowResMode:c}=this,l=new E;e.outputTarget=o,e.sampleCountTarget=s,e.maxBounces=t,e.maxTransparentBounces=n,e.maxSubsurfaceBounces=r,e.maxFogBounces=i,e.cameraInVolume=Number(a),e.globalSeed=this.stableNoise?0:e.globalSeed+1;let u=0,d=0,f=0;for(;;){if(e.maxSamples=this.maxSamples,e.auxTarget=this.auxTarget??this._auxPlaceholder,e.accumulateAux=+!!this.auxTarget,this.maxSamples!==0&&u>=this.maxSamples){yield f,d=0,f=0;continue}this.getSize(Sd);let t=Math.sqrt(this.frameBudget),n=c||Sd.x*Sd.y<=this.frameBudget;l.x=n?1:Math.ceil(Sd.x/t),l.y=n?1:Math.ceil(Sd.y/t);let r=e.tileSize;this.getSize(r).divide(l).ceil(),l.x=Math.ceil(Sd.x/r.x),l.y=Math.ceil(Sd.y/r.y);let i=l.x*l.y,a=e.getDispatchSize(r.x,r.y),o=1;i===1&&!c&&(o=Math.max(1,Math.floor(this.frameBudget/(Sd.x*Sd.y))));for(let t=0;t<l.x;t++)for(let n=0;n<l.y;n++){e.offset.set(t,n).multiply(r),this.dispatch(e,a);let i=Math.min(r.x,Sd.x-e.offset.x),s=Math.min(r.y,Sd.y-e.offset.y);f+=i*s,d++,d>=o&&(yield f,d=0,f=0)}u++}}dispose(){super.dispose(),this.kernel.dispose()}},wd={throughputColor:`vec3f`,sampleIndex:`uint`,resultColor:`vec4f`,emission:`vec3f`,scatterPdf:`float`,scatterColor:`vec3f`,minPdf:`float`,origin:`vec3f`,isFullyTransmissive:`uint`,direction:`vec3f`,pixelIndex:`uint`,lightDirection:`vec3f`,lightPdf:`float`,lightEmission:`vec3f`,lightDist:`float`,lightEvalColor:`vec3f`,lightEvalPdf:`float`,rayIntersectionIndex:`int`,shadowRayIntersectionIndex:`int`,lightType:`int`,misPdf:`float`,alphaDepth:`uint`,rayStart:`float`,maxDist:`float`,dispersionWavelength:`float`,auxAlbedo:`uint`,auxNormal:`uint`,subsurfaceBounces:`uint`,fogBounces:`uint`,walkPending:`uint`,mediumScattered:`uint`,fogScatter:`uint`,cameraHitLight:`uint`,scatterDist:`float`,emissionWeight:`float`},Td=new Ll({hit:qs.name,...wd,medium:ql.name},`RayData`,[qs,ql]),Ed=new N(wd).getLength();Td.getLength=()=>qs.getLength()+Ed+ql.getLength();var Dd=new N({origin:`vec3f`,pixelIndex:`uint`,direction:`vec3f`,rngIndex:`uint`,sampleIndex:`uint`,maxDist:`float`,_alignment0:`uint`,_alignment1:`uint`,mediumDepth:`vec3f`},`TraceQueuedRay`),Od=new N({barycoord:`vec3f`,objectIndex:`int`,position:`vec3f`,dist:`float`,normal:`vec3f`,side:`float`,indices:`vec4u`},`TraceResult`),kd=new N({transmittance:`vec3f`,objectIndex:`int`,skippedOcclusion:`float`},`ShadowTraceResult`),Ad=new N({frontCount:{type:`uint`,atomic:!0},backCount:{type:`uint`,atomic:!0},frontCursor:{type:`uint`,atomic:!0},backCursor:{type:`uint`,atomic:!0},minSamples:{type:`uint`,atomic:!0},maxSamples:{type:`uint`,atomic:!0},sampleCountMidpoint:{type:`uint`,atomic:!0}},`PixelQueueInfo`),jd=4294967295,Md=class extends Z{constructor(){let e={rayDataStorage:j(new I(1,1),Td),pixelQueue:j(new I(1,1),`uint`),pixelQueueInfo:j(new I(1,1),Ad),targetDimensions:F(new E),frameBudget:F(0,`uint`),globalId:P},t=J`
			fn compute( targetDimensions: vec2u, frameBudget: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				if ( globalId.x >= targetDimensions.x || globalId.y >= targetDimensions.y ) {

					return;

				}

				let rayCount = min( frameBudget, arrayLength( rayDataStorage ) );
				let pixelIndex = globalId.x + globalId.y * targetDimensions.x;
				if ( pixelIndex < rayCount ) {

					rayDataStorage[ pixelIndex ].pixelIndex = ${jd}u;
					rayDataStorage[ pixelIndex ].resultColor = vec4f( 0.0 );
					rayDataStorage[ pixelIndex ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ pixelIndex ].hit.objectIndex = - 1;
					rayDataStorage[ pixelIndex ].alphaDepth = 0u;
					rayDataStorage[ pixelIndex ].rayIntersectionIndex = - 1;
					rayDataStorage[ pixelIndex ].shadowRayIntersectionIndex = - 1;

				}

				let queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCount, 1u );
				pixelQueue[ queueIndex ] = ( globalId.x << 16 ) | globalId.y;

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},Nd=class extends Z{constructor(){let e={envInfo:{value:null},backgroundInfo:{value:null},lightsInfo:{value:null},outputTarget:cn(oc()).toReadWrite(),sampleCountTarget:cn(sc()).toReadWrite(),auxTarget:cn(cc()).toReadWrite(),globalSeed:F(0,`uint`),misEnabled:F(1,`uint`),rayCount:F(0,`uint`),maxBounces:F(5,`uint`),transmissiveBackground:F(1),accumulateAux:F(0,`uint`),lowResMode:F(0,`uint`),rayDataStorage:j(new I(1,1),Td),rayIntersectionsStorage:j(new I(1,1),Od),shadowRayIntersectionsStorage:j(new I(1,1),kd),globalId:P},t=Do(`envInfo.value.getTotalSum`,e),n=Do(`envInfo.value.intensityNode`,e),r=Do(`envInfo.value.sampleColor`,e),i=Do(`envInfo.value.getDirPdf`,e),a=Do(`backgroundInfo.value.sampleColor`,e),o=Oo(`lightsInfo.value.getDirectLight`,e),s=Oo(`lightsInfo.value.getLightHits`,e),c=Oo(`lightsInfo.value.getEnvironmentPdf`,e),l=Oo(`lightsInfo.value.getEmissiveHitWeight`,e),u=Oo(`lightsInfo.value.sampleLight`,e),d=J`

			fn compute(
				// settings
				globalSeed: u32,
				misEnabled: u32,
				rayCount: u32,
				maxBounces: u32,
				transmissiveBackground: u32,
				accumulateAux: u32,
				lowResMode: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				// bound by "rayCount" rather than the pool length. See MaterialKernel
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// skip slots that have never spawned a ray
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.rayIntersectionIndex < 0 ) {

					return;

				}

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Vc}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

				var resultColor = input.resultColor;
				var throughputColor = input.throughputColor;

				// added last, since a camera ray miss overwrites the pixel with the background
				var lightHitColor = vec3f( 0.0 );
				var cameraHitLight = input.cameraHitLight != 0u;

				// resolve the previous surface's NEE shadow ray (pre-scatter throughput). The index
				// is negative when no shadow ray was enqueued last frame
				if ( input.shadowRayIntersectionIndex >= 0 && input.lightPdf > 0.0 ) {

					let shadowHit = ${e.shadowRayIntersectionsStorage}[ u32( input.shadowRayIntersectionIndex ) ];
					let occluded = shadowHit.objectIndex >= 0;
					if ( ! occluded ) {

						let directLight = ${o}(
							input.lightPdf, input.lightEmission, input.lightType, input.lightEvalColor, input.lightEvalPdf,
							shadowHit.transmittance, shadowHit.skippedOcclusion, throughputColor, input.hit.bounce, maxBounces,
						);
						resultColor += vec4f( directLight, 0.0 );

					}

				}

				// emission gathered at the previous surface (pre-scatter throughput). Found light clamps
				// at the depth of the segment that found it, as in Cycles, so one less than the current
				let emission = ${al}( throughputColor * input.emission, max( input.hit.bounce, 1u ) - 1u );
				resultColor += vec4f( emission, 0.0 );

				// reconstruct the scatter record staged by MaterialKernel
				var scatterRec: ${Us};
				scatterRec.color = input.scatterColor;
				scatterRec.pdf = input.scatterPdf;

				// the bounce limit, russian roulette, and terminating scatter checks all ran in
				// MaterialKernel, which stages a zeroed pdf and skips the bounce trace when they fire
				var isTerminated = all( throughputColor == vec3f( 0.0 ) ) || input.hit.bounce >= maxBounces || ${il}( scatterRec );

				// apply the scatter across the traced segment, including the weight of a medium walk
				if ( ! isTerminated ) {

					throughputColor *= scatterRec.color / scatterRec.pdf;

				}

				let isWalking = ! isTerminated && input.walkPending != 0u;
				if ( isWalking ) {

					// the walk hasn't reached a surface yet, so there's no hit to stage. Clear what was
					// resolved and let SubsurfaceKernel accumulate the walk's weight
					rayDataStorage[ index ].emission = vec3f( 0.0 );
					rayDataStorage[ index ].lightPdf = 0.0;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
					rayDataStorage[ index ].scatterPdf = 1.0;

				} else if ( ! isTerminated ) {

					let hitResult = ${e.rayIntersectionsStorage}[ u32( input.rayIntersectionIndex ) ];
					let didHitSurface = hitResult.objectIndex >= 0;
					let surfaceDist = select( ${Tl}, hitResult.dist, didHitSurface );

					// the segment's medium weight. In fog it scatters at its sampled distance unless a surface is nearer, a
					// vertex staged like a surface hit
					throughputColor *= ${hu}( input.medium, throughputColor, input.scatterDist, surfaceDist );
					var segmentDist = surfaceDist;
					var didHit = didHitSurface;
					${Q(`FOG`)`
						let isFogScatter = input.scatterDist > 0.0 && input.scatterDist < surfaceDist;
						segmentDist = select( surfaceDist, input.scatterDist, isFogScatter );
						didHit = didHitSurface || isFogScatter;
					`}

					// MIS weights against the light sampling at the vertex this segment left. Camera segments have none,
					// and neither do scatter events in a subsurface walk
					let isMISWeighted = misEnabled != 0u && input.hit.bounce > 0u && input.mediumScattered == 0u;

					// forward hits on area lights along the traced segment, which starts "rayStart" along the ray
					let segmentLightHits = ${s}( input.origin, input.direction, input.rayStart, input.rayStart + segmentDist, throughputColor, input.misPdf, isMISWeighted, input.hit.bounce );
					lightHitColor += segmentLightHits.rgb;
					cameraHitLight = cameraHitLight || ( input.hit.bounce == 0u && segmentLightHits.a > 0.0 );

					if ( didHit ) {

						// stage the hit for MaterialKernel
						rayDataStorage[ index ].hit.barycoord = hitResult.barycoord;
						rayDataStorage[ index ].hit.normal = hitResult.normal;
						rayDataStorage[ index ].hit.side = hitResult.side;
						rayDataStorage[ index ].hit.indices = hitResult.indices.xyz;
						rayDataStorage[ index ].hit.dist = hitResult.dist;
						${Q(`FOG`)`
							rayDataStorage[ index ].fogScatter = select( 0u, 1u, isFogScatter );
						`}

						// a fog scatter has no object, and is staged at "origin". Any non-negative index keeps the slot from
						// being respawned, and MaterialKernel handles the scatter before reading the object
						var position = hitResult.position;
						rayDataStorage[ index ].hit.objectIndex = max( hitResult.objectIndex, 0 );
						${Q(`FOG`)`
							if ( isFogScatter ) {

								position = input.origin + input.direction * ( input.rayStart + input.scatterDist );
								rayDataStorage[ index ].origin = position;

							}
						`}

						// the MIS weight of the hit's emission against sampling it as a light from the previous vertex
						var emissionWeight = 1.0;
						if ( isMISWeighted && didHitSurface ) {

							emissionWeight = ${l}( input.origin, position, hitResult.normal, u32( hitResult.objectIndex ), hitResult.indices.w, input.misPdf );

						}

						rayDataStorage[ index ].emissionWeight = emissionWeight;

						// next event estimation: choose one light or the environment by its estimated
						// contribution. MaterialKernel evaluates the bsdf, or the phase function at a scatter
						// event in fog, and enqueues the shadow ray
						var lightPdf = 0.0;
						if ( misEnabled != 0u ) {

							let lightRec = ${u}( position, ${Gc}( ${5} ) );
							if ( lightRec.pdf > 0.0 ) {

								lightPdf = lightRec.pdf;
								rayDataStorage[ index ].lightDirection = lightRec.direction;
								rayDataStorage[ index ].lightEmission = lightRec.emission;
								rayDataStorage[ index ].lightDist = lightRec.dist;
								rayDataStorage[ index ].lightType = lightRec.lightType;

							}

						}

						rayDataStorage[ index ].lightPdf = lightPdf;

					} else {

						// the segment escaped the scene: gather the environment for opaque paths, or
						// the background for camera segments and fully transmissive paths
						if ( input.hit.bounce > 0u && input.isFullyTransmissive == 0u ) {

							var misWeight = 1.0;
							if ( isMISWeighted ) {

								// weighted against the light sampling choosing the environment
								let envPdf = ${c}( input.origin, input.direction );
								misWeight = select( 1.0, ${xl}( input.misPdf, envPdf ), envPdf > 0.0 );

							}

							let environment = ${r}( input.direction ).rgb * throughputColor * misWeight;
							let environmentLight = ${al}( environment, input.hit.bounce );
							resultColor += vec4f( environmentLight, 0.0 );

						} else {

							// hit the background
							// support multiple transparent background blending techniques
							let rng = ${Wc}( ${1} );
							let bg = ${a}( input.direction, rng );
							if ( input.hit.bounce == 0u ) {

								// sample the background directly if this is the primary ray
								let background = ${al}( bg.a * bg.rgb, input.hit.bounce );
								resultColor = vec4f( background, bg.a );

							} else {

								// transmissive ray handling
								let env = ${r}( input.direction );
								let avg = saturate( dot( throughputColor, vec3f( 1.0 / 3.0 ) ) );
								let transparency = ( 1.0 - bg.a ) * avg;

								var misWeight = 1.0;
								if ( misEnabled != 0u && ${t}() > 0.0 && ${n} > 0.0 ) {

									let envPdf = ${i}( input.direction );
									misWeight = ${xl}( input.misPdf, envPdf );

								}

								if ( transmissiveBackground == ${0}u ) {

									// display the env map through transmissive surfaces
									let background = ${al}( env.rgb * throughputColor * misWeight, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0,
									);

								} else if ( transmissiveBackground == ${2}u ) {

									// fade the background by the throughput color average
									let background = ${al}( bg.a * bg.rgb * throughputColor * misWeight, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								} else {

									// fade the background by the throughput color average, mixing in env lighting
									var light = mix( env.rgb, bg.rgb, bg.a ) * misWeight;
									let background = ${al}( light * throughputColor, input.hit.bounce );
									resultColor = vec4f(
										resultColor.rgb + background,
										1.0 - transparency,
									);

								}

							}

						}

						isTerminated = true;

					}

				}

				// visible lights are opaque against a transparent background
				resultColor += vec4f( lightHitColor, 0.0 );
				if ( cameraHitLight ) {

					resultColor.a = 1.0;

				}

				// the color rows are stored top down to match a rasterized render target
				let colorIndex = vec2u( indexUV.x, textureDimensions( ${e.outputTarget} ).y - 1u - indexUV.y );
				let storedSamples = textureLoad( ${e.sampleCountTarget}, indexUV ).r & ${fd}u;

				if ( isTerminated ) {

					// blend the finished sample into the output and free the slot for a new camera ray
					// the color is updated in place
					let sampleCount = storedSamples + 1;
					let prevColor = ${lc}( ${e.outputTarget}, colorIndex );
					let blendedColor = ${wl}( prevColor, resultColor, 1.0 / f32( sampleCount ) );
					textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${dd}u | sampleCount ) );
					${uc}( ${e.outputTarget}, colorIndex, blendedColor );

					// the auxiliary images are blended the same way, in the same row order
					if ( accumulateAux != 0u ) {

						var auxPacked: vec3u;
						for ( var layer = 0u; layer < ${3}u; layer ++ ) {

							auxPacked[ layer ] = textureLoad( ${e.auxTarget}, colorIndex, layer ).r;

						}

						let albedo = unpack4x8unorm( input.auxAlbedo ).rgb;
						let normal = unpack4x8snorm( input.auxNormal ).xyz;
						auxPacked = ${ac}( auxPacked, albedo, normal, 1.0 / f32( sampleCount ) );
						for ( var layer = 0u; layer < ${3}u; layer ++ ) {

							textureStore( ${e.auxTarget}, colorIndex, layer, vec4u( auxPacked[ layer ] ) );

						}

					}

					rayDataStorage[ index ].hit.objectIndex = - 1;
					rayDataStorage[ index ].pixelIndex = ${jd}u;

				} else {

					// the low res preview shows the path so far, which the first sample overwrites
					if ( lowResMode != 0u && storedSamples == 0u ) {

						${uc}( ${e.outputTarget}, colorIndex, resultColor );

					}

					rayDataStorage[ index ].resultColor = resultColor;
					rayDataStorage[ index ].throughputColor = throughputColor;
					rayDataStorage[ index ].cameraHitLight = select( 0u, 1u, cameraHitLight );

				}

			}
		`;super(d(e)),this.defineUniformAccessors(e)}},Pd=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),rayCount:F(0,`uint`),filterGlossy:F(1),maxTransparentBounces:F(5,`uint`),maxBounces:F(5,`uint`),maxFogBounces:F(0,`uint`),rayDataStorage:j(new I(1,1),Td),rayQueue:j(new I(1,1),Dd),shadowRayQueue:j(new I(1,1),Dd),queueCounters:j(new I(1,1),`uint`).toAtomic(),materialSortIndices:j(new I(1,1),`uint`).toReadOnly(),globalId:P},t=K(`bvhData.fns.sampleTrianglePoint`),n=K(`shadingModel.fns.getSurfaceRecord`),r=K(`shadingModel.fns.bsdfSample`),i=K(`shadingModel.fns.bsdfEvalPdf`),a=K(`shadingModel.fns.getMaterialMedium`),o=K(`shadingModel.fns.applyDispersion`),s=K(`shadingModel.fns.isAuxSurface`),c=K(`shadingModel.fns.isMatte`),l=G(`shadingModel.storage.materials`),u=G(`bvhData.storage.objects`),d=J`
			fn queueShadowRay( input: ${Td}, hitPoint: vec3f, hitNormal: vec3f, stack: ${Ul} ) -> i32 {

				var shadowRay: ${q};
				${Ol}( hitPoint, hitNormal, input.lightDirection, input.lightDist, &shadowRay );

				var queuedRay: ${Dd};
				queuedRay.origin = shadowRay.origin;
				queuedRay.direction = shadowRay.direction;
				queuedRay.maxDist = shadowRay.maxDist;
				queuedRay.pixelIndex = input.pixelIndex;
				queuedRay.rngIndex = input.hit.bounce + input.alphaDepth + input.subsurfaceBounces;
				queuedRay.sampleIndex = input.sampleIndex;
				queuedRay.mediumDepth = ${lu}( stack, queuedRay.maxDist );

				let shadowIndex = atomicAdd( &${e.queueCounters}[ ${1}u ], 1u );
				${e.shadowRayQueue}[ shadowIndex ] = queuedRay;
				return i32( shadowIndex );

			}
		`,f=J`
			fn queueRay(
				index: u32, input: ${Td}, origin: vec3f, direction: vec3f, rngIndex: u32, maxDist: f32,
				medium: ${ql}, throughput: vec3f,
			) -> void {

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Vc}( ${e.globalSeed}, indexUV, input.sampleIndex, rngIndex );
				var scatterDist = 0.0;
				${Q(`FOG`)`
					scatterDist = ${mu}( medium, throughput, ${Wc}( ${8} ) );
				`}

				var queuedRay: ${Dd};
				queuedRay.origin = origin;
				queuedRay.direction = direction;
				queuedRay.pixelIndex = input.pixelIndex;
				queuedRay.rngIndex = rngIndex;
				queuedRay.sampleIndex = input.sampleIndex;
				queuedRay.maxDist = select( maxDist, select( scatterDist, min( maxDist, scatterDist ), maxDist > 0.0 ), scatterDist > 0.0 );

				let rayIndex = atomicAdd( &${e.queueCounters}[ ${0}u ], 1u );
				${e.rayQueue}[ rayIndex ] = queuedRay;
				${e.rayDataStorage}[ index ].rayIntersectionIndex = i32( rayIndex );
				${e.rayDataStorage}[ index ].scatterDist = scatterDist;

			}
		`,p=J`

			fn compute(
				globalSeed: u32,
				rayCount: u32,
				filterGlossy: f32,
				maxTransparentBounces: u32,
				maxBounces: u32,
				maxFogBounces: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};

				// bound by "rayCount" rather than the pool length. The dispatch rounds up to the
				// workgroup size and those extra slots hold a zeroed pixel index
				var index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				${Q(`MATERIAL_GRAPHS`)`
					// read the slots in their sorted order
					index = ${e.materialSortIndices}[ index ];
				`}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 && input.walkPending == 0u ) {

					// evaluate the vertex staged by LogicKernel. Paths still walking a medium have none, and
					// CameraRayKernel starts new paths in the free slots
					let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
					${Vc}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

					// the medium the path is in, which the bsdf sample may enter or exit
					var medium = input.medium;
					var throughputColor = input.throughputColor;

					// The vertex's next direction, its evaluation toward the light LogicKernel selected, and where the
					// bounce and shadow rays start. The shadow ray leaves the hit point, offset off the surface along its
					// normal, which stays zero in fog
					var scatterRec: ${Us};
					var lightEvalColor = vec3f( 0.0 );
					var lightEvalPdf = 0.0;
					var bounceOrigin = input.origin;
					var shadowHitPoint = input.origin;
					var shadowHitNormal = vec3f( 0.0 );
					var shadowStack = medium.stack;
					var emission = vec3f( 0.0 );
					var minPdf = input.minPdf;
					var isFullyTransmissive = 0u;
					var keepsScatterPdf = false;
					var fogBounces = input.fogBounces;
					var isTerminated = false;

					// without fog the surface branch below is a plain block
					${Q(`FOG`)`
						if ( input.fogScatter != 0u ) {

							// A scatter event in fog, staged at "origin" by LogicKernel. The phase function is its own pdf, so a
							// sample's weight is one. Out of fog bounces the path ends here, keeping the light sampled at it
							lightEvalPdf = ${bl}( dot( input.direction, input.lightDirection ), medium.anisotropy );
							lightEvalColor = vec3f( lightEvalPdf );
							scatterRec.direction = ${yl}( input.direction, medium.anisotropy, ${Wc}( ${9} ) );
							scatterRec.pdf = ${bl}( dot( input.direction, scatterRec.direction ), medium.anisotropy );
							scatterRec.color = vec3f( scatterRec.pdf );
							isTerminated = fogBounces >= maxFogBounces;
							fogBounces ++;

						} else
					`} {

						let objectInfo = ${u}[ u32( input.hit.objectIndex ) ];
						let materialInfo = ${l}[ objectInfo.materialIndex ];

						var vertexData = ${t}( input.hit.barycoord, input.hit.indices, objectInfo.attributesOffset );
						vertexData.normal = normalize( transpose( objectInfo.inverseMatrixWorld ) * vec4f( vertexData.normal.xyz, 0.0 ) );
						vertexData.tangent = vec4f( ( objectInfo.matrixWorld * vec4f( vertexData.tangent.xyz, 0.0 ) ).xyz, vertexData.tangent.w );
						vertexData.position = ( objectInfo.matrixWorld * vec4f( vertexData.position, 1.0 ) ).xyz;

						let view = - input.direction;

						// blur glossy surfaces after low-probability bounces to suppress fireflies,
						// from the Cycles "filter glossy" approach in integrator/surface_shader.h
						let blurRoughness = sqrt( clamp( 1.0 - filterGlossy * input.minPdf, 0.0, 1.0 ) ) * 0.5;

						var surface = ${n}( materialInfo, objectInfo.color, vertexData, input.hit, view, blurRoughness );
						let materialMedium = ${a}( objectInfo.materialIndex );

						// a matte surface hit by the camera ray renders as a fully transparent, behind the lights its
						// segment passed, which stay opaque: at this point the result holds only those light hits
						let isMatte = ${c}( surface ) && input.hit.bounce == 0u;
						if ( isMatte ) {

							rayDataStorage[ index ].resultColor = vec4f( input.resultColor.rgb, select( 0.0, 1.0, input.cameraHitLight != 0u ) );
							rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
							rayDataStorage[ index ].emission = vec3f( 0.0 );
							rayDataStorage[ index ].lightPdf = 0.0;
							rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
							return;

						}

						// Stochastically pass through partially transparent surfaces by re-enqueueing
						// the ray at the hit point, advancing the alpha depth but not the bounce count. A
						// fog volume's boundary is always passed, entering or leaving its volume
						let passesThrough = ${Q(`FOG`)`materialMedium.fogVolume ||`} ${Uc}( ${50} ) > surface.opacity;
						if ( passesThrough ) {

							// out of transparent bounces, so stop rather than shading a surface that
							// should be invisible. A zeroed throughput terminates in LogicKernel.
							if ( input.alphaDepth >= maxTransparentBounces ) {

								rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
								rayDataStorage[ index ].emission = vec3f( 0.0 );
								rayDataStorage[ index ].lightPdf = 0.0;
								rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
								return;

							}

							${Q(`FOG`)`
								if ( materialMedium.fogVolume ) {

									var stack = medium.stack;
									if ( input.hit.side > 0.0 ) {

										${nu}( &stack, objectInfo.materialIndex );

									} else {

										${ru}( &stack, objectInfo.materialIndex );

									}

									// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
									medium = ${ou}( stack );
									${e.rayDataStorage}[ index ].medium = medium;

								}
							`}

							let alphaOrigin = ${sl}( vertexData.position.xyz, input.direction, input.hit.normal );
							if ( medium.subsurface != 0u ) {

								// inside a medium, SubsurfaceKernel walks on past the surface, from the surface. No fog
								// distance is sampled for a walked segment
								rayDataStorage[ index ].walkPending = 1u;
								rayDataStorage[ index ].origin = alphaOrigin;
								rayDataStorage[ index ].rayStart = 0.0;
								rayDataStorage[ index ].scatterDist = 0.0;

							} else {

								// the origin advanced to the hit point, so the remaining budget shrinks by the distance already
								// traced. The ray keeps its origin, and only the queued traversal starts past the surface
								let maxDist = max( input.maxDist - input.hit.dist, 0.0 );
								${f}(
									index, input, alphaOrigin, input.direction, input.hit.bounce + input.alphaDepth + 1u + input.subsurfaceBounces,
									maxDist, medium, throughputColor,
								);
								rayDataStorage[ index ].rayStart = input.rayStart + input.hit.dist;
								rayDataStorage[ index ].maxDist = maxDist;

							}

							// the surface is skipped, so no scatter or emission is staged for LogicKernel.
							// "pdf" is left alone so the previous scatter still weights the forward MIS,
							// and "bsdf" matches it so applying the scatter leaves the throughput as is.
							rayDataStorage[ index ].alphaDepth = input.alphaDepth + 1u;
							rayDataStorage[ index ].emission = vec3f( 0.0 );
							rayDataStorage[ index ].scatterColor = vec3f( input.scatterPdf );
							rayDataStorage[ index ].lightPdf = 0.0;
							rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
							return;

						}

						// apply the hero wavelength to dispersive surfaces, folding the spectral weight
						// into the throughput at the path's first dispersive interaction
						${Q(`TRANSMISSION`)`
							let wavelength = abs( input.dispersionWavelength );
							if ( ${o}( &surface, wavelength ) && input.dispersionWavelength < 0.0 ) {

								rayDataStorage[ index ].dispersionWavelength = wavelength;
								throughputColor *= ${td}( wavelength );
								rayDataStorage[ index ].throughputColor = throughputColor;

							}
						`}

						// emission, resolved by LogicKernel
						emission = surface.emission * input.emissionWeight;

						// the previous vertex's light sample already passed a surface hidden from shadow rays, so this one
						// skips lights behind it. Camera rays have no previous light sample
						let isMISWeighted = input.hit.bounce > 0u && input.mediumScattered == 0u;
						let isShadowHidden = isMISWeighted && objectInfo.visibleToShadowRays == 0u;
						let skipsLight = isShadowHidden && dot( input.lightDirection, input.hit.normal ) < 0.0;

						// evaluate the bsdf toward the light LogicKernel selected. The light pdf is 0 if NEE is disabled
						if ( input.lightPdf > 0.0 && ! skipsLight ) {

							let evalRec = ${i}( input.hit, surface, view, input.lightDirection );
							lightEvalColor = evalRec.color;
							lightEvalPdf = evalRec.pdf;
							shadowHitPoint = vertexData.position.xyz;
							shadowHitNormal = input.hit.normal;
							shadowStack = ${su}(
								medium.stack, objectInfo.materialIndex, input.hit.side, ! materialMedium.volume,
								input.direction, input.lightDirection, input.hit.normal,
							);

						}

						// sample the next bounce direction
						scatterRec = ${r}( input.hit, surface, view );

						// The first surface the path scatters off fills the denoiser's auxiliary images. Until one is
						// found the last mirror or transmission hit stands in, for paths that reach the environment.
						// The albedo is tinted by the throughput of the surfaces looked past to reach it. The packed
						// albedo's alpha marks the surface found
						let auxFound = unpack4x8unorm( input.auxAlbedo ).a != 0.0;
						if ( ! auxFound ) {

							let isAuxSurface = ${s}( surface, scatterRec );
							let auxAlbedo = saturate( throughputColor * surface.color );
							rayDataStorage[ index ].auxAlbedo = pack4x8unorm( vec4f( auxAlbedo, select( 0.0, 1.0, isAuxSurface ) ) );
							rayDataStorage[ index ].auxNormal = pack4x8snorm( vec4f( surface.normal, 0.0 ) );

						}

						isTerminated = all( scatterRec.color == vec3f( 0.0 ) ) || ${il}( scatterRec );
						isFullyTransmissive = input.isFullyTransmissive & select( 0u, 1u, scatterRec.isTransmissive );

						// transmitting through a surface hidden from shadow rays keeps the previous vertex's pdf for MIS, like
						// an alpha pass through
						keepsScatterPdf = isShadowHidden && scatterRec.isTransmissive;

						// track the smallest pdf seen along the path for the glossy filter
						minPdf = min( input.minPdf, scatterRec.pdf );

						// refracting through a volume's surface enters or exits it
						if ( scatterRec.isTransmissive && materialMedium.volume ) {

							var stack = medium.stack;
							if ( input.hit.side > 0.0 ) {

								${nu}( &stack, objectInfo.materialIndex );

							} else {

								${ru}( &stack, objectInfo.materialIndex );

							}

							// a subsurface volume isn't on the stack, refracting into one starts a walk through it
							medium = ${ou}( stack );
							if ( input.hit.side > 0.0 && ${eu}( objectInfo.materialIndex ) ) {

								medium = ${tu}( objectInfo.materialIndex );
								medium.stack = stack;

							}

							// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
							${e.rayDataStorage}[ index ].medium = medium;

						}

						bounceOrigin = ${sl}( vertexData.position.xyz, scatterRec.direction, input.hit.normal );

					}

					// decide termination now so finished paths skip the bounce trace entirely - a
					// zeroed pdf reads as a terminating scatter in LogicKernel, which still resolves
					// the vertex's emission and NEE before freeing the slot
					let newBounce = input.hit.bounce + 1u;
					isTerminated = isTerminated || newBounce >= maxBounces;

					// Russian roulette from the second vertex on, as in Cycles' path_state_continuation_probability
					if ( ! isTerminated && input.hit.bounce >= 1u ) {

						let rrThroughput = throughputColor * scatterRec.color / scatterRec.pdf;
						let rrProb = saturate( sqrt( max( max( rrThroughput.r, rrThroughput.g ), rrThroughput.b ) ) );
						isTerminated = rrProb <= 0.0 || ${Uc}( ${6} ) > rrProb;
						if ( ! isTerminated ) {

							// fold the survival boost into the scatter color so LogicKernel's
							// throughput update applies it without a separate division
							scatterRec.color /= rrProb;

						}

					}

					// Write the ray storage content here since things like the emissive value is read
					// in the logic kernel on the subsequent frame.
					rayDataStorage[ index ].scatterColor = scatterRec.color;
					rayDataStorage[ index ].scatterPdf = select( scatterRec.pdf, 0.0, isTerminated );
					rayDataStorage[ index ].misPdf = select( scatterRec.pdf, input.misPdf, keepsScatterPdf );
					rayDataStorage[ index ].minPdf = minPdf;
					rayDataStorage[ index ].isFullyTransmissive = isFullyTransmissive;
					rayDataStorage[ index ].emission = emission;
					rayDataStorage[ index ].hit.bounce = newBounce;
					rayDataStorage[ index ].fogBounces = fogBounces;
					rayDataStorage[ index ].mediumScattered = 0u;
					rayDataStorage[ index ].fogScatter = 0u;

					// the NEE shadow ray below still resolves the vertex's direct light, so only
					// the bounce segment is skipped for finished paths. Inside a medium, SubsurfaceKernel walks it
					if ( ! isTerminated ) {

						rayDataStorage[ index ].origin = bounceOrigin;
						rayDataStorage[ index ].direction = scatterRec.direction;
						rayDataStorage[ index ].rayStart = 0.0;
						rayDataStorage[ index ].maxDist = 0.0;
						if ( medium.subsurface != 0u ) {

							// no fog distance is sampled for a walked segment
							rayDataStorage[ index ].walkPending = 1u;
							rayDataStorage[ index ].scatterDist = 0.0;

						} else {

							${f}(
								index, input, bounceOrigin, scatterRec.direction, newBounce + input.alphaDepth + input.subsurfaceBounces,
								0.0, medium, throughputColor * scatterRec.color / scatterRec.pdf,
							);

						}

					}

					// enqueue the shadow ray toward the light LogicKernel selected
					if ( input.lightPdf > 0.0 && lightEvalPdf > 0.0 ) {

						rayDataStorage[ index ].lightEvalColor = lightEvalColor;
						rayDataStorage[ index ].lightEvalPdf = lightEvalPdf;
						rayDataStorage[ index ].shadowRayIntersectionIndex = ${d}( input, shadowHitPoint, shadowHitNormal, shadowStack );

					} else {

						rayDataStorage[ index ].lightPdf = 0.0;
						rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

					}

				}

			}
		`;super(p(e)),this.defineUniformAccessors(e)}},Fd=class extends Z{constructor(e={}){let{pass:t=`count`}=e,n={rayCount:F(0,`uint`),keyCount:F(1,`uint`),rayDataStorage:j(new I(1,1),Td).toReadOnly(),materialSortOffsets:j(new I(1,1),`uint`).toAtomic(),materialSortIndices:j(new I(1,1),`uint`),globalId:P},r=G(`bvhData.storage.objects`),i=G(`shadingModel.storage.materials`),a=Y`

			var position = 0u;
			for ( var key = 0u; key < keyCount; key ++ ) {

				let count = atomicLoad( &${n.materialSortOffsets}[ key ] );
				atomicStore( &${n.materialSortOffsets}[ key ], position );
				position += count;

			}

		`,o=Y`

			let rayDataStorage = &${n.rayDataStorage};
			let index = globalId.x;
			if ( index >= rayCount ) {

				return;

			}

			var key = 0u;
			let objectIndex = rayDataStorage[ index ].hit.objectIndex;
			if ( objectIndex >= 0 && rayDataStorage[ index ].walkPending == 0u && rayDataStorage[ index ].fogScatter == 0u ) {

				let materialIndex = ${r}[ u32( objectIndex ) ].materialIndex;
				key = u32( ${i}[ materialIndex ].graphIndex + 1 );

			}

			${t===`write`?Y`

				let position = atomicAdd( &${n.materialSortOffsets}[ key ], 1u );
				${n.materialSortIndices}[ position ] = index;

			`:Y`

				atomicAdd( &${n.materialSortOffsets}[ key ], 1u );

			`}

		`,s=J`

			fn compute( rayCount: u32, keyCount: u32, globalId: vec3u ) -> void {

				${t===`offsets`?a:o}

			}
		`;super(s(n)),this.defineUniformAccessors(n)}},Id=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),rayQueue:j(new I(1,1),Dd),queueCounters:j(new I(1,1),`uint`),rayIntersectionsStorage:j(new I(1,1),Od),globalId:P},t=G(`bvhData.fns.raycastFirstHit.outputType`),n=G(`bvhData.fns.raycastFirstHit`),r=J`

			fn compute( globalSeed: u32, globalId: vec3u ) -> void {

				let rayQueue = &${e.rayQueue};
				let queueCounters = &${e.queueCounters};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${0}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.rayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${Vc}( globalSeed, indexUV, queuedRay.sampleIndex, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				if ( ${n}( ray, &hitResult ) ) {

					rayIntersectionsStorage[ index ].barycoord = hitResult.barycoord;
					rayIntersectionsStorage[ index ].objectIndex = i32( hitResult.objectIndex );
					rayIntersectionsStorage[ index ].position = ray.origin + ray.direction * hitResult.dist;
					rayIntersectionsStorage[ index ].dist = hitResult.dist;
					rayIntersectionsStorage[ index ].normal = hitResult.normal.xyz;
					rayIntersectionsStorage[ index ].side = hitResult.side;
					rayIntersectionsStorage[ index ].indices = hitResult.indices;

				} else {

					rayIntersectionsStorage[ index ].objectIndex = - 1;

				}

			}
		`;super(r(e)),this.defineUniformAccessors(e)}},Ld=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),shadowRayQueue:j(new I(1,1),Dd),queueCounters:j(new I(1,1),`uint`),shadowRayIntersectionsStorage:j(new I(1,1),kd),globalId:P},t=G(`bvhData.fns.raycastFirstHit.outputType`),n=G(`bvhData.fns.raycastShadow`),r=J`

			fn compute( globalSeed: u32, globalId: vec3u ) -> void {

				let shadowRayQueue = &${e.shadowRayQueue};
				let queueCounters = &${e.queueCounters};
				let shadowRayIntersectionsStorage = &${e.shadowRayIntersectionsStorage};

				let index = globalId.x;
				if ( index >= queueCounters[ ${1}u ] ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let queuedRay = ${e.shadowRayQueue}[ index ];
				let indexUV = vec2u( queuedRay.pixelIndex >> 16, queuedRay.pixelIndex & 0xFFFF );
				${Vc}( globalSeed, indexUV, queuedRay.sampleIndex, queuedRay.rngIndex );

				let ray = Ray( queuedRay.origin, queuedRay.direction, queuedRay.maxDist );
				var hitResult: ${t};
				let occluded = ${n}( ray, &hitResult );
				shadowRayIntersectionsStorage[ index ].objectIndex = select( - 1, i32( hitResult.objectIndex ), occluded );
				shadowRayIntersectionsStorage[ index ].skippedOcclusion = hitResult.skippedOcclusion;
				shadowRayIntersectionsStorage[ index ].transmittance = ${uu}( queuedRay.mediumDepth + hitResult.fogDepth, hitResult.occlusion );

			}
		`;super(r(e)),this.defineUniformAccessors(e)}},Rd=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),maxSubsurfaceBounces:F(256,`uint`),stepsPerPass:F(16,`uint`),rayCount:F(0,`uint`),rayDataStorage:j(new I(1,1),Td),mediumQueue:j(new I(1,1),`uint`),rayIntersectionsStorage:j(new I(1,1),Od),globalId:P},t=G(`bvhData.fns.raycastFirstHit.outputType`),n=J`

			fn compute( globalSeed: u32, maxSubsurfaceBounces: u32, stepsPerPass: u32, rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};
				let rayIntersectionsStorage = &${e.rayIntersectionsStorage};

				if ( globalId.x >= mediumQueue[ ${0}u ] ) {

					return;

				}

				let index = mediumQueue[ ${1}u + globalId.x ];
				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				let medium = input.medium;

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Vc}( globalSeed, indexUV, input.sampleIndex, input.hit.bounce + input.alphaDepth + input.subsurfaceBounces );

				var ray = Ray( input.origin, input.direction, 0.0 );
				var hitResult: ${t};
				var weight = input.scatterColor;
				var subsurfaceBounces = input.subsurfaceBounces;
				var hasScattered = false;
				var isFinished = false;
				var isTerminated = false;

				for ( var i = 0u; i < stepsPerPass; i ++ ) {

					var stepWeight = vec3f( 0.0 );
					let walkStep = ${gu}(
						medium, input.throughputColor * weight / input.scatterPdf, maxSubsurfaceBounces,
						&ray, &hitResult, &stepWeight, &subsurfaceBounces,
					);
					weight *= stepWeight;

					if ( walkStep == ${1}u ) {

						// The hit fills the ray results from the back, by the walk's medium queue position, while the
						// traced rays fill them from the front. A path slot walking a medium queued no ray this round,
						// so the two ranges never exceed the slot count or overlap
						let resultIndex = rayCount - 1u - globalId.x;
						rayIntersectionsStorage[ resultIndex ].barycoord = hitResult.barycoord;
						// a walk that leaves without hitting anything is a miss, as in the trace kernel
						rayIntersectionsStorage[ resultIndex ].objectIndex = select( - 1, i32( hitResult.objectIndex ), hitResult.didHit );
						rayIntersectionsStorage[ resultIndex ].position = ray.origin + ray.direction * hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].dist = hitResult.dist;
						rayIntersectionsStorage[ resultIndex ].normal = hitResult.normal.xyz;
						rayIntersectionsStorage[ resultIndex ].side = hitResult.side;
						rayIntersectionsStorage[ resultIndex ].indices = hitResult.indices;
						rayDataStorage[ index ].rayIntersectionIndex = i32( resultIndex );

						isFinished = true;
						break;

					} else if ( walkStep == ${2}u ) {

						isTerminated = true;
						break;

					}

					hasScattered = true;
					${Hc}();

				}

				// a zeroed pdf terminates the path in LogicKernel
				rayDataStorage[ index ].scatterColor = weight;
				rayDataStorage[ index ].scatterPdf = select( input.scatterPdf, 0.0, isTerminated );
				rayDataStorage[ index ].origin = ray.origin;
				rayDataStorage[ index ].direction = ray.direction;
				rayDataStorage[ index ].subsurfaceBounces = subsurfaceBounces;
				rayDataStorage[ index ].walkPending = select( 1u, 0u, isFinished || isTerminated );
				if ( hasScattered ) {

					rayDataStorage[ index ].mediumScattered = 1u;
					rayDataStorage[ index ].isFullyTransmissive = 0u;

				}

			}
		`;super(n(e)),this.defineUniformAccessors(e)}},zd=class extends Z{constructor(){let e={rayCount:F(0,`uint`),rayDataStorage:j(new I(1,1),Td).toReadOnly(),mediumQueue:j(new I(1,1),`uint`).toAtomic(),globalId:P},t=J`

			fn compute( rayCount: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let mediumQueue = &${e.mediumQueue};

				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				if ( rayDataStorage[ index ].walkPending != 0u && rayDataStorage[ index ].hit.objectIndex >= 0 ) {

					let queueIndex = atomicAdd( &mediumQueue[ ${0}u ], 1u );
					atomicStore( &mediumQueue[ ${1}u + queueIndex ], index );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},Bd=4,Vd=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),targetDimensions:F(new E),maxSamples:F(0,`uint`),rayCount:F(0,`uint`),sampleCountTarget:cn(sc()).toReadWrite(),rayDataStorage:j(new I(1,1),Td),pixelQueue:j(new I(1,1),`uint`),pixelQueueInfo:j(new I(1,1),Ad),globalId:P},t=K(`bvhData.fns.getCameraRay`),n=J`

			fn compute(
				globalSeed: u32,
				targetDimensions: vec2u,
				maxSamples: u32,
				rayCount: u32,

				globalId: vec3u
			) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let pixelQueue = &${e.pixelQueue};

				// bound by "rayCount" rather than the pool length. The dispatch rounds up to the
				// workgroup size and those extra slots hold a zeroed pixel index
				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// whole structs are read from the buffer, not the pointer alias, which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 ) {

					return;

				}

				// pop from the front of the queue, then the back, until a pixel takes a sample
				let frontCount = atomicLoad( &${e.pixelQueueInfo}[ 0 ].frontCount );
				let backCount = atomicLoad( &${e.pixelQueueInfo}[ 0 ].backCount );

				var pixelIndex = 0u;
				var indexUV = vec2u( 0u );
				var samples = 0u;
				var ray: ${q};
				var hasPixel = false;
				for ( var attempt = 0u; attempt < ${Bd}u; attempt ++ ) {

					var queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCursor, 1u );
					if ( queueIndex >= frontCount ) {

						let backIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].backCursor, 1u );
						if ( backIndex >= backCount ) {

							break;

						}

						queueIndex = arrayLength( pixelQueue ) - 1u - backIndex;

					}

					pixelIndex = pixelQueue[ queueIndex ];
					indexUV = vec2u( pixelIndex >> 16, pixelIndex & 0xFFFF );

					// skip the pixel if it has hit the sample limit
					let combinedField = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
					samples = ( ${fd}u & combinedField );
					if ( maxSamples != 0u && samples >= maxSamples ) {

						continue;

					}

					${Vc}( globalSeed, indexUV, samples, 0 );

					if ( ${t}( indexUV, ${Wc}( ${0} ), vec2f( targetDimensions ), &ray ) ) {

						hasPixel = true;
						break;

					}

					// the camera declined the pixel. With a sample cap the pixel counts as finished, since it
					// will never take a sample
					// TODO: mark declined pixels with their own flag rather than a fake sample count, and let the
					// camera say whether a pixel is declined for good or only for this sample
					if ( maxSamples != 0u ) {

						textureStore( ${e.sampleCountTarget}, indexUV, vec4( ( combinedField & ~${fd}u ) | maxSamples ) );

					}

				}

				// nothing to sample this round, so the slot stays idle
				if ( ! hasPixel ) {

					rayDataStorage[ index ].pixelIndex = ${jd}u;
					rayDataStorage[ index ].rayIntersectionIndex = - 1;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
					return;

				}

				ray.direction = normalize( ray.direction );

				rayDataStorage[ index ].origin = ray.origin;
				rayDataStorage[ index ].direction = ray.direction;
				rayDataStorage[ index ].pixelIndex = pixelIndex;
				rayDataStorage[ index ].sampleIndex = samples;
				rayDataStorage[ index ].hit.bounce = 0u;
				rayDataStorage[ index ].throughputColor = vec3f( 1.0 );
				rayDataStorage[ index ].resultColor = vec4f( 0.0, 0.0, 0.0, 1.0 );
				rayDataStorage[ index ].scatterColor = vec3f( 1.0 );
				rayDataStorage[ index ].scatterPdf = 1.0;
				rayDataStorage[ index ].minPdf = 1.0;
				rayDataStorage[ index ].isFullyTransmissive = 1u;
				rayDataStorage[ index ].emission = vec3f( 0.0 );
				rayDataStorage[ index ].lightPdf = 0.0;
				rayDataStorage[ index ].alphaDepth = 0u;
				rayDataStorage[ index ].rayStart = 0.0;
				rayDataStorage[ index ].maxDist = ray.maxDist;
				rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;
				rayDataStorage[ index ].dispersionWavelength = - ${Pu}( ${Uc}( ${7} ) );
				rayDataStorage[ index ].auxAlbedo = 0u;
				rayDataStorage[ index ].auxNormal = 0u;
				rayDataStorage[ index ].subsurfaceBounces = 0u;
				rayDataStorage[ index ].fogBounces = 0u;
				rayDataStorage[ index ].walkPending = 0u;
				rayDataStorage[ index ].mediumScattered = 0u;
				rayDataStorage[ index ].fogScatter = 0u;
				rayDataStorage[ index ].cameraHitLight = 0u;

				// marks the slot as spawned this round. CameraMediumKernel replaces it with the ray's queue index
				rayDataStorage[ index ].rayIntersectionIndex = 0;

				// write the active params & dispatched flag
				textureStore( ${e.sampleCountTarget}, indexUV, vec4( ${ud}u | ${dd}u | samples ) );

			}
		`;super(n(e)),this.defineUniformAccessors(e)}},Hd=class extends Z{constructor(){let e={globalSeed:F(0,`uint`),rayCount:F(0,`uint`),cameraInVolume:F(1,`uint`),rayDataStorage:j(new I(1,1),Td),rayQueue:j(new I(1,1),Dd),queueCounters:j(new I(1,1),`uint`).toAtomic(),globalId:P},t=J`

			fn compute( globalSeed: u32, rayCount: u32, cameraInVolume: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};
				let rayQueue = &${e.rayQueue};
				let queueCounters = &${e.queueCounters};

				let index = globalId.x;
				if ( index >= rayCount ) {

					return;

				}

				// only camera rays spawned this round. Whole structs are read from the buffer, not the pointer alias,
				// which Safari fails to compile
				let input = ${e.rayDataStorage}[ index ];
				if ( input.hit.objectIndex >= 0 || input.rayIntersectionIndex < 0 ) {

					return;

				}

				// the medium the camera ray starts in
				var cameraStack = ${iu}();
				if ( cameraInVolume != 0u ) {

					cameraStack = ${au}( input.origin );

				}

				// a whole struct is written to the buffer, not through the pointer alias, which Safari fails to compile
				let medium = ${ou}( cameraStack );
				${e.rayDataStorage}[ index ].medium = medium;

				let indexUV = vec2u( input.pixelIndex >> 16, input.pixelIndex & 0xFFFF );
				${Vc}( globalSeed, indexUV, input.sampleIndex, 0u );
				var scatterDist = 0.0;
				${Q(`FOG`)`
					scatterDist = ${mu}( medium, input.throughputColor, ${Wc}( ${8} ) );
				`}
				rayDataStorage[ index ].scatterDist = scatterDist;

				let rayIndex = atomicAdd( &queueCounters[ ${0}u ], 1u );
				rayQueue[ rayIndex ].origin = input.origin;
				rayQueue[ rayIndex ].direction = input.direction;
				rayQueue[ rayIndex ].pixelIndex = input.pixelIndex;
				rayQueue[ rayIndex ].rngIndex = 0u;
				rayQueue[ rayIndex ].sampleIndex = input.sampleIndex;
				rayQueue[ rayIndex ].maxDist = select( input.maxDist, select( scatterDist, min( input.maxDist, scatterDist ), input.maxDist > 0.0 ), scatterDist > 0.0 );
				rayDataStorage[ index ].rayIntersectionIndex = i32( rayIndex );

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},Ud=class extends Z{constructor(e=0,t=64){let n={queueCounters:j(new I(1,1),`uint`).toAtomic(),outputDispatch:j(new yn(3,1),`u32`).setName(`outputDispatch`)},r=J`
			fn compute() -> void {

				let queueCounters = &${n.queueCounters};
				let outputDispatch = &${n.outputDispatch};

				let queueLength = atomicLoad( &queueCounters[ ${e}u ] );
				outputDispatch[ 0 ] = ( queueLength + ${t-1}u ) / ${t}u;
				outputDispatch[ 1 ] = 1u;
				outputDispatch[ 2 ] = 1u;

			}
		`;super(r(n)),this.defineUniformAccessors(n)}},Wd=class extends Z{constructor(){let e={rayDataStorage:j(new I(1,1),Td),sampleCountTarget:cn(sc()).toReadWrite(),start:F(0,`uint`),end:F(0,`uint`),addingSlots:F(0,`uint`),globalId:P},t=J`
			fn compute( start: u32, end: u32, addingSlots: u32, globalId: vec3u ) -> void {

				let rayDataStorage = &${e.rayDataStorage};

				let index = start + globalId.x;
				if ( index >= end ) {

					return;

				}

				if ( addingSlots == 0u ) {

					// the path is discarded, so the pixel is no longer active
					let pixelIndex = rayDataStorage[ index ].pixelIndex;
					if ( pixelIndex != ${jd}u ) {

						let indexUV = vec2u( pixelIndex >> 16, pixelIndex & 0xFFFF );
						let combinedField = textureLoad( ${e.sampleCountTarget}, indexUV ).r;
						textureStore( ${e.sampleCountTarget}, indexUV, vec4( combinedField & ~${ud}u ) );

					}

				} else {

					rayDataStorage[ index ].pixelIndex = ${jd}u;
					rayDataStorage[ index ].resultColor = vec4f( 0.0 );
					rayDataStorage[ index ].throughputColor = vec3f( 0.0 );
					rayDataStorage[ index ].hit.objectIndex = - 1;
					rayDataStorage[ index ].alphaDepth = 0u;
					rayDataStorage[ index ].rayIntersectionIndex = - 1;
					rayDataStorage[ index ].shadowRayIntersectionIndex = - 1;

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},Gd=class extends Z{constructor(e=8){let t={targetDimensions:F(new E),pixelQueueInfo:j(new I(1,1),Ad),outputDispatch:j(new yn(3,1),`u32`).setName(`outputDispatch`)},n=J`
			fn compute( targetDimensions: vec2u ) -> void {

				let outputDispatch = &${t.outputDispatch};

				let frontCount = atomicLoad( &${t.pixelQueueInfo}[ 0 ].frontCount );
				let backCount = atomicLoad( &${t.pixelQueueInfo}[ 0 ].backCount );
				let frontCursor = atomicLoad( &${t.pixelQueueInfo}[ 0 ].frontCursor );
				let backCursor = atomicLoad( &${t.pixelQueueInfo}[ 0 ].backCursor );
				let isPassComplete = frontCursor >= frontCount && backCursor >= backCount;

				let groups = ( targetDimensions + vec2u( ${e-1}u ) ) / ${e}u;
				outputDispatch[ 0 ] = select( 0u, groups.x, isPassComplete );
				outputDispatch[ 1 ] = select( 0u, groups.y, isPassComplete );
				outputDispatch[ 2 ] = 1u;

				if ( isPassComplete ) {

					// split at the middle of the sample range the last rebuild recorded, if any
					let minSamples = atomicLoad( &${t.pixelQueueInfo}[ 0 ].minSamples );
					let maxSamples = atomicLoad( &${t.pixelQueueInfo}[ 0 ].maxSamples );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].sampleCountMidpoint, select( ( minSamples + maxSamples ) / 2u, 0u, minSamples > maxSamples ) );

					atomicStore( &${t.pixelQueueInfo}[ 0 ].frontCount, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].backCount, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].frontCursor, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].backCursor, 0u );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].minSamples, 0xFFFFFFFFu );
					atomicStore( &${t.pixelQueueInfo}[ 0 ].maxSamples, 0u );

				}

			}
		`;super(n(t)),this.defineUniformAccessors(t)}},Kd=class extends Z{constructor(){let e={maxSamples:F(0,`uint`),targetDimensions:F(new E),sampleCountTarget:cn(sc()).toReadOnly(),pixelQueue:j(new I(1,1),`uint`),pixelQueueInfo:j(new I(1,1),Ad),globalId:P},t=J`
			fn compute( maxSamples: u32, targetDimensions: vec2u, globalId: vec3u ) -> void {

				let uv = globalId.xy;
				if ( uv.x >= targetDimensions.x || uv.y >= targetDimensions.y ) {

					return;

				}

				let combinedField = textureLoad( ${e.sampleCountTarget}, uv ).r;
				let samples = combinedField & ${fd}u;
				let isActive = ( combinedField & ${ud}u ) != 0u;
				let isFinished = maxSamples != 0u && samples >= maxSamples;
				if ( isActive || isFinished ) {

					return;

				}

				// TODO: the midpoint comes from the previous rebuild's sample range, a pass late. Measuring the range
				// before the rebuild needs another full resolution pass
				var queueIndex: u32;
				if ( samples <= atomicLoad( &${e.pixelQueueInfo}[ 0 ].sampleCountMidpoint ) ) {

					queueIndex = atomicAdd( &${e.pixelQueueInfo}[ 0 ].frontCount, 1u );

				} else {

					queueIndex = arrayLength( &${e.pixelQueue} ) - 1u - atomicAdd( &${e.pixelQueueInfo}[ 0 ].backCount, 1u );

				}

				${e.pixelQueue}[ queueIndex ] = ( uv.x << 16 ) | uv.y;

				// checked first so most threads skip the atomics
				if ( samples < atomicLoad( &${e.pixelQueueInfo}[ 0 ].minSamples ) ) {

					atomicMin( &${e.pixelQueueInfo}[ 0 ].minSamples, samples );

				}

				if ( samples > atomicLoad( &${e.pixelQueueInfo}[ 0 ].maxSamples ) ) {

					atomicMax( &${e.pixelQueueInfo}[ 0 ].maxSamples, samples );

				}

			}
		`;super(t(e)),this.defineUniformAccessors(e)}},qd=class extends Z{constructor(e={}){let{type:t=`u32`}=e,n={globalId:P,outputTarget:j(new yn(1,1),t)},r=J`
			fn compute( globalId: vec3u ) -> void {

				${n.outputTarget}[ globalId.x ] = 0;

			}
		`;super(r(n)),this.defineUniformAccessors({target:n.outputTarget})}},Jd=class extends Z{constructor(e){let t={source:j(new I(1,1),e).toReadOnly(),target:j(new I(1,1),e),count:F(0,`uint`),globalId:P},n=J`
			fn compute( count: u32, globalId: vec3u ) -> void {

				let index = globalId.x;
				if ( index >= count ) {

					return;

				}

				${t.target}[ index ] = ${t.source}[ index ];

			}
		`;super(n(t)),this.defineUniformAccessors(t)}},Yd=Math.floor(134217728/(Td.getLength()*4)),Xd=5,Zd=32,Qd=250,$d=class extends xd{constructor(e){super(e),this.globalSeed=0,this.mediumStepsPerPass=16,this.rayCount=0,this.rayDataStorage=null,this.rayQueue=null,this.shadowRayQueue=null,this.queueCounters=new I(new Uint32Array(2),1),this.queueCounters.name=`Queue Counters`,this.materialSortIndices=null,this.materialSortOffsets=null,this.rayIntersectionsStorage=null,this.shadowRayIntersectionsStorage=null,this.mediumQueue=null,this.pixelQueue=null,this.pixelQueueInfo=new I(new Uint32Array(Ad.getLength()),Ad.getLength()),this.pixelQueueInfo.name=`Pixel Queue Info`,this.populatePixelIndicesKernel=new Md().setWorkgroupSize(8,8,1),this.logicKernel=new Nd().setWorkgroupSize(64,1,1),this.materialKernel=new Pd().setWorkgroupSize(64,1,1),this.countSortKeysKernel=new Fd({pass:`count`}).setWorkgroupSize(64,1,1),this.sortKeyOffsetsKernel=new Fd({pass:`offsets`}).setWorkgroupSize(1,1,1),this.writeSortedIndicesKernel=new Fd({pass:`write`}).setWorkgroupSize(64,1,1),this.traceRayKernel=new Id().setWorkgroupSize(64,1,1),this.traceShadowRayKernel=new Ld().setWorkgroupSize(64,1,1),this.subsurfaceKernel=new Rd().setWorkgroupSize(64,1,1),this.queueMediumWalksKernel=new zd().setWorkgroupSize(64,1,1),this.cameraRayKernel=new Vd().setWorkgroupSize(64,1,1),this.cameraMediumKernel=new Hd().setWorkgroupSize(64,1,1),this.rayDispatchConverter=new Ud(0).setWorkgroupSize(1,1,1),this.shadowDispatchConverter=new Ud(1).setWorkgroupSize(1,1,1),this.mediumDispatchConverter=new Ud(0).setWorkgroupSize(1,1,1),this.resetSlotsKernel=new Wd().setWorkgroupSize(64,1,1),this.copyRayDataKernel=new Jd(Td).setWorkgroupSize(64,1,1),this.pixelQueueRebuildDispatchKernel=new Gd(8).setWorkgroupSize(1,1,1),this.rebuildPixelQueueKernel=new Kd().setWorkgroupSize(8,8,1),this.cameraRayKernel.pixelQueueInfo=this.pixelQueueInfo,this.populatePixelIndicesKernel.pixelQueueInfo=this.pixelQueueInfo,this.pixelQueueRebuildDispatchKernel.pixelQueueInfo=this.pixelQueueInfo,this.rebuildPixelQueueKernel.pixelQueueInfo=this.pixelQueueInfo,this.logicKernel.context.clampDirect=this.clampDirect,this.logicKernel.context.clampIndirect=this.clampIndirect,this.zeroDispatchKernel=new qd().setWorkgroupSize(1,1,1)}setBVHData(e){this.materialKernel.context.bvhData=e,this.countSortKeysKernel.context.bvhData=e,this.writeSortedIndicesKernel.context.bvhData=e,this.traceRayKernel.context.bvhData=e,this.traceShadowRayKernel.context.bvhData=e,this.subsurfaceKernel.context.bvhData=e,this.cameraRayKernel.context.bvhData=e,this.cameraMediumKernel.context.bvhData=e,this.logicKernel.context.bvhData=e,this.rebuild()}rebuild(){super.rebuild(),this.logicKernel.needsUpdate=!0,this.materialKernel.needsUpdate=!0,this.countSortKeysKernel.needsUpdate=!0,this.writeSortedIndicesKernel.needsUpdate=!0,this.traceRayKernel.needsUpdate=!0,this.traceShadowRayKernel.needsUpdate=!0,this.subsurfaceKernel.needsUpdate=!0,this.cameraRayKernel.needsUpdate=!0,this.cameraMediumKernel.needsUpdate=!0,this.reset()}setRandom(e){this.logicKernel.context.random=e,this.materialKernel.context.random=e,this.cameraRayKernel.context.random=e,this.traceRayKernel.context.random=e,this.traceShadowRayKernel.context.random=e,this.subsurfaceKernel.context.random=e,this.cameraMediumKernel.context.random=e,this.rebuild()}setShadingModel(e){this.logicKernel.context.shadingModel=e,this.materialKernel.context.shadingModel=e,this.countSortKeysKernel.context.shadingModel=e,this.writeSortedIndicesKernel.context.shadingModel=e,this.traceRayKernel.context.shadingModel=e,this.traceShadowRayKernel.context.shadingModel=e,this.subsurfaceKernel.context.shadingModel=e,this.cameraMediumKernel.context.shadingModel=e,this.logicKernel.context.shadingModel=e,this.rebuild()}setCameraUniforms(e){this.logicKernel.context.camera=e,this.materialKernel.context.camera=e,this.traceRayKernel.context.camera=e,this.traceShadowRayKernel.context.camera=e,this.subsurfaceKernel.context.camera=e,this.cameraMediumKernel.context.camera=e,this.rebuild()}setFilterGlossy(e){this.materialKernel.filterGlossy=e===0?Du:1/e,this.reset()}setTransmissiveBackground(e){this.logicKernel.transmissiveBackground=e,this.reset()}setLightsInfo(e){this.logicKernel.lightsInfo=e,this.logicKernel.envInfo=e.envInfo,this.rebuild()}setMultipleImportanceSampling(e){this.logicKernel.misEnabled=+!!e,this.reset()}setBackgroundInfo(e){this.logicKernel.backgroundInfo=e,this.rebuild()}dispose(){super.dispose(),this.rayDataStorage?.dispose(),this.rayQueue?.dispose(),this.shadowRayQueue?.dispose(),this.queueCounters.dispose(),this.materialSortIndices?.dispose(),this.materialSortOffsets?.dispose(),this.rayIntersectionsStorage?.dispose(),this.shadowRayIntersectionsStorage?.dispose(),this.mediumQueue?.dispose(),this.pixelQueue?.dispose(),this.pixelQueueInfo.dispose(),this.rayDispatchConverter.outputDispatch.dispose(),this.shadowDispatchConverter.outputDispatch.dispose(),this.mediumDispatchConverter.outputDispatch.dispose(),this.pixelQueueRebuildDispatchKernel.outputDispatch.dispose(),this.populatePixelIndicesKernel.dispose(),this.logicKernel.dispose(),this.materialKernel.dispose(),this.countSortKeysKernel.dispose(),this.sortKeyOffsetsKernel.dispose(),this.writeSortedIndicesKernel.dispose(),this.traceRayKernel.dispose(),this.traceShadowRayKernel.dispose(),this.subsurfaceKernel.dispose(),this.queueMediumWalksKernel.dispose(),this.cameraRayKernel.dispose(),this.cameraMediumKernel.dispose(),this.rayDispatchConverter.dispose(),this.shadowDispatchConverter.dispose(),this.mediumDispatchConverter.dispose(),this.resetSlotsKernel.dispose(),this.copyRayDataKernel.dispose(),this.zeroDispatchKernel.dispose(),this.pixelQueueRebuildDispatchKernel.dispose(),this.rebuildPixelQueueKernel.dispose()}_updatePixelQueue(e,t){let n=Math.max(e*t,1),r=this.pixelQueue?this.pixelQueue.array.length:0;(r<n||r!==n&&!this.lowResMode)&&(this.pixelQueue?.dispose(),this.pixelQueue=new I(new Float32Array(n),n),this.pixelQueue.name=`Pixel Queue`,this.cameraRayKernel.pixelQueue=this.pixelQueue,this.populatePixelIndicesKernel.pixelQueue=this.pixelQueue,this.rebuildPixelQueueKernel.pixelQueue=this.pixelQueue)}_resizePool(e,t){let{resetSlotsKernel:n,copyRayDataKernel:r}=this,i=this.rayCount,a=Math.min(i,t),o=Math.min(e,t);n.sampleCountTarget=this.sampleCountTarget,o<a&&(n.rayDataStorage=this.rayDataStorage,n.start=o,n.end=a,n.addingSlots=!1,this.dispatch(n,n.getDispatchSize(a-o,1,1)));let s=new I(e,Td.getLength());s.name=`Ray Data`;let c=new I(e,Dd.getLength());c.name=`Ray Queue`;let l=new I(e,Dd.getLength());l.name=`Shadow Ray Queue`;let u=new I(e,Od.getLength());u.name=`Ray Intersections`;let d=new I(e,kd.getLength());d.name=`Shadow Ray Intersections`;let f=new I(new Uint32Array(e),e);f.name=`Material Sort Indices`;let p=1+e,m=new I(new Uint32Array(p),p);m.name=`Medium Queue`;let h=Math.min(e,i);h>0&&(r.source=this.rayDataStorage,r.target=s,r.count=h,this.dispatch(r,r.getDispatchSize(h,1,1))),this.rayDataStorage?.dispose(),this.rayQueue?.dispose(),this.shadowRayQueue?.dispose(),this.materialSortIndices?.dispose(),this.rayIntersectionsStorage?.dispose(),this.shadowRayIntersectionsStorage?.dispose(),this.mediumQueue?.dispose(),this.rayDataStorage=s,this.rayQueue=c,this.shadowRayQueue=l,this.materialSortIndices=f,this.rayIntersectionsStorage=u,this.shadowRayIntersectionsStorage=d,this.mediumQueue=m,this.rayCount=e,o>a&&(n.rayDataStorage=s,n.start=a,n.end=o,n.addingSlots=!0,this.dispatch(n,n.getDispatchSize(o-a,1,1)))}_getRequestedSlotCount(e){let t=Math.max(1,Math.floor(this.frameBudget)),n=2**Math.ceil(Math.log2(Math.max(e,1)));return Math.min(Yd,t,n)}_getPreviewIterations(){return Math.max(1,Math.min(this.maxBounces,Xd))}getPreviewPixelBudget(){return Math.min(this.frameBudget/this._getPreviewIterations(),Yd)}_applyBudget(e,t){let n=this._getRequestedSlotCount(t);n!==this.rayCount&&this._resizePool(n,e)}compileKernels(){super.compileKernels([this.logicKernel,this.materialKernel,this.countSortKeysKernel,this.sortKeyOffsetsKernel,this.writeSortedIndicesKernel,this.traceRayKernel,this.traceShadowRayKernel,this.subsurfaceKernel,this.queueMediumWalksKernel,this.cameraRayKernel,this.cameraMediumKernel,this.rayDispatchConverter,this.shadowDispatchConverter,this.mediumDispatchConverter,this.zeroDispatchKernel,this.populatePixelIndicesKernel,this.resetSlotsKernel,this.copyRayDataKernel,this.pixelQueueRebuildDispatchKernel,this.rebuildPixelQueueKernel])}*createRenderTask(){let{maxTransparentBounces:e,logicKernel:t,materialKernel:n,countSortKeysKernel:r,sortKeyOffsetsKernel:i,writeSortedIndicesKernel:a,traceRayKernel:o,traceShadowRayKernel:s,subsurfaceKernel:c,queueMediumWalksKernel:l,cameraRayKernel:u,cameraMediumKernel:d,rayDispatchConverter:f,shadowDispatchConverter:p,mediumDispatchConverter:m,zeroDispatchKernel:h,populatePixelIndicesKernel:g,pixelQueueRebuildDispatchKernel:_,rebuildPixelQueueKernel:v}=this,y=new E;this.getSize(y),this._updatePixelQueue(y.x,y.y);let b=y.x*y.y;this._applyBudget(b,1/0),h.target=this.queueCounters,this.dispatch(h,[2]),h.target=this.pixelQueueInfo,this.dispatch(h,[Ad.getLength()]),g.rayDataStorage=this.rayDataStorage,g.pixelQueue=this.pixelQueue,g.frameBudget=Math.min(this.rayCount,b),g.targetDimensions.copy(y),this.dispatch(g,g.getDispatchSize(y.x,y.y,1)),this.globalSeed=this.stableNoise?0:this.globalSeed+1,t.globalSeed=this.globalSeed,n.globalSeed=this.globalSeed,u.globalSeed=this.globalSeed,o.globalSeed=this.globalSeed,s.globalSeed=this.globalSeed,c.globalSeed=this.globalSeed,d.globalSeed=this.globalSeed;let{shadingModel:x}=n.context,S=x.features.isUsed(`MATERIAL_GRAPHS`),C=x.features.isUsed(`SUBSURFACE`),w=S?x.materialGraphs.graphs.length+1:0;S&&(!this.materialSortOffsets||this.materialSortOffsets.count!==w)&&(this.materialSortOffsets?.dispose(),this.materialSortOffsets=new I(new Uint32Array(w),1),this.materialSortOffsets.name=`Material Sort Offsets`);let T=1/0,ee=-1/0;for(;;){let g=Math.max(1,Math.min(this.rayCount,b,T)),x=this.lowResMode?this._getPreviewIterations():1,E=Math.round(this.frameBudget/g),D=Math.min(Zd,Math.max(x,E)),te=0;for(let x=0;x<D;x++){te+=g,t.outputTarget=this.outputTarget,t.sampleCountTarget=this.sampleCountTarget,t.auxTarget=this.auxTarget??this._auxPlaceholder,t.accumulateAux=+!!this.auxTarget,t.lowResMode=+!!this.lowResMode,t.rayDataStorage=this.rayDataStorage,t.rayIntersectionsStorage=this.rayIntersectionsStorage,t.shadowRayIntersectionsStorage=this.shadowRayIntersectionsStorage,t.maxBounces=this.maxBounces,t.rayCount=Math.min(this.rayCount,b),this.dispatch(t,t.getDispatchSize(t.rayCount,1,1)),this._applyBudget(b,T);let{rayDataStorage:x,rayQueue:ee,shadowRayQueue:E,queueCounters:D,materialSortIndices:ne,materialSortOffsets:re,rayIntersectionsStorage:ie,shadowRayIntersectionsStorage:ae,mediumQueue:O}=this,k=Math.min(this.rayCount,b);h.target=D,this.dispatch(h,[2]),C&&(h.target=O,this.dispatch(h,[1])),S&&(h.target=re,this.dispatch(h,[w]),r.rayDataStorage=x,r.materialSortOffsets=re,r.rayCount=k,this.dispatch(r,r.getDispatchSize(k,1,1)),i.materialSortOffsets=re,i.keyCount=w,this.dispatch(i,[1,1,1]),a.rayDataStorage=x,a.materialSortOffsets=re,a.materialSortIndices=ne,a.rayCount=k,this.dispatch(a,a.getDispatchSize(k,1,1))),n.rayDataStorage=x,n.rayQueue=ee,n.shadowRayQueue=E,n.queueCounters=D,n.materialSortIndices=ne,n.rayCount=k,n.maxTransparentBounces=e,n.maxBounces=this.maxBounces,n.maxFogBounces=this.maxFogBounces,this.dispatch(n,n.getDispatchSize(k,1,1)),_.targetDimensions.copy(y),this.dispatch(_,[1,1,1]),v.pixelQueue=this.pixelQueue,v.sampleCountTarget=this.sampleCountTarget,v.maxSamples=this.maxSamples,v.targetDimensions.copy(y),this.dispatch(v,_.outputDispatch),u.rayDataStorage=x,u.pixelQueue=this.pixelQueue,u.sampleCountTarget=this.sampleCountTarget,u.maxSamples=this.maxSamples,u.rayCount=k,u.targetDimensions.copy(y),this.dispatch(u,u.getDispatchSize(k,1,1)),d.rayDataStorage=x,d.rayQueue=ee,d.queueCounters=D,d.rayCount=k,d.cameraInVolume=Number(this.cameraInVolume),this.dispatch(d,d.getDispatchSize(k,1,1)),f.queueCounters=D,this.dispatch(f,[1,1,1]),o.rayQueue=ee,o.queueCounters=D,o.rayIntersectionsStorage=ie,this.dispatch(o,f.outputDispatch),p.queueCounters=D,this.dispatch(p,[1,1,1]),s.shadowRayQueue=E,s.queueCounters=D,s.shadowRayIntersectionsStorage=ae,this.dispatch(s,p.outputDispatch),C&&(l.rayDataStorage=x,l.mediumQueue=O,l.rayCount=k,this.dispatch(l,l.getDispatchSize(k,1,1)),m.queueCounters=O,this.dispatch(m,[1,1,1]),c.rayDataStorage=x,c.mediumQueue=O,c.rayIntersectionsStorage=ie,c.rayCount=k,c.maxSubsurfaceBounces=this.maxSubsurfaceBounces,c.stepsPerPass=this.mediumStepsPerPass,this.dispatch(c,m.outputDispatch))}let ne=performance.now();ne-ee>=Qd&&(ee=ne,this.getSampleCountsAsync().then(e=>{T=e.unfinishedPixels})),yield te}}};function ef(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function tf(e){return`${e.source.uuid}:${e.source.version}:${e.colorSpace}`}function nf(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(ef)}var rf=new de,af=new i;function of(e,t,n,r){if(e[t].x+n>r)return-1;let i=n,a=0,o=t;for(;i>0;){if(o>=e.length)return-1;a=Math.max(a,e[o].y),i-=e[o].width,o++}return a}function sf(e,t,n,r){let i=t+r,a=[],o=!1;for(let s=0;s<e.length;s++){let c=e[s],l=c.x+c.width;l<=t?a.push(c):c.x>=i?(o||=(a.push({x:t,y:n,width:r}),!0),a.push(c)):(o||=(a.push({x:t,y:n,width:r}),!0),l>i&&a.push({x:i,y:c.y,width:l-i}))}o||a.push({x:t,y:n,width:r}),e.length=0;for(let t=0;t<a.length;t++){let n=a[t],r=e[e.length-1];r&&r.y===n.y&&r.x+r.width===n.x?r.width+=n.width:e.push(n)}}function cf(e,t,n,r,i){let a=1/0,o=0,s=-1;for(let c=0;c<e.length;c++){let l=of(e,c,t,r);l>=0&&l+n<=i&&l<a&&(a=l,o=e[c].x,s=c)}return s===-1?null:(sf(e,o,a+n,t),{x:o,y:a})}var lf=class{get width(){return this.renderTarget.width}get height(){return this.renderTarget.height}get pageCount(){return this.renderTarget.depth}get texture(){return this.renderTarget.texture}constructor(e={},t=``){this.renderTarget=new re(1,1,{depthBuffer:!1,depth:1,...e}),this.texture.isArrayTexture=!0,this.textureInfo=new r(new Uint32Array(4),1,1,pe,we),this.textureInfoNode=Et(this.textureInfo),this.sampleTexel=fl(this.textureInfoNode,Et(this.texture),`sample${t}Texel`),this.getTextureSize=dl(this.textureInfoNode,`get${t}TextureSize`),this.hashes=[],this.placements=[],this.quadMesh=new Jt(new s),this.quadMesh.material.blending=0,this.srgbMap=Et(new xe),this.srgbQuadMesh=new Jt(new Ae),this.srgbQuadMesh.material.blending=0,this.srgbQuadMesh.material.colorNode=dn(ht(this.srgbMap.rgb),this.srgbMap.a)}setTextures(e,t){let n=t.map((e,t)=>t);if(n.sort((e,n)=>t[e].source.uuid<t[n].source.uuid?-1:1),t=n.map(e=>t[e]),this._hashesMatch(t)){this._buildCallerTextureInfo(n);return}let r=t.reduce((e,t)=>Math.max(e,t.width,t.height),1);r=Math.min(e.backend.device.limits.maxTextureDimension2D,r);let i=r,a=r,{renderTarget:o}=this,{placements:s,pageCount:c}=this._packTextures(t,i,a);o.setSize(i,a,c),this.texture.isArrayTexture=!0,this._renderTextures(e,t,s),this.placements=s;let l=Array(t.length);for(let e=0,n=t.length;e<n;e++){let n=tf(t[e]);l[e]=n}this.hashes=l,this._buildCallerTextureInfo(n)}_buildCallerTextureInfo(e){let t=Array(e.length);for(let n=0,r=e.length;n<r;n++)t[e[n]]=this.placements[n];this._buildTextureInfo(t)}dispose(){this.renderTarget.dispose(),this.textureInfo.dispose(),this.quadMesh.material.dispose(),this.srgbQuadMesh.material.dispose()}_hashesMatch(e){let t=this.hashes;if(t.length!==e.length)return!1;for(let n=0,r=e.length;n<r;n++)if(t[n]!==tf(e[n]))return!1;return!0}_packTextures(e,t,n){let r=[];for(let i=0,a=e.length;i<a;i++){let a=e[i];r.push({index:i,w:Math.min(a.width,t),h:Math.min(a.height,n)})}let i=r.sort((e,t)=>t.h-e.h),a=Array(e.length),o=[];for(let e=0,r=i.length;e<r;e++){let r=i[e],s=null,c=-1;for(let e=0;e<o.length;e++)if(s=cf(o[e],r.w,r.h,t,n),s){c=e;break}if(!s){let e=[{x:0,y:0,width:t}];s=cf(e,r.w,r.h,t,n),o.push(e),c=o.length-1}a[r.index]={x:s.x,y:s.y,w:r.w,h:r.h,page:c}}return{placements:a,pageCount:Math.max(o.length,1)}}_buildTextureInfo(e){let t=Math.max(e.length,1);this.textureInfo.image.width!==t&&(this.textureInfo.dispose(),this.textureInfo=new r(new Uint32Array(t*4),t,1,pe,we),this.textureInfoNode.value=this.textureInfo);let n=this.textureInfo,{data:i}=n.image;for(let t=0,n=e.length;t<n;t++){let{x:n,y:r,w:a,h:o,page:s}=e[t];i[t*4+0]=n&65535|(r&65535)<<16,i[t*4+1]=a&65535|(o&65535)<<16,i[t*4+2]=s&65535}n.needsUpdate=!0}_renderTextures(e,t,n){let{quadMesh:r,srgbQuadMesh:i,srgbMap:a,renderTarget:o,width:s,height:c}=this,l=e.getRenderTarget(),u=e.toneMapping,d=e.autoClear,f=e.getScissorTest(),p=e.getClearAlpha();e.getClearColor(rf),e.toneMapping=0,e.autoClear=!1,e.setScissorTest(!0),e.setClearColor(0,0);for(let t=0,n=o.depth;t<n;t++)o.viewport.set(0,0,s,c),o.scissor.set(0,0,s,c),e.setRenderTarget(o,t),e.clear();for(let s=0,c=t.length;s<c;s++){let{x:c,y:l,w:u,h:d,page:f}=n[s],p=t[s];if(o.viewport.set(c,l,u,d),o.scissor.set(c,l,u,d),e.setRenderTarget(o,f),p.isRenderTargetTexture){let t=p.matrixAutoUpdate;af.copy(p.matrix),p.matrix.identity(),p.matrixAutoUpdate=!1,p.colorSpace===`srgb`?(a.value=p,i.render(e)):(r.material.map=p,r.render(e)),p.matrixAutoUpdate=t,p.matrix.copy(af)}else{let t=p.clone();t.matrixAutoUpdate=!1,t.matrix.identity(),t.colorSpace===`srgb`&&(t.colorSpace=``),r.material.map=t,r.render(e),t.dispose()}}o.viewport.set(0,0,s,c),o.scissor.set(0,0,s,c),r.material.map=null,a.value=null,e.setClearColor(rf,p),e.setScissorTest(f),e.autoClear=d,e.setRenderTarget(l),e.toneMapping=u}},uf=J`
	fn readCdf( cdf: texture_2d<f32>, i: u32 ) -> f32 {

		let width = textureDimensions( cdf ).x;
		return textureLoad( cdf, vec2u( i % width, i / width ), 0 ).r;

	}
`,df=J`
	fn searchCdf( cdf: texture_2d<f32>, r: f32, offset: u32, count: u32, fraction: ptr<function, f32> ) -> u32 {

		var lower = 0u;
		var upper = count - 1u;
		while ( lower < upper ) {

			let mid = ( lower + upper ) >> 1u;
			if ( ${uf}( cdf, offset + mid + 1u ) <= r ) {

				lower = mid + 1u;

			} else {

				upper = mid;

			}

		}

		let start = ${uf}( cdf, offset + lower );
		let end = ${uf}( cdf, offset + lower + 1u );
		*fraction = select( 0.5, saturate( ( r - start ) / ( end - start ) ), end > start );
		return lower;

	}
`,ff=J`
	fn getEnvPatchRowStart( map: texture_2d<f32>, row: u32 ) -> f32 {

		let height = f32( textureDimensions( map ).y );
		return clamp( f32( row ) - 0.5, 0.0, height );

	}
`,pf=J`
	fn getEnvCornerWeight( map: texture_2d<f32>, x: u32, row: u32 ) -> f32 {

		let size = textureDimensions( map );
		let texel = vec2u( x % size.x, u32( clamp( i32( row ) - 1, 0, i32( size.y ) - 1 ) ) );
		let luminance = dot( textureLoad( map, texel, 0 ).rgb, vec3f( 0.2126, 0.7152, 0.0722 ) );
		return luminance * sin( ${Mt} * ${ff}( map, row ) / f32( size.y ) );

	}
`,mf=J`
	fn getEnvPatchCorners( map: texture_2d<f32>, cell: vec2u ) -> vec4f {

		return vec4f(
			${pf}( map, cell.x, cell.y ),
			${pf}( map, cell.x + 1u, cell.y ),
			${pf}( map, cell.x, cell.y + 1u ),
			${pf}( map, cell.x + 1u, cell.y + 1u ),
		);

	}
`,hf=8192,gf=class extends Re{constructor(){super(8,1),this.format=ee,this.type=T,this.minFilter=l,this.magFilter=l,this.generateMipmaps=!1,this._mapNode=null,this._rowKernel=null,this._marginalKernel=null}generate(e,t){let{width:n,height:r}=t.image,i=r+2+(r+1)*(n+1)+1;this.setSize(Math.min(i,hf),Math.ceil(i/hf)),this._rowKernel===null&&this._initKernels(t),this._mapNode.value=t;let{_rowKernel:a,_marginalKernel:o}=this;e.compute(a.kernel,a.getDispatchSize(r+1)),e.compute(o.kernel,[1,1,1])}dispose(){super.dispose(),this._rowKernel?.dispose(),this._marginalKernel?.dispose(),this._rowKernel=null,this._marginalKernel=null}_initKernels(e){let t=Et(e),n=Xt(this).toReadWrite(),r=J`
			fn readCdfEntry( i: u32 ) -> f32 {

				let width = textureDimensions( ${n} ).x;
				return textureLoad( ${n}, vec2u( i % width, i / width ) ).r;

			}
		`,i=J`
			fn writeCdfEntry( i: u32, value: f32 ) -> void {

				let width = textureDimensions( ${n} ).x;
				textureStore( ${n}, vec2u( i % width, i / width ), vec4f( value ) );

			}
		`,a=J`
			fn getPatchWeight( cell: vec2u ) -> f32 {

				let height = ${ff}( ${t}, cell.y + 1u ) - ${ff}( ${t}, cell.y );
				return height * dot( ${mf}( ${t}, cell ), vec4f( 0.25 ) );

			}
		`,o=J`
			fn compute( globalId: vec3u ) -> void {

				let size = textureDimensions( ${t} );
				let row = globalId.x;
				if ( row > size.y ) {

					return;

				}

				var total = 0.0;
				for ( var x = 0u; x < size.x; x ++ ) {

					total += ${a}( vec2u( x, row ) );

				}

				// an all black row is never picked, so its CDF is left at zero
				let rowStart = size.y + 2u + row * ( size.x + 1u );
				var sum = 0.0;
				${i}( rowStart, 0.0 );
				for ( var x = 0u; x < size.x; x ++ ) {

					sum += ${a}( vec2u( x, row ) );
					${i}( rowStart + x + 1u, select( 0.0, sum / total, total > 0.0 ) );

				}

				${i}( row + 1u, total );

			}
		`,s=J`
			fn compute( globalId: vec3u ) -> void {

				if ( globalId.x != 0u ) {

					return;

				}

				let size = textureDimensions( ${t} );
				var total = 0.0;
				for ( var y = 0u; y <= size.y; y ++ ) {

					total += ${r}( y + 1u );

				}

				var sum = 0.0;
				${i}( 0u, 0.0 );
				for ( var y = 0u; y <= size.y; y ++ ) {

					sum += ${r}( y + 1u );
					${i}( y + 1u, select( 0.0, sum / total, total > 0.0 ) );

				}

				${i}( size.y + 2u + ( size.y + 1u ) * ( size.x + 1u ), total );

			}
		`;this._mapNode=t,this._rowKernel=new Z(o({globalId:P}),{workgroupSize:[64]}),this._marginalKernel=new Z(s({globalId:P}),{workgroupSize:[1]})}},_f=class{constructor(){let e=new r(new Uint8Array(4),1,1);e.minFilter=oe,e.magFilter=oe,e.needsUpdate=!0,this.defaultMap=e,this.cdfTexture=new gf,this.mapNode=Et(e),this.mapSampler=yt(this.mapNode),this.cdfTextureNode=Et(this.cdfTexture).setName(`envCdf`),this.rotationNode=F(new i),this.intensityNode=F(1),this._initFns()}updateFrom(e,t){this.mapNode.value=t,this.cdfTexture.generate(e,t)}dispose(){this.defaultMap.dispose(),this.cdfTexture.dispose()}_initFns(){let{mapNode:e,mapSampler:t,cdfTextureNode:n,rotationNode:r,intensityNode:i}=this;this.getTotalSum=J`
			fn getEnvTotalSum() -> f32 {

				let resolution = textureDimensions( ${e} );
				return ${uf}( ${n}, resolution.y + 2u + ( resolution.y + 1u ) * ( resolution.x + 1u ) );

			}
		`;let a=J`
			${[X]}
			fn sampleEnvLinear( u: f32, a: f32, b: f32 ) -> f32 {

				let denominator = a + sqrt( mix( a * a, b * b, u ) );
				return select( u, min( u * ( a + b ) / denominator, ONE_MINUS_EPSILON ), denominator > 0.0 );

			}
		`,o=J`
			fn getEnvPatchPdf( corners: vec4f, local: vec2f, uv: vec2f ) -> f32 {

				// the bilinear weight over the total is the pdf over the map in texels
				let weight = mix( mix( corners.x, corners.y, local.x ), mix( corners.z, corners.w, local.x ), local.y );
				let total = ${this.getTotalSum}();
				let resolution = vec2f( textureDimensions( ${e} ) );

				// the equirect projection stretches the map by 1 / sin( theta ) over the sphere
				let sinTheta = sin( ${Mt} * uv.y );
				let isValid = sinTheta > 0.0 && total > 0.0;
				return select( 0.0, weight * resolution.x * resolution.y / ( total * 2.0 * ${Mt} * ${Mt} * sinTheta ), isValid );

			}
		`;this.sampleColor=J`
			fn sampleEnv( direction: vec3f ) -> vec4f {

				let sampleDir = ${r} * direction;
				let mapUv = ${gl}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${i} * col.rgb, col.a );

			}
		`,this.sampleDir=J`
			fn sampleEnvDir( r: vec2f ) -> ${Ys} {

				var result: ${Ys};

				// pick a patch: the marginal CDF picks its row and that row's CDF picks its column. Where each random
				// value falls between its two CDF entries is kept as a fraction, to place the sample within the patch
				let resolution = textureDimensions( ${e} );
				var rowFraction = 0.0;
				var columnFraction = 0.0;
				let row = ${df}( ${n}, r.x, 0u, resolution.y + 1u, &rowFraction );
				let column = ${df}( ${n}, r.y, resolution.y + 2u + row * ( resolution.x + 1u ), resolution.x, &columnFraction );
				let cell = vec2u( column, row );

				// place the sample within the patch in proportion to its bilinear weight, from 0 to 1 on each axis: its
				// height from the summed top and bottom corner weights, then its position across at that height
				let corners = ${mf}( ${e}, cell );
				var local: vec2f;
				local.y = ${a}( rowFraction, corners.x + corners.y, corners.z + corners.w );
				local.x = ${a}( columnFraction, mix( corners.x, corners.z, local.y ), mix( corners.y, corners.w, local.y ) );

				// the sample's position in texels. Patch column "column" starts at texel center "column", so the last
				// column wraps around the seam
				let position = vec2f(
					f32( column ) + 0.5 + local.x,
					mix( ${ff}( ${e}, row ), ${ff}( ${e}, row + 1u ), local.y ),
				);
				let uv = vec2f( fract( position.x / f32( resolution.x ) ), position.y / f32( resolution.y ) );

				let direction = ${Cl}( uv );
				let color = textureSampleLevel( ${e}, ${t}, uv, 0 ).rgb;

				result.direction = transpose( ${r} ) * direction;
				result.color = color * ${i};
				result.pdf = ${o}( corners, local, uv );

				return result;

			}
		`,this.getWeight=J`
			fn getEnvWeight() -> f32 {

				let resolution = textureDimensions( ${e} );
				return ${i} * ${Mt} * ${Mt} * ${this.getTotalSum}() / ( 2.0 * f32( resolution.x * resolution.y ) );

			}
		`,this.getDirPdf=J`
			fn getEnvDirPdf( direction: vec3f ) -> f32 {

				// the patch holding the direction, and where in it the direction falls from 0 to 1 on each axis. Patch
				// column "x" starts at texel center "x", so directions left of texel center 0 fall in the last column
				let rotatedDir = ${r} * direction;
				let mapUv = ${gl}( rotatedDir );
				let resolution = textureDimensions( ${e} );
				let x = mapUv.x * f32( resolution.x ) - 0.5;
				let y = mapUv.y * f32( resolution.y );
				let column = u32( floor( x ) + f32( resolution.x ) ) % resolution.x;
				let row = min( u32( y + 0.5 ), resolution.y );
				let start = ${ff}( ${e}, row );
				let end = ${ff}( ${e}, row + 1u );
				let local = vec2f( x - floor( x ), saturate( ( y - start ) / ( end - start ) ) );

				return ${o}( ${mf}( ${e}, vec2u( column, row ) ), local, mapUv );

			}
		`}},vf=8,yf=6,bf=15,xf=65535,Sf=8,Cf=3,wf=4,Tf=7,Ef=class extends ui{constructor(e,t){super(),this.triangleBounds=e,this.trianglePowers=t,this.primitiveBuffer=new Uint32Array(e.length/6).map((e,t)=>t),this.primitiveBufferStride=1,this.init({strategy:0,targetLeafSize:1,_strictLeafSize:1,maxDepth:1/0,verbose:!1})}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}writePrimitiveBounds(e,t,n){for(let r=0;r<6;r++)t[n+r]=this.triangleBounds[e*6+r]}packNodesBuffer(){let{trianglePowers:e,primitiveBuffer:t}=this,n=this._roots[0],r=new Float32Array(n),i=new Uint32Array(n),a=new Uint16Array(n),o=r.length/vf,s=new Float32Array(o*Sf),c=new Uint32Array(e.length);for(let n=o-1;n>=0;n--){let o=n*vf,l=n*Sf;for(let e=0;e<3;e++)s[l+e]=r[o+e],s[l+wf+e]=r[o+3+e];if(a[o*2+bf]===xf){let r=t[i[o+yf]];s[l+Cf]=e[r],s[l+Tf]=-(r+1),c[r]=n}else{let e=n+1,t=n+i[o+yf],r=s[e*Sf+Cf],a=s[t*Sf+Cf];s[l+Cf]=r+a,s[l+Tf]=t}}return{nodesBuffer:s,leafNodeIndices:c}}},Df=8192,Of=class extends r{constructor(e,t,n,r){let i=e.length/t,a=Math.min(Math.max(i,1),Df),o=Math.max(Math.ceil(i/a),1),s=new e.constructor(a*o*t);s.set(e),super(s,a,o,n,r),this.minFilter=l,this.magFilter=l,this.generateMipmaps=!1,this.needsUpdate=!0}},kf=1e-20,Af=new O,jf=class{constructor(){this.triangleCountNode=F(0,`uint`),this.lightTreeTextureNode=Et(new Of(new Float32Array,4,ye,T)).setName(`lightTree`),this.emissiveTrianglesTextureNode=Et(new Of(new Uint32Array,4,pe,we)).setName(`emissiveTriangles`),this.firstTrianglesTextureNode=Et(new Of(new Uint32Array,2,S,we)).setName(`firstEmissiveTriangles`),this._initFns()}update(e){if(e.bvh===null)return;let t=e.getAllObjectInfo(),n=new Uint32Array(t.length*2),r=[],i=0;t.forEach(t=>{let{objectIndex:a,primitiveOffset:o,primitiveCount:s,visible:c}=t,l=e.shadingModel.getEmissiveLuminance(e.getMaterial(t));l>0&&c&&(n[a*2]=i+1,n[a*2+1]=o,r.push({objectIndex:a,luminance:l}),i+=s)});let a=new Uint32Array(i*4),o=new Float32Array(a.buffer),s=new Float32Array(i*6),c=new Float32Array(i),l=0;r.forEach(({objectIndex:t,luminance:n})=>{e.forEachTriangle(t,(e,r)=>{let i=e.getArea();a[l*4]=t,a[l*4+1]=r,o[l*4+3]=i,c[l]=i*n,Af.makeEmpty().expandByPoint(e.a).expandByPoint(e.b).expandByPoint(e.c),Af.min.toArray(s,l*6),Af.max.toArray(s,l*6+3),l++})});let u=new Float32Array;if(i>0){let{nodesBuffer:e,leafNodeIndices:t}=new Ef(s,c).packNodesBuffer();t.forEach((e,t)=>a[t*4+2]=e),u=e}this.dispose(),this.triangleCountNode.value=i,this.lightTreeTextureNode.value=new Of(u,4,ye,T),this.emissiveTrianglesTextureNode.value=new Of(a,4,pe,we),this.firstTrianglesTextureNode.value=new Of(n,2,S,we)}dispose(){this.lightTreeTextureNode.value.dispose(),this.emissiveTrianglesTextureNode.value.dispose(),this.firstTrianglesTextureNode.value.dispose()}_initFns(){let{lightTreeTextureNode:e,emissiveTrianglesTextureNode:t,firstTrianglesTextureNode:n,triangleCountNode:r}=this,i=G(`bvhData.storage.objects`),a=K(`bvhData.fns.getTriangleIndices`),o=K(`bvhData.fns.getVertexPosition`),s=K(`shadingModel.fns.getHitEmission`),c=K(`shadingModel.fns.getHitOpacity`),l=J`
			fn readLightTreeNode( nodeIndex: u32 ) -> ${Qs} {

				let firstTexel = ${cl}( ${e}, nodeIndex * 2u );
				let secondTexel = ${cl}( ${e}, nodeIndex * 2u + 1u );

				// negative for a leaf
				let childOrTriangle = secondTexel.w;

				var node: ${Qs};
				node.boundsMin = firstTexel.xyz;
				node.power = firstTexel.w;
				node.boundsMax = secondTexel.xyz;
				node.isLeaf = childOrTriangle < 0.0;
				if ( node.isLeaf ) {

					node.emissiveTriangleIndex = u32( - childOrTriangle - 1.0 );

				} else {

					node.firstChildIndex = nodeIndex + 1u;
					node.secondChildIndex = u32( childOrTriangle );

				}

				return node;

			}
		`,u=J`
			fn readEmissiveTriangle( emissiveTriangleIndex: u32 ) -> ${$s} {

				let texel = ${ll}( ${t}, emissiveTriangleIndex );

				var triangle: ${$s};
				triangle.objectIndex = texel.x;
				triangle.triangleIndex = texel.y;
				triangle.leafNodeIndex = texel.z;
				triangle.area = bitcast<f32>( texel.w );
				return triangle;

			}
		`,d=J`
			fn getEmissiveTriangleIndex( objectIndex: u32, triangleIndex: u32 ) -> i32 {

				let texel = vec2i( ${ll}( ${n}, objectIndex ).xy );
				let firstEmissiveTriangleIndex = texel.x - 1;
				let firstTriangleIndex = texel.y;
				if ( firstEmissiveTriangleIndex < 0 ) {

					return - 1;

				}

				return firstEmissiveTriangleIndex + i32( triangleIndex ) - firstTriangleIndex;

			}
		`,f=J`
			fn getLightTreeNodeImportance( node: ${Qs}, position: vec3f ) -> f32 {

				let toCenter = ( node.boundsMin + node.boundsMax ) * 0.5 - position;
				let boundsSize = node.boundsMax - node.boundsMin;
				let distSq = dot( toCenter, toCenter );
				let radiusSq = dot( boundsSize, boundsSize ) * 0.25;
				return node.power / max( max( distSq, radiusSq ), ${kf} );

			}
		`,p=J`
			fn getFirstChildChance( firstChild: ${Qs}, secondChild: ${Qs}, position: vec3f ) -> f32 {

				let firstImportance = ${f}( firstChild, position );
				let secondImportance = ${f}( secondChild, position );
				let totalImportance = firstImportance + secondImportance;
				if ( totalImportance <= 0.0 ) {

					return - 1.0;

				}

				return firstImportance / totalImportance;

			}
		`;this.getWeight=J`
			fn getEmissiveWeight( position: vec3f ) -> f32 {

				if ( ${r} == 0u ) {

					return 0.0;

				}

				return ${f}( ${l}( 0u ), position );

			}
		`,this.sample=J`
			fn sampleEmissiveTriangle( position: vec3f, ruv: vec3f ) -> ${Zs} {

				var lightRec: ${Zs};

				// pick a leaf by walking down the tree, rescaling the random number to reuse it at each node
				var node = ${l}( 0u );
				var trianglePdf = 1.0;
				var random = ruv.x;
				while ( ! node.isLeaf ) {

					let firstChild = ${l}( node.firstChildIndex );
					let secondChild = ${l}( node.secondChildIndex );
					let firstChildChance = ${p}( firstChild, secondChild, position );
					if ( firstChildChance < 0.0 ) {

						return lightRec;

					}

					if ( random < firstChildChance ) {

						node = firstChild;
						trianglePdf *= firstChildChance;
						random = random / firstChildChance;

					} else {

						node = secondChild;
						trianglePdf *= 1.0 - firstChildChance;
						random = ( random - firstChildChance ) / ( 1.0 - firstChildChance );

					}

				}

				// get the triangle of the leaf
				let triangle = ${u}( node.emissiveTriangleIndex );
				let objectInfo = ${i}[ triangle.objectIndex ];
				let indices = ${a}( triangle.triangleIndex, objectInfo.indexOffset );
				let a = ${o}( indices.x, objectInfo.attributesOffset );
				let b = ${o}( indices.y, objectInfo.attributesOffset );
				let c = ${o}( indices.z, objectInfo.attributesOffset );
				let triangleNormal = normalize( ( transpose( objectInfo.inverseMatrixWorld ) * vec4f( cross( b - a, c - a ), 0.0 ) ).xyz );

				// pick a point uniformly over the triangle's area
				let sqrtRandom = sqrt( ruv.y );
				let barycoord = vec3f( 1.0 - sqrtRandom, ruv.z * sqrtRandom, ( 1.0 - ruv.z ) * sqrtRandom );
				let localPoint = barycoord.x * a + barycoord.y * b + barycoord.z * c;
				let lightPoint = ( objectInfo.matrixWorld * vec4f( localPoint, 1.0 ) ).xyz;

				let toPosition = position - lightPoint;
				let distSq = dot( toPosition, toPosition );
				let cosLight = dot( triangleNormal, toPosition ) * inverseSqrt( distSq );
				let side = select( - 1.0, 1.0, cosLight > 0.0 );

				// get the light emitted toward the position, scaled by the surface's opacity
				let opacity = ${c}( objectInfo.materialIndex, objectInfo.color.a, indices, objectInfo.attributesOffset, barycoord, side );
				let emission = opacity * ${s}(
					triangle.objectIndex, indices, barycoord, side, triangleNormal * side, toPosition * inverseSqrt( distSq ),
				);
				if ( triangle.area <= 0.0 || distSq <= 0.0 || cosLight == 0.0 || all( emission == vec3f( 0.0 ) ) ) {

					return lightRec;

				}

				${Dl}( &lightRec, position, lightPoint, triangleNormal );
				lightRec.emission = emission;
				lightRec.lightType = ${6};

				// convert the pdf from the triangle's area to solid angle
				lightRec.pdf = trianglePdf / triangle.area * distSq / abs( cosLight );
				return lightRec;

			}
		`,this.getPdf=J`
			fn getEmissiveTrianglePdf( position: vec3f, lightPoint: vec3f, triangleNormal: vec3f, objectIndex: u32, triangleIndex: u32 ) -> f32 {

				if ( ${r} == 0u ) {

					return 0.0;

				}

				let emissiveTriangleIndex = ${d}( objectIndex, triangleIndex );
				if ( emissiveTriangleIndex < 0 ) {

					return 0.0;

				}

				let triangle = ${u}( u32( emissiveTriangleIndex ) );
				let toPosition = position - lightPoint;
				let distSq = dot( toPosition, toPosition );
				let cosLight = abs( dot( triangleNormal, toPosition ) ) * inverseSqrt( distSq );
				if ( triangle.area <= 0.0 || distSq <= 0.0 || cosLight <= 0.0 ) {

					return 0.0;

				}

				// walk down the tree to the triangle's leaf. Nodes before the second child are under the first child
				var node = ${l}( 0u );
				var trianglePdf = 1.0;
				while ( ! node.isLeaf ) {

					let firstChild = ${l}( node.firstChildIndex );
					let secondChild = ${l}( node.secondChildIndex );
					let firstChildChance = ${p}( firstChild, secondChild, position );
					if ( firstChildChance < 0.0 ) {

						return 0.0;

					}

					if ( triangle.leafNodeIndex < node.secondChildIndex ) {

						node = firstChild;
						trianglePdf *= firstChildChance;

					} else {

						node = secondChild;
						trianglePdf *= 1.0 - firstChildChance;

					}

				}

				// convert the pdf from the triangle's area to solid angle
				return trianglePdf / triangle.area * distSq / cosLight;

			}
		`}};function Mf(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}var Nf=6,Pf=11,Ff=0,If=1,Lf=2,Rf=3,zf=4,Bf=new o,Vf=new o,Hf=new A,Uf=new g,Wf=new o,Gf=new o,Kf=new o(0,1,0),qf=class{constructor(){let e=new r(new Float32Array(4),1,1);e.format=ye,e.type=T,e.wrapS=ge,e.wrapT=ge,e.generateMipmaps=!1,e.minFilter=l,e.magFilter=l,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*Nf,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*Nf*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(Vf),a[i+o++]=Vf.x,a[i+o++]=Vf.y,a[i+o++]=Vf.z;let s=Ff;if(r.isRectAreaLight&&r.isCircular?s=If:r.isSpotLight?s=Lf:r.isDirectionalLight||r.isSunLight?s=Rf:r.isPointLight&&(s=zf),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(Uf),r.isRectAreaLight)Bf.set(r.width,0,0).applyQuaternion(Uf),a[i+o++]=Bf.x,a[i+o++]=Bf.y,a[i+o++]=Bf.z,o++,Vf.set(0,r.height,0).applyQuaternion(Uf),a[i+o++]=Vf.x,a[i+o++]=Vf.y,a[i+o++]=Vf.z,a[i+o++]=Bf.cross(Vf).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;Wf.setFromMatrixPosition(r.matrixWorld),Gf.setFromMatrixPosition(r.target.matrixWorld),Hf.lookAt(Wf,Gf,Kf),Uf.setFromRotationMatrix(Hf),Bf.set(1,0,0).applyQuaternion(Uf),a[i+o++]=Bf.x,a[i+o++]=Bf.y,a[i+o++]=Bf.z,o++,Vf.set(0,1,0).applyQuaternion(Uf),a[i+o++]=Vf.x,a[i+o++]=Vf.y,a[i+o++]=Vf.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=Bf.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=Bf.setFromMatrixPosition(r.matrixWorld),t=Vf.setFromMatrixPosition(r.target.matrixWorld);Gf.subVectors(e,t).normalize(),a[i+o++]=Gf.x,a[i+o++]=Gf.y,a[i+o++]=Gf.z}else r.isSunLight&&(Gf.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=Gf.x,a[i+o++]=Gf.y,a[i+o++]=Gf.z);a[i+Pf]=+!!r.visibleToCameraRays}this.count=e.length;let o=Mf(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}},Jf=class extends qf{constructor(){super(),this.envInfo=new _f,this.emissiveTriangles=new jf,this.countNode=F(this.count,`uint`),this.buffer=new I(new Float32Array(2*Xs.getLength()),Xs.getLength()),this.bufferNode=j(this.buffer,Xs).toReadOnly().setName(`lights`),this.iesAtlas=new lf({type:te},`Ies`),this._initFns()}updateFrom(e,t){let n=Array.from(new Set(t.map(e=>e.iesMap).filter(e=>e)));super.updateFrom(t,n),this.iesAtlas.setTextures(e,n);let r=Xs.getLength(),i=this.count,a=Math.max(i,2);this.buffer.array.length!==a*r&&(this.buffer.dispose(),this.buffer=new I(new Float32Array(a*r),r),this.bufferNode.value=this.buffer);let o=this.tex.image.data;this.buffer.array.set(o.subarray(0,i*r));let s=new Int32Array(this.buffer.array.buffer);for(let e=0;e<i;e++){let t=e*r;s[t+3]=Math.round(o[t+3]),s[t+11]=Math.round(o[t+11]),s[t+21]=Math.round(o[t+21])}this.buffer.needsUpdate=!0,this.countNode.value=this.count}_initFns(){let{bufferNode:e,countNode:t,iesAtlas:n,envInfo:r,emissiveTriangles:i}=this;this.isLightVisibleToCamera=J`
			fn isLightVisibleToCamera( index: u32 ) -> bool {

				return ${e}[ index ].visibleToCameraRays != 0;

			}
		`,this.getLightWeight=J`
			fn getLightWeight( index: u32, position: vec3f ) -> f32 {

				let light = ${e}[ index ];
				let power = ${Sl}( light.color * light.intensity );
				if ( light.lightType == ${2} ) {

					// the most any point on the spot's disc lights the position. Ies profiles are not
					// evaluated here
					let nearest = ${Il}( light, position );
					var attenuation = 1.0;
					if ( light.iesProfile < 0 ) {

						attenuation = ${Al}( light.coneCos, light.penumbraCos, nearest.x );

					}

					return power * attenuation * ${jl}( nearest.y, light.distance, light.decay );

				} else if ( light.lightType == ${4} ) {

					// the point light's world position is packed into the u slot
					let dist = length( light.u - position );
					return power * ${jl}( dist, light.distance, light.decay );

				} else if ( light.lightType == ${3} ) {

					return power;

				} else {

					let toLight = light.position - position;
					let distSq = dot( toLight, toLight );
					if ( distSq == 0.0 ) {

						return 0.0;

					}

					// area lights only emit from their front face, and the distance is held above the size
					// of the light so positions on or near it do not dominate
					let normal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( toLight, normal ) * inverseSqrt( distSq );
					return power * light.area * max( cosTheta, 0.0 ) / max( distSq, light.area );

				}

			}
		`,this.getLightsWeight=J`
			fn getLightsWeight( position: vec3f ) -> f32 {

				var total = ${r.getWeight}();
				${Q(`EMISSIVE_TRIANGLES`)`total += ${i.getWeight}( position );`}
				for ( var i = 0u; i < ${t}; i ++ ) {

					total += ${this.getLightWeight}( i, position );

				}

				return total;

			}
		`,this.getEnvironmentPdf=J`
			fn getEnvironmentPdf( position: vec3f, direction: vec3f ) -> f32 {

				let envWeight = ${r.getWeight}();
				if ( envWeight <= 0.0 ) {

					return 0.0;

				}

				return ${r.getDirPdf}( direction ) * envWeight / ${this.getLightsWeight}( position );

			}
		`,this.selectLight=J`
			fn selectLight( position: vec3f, r: f32, selectionPdf: ptr<function, f32> ) -> u32 {

				let count = ${t};
				let envWeight = ${r.getWeight}();
				let totalWeight = ${this.getLightsWeight}( position );
				if ( totalWeight <= 0.0 ) {

					*selectionPdf = 0.0;
					return 0u;

				}

				let targetWeight = r * totalWeight;
				var accumulated = 0.0;

				// choose the emissive triangles
				${Q(`EMISSIVE_TRIANGLES`)`
					let emissiveWeight = ${i.getWeight}( position );
					if ( targetWeight < emissiveWeight ) {

						*selectionPdf = emissiveWeight / totalWeight;
						return count + 1u;

					}

					accumulated = emissiveWeight;
				`}

				var lastWeighted = 0u;
				var index = count;
				for ( var i = 0u; i < count; i ++ ) {

					let lightWeight = ${this.getLightWeight}( i, position );
					accumulated += lightWeight;
					if ( lightWeight > 0.0 ) {

						lastWeighted = i;

					}

					if ( targetWeight < accumulated ) {

						index = i;
						break;

					}

				}

				// rounding can carry the target past the last light when there is no environment
				if ( index == count && envWeight <= 0.0 ) {

					index = lastWeighted;

				}

				var weight = envWeight;
				if ( index < count ) {

					weight = ${this.getLightWeight}( index, position );

				}

				*selectionPdf = weight / totalWeight;
				return index;

			}
		`,this.randomLightSample=J`
			fn randomLightSample( lightIndex: u32, rayOrigin: vec3f, ruv: vec2f ) -> ${Zs} {

				let light = ${e}[ lightIndex ];

				var result: ${Zs};
				if ( light.lightType == ${2} ) {

					result = ${Fl}( light, rayOrigin, ruv );

					let spotNormal = normalize( cross( light.u, light.v ) );
					let cosTheta = dot( result.direction, spotNormal );
					var spotAttenuation: f32;
					if ( light.iesProfile >= 0 ) {

						// half a texel of the profile's tile in the atlas
						let texelInset = 0.5 / ${n.getTextureSize}( light.iesProfile );

						// tilt spans [ 0, 180 ]deg inset to the texel centers, twist covers [ 0, 359 ]deg and wraps
						let tiltAngle = mix( texelInset.x, 1.0 - texelInset.x, acos( cosTheta ) / PI );
						let twistAngle = ( atan2( dot( result.direction, light.v ), dot( result.direction, light.u ) ) + PI ) / ( 2.0 * PI ) + texelInset.y;
						let packedProfile = ( 1 << 25 ) | light.iesProfile;
						spotAttenuation = ${n.sampleTexel}( vec2f( tiltAngle, twistAngle ), packedProfile, 0.0 ).r;

					} else {

						spotAttenuation = ${Al}( light.coneCos, light.penumbraCos, cosTheta );

					}

					result.emission *= spotAttenuation;

				} else if ( light.lightType == ${4} ) {

					// the point light's world position is packed into the u slot
					let lightRay = light.u - rayOrigin;
					let lightDist = length( lightRay );
					let cutoffDistance = light.distance;
					var distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
					if ( cutoffDistance > 0.0 ) {

						let window = clamp( 1.0 - pow( lightDist / cutoffDistance, 4.0 ), 0.0, 1.0 );
						distanceFalloff *= window * window;

					}

					${Dl}( &result, rayOrigin, light.u, lightRay );
					result.pdf = 1.0;
					result.emission = light.color * light.intensity * distanceFalloff;
					result.lightType = light.lightType;

				} else if ( light.lightType == ${3} ) {

					// the directional light's direction is packed into the u slot
					result.dist = ${Tl};
					result.direction = light.u;
					result.pdf = 1.0;
					result.emission = light.color * light.intensity;
					result.lightType = light.lightType;

				} else {

					result = ${Pl}( light, rayOrigin, ruv );

				}

				return result;

			}
		`,this.sampleLight=J`
			fn sampleLight( position: vec3f, random: vec4f ) -> ${Zs} {

				var lightRec: ${Zs};
				var selectionPdf = 0.0;
				let lightIndex = ${this.selectLight}( position, random.x, &selectionPdf );
				if ( selectionPdf <= 0.0 ) {

					return lightRec;

				}

				let environmentIndex = ${t};
				${Q(`EMISSIVE_TRIANGLES`)`
					let emissiveTrianglesIndex = ${t} + 1u;
					if ( lightIndex == emissiveTrianglesIndex ) {

						lightRec = ${i.sample}( position, random.yzw );

					} else
				`}
				if ( lightIndex == environmentIndex ) {

					// the environment, sampled from its CDF, as a light of kind ENVIRONMENT
					let envSample = ${r.sampleDir}( random.zw );
					lightRec.direction = envSample.direction;
					lightRec.emission = envSample.color;
					lightRec.pdf = envSample.pdf;
					lightRec.dist = ${Tl};
					lightRec.lightType = ${5};

				} else {

					lightRec = ${this.randomLightSample}( lightIndex, position, random.zw );

				}

				lightRec.pdf *= selectionPdf;
				return lightRec;

			}
		`,this.intersectLightAtIndex=J`
			fn intersectLightAtIndex( rayOrigin: vec3f, rayDirection: vec3f, index: u32, lightRec: ptr<function, ${Zs}> ) -> bool {

				let light = ${e}[ index ];

				var u = light.u;
				var v = light.v;
				let normal = normalize( cross( u, v ) );

				// only front-facing area lights can be hit
				if ( dot( normal, rayDirection ) > 0.0 ) {

					u *= 1.0 / dot( u, u );
					v *= 1.0 / dot( v, v );

					var dist = - 1.0;
					if ( light.lightType == ${0} ) {

						dist = ${Ml}( light.position, normal, u, v, rayOrigin, rayDirection );

					} else if ( light.lightType == ${1} ) {

						dist = ${Nl}( light.position, normal, u, v, rayOrigin, rayDirection );

					}

					if ( dist > 0.0 ) {

						let cosTheta = dot( rayDirection, normal );
						lightRec.dist = dist;
						lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
						lightRec.emission = light.color * light.intensity;
						lightRec.direction = rayDirection;
						lightRec.lightType = light.lightType;
						return true;

					}

				}

				return false;

			}
		`,this.getDirectLight=J`
			fn getDirectLight(
				lightPdf: f32, lightEmission: vec3f, lightType: i32, evalColor: vec3f, evalPdf: f32,
				transmittance: vec3f, skippedOcclusion: f32, throughput: vec3f, bounce: u32, maxBounces: u32,
			) -> vec3f {

				let isMISWeighted = ${kl}( lightType ) && bounce < maxBounces;
				let misWeight = select( 1.0, mix( ${xl}( lightPdf, evalPdf ), 1.0, skippedOcclusion ), isMISWeighted );
				let directLight = throughput * lightEmission * transmittance * evalColor * misWeight / lightPdf;
				return ${al}( directLight, bounce );

			}
		`,this.getLightHits=J`
			fn getLightHits(
				origin: vec3f, direction: vec3f, start: f32, end: f32,
				throughput: vec3f, scatterPdf: f32, isMISWeighted: bool, bounce: u32,
			) -> vec4f {

				// NEE's total weight at the ray's origin
				var lightTotalWeight = 0.0;
				if ( isMISWeighted ) {

					lightTotalWeight = ${this.getLightsWeight}( origin );

				}

				var light = vec3f( 0.0 );
				var didHit = false;
				for ( var i = 0u; i < ${t}; i ++ ) {

					if ( bounce == 0u && ! ${this.isLightVisibleToCamera}( i ) ) {

						continue;

					}

					var lightRec: ${Zs};
					if ( ${this.intersectLightAtIndex}( origin, direction, i, &lightRec ) && lightRec.dist > start && lightRec.dist < end ) {

						var misWeight = 1.0;
						if ( isMISWeighted ) {

							let selectionPdf = ${this.getLightWeight}( i, origin ) / lightTotalWeight;
							misWeight = ${xl}( scatterPdf, lightRec.pdf * selectionPdf );

						}

						light += ${al}( lightRec.emission * throughput * misWeight, bounce );
						didHit = true;

					}

				}

				return vec4f( light, select( 0.0, 1.0, didHit ) );

			}
		`,this.getEmissiveHitWeight=J`
			fn getEmissiveHitWeight(
				origin: vec3f, position: vec3f, normal: vec3f, objectIndex: u32, triangleIndex: u32, scatterPdf: f32,
			) -> f32 {

				${Q(`EMISSIVE_TRIANGLES`)`
					let trianglePdf = ${i.getPdf}( origin, position, normal, objectIndex, triangleIndex );
					if ( trianglePdf > 0.0 ) {

						let selectionPdf = ${i.getWeight}( origin ) / ${this.getLightsWeight}( origin );
						return ${xl}( scatterPdf, trianglePdf * selectionPdf );

					}
				`}

				return 1.0;

			}
		`}dispose(){this.tex.dispose(),this.buffer.dispose(),this.iesAtlas.dispose(),this.envInfo.dispose(),this.emissiveTriangles.dispose()}},Yf=class{get map(){return this.mapNode.value}set map(e){this.mapNode.value=e}get blur(){return this.blurNode.value}set blur(e){this.blurNode.value=e}get rotation(){return this.rotationNode.value}get intensity(){return this.intensityNode.value}set intensity(e){this.intensityNode.value=e}constructor(){let e=new r(new Uint8Array([0,0,0,255]),1,1,ye);e.minFilter=oe,e.magFilter=oe,e.wrapS=f,e.wrapT=f,e.generateMipmaps=!1,e.needsUpdate=!0,this.mapNode=Et(e),this.mapSampler=yt(this.mapNode),this.blurNode=F(0),this.rotationNode=F(new A),this.intensityNode=F(1),this._initFns()}dispose(){this.map.dispose()}_initFns(){let{mapNode:e,mapSampler:t,blurNode:n,rotationNode:r,intensityNode:i}=this;this.sampleColor=J`
			fn sampleBackground( direction: vec3f, uv: vec2f ) -> vec4f {

				let rotatedDir = ( ${r} * vec4f( direction, 0.0 ) ).xyz;
				let offsetDir = ${_l}( rotatedDir, uv ) * 0.5 * ${n};
				let sampleDir = normalize( rotatedDir + offsetDir );

				let mapUv = ${gl}( sampleDir );
				let col = textureSampleLevel( ${e}, ${t}, mapUv, 0 );

				return vec4f( ${i} * col.rgb, col.a );

			}
		`}},Xf=Math.PI,Zf=mt(([e])=>{let t=e.x.sub(.5),n=Pe(1).sub(e.y),r=t.mul(2*Xf),i=n.mul(Xf),a=jt(i);return bt(a.mul(fn(r)),fn(i),a.mul(jt(r)))}),Qf=class extends De{constructor(){super(),this.envMapNode=vn(null,Zf(Rt())),this.colorNode=this.envMapNode,this.toneMapped=!1,this.depthWrite=!1,this.depthTest=!1}},$f=class{constructor(e){this._renderer=e,this._quad=new Jt(new Qf)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new re(t,n,{type:T,colorSpace:r.colorSpace,depthBuffer:!1});a.material.envMapNode.value=e;let s=i.getRenderTarget(),c=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(s),i.autoClear=c;let l=o.texture;return l.minFilter=ce,l.magFilter=oe,l.wrapS=f,l.wrapT=f,l.mapping=303,o}dispose(){this._quad.material.dispose()}};function ep(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=Ce.toHalfFloat(e[n]);return t}var tp=class{constructor(e){this.onStop=e,this._called=!1,this._frame=null,this._check=()=>{if(!this._called){this._frame=null,this.onStop();return}this._called=!1,this._frame=requestAnimationFrame(this._check)}}markCalled(){this._called=!0,this._frame===null&&typeof requestAnimationFrame<`u`&&(this._frame=requestAnimationFrame(this._check))}dispose(){this._frame!==null&&(cancelAnimationFrame(this._frame),this._frame=null)}},np=new a,rp=new A,ip=new A,ap=new A,op=new fe,sp=new Ni,cp=new i,lp=new o,up=new o(0,0,1),dp=new h,fp={matrixWorld:rp,material:new s({side:2})},pp=32,mp=35,hp=36,gp=40,_p=new N({matrixWorld:`mat4x4f`,inverseMatrixWorld:`mat4x4f`,visible:`uint`,indexOffset:`uint`,attributesOffset:`uint`,materialIndex:`uint`,visibleToShadowRays:`uint`,_alignment0:`uint`,_alignment1:`uint`,_alignment2:`uint`,color:`vec4f`},`PathTracerObjectRecord`);function vp(e,t){if(e.isBatchedMesh&&!e.getVisibleAt(t))return!1;for(let t=e;t;t=t.parent)if(t.visible===!1)return!1;return!0}var yp=new N({indices:`vec4u`,normal:`vec3f`,didHit:`bool`,barycoord:`vec3f`,objectIndex:`uint`,fogDepth:`vec3f`,side:`float`,dist:`float`,skippedOcclusion:`float`,occlusion:`float`},`PathTracerIntersectionResult`),bp=new N({didHit:`bool`,materialIndex:`uint`,dist:`float`,side:`float`,minDist:`float`},`VolumeHit`),xp=class extends Rs{constructor(e,t,n={}){super(e,{attributes:{position:`vec3f`,normal:`oct16`,tangent:`oct16`},...n}),this.shadingModel=t,this.structs.objectRecord=_p,this.bvhMap=new Map}boxIntersectsMesh(e,t,n){let r=this.bvh.bvhMap.get(n)||[];for(let i=0;i<r.length;i++){let a=r[i];if(!a)continue;if(rp.copy(n.matrixWorld),(n.isInstancedMesh||n.isBatchedMesh)&&n.getMatrixAt(i,rp).premultiply(n.matrixWorld),ip.copy(rp).invert().multiply(t),sp.set(e.min,e.max,ip),sp.needsUpdate=!0,a.shapecast({intersectsBounds:e=>sp.intersectsBox(e),intersectsTriangle:e=>sp.intersectsTriangle(e)}))return!0;e.getCenter(lp).applyMatrix4(t),dp.set(lp,up),dp.firstHitOnly=!0;let o=a.raycastObject3D(fp,dp)[0];if(o&&(cp.getNormalMatrix(rp),o.face.normal.applyMatrix3(cp).dot(up)>0))return!0}return!1}updateUvAttributesFromScene(){let{attributes:e}=this,t=new Set([`color`]);delete e.color;for(let n=0;n<8;n++){let r=n===0?`uv`:`uv`+n;delete e[r],t.add(r)}this.getRootObject().traverse(n=>{if(n.geometry)for(let r in n.geometry.attributes)t.has(r)&&(r===`color`?e[r]=`4x16float`:/^uv/.test(r)?e[r]=`vec2f`:e[r]=`vec4f`)})}updateUvSampleFunction(){let{structs:e,fns:t}=this,n=[],r=null;e.attributes.membersLayout.forEach(({name:e})=>{if(/^uv/.test(e)){let t=e===`uv`?0:Number(e.replace(/^uv/,``));n.push(`
					case ${t}u: {

						return vertexData.${e}.xy;

					}
				`),r===null&&(r=`vertexData.${e}.xy`)}}),t.getUvFromChannel=J`
			fn getUvFromChannel( vertexData: ${e.attributes}, packed: i32 ) -> vec2f {

				// the uv channel is packed into bits 22-24 of the "*Map" descriptor
				let channel = u32( ( packed >> 22 ) & 0x7 );
				switch ( channel ) {

					${n.join(`
`)}
					default: {

						return ${r??`vec2f( 0.0 )`};

					}

				}

			}
		`}updateColorSampleFn(){let{structs:e,fns:t}=this;t.getColor=e.attributes.membersLayout.find(({name:e})=>e===`color`)?J`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vertexData.color;

				}
			`:J`
				fn getColor( vertexData: ${e.attributes} ) -> vec4f {

					return vec4f( 1.0 );

				}
			`}useTransparencyRaycastFn(){let{storage:e,fns:t}=this,n=K(`shadingModel.fns.getHitOpacity`),r=K(`shadingModel.fns.getHitTransmission`),i=K(`shadingModel.fns.getMaterialMedium`),a=$t().toVar(`bvh_objectIndex`),o=Pe(1).toVar(`bvh_rayScalar`),s=J`
			fn rayBoundsDistance( ray: ${q}, bounds: ${Ao} ) -> f32 {

				let boundsMin = vec3( bounds.min[0], bounds.min[1], bounds.min[2] );
				let boundsMax = vec3( bounds.max[0], bounds.max[1], bounds.max[2] );

				// avoid 0 * infinity for rays parallel to a slab and on its boundary, as in three-mesh-bvh
				let parallel = ray.direction == vec3f( 0.0 );
				if ( any( parallel & ( ( ray.origin < boundsMin ) | ( ray.origin > boundsMax ) ) ) ) {

					return - 1.0;

				}

				let invDir = 1.0 / select( ray.direction, vec3f( 1.0 ), parallel );
				let tMinPlane = ( boundsMin - ray.origin ) * invDir;
				let tMaxPlane = ( boundsMax - ray.origin ) * invDir;

				// parallel axes never limit the slab interval
				const FLT_MAX = 3.402823e38;
				let tMinHit = select( min( tMinPlane, tMaxPlane ), vec3f( - FLT_MAX ), parallel );
				let tMaxHit = select( max( tMinPlane, tMaxPlane ), vec3f( FLT_MAX ), parallel );

				let t0 = max( max( tMinHit.x, tMinHit.y ), tMinHit.z );
				let t1 = min( min( tMaxHit.x, tMaxHit.y ), tMaxHit.z );

				let dist = max( t0, 0.0 );
				if ( t1 < dist ) {

					return - 1.0;

				}

				return dist * ${o};

			}
		`,c={shapeStruct:q,resultStruct:yp,boundsOrderFn:J`
				fn getBoundsOrder( ray: ${q}, splitAxis: u32, node: ${jo} ) -> bool {

					return ray.direction[ splitAxis ] >= 0.0;

				}
			`,intersectsBoundsFn:J`
				fn rayIntersectsBounds( ray: ${q}, bounds: ${Ao}, result: ptr<function, ${yp}> ) -> u32 {

					let dist = ${s}( ray, bounds );
					if ( dist < 0.0 ) {

						return 0u;

					} else if ( ray.maxDist > 0.0 && dist >= ray.maxDist ) {

						return 0u;

					} else if ( result.didHit && dist >= result.dist ) {

						return 0u;

					} else {

						return 1u;

					}

				}

			`,transformShapeFn:J`
				fn transformRay( ray: ptr<function, ${q}>, objectIndex: u32 ) -> bool {

					let toLocal = ${e.objects}[ objectIndex ].inverseMatrixWorld;
					ray.origin = ( toLocal * vec4f( ray.origin, 1.0 ) ).xyz;
					ray.direction = ( toLocal * vec4f( ray.direction, 0.0 ) ).xyz;

					let len = length( ray.direction );
					ray.direction /= len;
					${o} = 1.0 / len;
					${a} = objectIndex;
					return true;

				}
			`,transformResultFn:J`
				fn transformResult( hit: ptr<function, ${yp}>, objectIndex: u32 ) -> void {

					let toLocal = ${e.objects}[ objectIndex ].inverseMatrixWorld;
					hit.normal = normalize( ( transpose( toLocal ) * vec4f( hit.normal, 0.0 ) ).xyz );
					hit.objectIndex = objectIndex;

				}
			`,resetShapeFn:J`
				fn resetRayScalar( objectIndex: u32 ) -> void {

					${o} = 1.0;

				}
			`};t.raycastFirstHit=this.getShapecastFn({...c,name:`raycastFirstHit`,intersectRangeFn:J`
				fn intersectRange( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${yp}> ) -> u32 {

					var didHit = false;
					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${ds}( ray, a, b, c, 0.0 );
						triResult.dist *= ${o};
						if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) && ( ! result.didHit || triResult.dist < result.dist ) ) {

							// partial opacity is resolved at surface processing, but faces on the side the material
							// doesn't render, fully transparent and alpha tested surfaces are skipped here
							let object = ${e.objects}[ ${a} ];
							let opacity = ${n}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, triResult.side );
							if ( opacity <= 0.0 ) {

								continue;

							}

							result.didHit = true;
							result.dist = triResult.dist;
							result.normal = triResult.normal;
							result.side = triResult.side;
							result.barycoord = triResult.barycoord;
							result.indices = vec4u( indices, ti );

							didHit = true;

						}

					}

					return select( ${0}u, ${1}u, didHit );

				}
			`}),t.raycastShadow=this.getShapecastFn({...c,name:`raycastShadow`,intersectRangeFn:J`
				fn intersectShadowRange( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${yp}> ) -> u32 {

					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${ds}( ray, a, b, c, 0.0 );
						triResult.dist *= ${o};
						if ( triResult.didHit && ( ray.maxDist <= 0.0 || triResult.dist < ray.maxDist ) ) {

							let object = ${e.objects}[ ${a} ];

							// pass fog volume boundaries, in any order: entering adds the fog's optical depth back from
							// the fog shadow distance, and leaving takes it away
							${Q(`FOG`)`
								let medium = ${i}( object.materialIndex );
								if ( medium.fogVolume ) {

									let depth = medium.extinction * ( ${cu}( ray.maxDist ) - triResult.dist );
									result.fogDepth += select( - depth, depth, triResult.side > 0.0 );
									continue;

								}
							`}

							// faces on either side block the light, past fully transparent and alpha tested surfaces
							let opacity = ${n}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, 0.0 );
							if ( opacity <= 0.0 ) {

								continue;

							}

							// skip the objects not visible to shadow rays. Record the share of bsdf rays this face
							// would stop on the side the material renders: all of them if it's opaque, its opacity if
							// it's partially transparent, less the share it transmits, which bsdf rays pass
							if ( object.visibleToShadowRays == 0u ) {

								let sideOpacity = ${n}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, triResult.side );
								let transmission = ${r}( object.materialIndex, indices, attributesOffset, triResult.barycoord );
								result.skippedOcclusion += ( 1.0 - result.skippedOcclusion ) * sideOpacity * ( 1.0 - transmission );
								continue;

							}

							// pass partially transparent surfaces, each blocking its opacity's share of the light still
							// getting through, just as bsdf rays pass them by chance
							if ( opacity < 1.0 ) {

								result.occlusion += ( 1.0 - result.occlusion ) * opacity;
								continue;

							}

							// the first opaque hit ends the whole traversal
							result.didHit = true;
							return ${3}u;

						}

					}

					return ${0}u;

				}
			`}),t.raycastVolumeHit=this.getShapecastFn({name:`raycastVolumeHit`,shapeStruct:q,resultStruct:bp,boundsOrderFn:c.boundsOrderFn,intersectsBoundsFn:J`
				fn volumeRayIntersectsBounds( ray: ${q}, bounds: ${Ao}, result: ptr<function, ${bp}> ) -> u32 {

					let dist = ${s}( ray, bounds );
					if ( dist < 0.0 || ( result.didHit && dist >= result.dist ) ) {

						return 0u;

					}

					return 1u;

				}
			`,intersectRangeFn:J`
				fn intersectVolumeRange( ray: ${q}, offset: u32, count: u32, indexOffset: u32, attributesOffset: u32, result: ptr<function, ${bp}> ) -> u32 {

					let object = ${e.objects}[ ${a} ];

					var didHit = false;
					for ( var ti = offset; ti < offset + count; ti = ti + 1u ) {

						let indices = ${t.getTriangleIndices}( ti, indexOffset );
						let a = ${t.getVertexPosition}( indices.x, attributesOffset );
						let b = ${t.getVertexPosition}( indices.y, attributesOffset );
						let c = ${t.getVertexPosition}( indices.z, attributesOffset );

						var triResult = ${ds}( ray, a, b, c, 0.0 );
						triResult.dist *= ${o};
						if ( ! triResult.didHit || triResult.dist <= result.minDist || ( result.didHit && triResult.dist >= result.dist ) ) {

							continue;

						}

						// fully transparent and alpha tested surfaces on either side are passed
						let opacity = ${n}( object.materialIndex, object.color.a, indices, attributesOffset, triResult.barycoord, 0.0 );
						if ( opacity <= 0.0 ) {

							continue;

						}

						result.didHit = true;
						result.materialIndex = object.materialIndex;
						result.dist = triResult.dist;
						result.side = triResult.side;

						didHit = true;

					}

					return select( ${0}u, ${1}u, didHit );

				}
			`,transformShapeFn:J`
				fn transformVolumeRay( ray: ptr<function, ${q}>, objectIndex: u32 ) -> bool {

					let isVolume = ${i}( ${e.objects}[ objectIndex ].materialIndex ).volume;
					return isVolume && ${c.transformShapeFn}( ray, objectIndex );

				}
			`,resetShapeFn:c.resetShapeFn})}async update(){this.updateUvAttributesFromScene();let{bvh:e}=this;await super.update(),this.bvh!==e&&(this.updateUvSampleFunction(),this.updateColorSampleFn(),this.bvhMap.clear(),this.useTransparencyRaycastFn())}updateTransforms(){this.bvh!==null&&super.updateTransforms()}setShadingModel(e){this.shadingModel=e,this.updateMaterialIndices()}updateMaterialIndices(){let e=this.storage.objects.proxyNode;e!==null&&(this.getAllObjectInfo().forEach(t=>{this.writeMaterialData(t,t.objectIndex,e.value.array.buffer)}),e.value.needsUpdate=!0)}getMaterial({object:e,group:t}){let{material:n,geometry:r}=e;return Array.isArray(n)?n[r.groups[t].materialIndex]:n}_getObjectInfoAt(e){let t=this.storage.objects.proxyNode.value.array;return{...super._getObjectInfoAt(e),visible:t[e*_p.getLength()+pp]!==0}}forEachTriangle(e,t){let{storage:n,attributeLayout:r}=this,{indexOffset:i,attributesOffset:a,primitiveOffset:o,primitiveCount:s}=this._getObjectInfoAt(e),c=n.geometry.proxyNode.value.array,l=new Float32Array(c.buffer,c.byteOffset,c.length),u=n.objects.proxyNode.value.array;ap.fromArray(new Float32Array(u.buffer,u.byteOffset,u.length),e*_p.getLength());let{stride:d,members:f}=r,p=a+f.find(({name:e})=>e===`position`).offset,{a:m,b:h,c:g}=op;for(let e=o;e<o+s;e++){let n=i+e*3;m.fromArray(l,p+c[n]*d).applyMatrix4(ap),h.fromArray(l,p+c[n+1]*d).applyMatrix4(ap),g.fromArray(l,p+c[n+2]*d).applyMatrix4(ap),t(op,e)}}writeMaterialData(e,t,n){let{shadingModel:r}=this,{object:i,instanceId:a}=e,o=t*_p.getLength(),s=new Uint32Array(n),c=r.getMaterialIndex(this.getMaterial(e));s[o+pp]=c!==-1&&vp(i,a)?1:0,s[o+mp]=c,i.isInstancedMesh&&i.instanceColor?(i.getColorAt(a,np),np.w=1):i.isBatchedMesh&&i._colorsTexture?i.getColorAt(a,np):np.setScalar(1),np.toArray(new Float32Array(n),o+gp)}writeObjectRecord(e,t,n,r){super.writeObjectRecord(e,t,n,r),this.writeMaterialData(e,n,r);let i=new Uint32Array(r);i[n*_p.getLength()+hp]=e.object.visibleToShadowRays===!1?0:1}getBVH(e,t,n){let{bvhMap:r}=this,i=super.getBVH(e,t,n);if(r.has(i)){let e=r.get(i);return Object.assign(n,e.range),e.bvh}if(i.indirect){let e=new k;e.attributes=i.geometry.attributes;let t;if(i.geometry.index)t=i.geometry.index.array.slice(n.start,n.count+n.start);else{let{start:e,count:r}=n;t=new Uint32Array(r);for(let r=0,i=n.count;r<i;r++)t[r]=e+r}e.index=new be(t,1),n.start=0;let a;if(i instanceof Co){let t=i.mesh,n=new me(e);n.copy(t),n.matrixWorld.copy(t.matrixWorld).decompose(n.position,n.quaternion,n.scale),a=new Co(n,{strategy:2,targetLeafSize:5})}else a=new io(e,{strategy:2,targetLeafSize:5});return r.set(i,{bvh:a,range:{...n}}),a}return i}},Sp=class extends Ae{set texture(e){this._texNode.value=e}set layer(e){this._layerUniform.value=e}constructor(){super(),this.blending=0,this._texNode=Et(new r),this._layerUniform=F(0),this.colorNode=M(`
			fn atlasDebug( tex: texture_2d_array<f32>, coord: vec2f, layer: f32 ) -> vec4f {

				// flip y so texel origin shows at the top-left
				let dims = vec2f( textureDimensions( tex, 0 ).xy );
				let texel = vec2i( vec2f( coord.x, 1.0 - coord.y ) * dims );
				return textureLoad( tex, texel, i32( layer ), 0 );

			}
		`)(this._texNode,It(Rt()),this._layerUniform)}},Cp=class extends Ae{set texture(e){this._texNode.value=e}set minCount(e){this._minUniform.value=e}set maxCount(e){this._maxUniform.value=e}constructor(){super(),this.blending=0,this._texNode=Et(new Re(1,1)),this._minUniform=F(0),this._maxUniform=F(1);let e=J`
			fn sampleDensity( tex: texture_2d<u32>, coord: vec2f, minCount: f32, maxCount: f32 ) -> vec4f {

				let dims = vec2f( textureDimensions( tex, 0 ) );
				let texel = vec2i( coord * dims );

				// the high bits hold the ray state flags rather than part of the count
				let samples = textureLoad( tex, texel, 0 ).r & ${fd}u;

				// stretched across the recorded range rather than from zero, otherwise a converged
				// image with counts bunched near the max reads as uniformly hot
				let range = max( maxCount - minCount, 1.0 );
				let t = clamp( ( f32( samples ) - minCount ) / range, 0.0, 1.0 );

				return vec4f( ${_c}( t ), 1.0 );

			}
		`;this.colorNode=e(this._texNode,It(Rt()),this._minUniform,this._maxUniform)}},wp=class extends Ae{set texture(e){this._texNode.value=e}set showNormal(e){this._showNormalUniform.value=+!!e}constructor(){super(),this.blending=0,this._texNode=Et(cc()),this._showNormalUniform=F(0,`uint`);let e=J`
			fn auxDebug( tex: texture_2d_array<u32>, coord: vec2f, showNormal: u32 ) -> vec4f {

				// the rows are stored top down, so the quad's bottom up uv is flipped
				let texel = vec2u( vec2f( coord.x, 1.0 - coord.y ) * vec2f( textureDimensions( tex, 0 ) ) );
				var packed: vec3u;
				for ( var layer = 0u; layer < ${3}u; layer ++ ) {

					packed[ layer ] = textureLoad( tex, texel, layer, 0 ).r;

				}

				let albedo = ${rc}( packed );
				let normal = ${ic}( packed );
				return vec4f( select( albedo, normal, showNormal == 1u ), 1.0 );

			}
		`;this.colorNode=e(this._texNode,It(Rt()),this._showNormalUniform)}};function Tp(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new be(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new be(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new be(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new be(n,4))}}var Ep=class{constructor(e={},t=Do){let n={};return new Proxy({...e},{get(e,r){return n[r]||(n[r]=t(r,e)),n[r]},set(e,t,n){return e[t]=n,!0}})}},Dp=class{constructor(){this._features={}}isUsed(e){return e in this._features}getUsedFeatures(){return Object.keys(this._features)}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}};function Op(e){switch(e){case f:return 0;case ge:return 1;case C:return 2;default:return 0}}var kp=new N({color:`vec3`},`Material`),Ap=new N({normal:`vec3f`,color:`vec3f`,emission:`vec3f`,opacity:`f32`},`SurfaceRecord`),jp=class{constructor(){this.structs=new Ep({material:null,surfaceRecord:null}),this.storage=new Ep({materials:null}),this.fns=new Ep({sampleTexel:null,getTextureSize:null,getSurfaceRecord:null,bsdfSample:null,bsdfEvalPdf:null,getHitOpacity:null,getHitTransmission:null,getHitEmission:null,getMaterialMedium:null,applyDispersion:null,isAuxSurface:null,isMatte:null},Oo),this.textureAtlas=new lf,this.features=new Dp,this.materials=[],this.materialsMap=new Map,this.textures=[],this.texturesMap=new Map,this.materialGraphs=null,this.materialGraphOutputs=[],this.materialGraphProperties=[]}init(){}updateFunctions(){let{structs:e,fns:t,textureAtlas:n}=this;e.material=kp,e.surfaceRecord=Ap,t.sampleTexel=n.sampleTexel,t.getTextureSize=n.getTextureSize,t.getSurfaceRecord=J`

			fn getSurfaceRecord(
				material: ${e.material},
				objectColor: vec4f,
				vertexData: ${G(`bvhData.structs.attributes`)},
				hit: ${qs},
				view: vec3f,
				blurRoughness: f32,
			) -> ${e.surfaceRecord} {

				var surf: ${e.surfaceRecord};
				surf.normal = hit.normal;
				surf.color = material.color * objectColor.rgb;
				surf.opacity = 1.0;
				return surf;

			}

		`,t.bsdfSample=J`

			fn bsdfSample( hit: ${qs}, surf: ${e.surfaceRecord}, worldWo: vec3f ) -> ${Us} {

				var record: ${Us};

				let basis = ${qc}( surf.normal );
				let wo = normalize( worldWo * basis );
				let wi = ${ml}( wo, ${Wc}( ${3} ) );
				record.color = surf.color * max( wi.z, 0.0 ) / PI;
				record.pdf = max( wi.z, 0.0 ) / PI;
				record.direction = normalize( basis * wi );

				return record;

			}

		`,t.bsdfEvalPdf=J`

			fn bsdfEvalPdf( hit: ${qs}, surf: ${e.surfaceRecord}, worldWo: vec3f, worldWi: vec3f ) -> ${Us} {

				var record: ${Us};
				record.direction = worldWi;

				let cosine = max( dot( surf.normal, worldWi ), 0.0 );
				record.color = surf.color * cosine / PI;
				record.pdf = cosine / PI;

				return record;

			}

		`,t.getHitOpacity=J`

			fn getHitOpacity( materialIndex: u32, objectAlpha: f32, indices: vec3u, attributesOffset: u32, barycoord: vec3f, side: f32 ) -> f32 {

				return 1.0;

			}

		`,t.getHitTransmission=J`

			fn getHitTransmission( materialIndex: u32, indices: vec3u, attributesOffset: u32, barycoord: vec3f ) -> f32 {

				return 0.0;

			}

		`,t.getHitEmission=J`

			fn getHitEmission( objectIndex: u32, indices: vec3u, barycoord: vec3f, side: f32, faceNormal: vec3f, view: vec3f ) -> vec3f {

				return vec3f( 0.0 );

			}

		`,t.getMaterialMedium=J`

			fn getMaterialMedium( materialIndex: u32 ) -> ${Ws} {

				var medium: ${Ws};
				return medium;

			}

		`,t.applyDispersion=J`

			fn applyDispersion( surf: ptr<function, ${e.surfaceRecord}>, wavelength: f32 ) -> bool {

				return false;

			}

		`,t.isAuxSurface=J`

			fn isAuxSurface( surf: ${e.surfaceRecord}, scatterRec: ${Us} ) -> bool {

				return true;

			}

		`,t.isMatte=J`

			fn isMatte( surf: ${e.surfaceRecord} ) -> bool {

				return false;

			}

		`}updateFeatures(){let{features:e}=this,t=e.getUsedFeatures().sort().join();return e.reset(),this.materials.forEach(t=>this.detectFeatures(t,e)),this.materialGraphs&&this.materialGraphs.graphs.length>0&&e.setUsed(`MATERIAL_GRAPHS`),e.getUsedFeatures().sort().join()!==t}detectFeatures(){}getEmissiveLuminance(){return 0}updateTextures(e){let{materialGraphs:t}=this;t&&t.descriptorUniforms.forEach((e,t)=>{this.addTexture(t),e.value=this.getAtlasDescriptor(t)}),this.textureAtlas.setTextures(e,this.textures)}getTextureDescriptor(e,t){return t in e&&e[t]?(this.addTexture(e[t]),this.getAtlasDescriptor(e[t])):-1}addTexture(e){let{textures:t,texturesMap:n}=this,r=tf(e);n.has(r)||(n.set(r,t.length),t.push(e))}getAtlasDescriptor(e){let t=this.texturesMap.get(tf(e)),n=e.channel&7,r=Op(e.wrapS),i=Op(e.wrapT),a=+(e.magFilter===1003);return(e.colorSpace===`srgb`)<<30|a<<29|i<<27|r<<25|n<<22|t&4194303}isVolumeMaterial(){return!1}writeTextureMatrixToArray(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements;for(let t=0;t<3;t++)n[r+4*t+0]=e[3*t+0],n[r+4*t+1]=e[3*t+1],n[r+4*t+2]=e[3*t+2],n[r+4*t+3]=0}return 12}writeMaterialsBuffer(e){let t=this.structs.material.proxyNode.getLength(),n=new Float32Array(Math.max(e.length,2)*t);for(let r=0,i=e.length;r<i;r++){let i=e[r],a=r*t;n[a+0]=`color`in i?i.color.r:1,n[a+1]=`color`in i?i.color.g:1,n[a+2]=`color`in i?i.color.b:1}return{materialData:new Int32Array(n.buffer)}}updateMaterials(e,t){let{materials:n,materialsMap:r,textures:i,texturesMap:a,structs:o}=this;if(r.clear(),n.length=0,a.clear(),i.length=0,e.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e&&m(e)):m(e.material))}),n.forEach((e,t)=>{r.set(e,t)}),this.storage.materials.proxyNode===null){let e=o.material.proxyNode,t=new I(new Uint8Array,e.getLength());this.storage.materials=j(t,e).toReadOnly().setName(`bvh_materials`)}let{materialGraphs:s}=this,c=s?s.update(n,this.materialGraphOutputs):!1,{materialData:l}=this.writeMaterialsBuffer(n),u=o.material.proxyNode,d=this.storage.materials.proxyNode,f=l.length/u.getLength();d.value.count<f&&(d.value.dispose(),d.value=new I(l,u.getLength())),d.value.array.set(l),d.value.needsUpdate=!0;let p=this.updateFeatures();return this.updateTextures(t),c||p;function m(e){r.has(e)||(n.push(e),r.set(e,-1))}}getMaterialIndex(e){let{materialsMap:t}=this;return t.has(e)?t.get(e):-1}dispose(){this.storage.materials.proxyNode?.value.dispose(),this.storage.materials=null,this.textureAtlas.dispose(),this.initialized=!1}},Mp=M(`

	fn eonDirectionalAlbedo( mu: f32, roughness: f32, A: f32 ) -> f32 {

		let muComp = 1.0 - mu;
		let gOverPi = muComp * (
			0.0571085289 + muComp * (
				0.491881867 + muComp * (
					- 0.332181442 + muComp * 0.0714429953
				)
			)
		);
		return A * ( 1.0 + roughness * gOverPi );

	}

`),Np=M(`

	fn fonSingleScatter( NdotV: f32, NdotL: f32, VdotH: f32, roughness: f32, A: f32, rho: vec3f ) -> vec3f {

		let VdotL = 2.0 * VdotH * VdotH - 1.0;
		let s = VdotL - NdotV * NdotL;
		let sOverT = select( s, s / max( NdotV, NdotL ), s > 0.0 );

		return ( rho / PI ) * A * ( 1.0 + roughness * sOverT );

	}

`,[X]);M(`

	fn fonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );

		return fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

	}

`,[X,Js,Np]);var Pp=M(`

	fn eonBrdf( NdotV: f32, NdotL: f32, VdotH: f32, surf: SurfaceRecord ) -> vec3f {

		let roughness = surf.diffuseRoughness;
		if ( roughness < 1e-5 ) {

			return surf.color / PI;

		}

		let rho = saturate( surf.color );
		let A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		let singleScatter = fonSingleScatter( NdotV, NdotL, VdotH, roughness, A, rho );

		let averageDirectionalAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		let directionalAlbedoV = eonDirectionalAlbedo( NdotV, roughness, A );
		let directionalAlbedoL = eonDirectionalAlbedo( NdotL, roughness, A );

		let rhoMultiScatter = rho * rho * averageDirectionalAlbedo /
			max( vec3f( 1e-7 ), vec3f( 1.0 ) - rho * ( 1.0 - averageDirectionalAlbedo ) );
		let multiScatter = ( rhoMultiScatter / PI ) *
			max( 1e-7, 1.0 - directionalAlbedoV ) *
			max( 1e-7, 1.0 - directionalAlbedoL ) /
			max( 1e-7, 1.0 - averageDirectionalAlbedo );

		return singleScatter + multiScatter;

	}

`,[X,Js,Mp,Np]),Fp=M(`

	fn eonLtcCoeffs( mu: f32, roughness: f32 ) -> vec4f {

		let a = 1.0 + roughness * (
			0.303392 + ( - 0.518982 + 0.111709 * mu ) * mu +
			( - 0.276266 + 0.335918 * mu ) * roughness
		);
		let b = roughness * (
			- 1.16407 + 1.15859 * mu + ( 0.150815 - 0.150105 * mu ) * roughness
		) / ( mu * mu * mu - 1.43545 );
		let c = 1.0 + roughness * ( 0.20013 + ( - 0.506373 + 0.261777 * mu ) * mu );
		let d = roughness * (
			0.540852 + ( - 1.01625 + 0.475392 * mu ) * mu
		) / ( - 1.0743 + ( 0.0725628 + mu ) * mu );

		return vec4f( a, b, c, d );

	}

`),Ip=M(`

	fn eonLtcBasis( wo: vec3f ) -> mat3x3f {

		let lenSqr = dot( wo.xy, wo.xy );
		let invLen = inverseSqrt( lenSqr );
		let x = select(
			vec3f( 1.0, 0.0, 0.0 ),
			vec3f( wo.x, wo.y, 0.0 ) * invLen,
			lenSqr > 0.0,
		);
		let y = vec3f( - x.y, x.x, 0.0 );

		return mat3x3f( x, y, vec3f( 0.0, 0.0, 1.0 ) );

	}

`),Lp=M(`

	fn eonCltcPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		let toLtc = transpose( eonLtcBasis( wo ) );
		let wiLtc = toLtc * wi;
		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let detM = c * ( a - b * d );
		let wh = vec3f(
			c * ( wiLtc.x - b * wiLtc.z ),
			( a - b * d ) * wiLtc.y,
			- c * ( d * wiLtc.x - a * wiLtc.z ),
		);
		let lenSqr = max( dot( wh, wh ), 1e-7 );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let jacobian = detM * detM / ( lenSqr * lenSqr );

		return jacobian * max( wh.z, 0.0 ) / ( PI * s );

	}

`,[X,Fp,Ip]),Rp=M(`

	fn eonCltcDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let coeffs = eonLtcCoeffs( saturate( wo.z ), roughness );
		let a = coeffs.x;
		let b = coeffs.y;
		let c = coeffs.z;
		let d = coeffs.w;
		let radius = sqrt( uv.x );
		let phi = 2.0 * PI * uv.y;
		let y = radius * sin( phi );
		let vz = inverseSqrt( d * d + 1.0 );
		let s = 0.5 * ( 1.0 + vz );
		let x = - mix( sqrt( max( 1.0 - y * y, 0.0 ) ), radius * cos( phi ), s );
		let wh = vec3f( x, y, sqrt( max( 1.0 - x * x - y * y, 0.0 ) ) );
		let wiUnnormalized = vec3f(
			a * wh.x + b * wh.z,
			c * wh.y,
			d * wh.x + wh.z,
		);
		let wi = normalize( eonLtcBasis( wo ) * wiUnnormalized );

		return wi;

	}

`,[X,Fp,Ip]),zp=M(`

	fn eonUniformHemisphereSample( uv: vec2f ) -> vec3f {

		let sinTheta = sqrt( max( 1.0 - uv.x * uv.x, 0.0 ) );
		let phi = 2.0 * PI * uv.y;
		return vec3f( sinTheta * cos( phi ), sinTheta * sin( phi ), uv.x );

	}

`,[X]),Bp=M(`

	fn eonUniformProbability( wo: vec3f, roughness: f32 ) -> f32 {

		let mu = saturate( wo.z );
		return clamp( pow( roughness, 0.1 ), 0.0, 1.0 ) * (
			0.162925 + ( - 0.372058 + ( 0.538233 - 0.290822 * mu ) * mu ) * mu
		);

	}

`),Vp=M(`

	fn eonDirection( wo: vec3f, roughness: f32, uv: vec2f ) -> vec3f {

		let uniformProbability = eonUniformProbability( wo, roughness );
		if ( uv.x <= uniformProbability && uniformProbability > 0.0 ) {

			return eonUniformHemisphereSample( vec2f( uv.x / uniformProbability, uv.y ) );

		}

		let cltcProbability = 1.0 - uniformProbability;
		let cltcUv = vec2f(
			( uv.x - uniformProbability ) / max( cltcProbability, 1e-7 ),
			uv.y,
		);
		return eonCltcDirection( wo, roughness, cltcUv );

	}

`,[Rp,zp,Bp]),Hp=M(`

	fn eonPdf( wo: vec3f, wi: vec3f, roughness: f32 ) -> f32 {

		// The EON proposal is defined over the positive hemisphere.
		if ( wo.z <= 0.0 || wi.z <= 0.0 ) {

			return 0.0;

		}

		let uniformProbability = eonUniformProbability( wo, roughness );
		let cltcProbability = 1.0 - uniformProbability;
		let uniformPdf = 1.0 / ( 2.0 * PI );

		return uniformProbability * uniformPdf +
			cltcProbability * eonCltcPdf( wo, wi, roughness );

	}

`,[X,Lp,Bp]),Up=J`

	fn velvetD( cosThetaH: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		let invAlpha = 1.0 / alpha;
		let sqrCosThetaH = cosThetaH * cosThetaH;
		let sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

`,Wp=J`

	fn velvetParamsInterpolate( i: i32, oneMinusAlphaSquared: f32 ) -> f32 {

		let p0 = array<f32, 5>( 25.3245, 3.32435, 0.16801, - 1.27393, - 4.85967 );
		let p1 = array<f32, 5>( 21.5473, 3.82987, 0.19823, - 1.97760, - 4.32054 );

		return mix( p1[ i ], p0[ i ], oneMinusAlphaSquared );

	}

`,Gp=J`

	fn velvetL( x: f32, alpha: f32 ) -> f32 {

		let oneMinusAlpha = 1.0 - alpha;
		let oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		let a = ${Wp}( 0, oneMinusAlphaSquared );
		let b = ${Wp}( 1, oneMinusAlphaSquared );
		let c = ${Wp}( 2, oneMinusAlphaSquared );
		let d = ${Wp}( 3, oneMinusAlphaSquared );
		let e = ${Wp}( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

`,Kp=J`

	fn velvetLambda( cosTheta: f32, alpha: f32 ) -> f32 {

		if ( abs( cosTheta ) < 0.5 ) {

			return exp( ${Gp}( cosTheta, alpha ) );

		} else {

			return exp( 2.0 * ${Gp}( 0.5, alpha ) - ${Gp}( 1.0 - cosTheta, alpha ) );

		}

	}

`,qp=J`

	fn velvetG( cosThetaO: f32, cosThetaI: f32, roughness: f32 ) -> f32 {

		var alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + ${Kp}( cosThetaO, alpha ) + ${Kp}( cosThetaI, alpha ) );

	}

`,Jp=J`

	fn directionalAlbedoSheen( cosThetaIn: f32, alpha: f32 ) -> f32 {

		let cosTheta = saturate( cosThetaIn );
		let c = 1.0 - cosTheta;
		let c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

`,Yp=J`

	fn sheenAlbedoScaling( wo: vec3f, wi: vec3f, surf: ${Js} ) -> f32 {

		var alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		let maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		let eWo = ${Jp}( clamp( wo.z, 0.001, 1.0 ), alpha );
		let eWi = ${Jp}( clamp( wi.z, 0.001, 1.0 ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

`,Xp=J`

	fn sheenColor( wo: vec3f, wi: vec3f, wh: vec3f, surf: ${Js} ) -> vec3f {

		let cosThetaO = clamp( wo.z, 0.001, 1.0 );
		let cosThetaI = clamp( wi.z, 0.001, 1.0 );
		let cosThetaH = wh.z;

		let D = ${Up}( cosThetaH, surf.sheenRoughness );
		let G = ${qp}( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		var color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

`,Zp=32,Qp=16,$p=class extends ct{constructor(){super(Zp,Zp,31),this.type=te,this.format=ye,this.minFilter=oe,this.magFilter=oe,this.dielectricLayerCount=10,this.transmissiveLayerCount=10,this.minIoR=1,this.maxIoR=2.5,this.sampleConductorFn=Oo(`_sampleConductorFn`,this),this.sampleDielectricFn=Oo(`_sampleDielectricFn`,this),this.sampleTransmissiveFn=Oo(`_sampleTransmissiveFn`,this)}generate(e){let{dielectricLayerCount:t,transmissiveLayerCount:n,minIoR:r,maxIoR:i}=this,a={outputTarget:an(this).toWriteOnly(),globalId:P,eta:F(1),layer:F(0,`uint`),includeFresnel:F(0),includeRefraction:F(0)},o=[Zp/Qp,Zp/Qp,1],s=new Z(cd(a.outputTarget)(a),{workgroupSize:[Qp,Qp,1]});a.layer.value=0,a.eta.value=1,a.includeFresnel.value=0,a.includeRefraction.value=0,e.compute(s.kernel,o);for(let n=0;n<t;n++)a.layer.value++,a.eta.value=1/Te.mapLinear(n,0,t-1,r,i),a.includeFresnel.value=1,e.compute(s.kernel,o);a.includeFresnel.value=1,a.includeRefraction.value=1;for(let c=0;c<n;c++){let l=Te.mapLinear(c,0,n-1,r,i);a.layer.value=1+t+c,a.eta.value=1/l,e.compute(s.kernel,o),a.layer.value=1+t+n+c,a.eta.value=l,e.compute(s.kernel,o)}s.dispose();let c=J`
			fn mapLinearClamped( v: f32, a0: f32, a1: f32, b0: f32, b1: f32 ) -> f32 {

				let mapped = saturate( ( v - a0 ) / ( a1 - a0 ) );
				return mix( b0, b1, mapped );

			}
		`,l=Wt(this).setName(`turquinTexture`),u=yt(this).setName(`turquinSampler`),d=1/(1+t+2*n);this._sampleConductorFn=J`
			fn sampleConductor( cosTheta0: f32, roughness: f32 ) -> f32 {

				let layer = 0.5;
				let uvw = vec3f( cosTheta0, roughness, layer * ${d} );
				return textureSampleLevel( ${l}, ${u}, uvw, 0 ).r;

			}
		`,this._sampleDielectricFn=J`
			fn sampleDielectric( cosTheta0: f32, roughness: f32, ior: f32 ) -> f32 {

				let blockStart = 1.0;
				let layer = ${c}(
					ior,
					f32( ${r} ), f32( ${i} ),
					0.5, f32( ${t} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${d} );
				return textureSampleLevel( ${l}, ${u}, uvw, 0 ).r;

			}
		`;let f=1+t,p=1+t+n;this._sampleTransmissiveFn=J`
			fn sampleTransmissive( cosTheta0: f32, roughness: f32, ior: f32, entering: bool ) -> f32 {

				let blockStart = select(
					f32( ${p} ),
					f32( ${f} ),
					entering
				);
				let layer = ${c}(
					ior,
					f32( ${r} ), f32( ${i} ),
					0.5, f32( ${n} ) - 0.5,
				) + blockStart;

				let uvw = vec3f( cosTheta0, roughness, layer * ${d} );
				return textureSampleLevel( ${l}, ${u}, uvw, 0 ).r;

			}
		`}};Zt.prototype.setup=function(e){let t=e.shaderStage===`compute`&&e.renderer.backend.isWebGLBackend!==!0;if(t||e.context.inlineVaryings===!0&&e.shaderStage===`fragment`){let n=this.node;for(;n.isSubBuildNode===!0;)n=n.node;if((t||n.isIndexNode!==!0)&&(n.isAttributeNode!==!0||n.getContextAttribute(e)))return this.node}this.setupVarying(e),e.flowNodeFromShaderStage(`vertex`,this.node)},as.prototype.getNodeFunction=function(e){this._normalizedArgs===void 0&&this.setup(e);let{tokens:t,_normalizedArgs:n}=this,r=e.getDataFromNode(this),i=r.nodeFunction;if(i===void 0){let a=``;for(let r=0,i=t.length;r<i;r++)if(a+=t[r],r<n.length){let t=n[r];Array.isArray(t)||(typeof t==`string`||typeof t==`number`?a+=String(t):t.isStructLayoutNode?a+=t.getNodeType(e):t.isStruct?a+=t.layout.getNodeType(e):a+=`_arg`+r)}a=a.replace(/\/\/.*[\n\r]/g,``),i=e.parser.parseFunction(a),r.nodeFunction=i}return i};var em=G(`bvhData.structs.attributes`),tm=G(`shadingModel.structs.surfaceRecord`),nm=G(`bvhData.storage.objects`),rm=K(`bvhData.fns.getVertex`),im=K(`bvhData.fns.getUvFromChannel`),am=K(`bvhData.fns.getColor`),om=Y`
	var<private> graphHit: ${qs};
	var<private> graphVertexData: ${em};
	var<private> graphMatrixWorld: mat4x4f;
	var<private> graphMatrixWorldInverse: mat4x4f;
	var<private> graphAttributesOffset: u32;
	var<private> graphView: vec3f;
	var<private> graphSurf: ${tm};
	var<private> graphDiscarded: bool;
`,sm=J`
	fn setMaterialGraphHit( hit: ${qs}, vertexData: ${em}, view: vec3f, surf: ${tm} ) -> void {

		${[om]}
		let objectInfo = &${nm}[ hit.objectIndex ];
		graphHit = hit;
		graphVertexData = vertexData;
		graphMatrixWorld = objectInfo.matrixWorld;
		graphMatrixWorldInverse = objectInfo.inverseMatrixWorld;
		graphAttributesOffset = objectInfo.attributesOffset;
		graphView = view;
		graphSurf = surf;
		graphDiscarded = false;

	}
`,cm=e=>e.replace(/\bsurf\b/g,`graphSurf`),lm=J`
	fn getGraphPosition() -> vec3f {

		${[om]}
		return ( graphMatrixWorldInverse * vec4f( graphVertexData.position.xyz, 1.0 ) ).xyz;

	}
`,um=J`
	fn getGraphNormal() -> vec3f {

		${[om]}
		return normalize( ( transpose( graphMatrixWorld ) * vec4f( graphVertexData.normal.xyz, 0.0 ) ).xyz );

	}
`,dm=J`
	fn getGraphUv() -> vec2f {

		${[om]}
		return ${im}( graphVertexData, 0 );

	}
`,fm=J`
	fn getGraphUv1() -> vec2f {

		${[om]}
		return ${im}( graphVertexData, 1 << 22 );

	}
`,pm=J`
	fn getGraphColor() -> vec4f {

		${[om]}
		return ${am}( graphVertexData );

	}
`,mm=J`
	fn getGraphTangent() -> vec4f {

		${[om]}
		let normal = ${um()};
		let vertexTangent = vec4f( ( graphMatrixWorldInverse * vec4f( graphVertexData.tangent.xyz, 0.0 ) ).xyz, graphVertexData.tangent.w );
		if ( length( vertexTangent.xyz ) > 0.0 && vertexTangent.w != 0.0 ) {

			return vertexTangent;

		}

		let indices = graphHit.indices;
		let v0 = ${rm}( indices.x, graphAttributesOffset );
		let v1 = ${rm}( indices.y, graphAttributesOffset );
		let v2 = ${rm}( indices.z, graphAttributesOffset );
		let edge1 = v1.position.xyz - v0.position.xyz;
		let edge2 = v2.position.xyz - v0.position.xyz;
		let uvEdge1 = ${im}( v1, 0 ) - ${im}( v0, 0 );
		let uvEdge2 = ${im}( v2, 0 ) - ${im}( v0, 0 );
		let uvDet = uvEdge1.x * uvEdge2.y - uvEdge2.x * uvEdge1.y;
		let du = ( edge1 * uvEdge2.y - edge2 * uvEdge1.y ) / select( 1.0, uvDet, uvDet != 0.0 );
		let dv = ( edge2 * uvEdge1.x - edge1 * uvEdge2.x ) / select( 1.0, uvDet, uvDet != 0.0 );
		let tangent = du - normal * dot( normal, du );
		if ( uvDet == 0.0 || length( tangent ) == 0.0 ) {

			return vec4f( ${qc}( normal )[ 0 ], 1.0 );

		}

		return vec4f( normalize( tangent ), select( - 1.0, 1.0, dot( cross( normal, tangent ), dv ) >= 0.0 ) );

	}
`;function hm(e,t,n,r,i){return J`
		fn ${e}() -> ${e=>e.getType(r)} {

			${[om]}
			${new _m(t,n,r,i)}

		}
	`}function gm(e){return!!(e&&e.isTexture)&&!e.isCubeTexture&&!e.isData3DTexture&&!e.isDataArrayTexture&&!e.isArrayTexture&&!e.isDepthTexture&&!e.isStorageTexture}var _m=class extends et{constructor(e,t,n,r){super(),this.material=e,this.graphType=n,this.materialGraphs=r,this._graphNode=t}build(e){return new vm(e,this.material,this.materialGraphs).buildGraph(this._graphNode,this.graphType)}},vm=class extends Ge{constructor(e,t,n){super(e.object,e.renderer),this.kernelBuilder=e,this.material=t,this.materialGraphs=n,this.camera=new ie,this.geometry=new k,Object.entries({position:3,normal:3,tangent:4,uv:2,uv1:2,color:4}).forEach(([e,t])=>{this.geometry.setAttribute(e,new be(new Float32Array(t),t))}),this.setShaderStage(`compute`)}getUniformFromNode(e,t,n,r=null){let{kernelBuilder:i}=this,{textureAtlas:a}=i.getContext().shadingModel,o=e.value===a.texture||e.value===a.textureInfo;return e.isTextureNode&&!o&&gm(e.value)?super.getUniformFromNode(e,t,n,r):i.getUniformFromNode(e,t,i.shaderStage,r)}generateTexture(e,t,n,...r){if(!gm(e))return super.generateTexture(e,t,n,...r);let{shadingModel:i}=this.kernelBuilder.getContext(),a=this.materialGraphs.getDescriptorUniform(e);return i.fns.sampleTexel(Fe(n,`vec2`),a,Pe(0)).build(this,`vec4`)}generateTextureLevel(e,t,n,...r){return gm(e)?this.generateTexture(e,t,n):super.generateTextureLevel(e,t,n,...r)}generateTextureBias(e,t,n,...r){return gm(e)?this.generateTexture(e,t,n):super.generateTextureBias(e,t,n,...r)}generateTextureGrad(e,t,n,...r){return gm(e)?this.generateTexture(e,t,n):super.generateTextureGrad(e,t,n,...r)}getCodeFromNode(e,t){let{kernelBuilder:n}=this;return n.getCodeFromNode(e,t,n.shaderStage)}getStructTypeFromNode(e,t,n=null){let{kernelBuilder:r}=this;return r.getStructTypeFromNode(e,t,n,r.shaderStage)}addLineFlowCode(e,t){return super.addLineFlowCode(e===`discard`?`graphDiscarded = true`:e,t)}buildGraph(e,t){let{kernelBuilder:n,material:r}=this,{camera:i,shadingModel:a}=n.getContext(),o={position:lm().toVar(),normal:um().toVar(),tangent:mm().toVar(),uv:dm(),uv1:fm(),color:pm()},s=Fe(`graphMatrixWorld`,`mat4`),c=Fe(`graphMatrixWorldInverse`,`mat4`),{viewMatrix:l}=i,u=s.element(3).xyz,d=[...a.materialGraphProperties.map(({node:e,type:t,read:n})=>[e,Fe(cm(n),t)]),[en,l],[Kt,i.worldMatrix],[Gt,i.normalMatrix],[ln,i.position],[At,i.projectionMatrix],[Ft,i.projectionMatrixInverse],[Dt,i.near],[on,i.far],[lt,s],[pt,c],[bn,$e(c).transpose()],[je,u],[dt,bt(s.element(0).xyz.length(),s.element(1).xyz.length(),s.element(2).xyz.length())],[rt,s.element(2).xyz.normalize()],[Be,l.mul(dn(u,1)).xyz],[Qe,Fe(`graphHit.side == 1.0`,`bool`)],[ze,Fe(`graphHit.normal`,`vec3`).transformDirection(l)],[tn,Fe(`graphView`,`vec3`).transformDirection(l)]];this.context={...n.getContext(),getAttribute:e=>o[e]??null,setupNormal:()=>Fe(`graphSurf.normal`,`vec3`).transformDirection(l),setupClearcoatNormal:()=>Fe(`graphSurf.clearcoatNormal`,`vec3`).transformDirection(l),setupPositionView:()=>r.setupPositionView(this)};let f=Ke(d,xt(e,t)),p=this.flowStagesNode(f,t);return this.nodes.forEach(e=>n.addNode(e)),this.sequentialNodes.forEach(e=>n.addSequentialNode(e)),`${p.vars}\n${p.code}\n\treturn ${p.result};`}},ym=G(`bvhData.structs.attributes`),bm=G(`shadingModel.structs.surfaceRecord`),xm=G(`bvhData.storage.objects`),Sm=G(`shadingModel.storage.materials`);function Cm(e,t){let n=e.map(({material:e,outputs:n},r)=>Y`
			case ${r}: {

				${Tm(n.map(({field:n,type:i,node:a,transform:o,write:s})=>{let c=o?o(a):a,l=hm(`materialGraph${r}_${n}`,e,c,i,t);return s?Y`{ let value = ${l}(); ${cm(s)} }`:Y`graphSurf.${n} = ${l}();`}))}

			}
		`);return J`
		fn evaluateMaterialGraph(
			hit: ${qs},
			vertexData: ${ym},
			view: vec3f,
			surf: ptr<function, ${bm}>,
			discarded: ptr<function, bool>,
		) -> void {

			${[om]}
			${sm}( hit, vertexData, view, *surf );

			let materialIndex = ${xm}[ hit.objectIndex ].materialIndex;
			switch ( ${Sm}[ materialIndex ].graphIndex ) {

				${Tm(n)}
				default: {}

			}

			*surf = graphSurf;
			*discarded = graphDiscarded;

		}
	`}function wm(e){let t=[];return e.forEach(({outputs:e},n)=>{e.some(({field:e})=>e===`emission`)&&t.push(n)}),J`
		fn hasEmissionGraph( graphIndex: i32 ) -> bool {

			switch ( graphIndex ) {

				${t.length===0?``:`
		case ${t.join(`, `)}: {

			return true;

		}
	`}
				default: {

					return false;

				}

			}

		}
	`}function Tm(e){return Y([``,...e.map(()=>`
`)],...e)}var Em=class{constructor(){this.graphs=[],this.graphIndices=new Map,this.descriptorUniforms=new Map,this.evaluateFn=null,this.hasEmissionFn=null}update(e,t){let n=[];this.graphIndices.clear(),e.forEach(e=>{if(!e.isNodeMaterial)return;let r=t.filter(({property:t})=>e[t]).map(({property:t,...n})=>({...n,node:e[t]}));r.length>0&&(this.graphIndices.set(e,n.length),n.push({material:e,outputs:r}))});let r=this.evaluateFn===null||!Dm(n,this.graphs);return this.graphs=n,r&&(this.evaluateFn=Cm(n,this),this.hasEmissionFn=wm(n),this.descriptorUniforms.clear()),r}getGraphIndex(e){return this.graphIndices.get(e)??-1}getDescriptorUniform(e){let{descriptorUniforms:t}=this;return t.has(e)||t.set(e,F(0,`int`)),t.get(e)}};function Dm(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++){let r=e[n],i=t[n];if(r.material!==i.material||r.outputs.length!==i.outputs.length)return!1;for(let e=0;e<r.outputs.length;e++){let t=r.outputs[e],n=i.outputs[e];if(t.node!==n.node||t.field!==n.field||t.type!==n.type)return!1}}return!0}var Om=new o,km=new o,Am=Pe(1.5),jm=Pe(1e6),Mm=class extends jp{constructor(e={}){super();let{specularBrdf:t=ku,specularBtdf:n=ju,diffuseBrdf:r=Pp,fresnelMix:i=nd,conductorFresnel:a=od,fresnelCoat:o=sd,iridescentFresnel:s=id}=e;this.turquinTexture=new $p,this.specularBrdf=t,this.specularBtdf=n,this.diffuseBrdf=r,this.fresnelMix=i,this.conductorFresnel=a,this.fresnelCoat=o,this.iridescentFresnel=s,this.transmissionFresnel=ad(s),this.materialGraphs=new Em;let c=e=>bt(e).transformDirection(Kt);this.materialGraphOutputs=[{property:`normalNode`,field:`normal`,type:`vec3`,transform:c},{property:`clearcoatNormalNode`,field:`clearcoatNormal`,type:`vec3`,transform:c},{property:`opacityNode`,field:`opacity`,type:`float`},{property:`colorNode`,field:`color`,type:`vec4`,write:`surf.color = value.rgb; surf.opacity *= value.a;`},{property:`metalnessNode`,field:`metalness`,type:`float`},{property:`roughnessNode`,field:`roughness`,type:`float`},{property:`iorNode`,field:`ior`,type:`float`},{property:`specularColorNode`,field:`specularColor`,type:`vec3`},{property:`specularIntensityNode`,field:`specularIntensity`,type:`float`},{property:`diffuseRoughnessNode`,field:`diffuseRoughness`,type:`float`},{property:`clearcoatNode`,field:`clearcoat`,type:`float`},{property:`clearcoatRoughnessNode`,field:`clearcoatRoughness`,type:`float`},{property:`sheenNode`,field:`sheenColor`,type:`vec3`,write:`surf.sheenColor = value; surf.sheen = 1.0;`},{property:`sheenRoughnessNode`,field:`sheenRoughness`,type:`float`},{property:`iridescenceNode`,field:`iridescence`,type:`float`},{property:`iridescenceIORNode`,field:`iridescenceIor`,type:`float`},{property:`iridescenceThicknessNode`,field:`iridescenceThickness`,type:`float`},{property:`anisotropyNode`,field:`anisotropyVector`,type:`vec2`},{property:`transmissionNode`,field:`transmission`,type:`float`},{property:`dispersionNode`,field:`dispersion`,type:`float`},{property:`emissiveNode`,field:`emission`,type:`vec3`}];let l=`( ( surf.ior - 1.0 ) / ( surf.ior + 1.0 ) )`,u=`min( ${l} * ${l} * surf.specularColor, vec3f( 1.0 ) ) * surf.specularIntensity`;this.materialGraphProperties=[{node:Tt,type:`vec4`,read:`vec4f( surf.color, surf.opacity )`},{node:gn,type:`vec3`,read:`surf.color * ( 1.0 - surf.metalness )`},{node:Je,type:`float`,read:`surf.metalness`},{node:We,type:`float`,read:`clamp( surf.roughness, 0.045, 1.0 )`},{node:ke,type:`float`,read:`surf.ior`},{node:sn,type:`vec3`,read:u},{node:qt,type:`vec3`,read:`mix( ${u}, surf.color, surf.metalness )`},{node:rn,type:`float`,read:`mix( surf.specularIntensity, 1.0, surf.metalness )`},{node:at,type:`float`,read:`saturate( surf.diffuseRoughness )`},{node:zt,type:`float`,read:`surf.clearcoat`},{node:Lt,type:`float`,read:`clamp( surf.clearcoatRoughness, 0.045, 1.0 )`},{node:tt,type:`vec3`,read:`surf.sheenColor * surf.sheen`},{node:Oe,type:`float`,read:`surf.sheenRoughness`},{node:Ht,type:`float`,read:`surf.iridescence`},{node:Ye,type:`float`,read:`surf.iridescenceIor`},{node:Xe,type:`float`,read:`surf.iridescenceThickness`},{node:Pt,type:`float`,read:`surf.transmission`},{node:Ne,type:`float`,read:`surf.dispersion`},{node:st,type:`vec3`,read:`surf.emission`}]}init(e){this.turquinTexture.generate(e)}dispose(){super.dispose(),this.turquinTexture.dispose()}updateFunctions(){super.updateFunctions();let{structs:e,fns:t}=this;e.material=Ks,e.surfaceRecord=Js,t.getSurfaceRecord=Ou({materialStruct:e.material,surfaceRecordStruct:e.surfaceRecord,attributesStruct:G(`bvhData.structs.attributes`),getVertex:K(`bvhData.fns.getVertex`),objectsStorage:G(`bvhData.storage.objects`),sampleTexel:t.sampleTexel,getTextureSize:t.getTextureSize,getUvFromChannel:K(`bvhData.fns.getUvFromChannel`),getColor:K(`bvhData.fns.getColor`)});let n=e.surfaceRecord,r=J`

			// The material is organized as one scoped block per lobe in cascade order - clearcoat,
			// sheen, transmission, specular, diffuse - each accumulating into a shared result and
			// guarding its own hemisphere.
			// TODO: energy only cascades downward through front faces, so the layers are always traversed
			// outside-in and cannot reflect energy back into the glass from below.
			fn bsdfEval( ctx: ${tc}, surf: ${n} ) -> vec3f {

				let NdotV = ctx.V.z;
				let NdotL = ctx.L.z;

				// Each lobe contributes into "result" within its own scope, evaluated in cascade.
				// "attenuation" carries the fraction of energy each layer passes through to
				// the layers beneath it. Every lobe guards its own hemisphere.
				var result = vec3f( 0.0 );
				var attenuation = vec3f( 1.0 );

				${Q(`CLEARCOAT`)`
					// clearcoat
					if ( NdotL > 0.0 && surf.clearcoat > 0.0 ) {

						// the clearcoat evaluates in its own frame
						let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
						let Vc = normalize( toClearcoatMat * ctx.V );
						let Lc = normalize( toClearcoatMat * ctx.L );
						let Hc = normalize( toClearcoatMat * ctx.H );
						let NdotVc = Vc.z;

						let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;

						// reuse the same pattern for energy conservation used in the dielectric layer
						let clearcoatEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotVc, surf.clearcoatRoughness ), 1e-5 );
						let clearcoatBoost = 1.0 + ${Jc}( 1.5 ) * ( 1.0 - clearcoatEnergySS ) / clearcoatEnergySS;

						let clearcoatSpecular = ${this.specularBrdf}( Vc, Lc, Hc, vec2( clearcoatAlpha ) ) * clearcoatBoost;
						let clearcoatFresnel = ${Qc}( abs( dot( Vc, Hc ) ), ${Jc}( 1.5 ) );

						// retrieve specular energy reflected by this layer
						let clearcoatFresnelEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotVc, surf.clearcoatRoughness, 1.5 ) * clearcoatBoost;

						result += surf.clearcoat * clearcoatFresnel * clearcoatSpecular;
						attenuation *= 1.0 - surf.clearcoat * clearcoatFresnelEnergySS;

					}
				`}

				${Q(`SHEEN`)`
					// sheen
					if ( NdotL > 0.0 && surf.sheen > 0.0 ) {

						result += attenuation * surf.sheen * ${Xp}( ctx.V, ctx.L, ctx.H, surf );
						attenuation *= mix( 1.0, ${Yp}( ctx.V, ctx.L, surf ), surf.sheen );

					}
				`}

				${Q(`TRANSMISSION`)`
					// transmission
					// handles specular reflection and transmission
					if ( surf.transmission > 0.0 ) {

						let matchedIor = ${Au}( surf.eta );

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// multiscatter compensation, looked up at the RMS alpha as in the specular lobe below
						let compensationRoughness = sqrt( sqrt( 0.5 * dot( alpha, alpha ) ) );
						var glassBoost = 0.0;
						if ( matchedIor ) {

							glassBoost = 1.0;

						} else if ( surf.thinWall ) {

							// thin wall halves are reflection-shaped so each is compensated with the conductor albedo at its own roughness.
							glassBoost = 1.0 / max( ${this.turquinTexture.sampleConductorFn}( NdotV, compensationRoughness ), 1e-5 );

						} else {

							// volumetric bsdf is scaled by its total reflected + refracted energy
							glassBoost = 1.0 / max( ${this.turquinTexture.sampleTransmissiveFn}( NdotV, compensationRoughness, surf.ior, surf.frontFace ), 1e-5 );

						}

						let fresnelCosine = select( ctx.VdotH, NdotV, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						if ( NdotL < 0.0 ) {

							var refraction = vec3f( 0.0 );
							if ( surf.thinWall && ! matchedIor ) {

								// evaluate the flipped reflection, compensated at the remapped roughness
								let wiMirror = vec3f( ctx.L.xy, - ctx.L.z );
								let thinWallAlpha = vec2f( ${Mu}( alphaB, surf.ior ) );
								let thinWallEnergySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, sqrt( thinWallAlpha.x ) ), 1e-5 );
								refraction = fresnel.transmittance * ${this.specularBrdf}( ctx.V, wiMirror, ctx.H, thinWallAlpha ) / thinWallEnergySS;

							} else if ( ! matchedIor ) {

								// The default BTDF contains the plain dielectric Fresnel complement. Replace it
								// with the colored thin-film-aware coefficient shared by sampling and the PDF.
								let dielectricTransmittance = 1.0 - ${nl}( abs( ctx.VdotH ), surf.eta );
								if ( dielectricTransmittance > EPSILON ) {

									refraction = ${this.specularBtdf}( ctx.V, ctx.L, ctx.H, alpha, surf.eta ) *
										fresnel.transmittance / dielectricTransmittance * glassBoost;

								}

							}

							// the refracted half is not attenuated by the layers above. A volume is entered and exited,
							// so each crossing takes the square root of the color, as in Cycles
							let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
							result += ( 1.0 - surf.metalness ) * surf.transmission * refraction * transmissionTint;

						} else {

							// the raw single scatter lobe scaled by the glass compensation boost rather
							// than the opaque dielectric boost
							let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );
							let dielectricSpecular = specular * glassBoost;

							let reflection = dielectricSpecular * fresnel.reflectance;

							result += attenuation * ( 1.0 - surf.metalness ) * surf.transmission * reflection;

						}

					}
				`}

				// specular
				// metallic + dielectric + iridescence
				if ( NdotL > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					// Sample the single scatter energy for specular. Anisotropic lobes are looked up at the root mean square
					// of their projected alpha over the view azimuth, which is the base roughness when isotropic
					let compensationRoughness = sqrt( sqrt( 0.5 * dot( alpha, alpha ) ) );
					let energySS = max( ${this.turquinTexture.sampleConductorFn}( NdotV, compensationRoughness ), 1e-5 );
					let specular = ${this.specularBrdf}( ctx.V, ctx.L, ctx.H, alpha );

					// metallic with the multiscatter comp
					let metallicBoost = 1.0 + surf.color * ( 1.0 - energySS ) / energySS;
					let metallicSpecular = specular * metallicBoost;
					var metallicReflectance = ${this.conductorFresnel}( ctx.VdotH, surf.color, vec3f( 1.0 ) );

					// dielectric with the multiscatter comp
					let dielectricBoost = 1.0 + surf.f0 * ( 1.0 - energySS ) / energySS;
					let dielectricSpecular = specular * dielectricBoost;

					// KHR_materials_specular: fold the specular color and intensity into the dielectric f0.
					// Schlick is used on both hit sides, matching Cycles - the opaque specular carries no
					// TIR so the energy removed from the base always matches the energy paid back
					let dielectricF0 = min( surf.f0 * surf.specularColor, vec3f( 1.0 ) );
					let dielectricFr = ${$c}( ctx.VdotH, dielectricF0, vec3f( 1.0 ) );
					var dielectricReflectance = surf.specularIntensity * dielectricFr;

					// iridescence
					var filmFresnelMax = 0.0;
					${Q(`IRIDESCENCE`)`
						if ( surf.iridescence > 0.0 ) {

							// the media on either side of the film - air outside and the volume interior
							// as the base on front faces, swapped on back faces so TIR can take effect
							let outsideIor = select( surf.ior, 1.0, surf.frontFace );
							let filmBaseIor = select( 1.0, surf.ior, surf.frontFace );

							let metallicFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, surf.color, surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
							metallicReflectance = mix( metallicReflectance, metallicFilmFresnel, surf.iridescence );

							let dielectricFilmFresnel = ${this.iridescentFresnel}( ctx.VdotH, vec3f( ${Jc}( filmBaseIor ) ), surf.iridescenceIor, outsideIor, surf.iridescenceThickness );
							dielectricReflectance = mix( dielectricReflectance, dielectricFilmFresnel, surf.iridescence );
							filmFresnelMax = max( max( dielectricFilmFresnel.r, dielectricFilmFresnel.g ), dielectricFilmFresnel.b );

						}
					`}

					let metallic = metallicSpecular * metallicReflectance;
					let dielectric = dielectricSpecular * dielectricReflectance;

					// The energy the specular interface takes from the layers below, at the lobe's specular color
					// and intensity. The table holds the albedo at the ior's f0, and the Schlick albedo is linear
					// in f0, so the tinted albedo slides from it toward the conductor albedo at f0 = 1
					let iorEnergySS = ${this.turquinTexture.sampleDielectricFn}( NdotV, compensationRoughness, surf.ior );
					let tintedEnergySS = iorEnergySS + ( dielectricF0 - surf.f0 ) * ( energySS - iorEnergySS ) / ( 1.0 - surf.f0 );
					let fresnelEnergySS = surf.specularIntensity * tintedEnergySS * dielectricBoost;

					result += attenuation * mix( ( 1.0 - surf.transmission ) * dielectric, metallic, surf.metalness );
					attenuation *= ( 1.0 - surf.metalness ) * mix( 1.0 - fresnelEnergySS, vec3f( 1.0 - filmFresnelMax ), surf.iridescence );

				}

				// diffuse
				if ( NdotL > 0.0 ) {

					// the dielectric base mixes diffuse with transmission - the transmissive half
					// is carried by the glass lobe above
					let diffuseVdotH = sqrt( saturate( 0.5 * ( 1.0 + dot( ctx.V, ctx.L ) ) ) );
					let reflection = ${this.diffuseBrdf}( NdotV, NdotL, diffuseVdotH, surf );
					let diffuse = ( 1.0 - surf.transmission ) * reflection;

					result += attenuation * diffuse;

				}

				return result;

			}

		`;t.bsdfSample=J`

			fn bsdfSample( hit: ${qs}, surf: ${n}, worldWo: vec3f ) -> ${Us} {

				var result: ${Us};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = vec3f( 0.0 );
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );

				// the view direction in the clearcoat's frame, or the base frame's without clearcoat
				var woClearcoat = wo;
				${Q(`CLEARCOAT`)`
					woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );
				`}

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// lobe selection weights and cumulative bounds in cascade order:
				// clearcoat, specular, transmission, diffuse
				let weights = ${hl}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Am}, surf );
				let cdfClearcoat = weights.clearcoat;
				let cdfSpecular = cdfClearcoat + weights.specular;
				let cdfTransmission = cdfSpecular + weights.transmission;
				let cdfTotal = cdfTransmission + weights.diffuse;

				// random samples for lobes
				let lobeSample = ${Uc}( ${2} ) * cdfTotal;
				let directionUV = ${Wc}( ${3} );

				// output
				var wi: vec3f;
				var wh: vec3f;

				// TODO: see if we can clean up these flags so they're not necessary
				var isTransmissionLobe = false;
				var isDead = false;
				${Q(`TRANSMISSION`)`
					var isDeltaTransmission = false;
					var deltaTransmittance = vec3f( 1.0 );
					var deltaProbability = 1.0;
				`}

				// without clearcoat the lobe chain starts at the specular lobe, so the gated "else" chains onto its "if"
				${Q(`CLEARCOAT`)`
					if ( lobeSample <= cdfClearcoat ) {

						// clearcoat
						let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
						let whCoat = ${_u}( woClearcoat, vec2( clearcoatAlpha ), directionUV );
						let wiCoat = - normalize( reflect( woClearcoat, whCoat ) );

						wi = normalize( surf.normalInvBasis * surf.clearcoatBasis * wiCoat );
						wh = normalize( surf.normalInvBasis * surf.clearcoatBasis * whCoat );

						// reflected rays must leave above the geometry surface - flip rays that land
						// below it due to the shading normal. Rays below the shading hemisphere are
						// left as is since their loss is refunded by the energy compensation tables
						let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
						let geomDotDir = dot( wi, faceNormal );
						if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

							wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

						}

					} else
				`} if ( lobeSample <= cdfSpecular ) {

					// specular
					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					wh = ${_u}( wo, alpha, directionUV );
					wi = - normalize( reflect( wo, wh ) );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				} else
				// without transmission the specular "else" chains onto the diffuse "if"
				${Q(`TRANSMISSION`)`
					if ( lobeSample <= cdfTransmission ) {

						// transmission
						isTransmissionLobe = true;

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// sample the half vector first and select reflection or refraction by the
						// facet fresnel, matching Cycles - total internal reflection drives the
						// fresnel to 1 so TIR facets always reflect with a matching pdf
						wh = ${_u}( wo, alpha, directionUV );

						let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						let fresnelSample = ( lobeSample - cdfSpecular ) / ( cdfTransmission - cdfSpecular );
						let doReflect = fresnelSample < fresnel.reflectProbability;
						if ( doReflect ) {

							wi = - normalize( reflect( wo, wh ) );

						} else if ( ${Au}( surf.eta ) ) {

							// With no IOR boundary, rough transmission collapses to straight-through
							// delta transmission independent of the sampled microfacet.
							wi = - wo;
							wh = vec3f( 0.0, 0.0, 1.0 );
							isDeltaTransmission = true;
							deltaTransmittance = fresnel.transmittance;
							deltaProbability = 1.0 - fresnel.reflectProbability;

						} else if ( surf.thinWall ) {

							// model the double refraction as a single reflection flipped through the
							// surface at the remapped thin wall roughness
							let thinWallAlpha = vec2f( ${Mu}( alphaB, surf.ior ) );
							wh = ${_u}( wo, thinWallAlpha, directionUV );
							wi = - normalize( reflect( wo, wh ) );
							wi = vec3f( wi.xy, - wi.z );

						} else {

							wi = refract( - wo, wh, surf.eta );

							// "refract" returns zero on total internal reflection, so reflect instead and let "isDead" drop it
							if ( dot( wi, wi ) == 0.0 ) {

								wi = - normalize( reflect( wo, wh ) );

							}

						}

						// the facet choice must agree with the resulting hemisphere - reflection above,
						// transmission below. Mismatched samples are dropped since their loss is
						// refunded by the energy compensation tables
						isDead = doReflect != ( wi.z > 0.0 );

					} else
				`} if ( lobeSample <= cdfTotal ) {

					// diffuse
					// all diffuse BRDF variants share the EON sampling proposal
					wi = ${Vp}( wo, surf.diffuseRoughness, directionUV );
					wh = normalize( wi + wo );

					// reflected rays must leave above the geometry surface - flip rays that land
					// below it due to the shading normal. Rays below the shading hemisphere are
					// left as is since their loss is refunded by the energy compensation tables
					let faceNormal = normalize( surf.normalInvBasis * surf.faceNormal );
					let geomDotDir = dot( wi, faceNormal );
					if ( wi.z > 0.0 && geomDotDir < 0.0 ) {

						wi = normalize( wi - 2.0 * geomDotDir * faceNormal );

					}

				}

				let worldWi = normalize( surf.normalBasis * wi );
				${Q(`TRANSMISSION`)`
					if ( isDeltaTransmission ) {

						// Cycles represents a singular event with a large matching BSDF and PDF. Their
						// ratio preserves throughput while forward MIS correctly gives the event full weight.
						let transmissionTint = select( sqrt( surf.color ), surf.color, surf.thinWall );
						result.color = ( 1.0 - surf.metalness ) * surf.transmission * transmissionTint *
							deltaTransmittance * ${jm};
						result.direction = worldWi;
						result.pdf = weights.transmission * deltaProbability * ${jm};
						result.isTransmissive = dot( worldWi, surf.faceNormal ) < 0.0;

					} else
				`} {

					// evaluate the shared eval / pdf function for the sampled direction so the sample
					// and light-sampling paths can never disagree on color or pdf
					result = ${t.bsdfEvalPdf}( hit, surf, worldWo, worldWi );

				}

				// mismatched glass facets and reflection lobe samples that land below the
				// hemisphere carry no energy - their loss is refunded by the compensation tables
				let invalid = isDead || ( ! isTransmissionLobe && wi.z <= 0.0 );
				result.color *= select( 1.0, 0.0, invalid );

				return result;

			}

		`,t.bsdfEvalPdf=J`

			fn bsdfEvalPdf( hit: ${qs}, surf: ${n}, worldWo: vec3f, worldWi: vec3f ) -> ${Us} {

				var result: ${Us};
				result.color = vec3f( 0.0 );
				result.isTransmissive = false;
				result.direction = worldWi;
				result.pdf = 0.0;

				let wo = normalize( surf.normalInvBasis * worldWo );
				let wi = normalize( surf.normalInvBasis * worldWi );

				let isTransmission = wi.z < 0.0;
				if ( isTransmission && ${Au}( surf.eta ) ) {

					// Delta transmission has no finite solid-angle BSDF or PDF. It is handled
					// explicitly by bsdfSample, matching PBRT-v4's eta == 1 path.
					return result;

				}

				// reconstruct the half vector bsdfSample would have used for this direction -
				// reflections use the standard half vector while refractions use the generalized
				// form scaled by the ior ratio, oriented into the upper hemisphere
				var wh: vec3f;
				if ( ! isTransmission ) {

					wh = normalize( wo + wi );

				} else ${Q(`TRANSMISSION`)`
					if ( surf.thinWall ) {

						// thin wall transmission is modeled as a reflection flipped through the surface
						wh = normalize( wo + vec3f( wi.xy, - wi.z ) );

					} else
				`} {

					wh = normalize( wi + wo * surf.eta );
					wh *= sign( wh.z );

				}

				// the view direction in the clearcoat's frame, or the base frame's without clearcoat
				var woClearcoat = wo;
				${Q(`CLEARCOAT`)`
					woClearcoat = normalize( surf.clearcoatInvBasis * worldWo );
				`}

				let weights = ${hl}( wo, wo, woClearcoat, vec3( 0, 0, 1 ), ${Am}, surf );

				// TODO: mirror bsdfEval's layer structure - the glass layer should own both its
				// reflection and refraction halves
				// pdf mixture - every lobe that can produce the direction contributes its share,
				// in the same cascade order and with the same terms as bsdfSample

				${Q(`CLEARCOAT`)`
					// clearcoat
					if ( weights.clearcoat > 0.0 ) {

						// the clearcoat lobe evaluates in its own frame
						let toClearcoatMat = surf.clearcoatInvBasis * surf.normalBasis;
						let wiClearcoat = normalize( toClearcoatMat * wi );
						if ( wiClearcoat.z > 0.0 ) {

							let whClearcoat = normalize( toClearcoatMat * wh );
							let clearcoatAlpha = surf.clearcoatRoughness * surf.clearcoatRoughness;
							result.pdf += weights.clearcoat * ${Su}( woClearcoat, whClearcoat, vec2( clearcoatAlpha ) );

						}

					}
				`}

				// specular
				if ( weights.specular > 0.0 && wi.z > 0.0 ) {

					// anisotropic roughness along tangent, bitangent
					let alphaB = surf.roughness * surf.roughness;
					let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
					let alpha = vec2( alphaT, alphaB );

					result.pdf += weights.specular * ${Su}( wo, wh, alpha );

				}

				${Q(`TRANSMISSION`)`
					// transmission
					if ( weights.transmission > 0.0 ) {

						// anisotropic roughness along tangent, bitangent
						let alphaB = surf.roughness * surf.roughness;
						let alphaT = mix( alphaB, 1.0, surf.anisotropy * surf.anisotropy );
						let alpha = vec2( alphaT, alphaB );

						// the glass lobe selects reflection or refraction by the facet fresnel so
						// each side carries the corresponding share of the transmission pdf
						let fresnelCosine = select( dot( wo, wh ), wo.z, surf.thinWall );
						let fresnel = ${this.transmissionFresnel}( fresnelCosine, surf );

						if ( wi.z > 0.0 ) {

							result.pdf += weights.transmission * fresnel.reflectProbability * ${Su}( wo, wh, alpha );

						} else if ( surf.thinWall ) {

							// the flipped reflection shares the reflection pdf at the remapped roughness
							let thinWallAlpha = vec2f( ${Mu}( alphaB, surf.ior ) );
							result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${Su}( wo, wh, thinWallAlpha );

						} else {

							result.pdf += weights.transmission * ( 1.0 - fresnel.reflectProbability ) * ${Cu}( wo, wi, wh, alpha, surf.eta );

						}

					}
				`}

				// diffuse
				if ( weights.diffuse > 0.0 ) {

					result.pdf += weights.diffuse * ${Hp}( wo, wi, surf.diffuseRoughness );

				}

				//

				// construct the scatter context
				var ctx: ${tc};
				ctx.V = wo;
				ctx.L = wi;
				ctx.H = wh;
				ctx.VdotH = saturate( dot( wo, wh ) );

				// evaluate the bsdf for the direction
				result.color = ${r}( ctx, surf ) * abs( wi.z );

				// a direction crossing below the surface enters or leaves the volume
				result.isTransmissive = isTransmission && dot( worldWi, surf.faceNormal ) < 0.0;

				return result;

			}

		`,t.getHitOpacity=Vu,t.getHitTransmission=Hu,t.getHitEmission=Ku,t.getMaterialMedium=J`

			fn getMaterialMedium( materialIndex: u32 ) -> ${Ws} {

				let material = &${G(`shadingModel.storage.materials`)}[ materialIndex ];
				var medium: ${Ws};
				medium.extinction = ${$l}( material.attenuationColor, material.attenuationDistance );
				medium.fogVolume = material.fogVolume != 0;
				medium.multiscatterColor = material.multiscatterColor;
				medium.scatterStrength = material.scatterStrength;
				medium.scatterAnisotropy = material.scatterAnisotropy;
				medium.volume = medium.fogVolume || ( material.transmission > 0.0 && material.thinWall == 0 );
				return medium;

			}

		`,t.applyDispersion=qu,t.isAuxSurface=nc,t.isMatte=J`

			fn isMatte( surf: ${n} ) -> bool {

				return surf.matte;

			}

		`}getField(e,t,n){return t in e?e[t]:n}isVolumeMaterial(e){let t=!!e.isFogVolumeMaterial;return(this.getField(e,`thickness`,0)!==0||this.getField(e,`attenuationDistance`,1/0)!==1/0)&&e.transmission>0||t}detectFeatures(e,t){super.detectFeatures(e,t),e.isFogVolumeMaterial&&t.setUsed(`FOG`),(this.getField(e,`clearcoat`,0)>0||e.clearcoatNode)&&t.setUsed(`CLEARCOAT`),(this.getField(e,`sheen`,0)>0||e.sheenNode)&&t.setUsed(`SHEEN`),(this.getField(e,`iridescence`,0)>0||e.iridescenceNode)&&t.setUsed(`IRIDESCENCE`),(this.getField(e,`anisotropy`,0)>0||e.anisotropyNode)&&t.setUsed(`ANISOTROPY`),(this.getField(e,`transmission`,0)>0||e.transmissionNode)&&t.setUsed(`TRANSMISSION`),this.getField(e,`scatterStrength`,0)>0&&t.setUsed(`SUBSURFACE`),this.getEmissiveLuminance(e)>0&&t.setUsed(`EMISSIVE_TRIANGLES`)}getEmissiveLuminance(e){return!e||e.isFogVolumeMaterial||!(e.emissive||e.emissiveNode)?0:e.emissiveNode?1:(le.getLuminanceCoefficients(km),Om.setFromColor(e.emissive).dot(km)*this.getField(e,`emissiveIntensity`,1))}writeMaterialsBuffer(e){let t=0,n=Math.max(e.length,2),r=new Float32Array(n*this.structs.material.proxyNode.getLength()),i=new Int32Array(r.buffer);for(let n=0,a=e.length;n<a;n++){let a=e[n],o=!!a.isFogVolumeMaterial;`color`in a?(r[t++]=a.color.r,r[t++]=a.color.g,r[t++]=a.color.b):(r[t++]=1,r[t++]=1,r[t++]=1),i[t++]=this.getTextureDescriptor(a,`map`),r[t++]=this.getField(a,`metalness`,0),i[t++]=this.getTextureDescriptor(a,`metalnessMap`),r[t++]=this.getField(a,`roughness`,0),i[t++]=this.getTextureDescriptor(a,`roughnessMap`),r[t++]=this.getField(a,`ior`,1.5),r[t++]=this.getField(a,`transmission`,0),i[t++]=this.getTextureDescriptor(a,`transmissionMap`),r[t++]=this.getField(a,`emissiveIntensity`,0),`emissive`in a?(r[t++]=a.emissive.r,r[t++]=a.emissive.g,r[t++]=a.emissive.b):(r[t++]=0,r[t++]=0,r[t++]=0),i[t++]=this.getTextureDescriptor(a,`emissiveMap`),i[t++]=a.normalNode?-1:this.getTextureDescriptor(a,`normalMap`),t++,`normalScale`in a?(r[t++]=a.normalScale.x,r[t++]=a.normalScale.y):(r[t++]=1,r[t++]=1),r[t++]=this.getField(a,`clearcoat`,0),i[t++]=this.getTextureDescriptor(a,`clearcoatMap`),i[t++]=a.clearcoatNormalNode?-1:this.getTextureDescriptor(a,`clearcoatNormalMap`),t++,`clearcoatNormalScale`in a?(r[t++]=a.clearcoatNormalScale.x,r[t++]=a.clearcoatNormalScale.y):(r[t++]=1,r[t++]=1),r[t++]=this.getField(a,`clearcoatRoughness`,0),i[t++]=this.getTextureDescriptor(a,`clearcoatRoughnessMap`),i[t++]=this.getTextureDescriptor(a,`iridescenceMap`),i[t++]=this.getTextureDescriptor(a,`iridescenceThicknessMap`),r[t++]=this.getField(a,`iridescence`,0),r[t++]=this.getField(a,`iridescenceIOR`,1.3),r[t++]=this.getField(a,`iridescenceThicknessMinimum`,100),r[t++]=this.getField(a,`iridescenceThicknessMaximum`,400),r[t++]=this.getField(a,`diffuseRoughness`,0),r[t++]=this.getField(a,`dispersion`,0),`specularColor`in a?(r[t++]=a.specularColor.r,r[t++]=a.specularColor.g,r[t++]=a.specularColor.b):(r[t++]=1,r[t++]=1,r[t++]=1),i[t++]=this.getTextureDescriptor(a,`specularColorMap`),r[t++]=this.getField(a,`specularIntensity`,1),i[t++]=this.getTextureDescriptor(a,`specularIntensityMap`);let s=this.getField(a,`thickness`,0)===0&&this.getField(a,`attenuationDistance`,1/0)===1/0;if(i[t++]=Number(s),t++,o?(r[t++]=Math.exp(-1),r[t++]=Math.exp(-1),r[t++]=Math.exp(-1)):`attenuationColor`in a?(r[t++]=a.attenuationColor.r,r[t++]=a.attenuationColor.g,r[t++]=a.attenuationColor.b):(r[t++]=1,r[t++]=1,r[t++]=1),o?r[t++]=a.density>0?1/a.density:1/0:r[t++]=this.getField(a,`attenuationDistance`,1/0),i[t++]=this.getTextureDescriptor(a,`alphaMap`),r[t++]=a.opacity,r[t++]=a.alphaTest,this.isVolumeMaterial(a))r[t++]=0;else switch(a.side){case 0:r[t++]=1;break;case 1:r[t++]=-1;break;case 2:r[t++]=0}i[t++]=Number(this.getField(a,`matte`,!1)),r[t++]=this.getField(a,`sheen`,0),t+=2,`sheenColor`in a?(r[t++]=a.sheenColor.r,r[t++]=a.sheenColor.g,r[t++]=a.sheenColor.b):(r[t++]=0,r[t++]=0,r[t++]=0),i[t++]=this.getTextureDescriptor(a,`sheenColorMap`),r[t++]=this.getField(a,`sheenRoughness`,0),i[t++]=this.getTextureDescriptor(a,`sheenRoughnessMap`),i[t++]=Number(a.vertexColors),i[t++]=Number(a.flatShading),i[t++]=Number(a.transparent),i[t++]=Number(o),r[t++]=this.getField(a,`anisotropy`,0),r[t++]=this.getField(a,`anisotropyRotation`,0),i[t++]=this.getTextureDescriptor(a,`anisotropyMap`),i[t++]=this.getTextureDescriptor(a,`bumpMap`),r[t++]=this.getField(a,`bumpScale`,1),t++,t+=this.writeTextureMatrixToArray(a,`map`,r,t),t+=this.writeTextureMatrixToArray(a,`metalnessMap`,r,t),t+=this.writeTextureMatrixToArray(a,`roughnessMap`,r,t),t+=this.writeTextureMatrixToArray(a,`transmissionMap`,r,t),t+=this.writeTextureMatrixToArray(a,`emissiveMap`,r,t),t+=this.writeTextureMatrixToArray(a,`normalMap`,r,t),t+=this.writeTextureMatrixToArray(a,`clearcoatMap`,r,t),t+=this.writeTextureMatrixToArray(a,`clearcoatNormalMap`,r,t),t+=this.writeTextureMatrixToArray(a,`clearcoatRoughnessMap`,r,t),t+=this.writeTextureMatrixToArray(a,`sheenColorMap`,r,t),t+=this.writeTextureMatrixToArray(a,`sheenRoughnessMap`,r,t),t+=this.writeTextureMatrixToArray(a,`iridescenceMap`,r,t),t+=this.writeTextureMatrixToArray(a,`iridescenceThicknessMap`,r,t),t+=this.writeTextureMatrixToArray(a,`specularColorMap`,r,t),t+=this.writeTextureMatrixToArray(a,`specularIntensityMap`,r,t),t+=this.writeTextureMatrixToArray(a,`alphaMap`,r,t),t+=this.writeTextureMatrixToArray(a,`anisotropyMap`,r,t),t+=this.writeTextureMatrixToArray(a,`bumpMap`,r,t);let c=o?a.color:this.getField(a,`multiscatterColor`,null);r[t++]=c?c.r:1,r[t++]=c?c.g:1,r[t++]=c?c.b:1,r[t++]=this.getField(a,`scatterStrength`,0),r[t++]=this.getField(a,`scatterAnisotropy`,0),i[t++]=this.materialGraphs.getGraphIndex(a),t+=2}return{materialData:i}}},Nm=new o;function Pm(e,t,n=null){for(let r=-1;r<=1;r+=2)for(let i=-1;i<=1;i+=2)Nm.set(r,i,0).applyMatrix4(e.projectionMatrixInverse),n&&Nm.applyMatrix4(n),t.expandByPoint(Nm);return t}var Fm=new E,Im=new de,Lm=new O,Rm=new A,zm=new A,Bm=new O,Vm=new E,Hm=250,Um=16,Wm=1.15,Gm=2,Km=4096,qm={strategy:2,targetLeafSize:5},Jm=4,Ym=0,Xm=1,Zm=2;function Qm(e){let t=new Map;return e.traverse(e=>{let{geometry:n}=e;e.isBatchedMesh?e._geometryInfo.forEach((r,i)=>{if(r.active&&!e.boundsTrees?.[i]){let a=e.getGeometryRangeAt(i);t.set(r,{geometry:n,options:{...qm,range:a},triangles:a.count/3,setBVH:t=>{e.boundsTrees=e.boundsTrees||[],e.boundsTrees[i]=t}})}}):e.isMesh&&!e.isSkinnedMesh&&!n.boundsTree&&t.set(n,{geometry:n,options:qm,triangles:(n.index?n.index.count:n.attributes.position.count)/3,setBVH:e=>{n.boundsTree=e}})}),t}var $m=class{constructor(e,t){this.key=t,this.renderer=e,this.texture=null,this.hash=null;let n=new r(ep([1,1,1,1]),1,1);n.type=te,n.minFilter=oe,n.magFilter=oe,this.colorTex=n}dispose(){this.colorTex.dispose(),this.texture?.dispose()}setFromScene(e){let{renderer:t,key:n,colorTex:i}=this,a=e[n],o=``;if(!a){let e=t.getClearAlpha();t.getClearColor(Im),i.image.data.set(ep([Im.r,Im.g,Im.b,e])),a=i,o=i.image.data.join(),i.needsUpdate=o!==this.hash}else if(a.isColor)i.image.data.set(ep([a.r,a.g,a.b,1])),a=i,o=i.image.data.join(),i.needsUpdate=o!==this.hash;else if(a.isCubeTexture){o=null;let e=new $f(t);a=e.generate(a),e.dispose()}else if(a.isRenderTargetTexture){o=null;let{width:e,height:n}=a.image,i=new r(null,e,n,ye,a.type);i.colorSpace=a.colorSpace,i.minFilter=oe,i.magFilter=oe,i.source.dataReady=!1,i.needsUpdate=!0,t.copyTextureToTexture(a,i),a=i}else o=a.uuid+`_`+a.version,o!==this.hash&&(a=a.clone(),a.minFilter=oe,a.magFilter=oe);let s=o===null||o!==this.hash;if(s){let e=a.isRenderTarget?a.texture:a;e.wrapS=f,e.wrapT=ge,this.texture?.dispose(),this.texture=a,this.hash=o}return s}},eh=class extends x{get maxBounces(){return this._pathTracer.maxBounces}set maxBounces(e){this._pathTracer.maxBounces=e,this.reset()}get frameBudget(){return this._pathTracer.frameBudget}set frameBudget(e){this._pathTracer.frameBudget=e}get frameTime(){return this._pathTracer.timing.frameTime}get maxTransparentBounces(){return this._pathTracer.maxTransparentBounces}set maxTransparentBounces(e){this._pathTracer.maxTransparentBounces=e,this.reset()}get maxSubsurfaceBounces(){return this._pathTracer.maxSubsurfaceBounces}set maxSubsurfaceBounces(e){this._pathTracer.maxSubsurfaceBounces=e,this.reset()}get maxFogBounces(){return this._pathTracer.maxFogBounces}set maxFogBounces(e){this._pathTracer.maxFogBounces=e,this.reset()}get maxSamples(){return this._pathTracer.maxSamples}set maxSamples(e){this._pathTracer.maxSamples=e,this._denoiser?.reset(),this._lastSampleCounts.finished=0}get complete(){let e=this._denoiser;return this._lastSampleCounts.finished>=1&&(!e||e.complete)}async getSampleCountsAsync(){let e=this._pathTracer,t=this._lastSampleCounts,n=await e.getSampleCountsAsync();return t.min=n.min,t.max=n.max,t.avg=n.avg,t.finished=n.finished,t.renderTime=this.getRenderTime(),t.elapsedTime=Math.max(this._resetTime,0),t.samplesPerSecond=t.renderTime>0?1e3*t.avg/t.renderTime:0,{...t}}get transmissiveBackground(){return this._transmissiveBackground}set transmissiveBackground(e){this._transmissiveBackground!==e&&(this._transmissiveBackground=e,this._pathTracer.setTransmissiveBackground(e),this.reset())}get filterGlossyFactor(){return this._filterGlossyFactor}set filterGlossyFactor(e){this._filterGlossyFactor!==e&&(this._filterGlossyFactor=e,this._pathTracer.setFilterGlossy(e))}get multipleImportanceSampling(){return this._multipleImportanceSampling}set multipleImportanceSampling(e){this._multipleImportanceSampling!==e&&this.setMultipleImportanceSampling(e)}get clampDirect(){return this._clampDirect}set clampDirect(e){e=Math.max(0,e),this._clampDirect!==e&&(this._clampDirect=e,this._pathTracer.setClamping(e,this._clampIndirect))}get clampIndirect(){return this._clampIndirect}set clampIndirect(e){e=Math.max(0,e),this._clampIndirect!==e&&(this._clampIndirect=e,this._pathTracer.setClamping(this._clampDirect,e))}get fadeState(){return this._fadeState}get lowResTarget(){return this._lowResTarget}get lowResMode(){return this._pathTracer.lowResMode}get compiling(){return this._pathTracer.compiling}get textureAtlas(){return this._shadingModel.textureAtlas}useMegakernel(e){let t=this._pathTracer.maxSamples;this._pathTracer.dispose(),this._pathTracer=e?new Cd(this._renderer):new $d(this._renderer),this._pathTracer.maxSamples=t,this._timingCount=0,this._pathTracer.setBVHData(this._bvhData),this._pathTracer.setLightsInfo(this._lightsInfo),this._pathTracer.setBackgroundInfo(this._backgroundInfo),this._pathTracer.setShadingModel(this._shadingModel),this._pathTracer.setCameraUniforms(this._cameraUniforms),this._pathTracer.setRandom(this._random),this._pathTracer.setMultipleImportanceSampling(this.multipleImportanceSampling),this._pathTracer.setTransmissiveBackground(this._transmissiveBackground),this._pathTracer.setFilterGlossy(this._filterGlossyFactor),this._pathTracer.setClamping(this._clampDirect,this._clampIndirect),this._pathTracer.setAccumulateAux(!!(this._denoiser&&this._denoiser.useAuxiliaryBuffers)),this.setCamera(this.camera),this.reset()}constructor(e){super(),this._renderer=e,this._timer=new se,typeof document<`u`&&this._timer.connect(document),this._environmentCache=new $m(e,`environment`),this._backgroundCache=new $m(e,`background`),this._resetTime=-1,this._fadeState=0,this._lastSampleCounts={min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0},this._size=new E,this._renderTime=0,this._renderedLastCall=!1,this._renderWatchdog=new tp(()=>{this._timer.update(),this._renderedLastCall&&(this._renderTime+=1e3*this._timer.getDelta()),this._renderedLastCall=!1}),this._blitQuad=new Hs(new gc),this._timingCount=0,this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0,this._warnedTimestamps=!1,this._fullFrameBudget=null,this._lowResTarget=oc(`Low Res Preview`),this._lightsInfo=new Jf,this._backgroundInfo=new Yf,this._cameraUniforms={viewMatrix:F(new A),worldMatrix:F(new A),normalMatrix:F(new i),position:F(new o),projectionMatrix:F(new A),projectionMatrixInverse:F(new A),near:F(0),far:F(0)},this._pathTracer=new $d(e),this._pathTracer.setLightsInfo(this._lightsInfo),this._pathTracer.setBackgroundInfo(this._backgroundInfo),this._pathTracer.setCameraUniforms(this._cameraUniforms),this._denoiser=null,this._upscaler=null,this._inputTarget=null,this._onDenoiserProgress=e=>this.dispatchEvent({type:`progress`,stage:`denoising`,progress:e.progress}),this._stage=Ym,this._sceneAbortController=new AbortController,this.minSamples=1,this.renderDelay=16,this.fadeDuration=250,this.dynamicLowRes=!0,this.adaptiveFrameBudget=!0,this.targetFrameTime=16,this.renderScale=1,this.interpolateDisplay=!0,this.synchronizeRenderSize=!0,this.renderToCanvas=!0,this.generateMissingAttributes=!0,this.commonAttributes=[`normal`,`tangent`],this.stableNoise=!0,this.pause=!1,this.filterGlossyFactor=1,this._clampDirect=0,this._clampIndirect=10,this.multipleImportanceSampling=!0,this.transmissiveBackground=1,this._random=ld,this._shadingModel=new Mm,this._cameraWorldMatrix=F(new A),this._cameraProjectionInverse=F(new A),this._cameraRayFnHandle=null,this._BVHWorker=null,this._lastCompleteCheck=0,this._wasComplete=!1,this.setShadingModel(this._shadingModel),this.setRandom(this._random),this.scene=new ae,this._bvhData=new xp(this.scene,this._shadingModel),this._bvhData.update(),this._pathTracer.setBVHData(this._bvhData),this.setCamera(new ie)}setMultipleImportanceSampling(e){this._multipleImportanceSampling=e,this._pathTracer.setMultipleImportanceSampling(e),this.reset()}setDenoiser(e){this._denoiser?.reset(),this._denoiser?.removeEventListener(`progress`,this._onDenoiserProgress),this._denoiser=e,e&&(e.init(this._renderer),e.addEventListener(`progress`,this._onDenoiserProgress)),this._pathTracer.setAccumulateAux(!!(e&&e.useAuxiliaryBuffers)),this._updateInputTarget(),this.reset()}setUpscaler(e){this._upscaler=e,e&&e.init(this._renderer),this._updateInputTarget()}_updateInputTarget(){let e=!!(this._denoiser||this._upscaler);e&&!this._inputTarget?this._inputTarget=new re(1,1,{type:te,depthBuffer:!1}):!e&&this._inputTarget&&(this._inputTarget.dispose(),this._inputTarget=null)}_upscale(e,t){let n=this._denoiser?.texture??this._renderInput();this._upscaler.upscale(n,this.camera,e,t)}_renderInput(){return this.renderTo(this._inputTarget,{output:`accumulated`}),this._inputTarget.texture}async setScene(e,t){this._sceneAbortController.abort(),this._sceneAbortController=new AbortController;let{signal:n}=this._sceneAbortController;this._setStage(Ym),this._denoiser?.reset();try{let r=Qm(e);if(this._BVHWorker&&r.size>0){if(await this._buildBVHsInWorkers(r,n),n.aborted)return}else r.forEach(({geometry:e,options:t,setBVH:n})=>{n(new io(e,t))});await this._setBuiltScene(e,t,n)}catch(e){throw n.aborted||(this._setStage(Xm),this.updateMaterials()),e}}setBVHWorker(e){this._BVHWorker=e}async _buildBVHsInWorkers(e,t){let n=[...e.values()],r=[];for(let e=0,t=Math.min(Jm,n.length);e<t;e++)r.push(new this._BVHWorker);let i=n.reduce((e,t)=>e+t.triangles,0),a=0,o=async e=>{for(;n.length>0;){let{geometry:t,options:r,triangles:o,setBVH:s}=n.shift(),c=0,l=e=>{a+=(e-c)*o,c=e,this.dispatchEvent({type:`progress`,stage:`building`,progress:a/i})};s(await e.generate(t,{...r,onProgress:l})),l(1)}},s=new Promise(e=>t.addEventListener(`abort`,e));try{await Promise.race([s,Promise.all(r.map(o))])}finally{n.length=0,r.forEach(e=>e.dispose())}}async _setBuiltScene(e,t,n){e.updateMatrixWorld(!0),t.updateMatrixWorld(),e.traverse(e=>{this.generateMissingAttributes&&e.geometry?.isBufferGeometry&&Tp(e.geometry,this.commonAttributes),e.isSkinnedMesh&&(e.boundsTree?e.boundsTree.refit():e.boundsTree=new Co(e,{strategy:2,targetLeafSize:5,indirect:!0}),e.boundingBox===null&&(e.boundingBox=new O),e.boundsTree.getBoundingBox(e.boundingBox))});let{_shadingModel:r}=this,i=new xp(e,r);if(await i.update(),n.aborted){i.dispose();return}r.updateMaterials(e,this._renderer),i.updateMaterialIndices(),this._setStage(Xm),this._bvhData&&this._bvhData.dispose(),this.scene=e,this._bvhData=i,this._pathTracer.setBVHData(i),this._updateEmissiveTriangles(),this.setCamera(t),this.updateEnvironment(),this.updateLights()}getShadingModel(){return this._shadingModel}setShadingModel(e){this._shadingModel=e,e.updateFunctions();let{_bvhData:t,_renderer:n,scene:r}=this;t&&(e.updateMaterials(r,n),t.setShadingModel(e),this._updateEmissiveTriangles()),this._pathTracer.setShadingModel(e),this.reset()}setRandom(e){this._random=e,this._pathTracer.setRandom(e),this.reset()}setCamera(e){if(this.camera=e,e.getCameraRayFn)this._cameraRayFnHandle=e.getCameraRayFn();else{let{_cameraWorldMatrix:n,_cameraProjectionInverse:r}=this;this._cameraRayFnHandle={update:()=>(e.coordinateSystem=t,e.updateMatrixWorld(),(e.isOrthographicCamera||e.isPerspectiveCamera)&&e.updateProjectionMatrix(),n.value.copy(e.matrixWorld),r.value.copy(e.projectionMatrixInverse),!1),fn:J`
					fn getCameraRay( pixel: vec2u, sample: vec2f, resolution: vec2f, ray: ptr<function, ${q}> ) -> bool {

						let uv = ( vec2f( pixel ) + sample ) / resolution;
						let ndc = uv * 2.0 - vec2f( 1.0 );
						*ray = ${fs}( ndc, ${n}, ${r} );
						return true;

					}
				`,getRayOriginBounds:e.isPerspectiveCamera||e.isOrthographicCamera?(t,n)=>(n.copy(e.matrixWorld),Pm(e,t)):null}}this._bvhData.fns.getCameraRay=this._cameraRayFnHandle.fn,this._cameraRayFnHandle.update(),this._updateCameraUniforms(),this._updateCameraInVolume(),this._pathTracer.rebuild(),this.reset()}updateMaterials(){let{_bvhData:e,_renderer:t,_shadingModel:n,scene:r}=this,i=n.updateMaterials(r,t);e.updateMaterialIndices(),this._updateEmissiveTriangles(),i&&this._pathTracer.rebuild(),this._updateCameraInVolume(),this.reset()}updateTransforms(){this.scene.updateMatrixWorld(!0),this._bvhData.updateTransforms(),this._updateEmissiveTriangles(),this._updateCameraInVolume(),this.reset()}updateCamera(){let{_cameraRayFnHandle:e,_pathTracer:t}=this;e.update()&&t.rebuild(),this._updateCameraUniforms(),this._updateCameraInVolume(),this.reset()}_updateCameraUniforms(){let{camera:e,_cameraUniforms:t}=this;t.viewMatrix.value.copy(e.matrixWorldInverse),t.worldMatrix.value.copy(e.matrixWorld),t.normalMatrix.value.getNormalMatrix(e.matrixWorldInverse),t.position.value.setFromMatrixPosition(e.matrixWorld),t.projectionMatrix.value.copy(e.projectionMatrix),t.projectionMatrixInverse.value.copy(e.projectionMatrixInverse),t.near.value=e.near??0,t.far.value=e.far??0}_updateEmissiveTriangles(){this._lightsInfo.emissiveTriangles.update(this._bvhData)}_updateCameraInVolume(){let{_cameraRayFnHandle:e,_bvhData:t,_shadingModel:n,_pathTracer:r,scene:i}=this,a=!!e.getRayOriginBounds;a&&e.getRayOriginBounds(Lm.makeEmpty(),Rm);let o=!1;i.traverse(e=>{!o&&e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).some(e=>n.isVolumeMaterial(e))&&(o=!a||t.boxIntersectsMesh(Lm,Rm,e))}),r.cameraInVolume=o}updateEnvironment(){let{_lightsInfo:e,_backgroundInfo:t,scene:n,_environmentCache:r,_backgroundCache:i}=this,{envInfo:a}=e;if(r.setFromScene(n)){let{texture:e}=r;a.updateFrom(this._renderer,e.isRenderTarget?e.texture:e)}if(i.setFromScene(n)){t.dispose();let{texture:e}=i;t.map=e.isRenderTarget?e.texture:e}zm.makeRotationFromEuler(n.environmentRotation).invert(),a.rotationNode.value.setFromMatrix4(zm),a.intensityNode.value=n.environmentIntensity,zm.makeRotationFromEuler(n.backgroundRotation).invert(),t.rotationNode.value.copy(zm),t.intensity=n.backgroundIntensity,t.blur=n.backgroundBlurriness,this.reset()}updateLights(){let{_lightsInfo:e,_renderer:t,scene:n}=this;e.updateFrom(t,nf(n)),this.reset()}setSize(e,t){(this._size.x!==e||this._size.y!==t)&&(this._size.set(e,t),this._cameraRayFnHandle?this.updateCamera():this.reset())}reset(){this._pathTracer.reset(),this._denoiser?.reset(),this._resetTime=-1,this._renderTime=0,this._renderedLastCall=!1,this._fadeState=0,this._timer.update(),this._lastSampleCounts={min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0},this._lastCompleteCheck=0,this._wasComplete=!1,this.adaptiveFrameBudget&&this._fullFrameBudget!==null&&(this.frameBudget=this._fullFrameBudget),this._fullFrameBudget=null}_setStage(e){this._stage!==e&&(this._stage=e,e===Ym?this.dispatchEvent({type:`progress`,stage:`building`,progress:0}):e===Xm?this.dispatchEvent({type:`progress`,stage:`compiling`,progress:null}):this._dispatchRenderProgress({min:0,max:0,avg:0,finished:0,samplesPerSecond:0,renderTime:0,elapsedTime:0}))}_measureSamples(){let e=this._lastSampleCounts;this.getSampleCountsAsync().then(t=>{if(e===this._lastSampleCounts&&this._stage===Zm){let{maxSamples:e}=this;this.adaptiveFrameBudget&&this._fullFrameBudget===null&&e>0&&t.max>=e&&(this._fullFrameBudget=this.frameBudget),this._dispatchRenderProgress(t)}})}_dispatchRenderProgress(e){let{maxSamples:t}=this,n=t>0?Math.min(e.avg/t,1):null;this.dispatchEvent({type:`progress`,stage:`rendering`,progress:n,samples:e})}_readTiming(){let{timing:e,gpuTimer:t}=this._pathTracer;if(this.adaptiveFrameBudget&&!this._pathTracer.canMeasureFrameTime()&&!this._warnedTimestamps&&(console.warn(t?`WebGPUPathTracer: "adaptiveFrameBudget" needs a device with the "timestamp-query" feature.`:`WebGPUPathTracer: "adaptiveFrameBudget" needs timestamp queries. Create the renderer with "trackTimestamp: true" on a device that supports them.`),this._warnedTimestamps=!0),e.count===this._timingCount)return;this._timingCount=e.count;let{frameBudget:n}=e;if(!this.adaptiveFrameBudget||n!==this.frameBudget){this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0;return}let{targetFrameTime:r}=this;if(this._frameTimeTotal+=e.frameTime,this._frameWorkTotal+=e.frameWork,this._frameTimeCount++,this._frameTimeCount<Um&&this._frameTimeTotal<Um*r)return;let i=this._frameTimeTotal/this._frameTimeCount,a=this._frameWorkTotal/this._frameTimeTotal;this._frameTimeTotal=0,this._frameWorkTotal=0,this._frameTimeCount=0;let o=i/r;if(o<Wm&&o>1/Wm)return;let s=a*r,c=Te.clamp(s,n/Gm,n*Gm);this.frameBudget=Math.max(Math.round(c),Km)}renderSample(){let e=this._renderer,t=this._size,n=this._pathTracer,r=this._lowResTarget,i=this._timer,{renderDelay:a,dynamicLowRes:o,synchronizeRenderSize:s,renderScale:c,minSamples:l,maxSamples:u}=this;if(i.update(),this._renderWatchdog.markCalled(),!this._renderer._initialized)return;this._shadingModel.initialized||(this._shadingModel.init(e),this._shadingModel.initialized=!0),!this.pause&&this._stage>Ym&&(n.compileKernels(),this._setStage(n.compiling?Xm:Zm),this._shadingModel.updateTextures(e));let d=1e3*i.getDelta(),f=this._resetTime===-1;f&&(this._resetTime=0,d=0),this._resetTime+=d;let p=e.getRenderTarget(),m=e.autoClear;if(s){e.getDrawingBufferSize(Fm);let t=Math.floor(c*Fm.x),n=Math.floor(c*Fm.y);this.setSize(t,n)}let{width:h,height:g}=t,_=this._resetTime<a||f&&o&&l!==0;if(_){let e=Math.min(Math.sqrt(n.getPreviewPixelBudget()/(h*g)),1);h=Math.max(1,Math.floor(e*h)),g=Math.max(1,Math.floor(e*g))}if(n.getSize(Fm),!_&&n.lowResMode&&o){let{depth:t}=n.outputTarget;r.setSize(Fm.x,Fm.y,t),Bm.min.set(0,0,0),Bm.max.set(Fm.x,Fm.y,t),e.copyTextureToTexture(n.outputTarget,r,Bm)}(Fm.x!==h||Fm.y!==g)&&n.setSize(h,g);let v=this._lastSampleCounts.finished>=1,y=!1;if(!this.pause&&!v&&this._stage===Zm&&(!_||_&&o)&&(n.lowResMode=_,n.stableNoise=this.stableNoise,n.update(),this._readTiming(),y=!0),this._renderedLastCall&&(this._renderTime+=d),this._renderedLastCall=y,this._stage<Zm){this._resetTime=-1;return}let b=this._denoiser,x=this._upscaler,S=!!b&&!b.complete&&!b.running&&u>0;_||(!v&&this._fadeState<1&&l>0?this._measureSamples():!v&&this._resetTime-this._lastCompleteCheck>=Hm&&(this._lastCompleteCheck=this._resetTime,this._measureSamples()),this._lastSampleCounts.avg>=l&&(this._fadeState+=d/this.fadeDuration,this._fadeState=Math.min(1,this._fadeState)||1)),_||(S&&v&&b.update(this._renderInput(),n.auxTarget),x&&(e.getDrawingBufferSize(Vm),this._upscale(Vm.x,Vm.y),e.setRenderTarget(p))),this.renderToCanvas&&this._drawOutput(`beauty`),e.autoClear=m,e.setRenderTarget(p);let C=this.complete;C&&!this._wasComplete&&this.dispatchEvent({type:`complete`}),this._wasComplete=C}renderTo(e=null,t={}){let{output:n=`beauty`,resize:r=!0}=t,i=this._renderer,a=i.getRenderTarget(),o=n===`beauty`&&this._upscaler;if(e!==null&&r){let t=o?i.getDrawingBufferSize(Vm):this._size;e.setSize(t.x,t.y)}else e!==null&&o&&!this.lowResMode&&this._upscale(e.width,e.height);i.setRenderTarget(e),this._drawOutput(n),i.setRenderTarget(a)}_drawOutput(e){let t=this._renderer,n=this._blitQuad,r=n.material,i=t.autoClear,a=e!==`accumulated`;if(r.blending=+!!a,a){let{lowResMode:e,dynamicLowRes:n,minSamples:i}=this,a=e?null:this._upscaler?.texture??this._denoiser?.texture??null,o=e&&n?1:this._fadeState,s=this._fadeState<1||i===0&&this._lastSampleCounts.min<1;t.autoClear=n?!0:o===1,r.transition=n?o:1,r.showPreview=n&&!e&&s,r.opacity=n?1:o,r.texture=a??this._pathTracer.outputTarget}else r.transition=1,r.showPreview=!1,r.opacity=1,r.texture=this._pathTracer.outputTarget;r.nearest=!this.interpolateDisplay,r.fromTexture=this._lowResTarget,r.maxValue=t.getRenderTarget()?.texture.type===1016?65504:0,r.clampNegative=a,n.render(t),t.autoClear=i}renderDebugBounds(e={}){let{displayTLAS:t=!0,displayBLAS:n=!0,stopAtSurface:r=!1,saturationCount:i=64}=e,a=this._renderer,o=this.camera;if(!a._initialized)return;o.updateMatrixWorld(),(this._debugBoundsQuad===void 0||this._debugBoundsData!==this._bvhData||this._debugBoundsShadingModel!==this._shadingModel)&&this._buildDebugBoundsQuad();let s=this._debugBoundsUniforms;s.cameraToModelMatrix.value.copy(o.matrixWorld),s.inverseProjectionMatrix.value.copy(o.projectionMatrixInverse),s.displayTLAS.value=+!!t,s.displayBLAS.value=+!!n,s.stopAtSurface.value=+!!r,s.saturationCount.value=i;let c=a.getRenderTarget(),l=a.autoClear,u=a.toneMapping;a.setRenderTarget(null),a.autoClear=!0,a.toneMapping=0,this._debugBoundsQuad.render(a),a.setRenderTarget(c),a.autoClear=l,a.toneMapping=u}_buildDebugBoundsQuad(){let{_bvhData:e,_shadingModel:t}=this,n=yc(e,t),r=new Ae;r.colorNode=n(It(Rt())).context({bvhData:e,shadingModel:t}),this._debugBoundsQuad===void 0?this._debugBoundsQuad=new Hs(r):(this._debugBoundsQuad.material.dispose(),this._debugBoundsQuad.material=r),this._debugBoundsUniforms=n.uniforms,this._debugBoundsData=e,this._debugBoundsShadingModel=t}renderTextureAtlas(e=0){let t=this._renderer;this._atlasDebugQuad||=new Hs(new Sp);let n=this._atlasDebugQuad;n.material.texture=this.textureAtlas.texture,n.material.layer=e,t.setRenderTarget(null),n.render(t)}renderSampleDensity(){let e=this._renderer;if(!e._initialized)return;this.getSampleCountsAsync(),this._sampleDensityQuad||=new Hs(new Cp);let t=e.toneMapping;e.toneMapping=0;let n=this._sampleDensityQuad;n.material.texture=this._pathTracer.sampleCountTarget,n.material.minCount=this._lastSampleCounts.min,n.material.maxCount=this._lastSampleCounts.max,e.setRenderTarget(null),n.render(e),e.toneMapping=t}renderAuxBuffer(e=`albedo`){let t=this._renderer,n=this._pathTracer;if(!t._initialized||!n.auxTarget)return;this._auxDebugQuad||=new Hs(new wp);let r=t.toneMapping;t.toneMapping=0;let i=this._auxDebugQuad;i.material.texture=n.auxTarget,i.material.showNormal=e===`normal`,t.setRenderTarget(null),i.render(t),t.toneMapping=r}dispose(){this._pathTracer.dispose(),this._bvhData.dispose(),this._lightsInfo.dispose(),this._shadingModel.dispose(),this._environmentCache.dispose(),this._backgroundCache.dispose(),this._lowResTarget.dispose(),this._inputTarget?.dispose(),this._blitQuad.dispose(),this._blitQuad.material.dispose(),this._atlasDebugQuad?.dispose(),this._atlasDebugQuad?.material.dispose(),this._sampleDensityQuad?.dispose(),this._sampleDensityQuad?.material.dispose(),this._auxDebugQuad?.dispose(),this._auxDebugQuad?.material.dispose(),this._debugBoundsQuad!==void 0&&(this._debugBoundsQuad.dispose(),this._debugBoundsQuad.material.dispose()),this._timer.dispose(),this._renderWatchdog.dispose()}getRenderTime(){return this._renderTime}};function th(e){return new Promise((t,n)=>{e.onmessage=({data:n})=>{n.type===`ready`&&(e.onmessage=null,e.onerror=null,t(e))},e.onerror=e=>{e.preventDefault(),n(Error(e.message||`The worker script failed to load.`))}})}var nh=class{constructor(){this.name=`WorkerBase`,this.running=!1,this.worker=null,this._disposed=!1,this._workerPromise=this._loadWorker(),this._workerPromise.catch(()=>{})}async _loadWorker(){try{return this.worker=this.getWorker(),await th(this.worker)}catch{this.worker&&this.worker.terminate();let e=await this.getFallbackWorker();if(this._disposed)throw e.terminate(),Error(`${this.name}: Worker has been disposed.`);return this.worker=e,th(e)}}getWorker(){}getFallbackWorker(){}runTask(){}generate(...e){if(this.running)throw Error(`GenerateMeshBVHWorker: Already running job.`);if(this._disposed)throw Error(`GenerateMeshBVHWorker: Worker has been disposed.`);this.running=!0;let t=this._workerPromise.then(t=>this.runTask(t,...e),e=>{throw Error(`${this.name}: Could not create Web Worker with error "${e.message}"`)}),n=()=>{this.running=!1};return t.then(n,n),t}dispose(){this._disposed=!0,this.worker&&=(this.worker.terminate(),null)}};function rh(e,t,n=ArrayBuffer){let r=e.index,{offset:i,count:a}=yi(e,t,3),o=i*3,s=o,c=o+a*3,l=null;if(r){l=pi(r,n,o,a*3),s=a>0?1/0:0,c=0;for(let e=0,t=l.length;e<t;e++)s=Math.min(s,l[e]),c=Math.max(c,l[e]+1);fi(l,-s)}let u=(n===ArrayBuffer?pi:mi)(e.attributes.position,n,s,c-s);return{index:l,position:u,indexStart:o,vertexStart:s}}var ih=null,ah=class extends nh{constructor(){super(),this.name=`GenerateMeshBVHWorker`}getWorker(){return new Worker(new URL(``+new URL(`generateMeshBVH.worker-kyKXVzX1.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}async getFallbackWorker(){return ih||=fetch(new URL(``+new URL(`generateMeshBVH.bundled.worker-CzWkEUZe.js`,import.meta.url).href,``+import.meta.url)).then(e=>{if(!e.ok)throw Error(`GenerateMeshBVHWorker: Could not load the bundled worker.`);return e.blob()}).then(e=>URL.createObjectURL(e)).catch(e=>{throw ih=null,e}),new Worker(await ih)}runTask(e,t,n={}){return n={...gr,transferBuffers:!1,...n},new Promise((r,i)=>{let{range:a}=n,{transferBuffers:o}=n;o&&(a||t.attributes.position.isInterleavedBufferAttribute)&&(console.warn(`GenerateMeshBVHWorker: An interleaved position attribute or a range cannot be transferred. Copying the buffers instead.`),o=!1),a&&!n.indirect&&vi(t,n);let s=t.index,c=0,l=0;e.onerror=e=>{i(Error(`GenerateMeshBVHWorker: ${e.message}`))},e.onmessage=u=>{let{data:d}=u;if(d.error)i(Error(d.error)),e.onmessage=null;else if(d.serialized){let{serialized:i,position:u}=d,f=io.deserialize(i,t,{setIndex:!1});if(a&&f.shiftPrimitiveOffsets(c/3),o&&(t.attributes.position.array=u),i.index){if(s)o?s.array=i.index:f.indirect||(fi(i.index,l),s.array.set(i.index,c));else{let e=new be(i.index,1,!1);t.setIndex(e)}}n.setBoundingBox&&(t.boundingBox=f.getBoundingBox(new O)),n.onProgress&&n.onProgress(d.progress),r(f),e.onmessage=null}else n.onProgress&&n.onProgress(d.progress)};let u,d;o?(u=t.index?t.index.array:null,d=t.attributes.position.array):a?{index:u,position:d,indexStart:c,vertexStart:l}=rh(t,a):(u=t.index?pi(t.index):null,d=pi(t.attributes.position));let f=[d];u&&f.push(u),e.postMessage({index:u,position:d,normalized:t.attributes.position.normalized,options:{...n,range:null,onProgress:null,includedProgressCallback:!!n.onProgress,groups:t.groups.map(e=>({...e,start:e.start-c}))}},f.map(e=>e.buffer).filter(e=>typeof SharedArrayBuffer>`u`||!(e instanceof SharedArrayBuffer)))})}};function oh(e){let t=Number(e?.transmission);return!!(e?.isMeshPhysicalMaterial&&Number.isFinite(t)&&t>0)}function sh(e){return oh(e)&&e.userData?.archicad?.clearGlassOverride===!0}function ch(e){return!!(e&&Number(e.alphaTest)>0&&(e.map||e.alphaMap)&&!(Number(e.transmission)>0))}function lh(e){return oh(e)?(e.opacity=1,e.transparent=!1,e.depthWrite=!0,e.needsUpdate=!0,!0):!1}function uh(e,t){return!oh(e)||!t?!1:(t.transmission=0,t.transparent=!0,t.opacity=.5,t.depthWrite=!1,t.needsUpdate=!0,!0)}function dh(e,t=30,n=85){let r=Math.max(1,n-t);return .86+.12*Math.min(1,Math.max(0,(Number(e)-t)/r))}function fh(e){if(!e?.isMesh)return!1;let t=Array.isArray(e.material)?e.material:[e.material];return t.length>0&&t.every(sh)}function ph(e){let t=0;return e?.traverse(e=>{fh(e)&&t++}),t}function mh(e,t,n){if(!t)return n();let r=[];try{return e?.traverse(e=>{fh(e)&&(r.push([e,Object.getOwnPropertyDescriptor(e,`visibleToShadowRays`)]),e.visibleToShadowRays=!1)}),n()}finally{for(let[e,t]of r)t?Object.defineProperty(e,"visibleToShadowRays",t):delete e.visibleToShadowRays}}function hh(e){e&&(e.autoUpdate=!1,e.needsUpdate=!0)}var gh=.9,_h=new b({color:16777215,roughness:.88,metalness:0,side:2});_h.color.multiplyScalar(gh);var vh=new s({color:1118481,wireframe:!0,side:2}),yh=new ve({color:1118481}),bh=new s({color:16726832,side:2,depthWrite:!0,depthTest:!0,toneMapped:!1}),xh=new ve({color:60159,depthTest:!1,depthWrite:!1,toneMapped:!1}),Sh=new ve({color:16726832,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ch=new _({color:2152811,size:6,sizeAttenuation:!1,depthTest:!1}),wh=new _({color:16722731,size:6,sizeAttenuation:!1,depthTest:!1}),Th=new _({color:16711892,size:6,sizeAttenuation:!1,depthTest:!1}),Eh=new WeakMap,Dh=new Set;function Oh(e){if(!e?.clone)return _h;let t=Eh.get(e);if(t)return t.color?.set(16777215).multiplyScalar(gh),t;let n=e.clone();return n.color?.set(16777215).multiplyScalar(gh),n.emissive?.set(0),`roughness`in n&&(n.roughness=.88),`metalness`in n&&(n.metalness=0),ch(e)||(n.map=null),n.emissiveMap=null,uh(e,n),n.needsUpdate=!0,Eh.set(e,n),Dh.add(n),n}function kh(e){return Dh.has(e)}function Ah(){Dh.forEach(e=>e.dispose()),Dh.clear()}function jh(e){return Array.isArray(e)?e.map(Oh):Oh(e)}function Mh(e,t){gh=e,_h.color.set(16777215).multiplyScalar(e),t?.traverse(t=>{if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let t of n)t?.color?.set(16777215).multiplyScalar(e)})}var Nh=new class extends ut{setupDiffuseColor(e){super.setupDiffuseColor(e),Tt.rgb.assign(bt(1))}setupOutput(e,t){let n=mn(t.rgb,bt(.2126,.7152,.0722)),r=Vt(.1,n);return super.setupOutput(e,dn(bt(r).mul(8),t.a))}}({color:16777215,side:2,toneMapped:!1}),Ph=new s({color:16777215,transparent:!0,opacity:.18,side:2,depthWrite:!1,toneMapped:!1}),Fh=new Map,Ih=new Set;function Lh(e){if(Fh.has(e))return Fh.get(e);let t=Nh.clone();return t.map=e.map??null,t.alphaMap=e.alphaMap??null,t.alphaTest=Number(e.alphaTest)>0?Number(e.alphaTest):.5,t.opacity=e.opacity??1,t.needsUpdate=!0,Fh.set(e,t),Ih.add(t),t}function Rh(e){return Ih.has(e)}function zh(){for(let e of Ih)e.dispose();Fh.clear(),Ih.clear()}function Bh(e){return e?Number.isFinite(Number(e.opacity))&&Number(e.opacity)<.999||Number.isFinite(Number(e.transmission))&&Number(e.transmission)>0:!1}function Vh(e){let t=Array.isArray(e)?e:[e];return t.length>0&&t.every(Bh)}function Hh(e){return(Array.isArray(e)?e:[e]).some(ch)}function Uh(e){return Array.isArray(e)?e.map(Uh):ch(e)?Lh(e):Bh(e)?Ph:Nh}function Wh(e,t,n=null){if(Bh(e)){if(lh(e)){Number.isFinite(n)&&(e.transmission=n);return}e.transparent=!0,e.opacity=t,e.depthWrite=!1,`roughness`in e&&(e.roughness=.16),`metalness`in e&&(e.metalness=.02),e.needsUpdate=!0}}var Gh=.65;function Kh(){hh(hn.shadow)}Kh();function qh(){L.ground&&R.remove(L.ground);let e=new ne(L.maxModelSize*10,L.maxModelSize*10),t=new w({color:0,opacity:Gh});L.ground=new D(e,t),L.ground.rotation.x=-Math.PI/2,L.ground.position.set(L.modelCenter.x,.001,L.modelCenter.z),L.ground.receiveShadow=!0,R.add(L.ground)}Vn.addEventListener(`input`,Yh),Hn.addEventListener(`input`,Yh);function Jh(){let e=Te.degToRad(Number(Vn.value)),t=Te.degToRad(Number(Hn.value)),n=Math.cos(t);return new o(Math.cos(e)*n,Math.sin(t),Math.sin(e)*n)}function Yh(){if(!L.model)return;let e=Jh(),t=L.maxModelSize*3;hn.position.copy(L.modelCenter).addScaledVector(e,t),hn.target.position.copy(L.modelCenter),hn.target.updateMatrixWorld(),hn.updateMatrixWorld();let n=L.maxModelSize*.9;hn.shadow.camera.left=-n,hn.shadow.camera.right=n,hn.shadow.camera.top=n,hn.shadow.camera.bottom=-n,hn.shadow.camera.near=L.maxModelSize*.01,hn.shadow.camera.far=L.maxModelSize*8,hn.shadow.camera.updateProjectionMatrix(),Kh(),it(e)}function Xh(e){L.exportedSun=e??null,L.hasImportedSun=!1;let t=pn(e);if(!t||!L.model)return!1;let n=new o(...t).transformDirection(L.model.matrixWorld);if(![n.x,n.y,n.z].every(Number.isFinite)||n.y<=0)return!1;let{azimuth:r,height:i}=ot(n.toArray());return Vn.value=String(r),Hn.min=String(Math.min(5,Math.floor(i))),Hn.max=String(Math.max(85,Math.ceil(i))),Hn.value=String(i),L.hasImportedSun=!0,Yh(),!0}Un.addEventListener(`change`,()=>{wt.setEnabled(Un.checked),L.ground&&(L.ground.visible=Un.checked),Un.checked&&Kh(),Nh.needsUpdate=!0});var Zh=document.querySelector(`#startMessage`),Qh=document.querySelector(`#startMessageText`),$h=Qh.textContent;function eg(){Qh.textContent=$h,Zh.classList.remove(`error`)}function tg(e){Qh.textContent=e,Zh.classList.add(`error`),xn.classList.remove(`hidden`)}function ng(){Qh.textContent=`OPENING MODEL…`,Zh.classList.remove(`error`),xn.classList.remove(`hidden`)}function rg(e){nr&&(nr.textContent=e,nr.style.opacity=`1`,clearTimeout(rg.timeout),rg.timeout=setTimeout(()=>{nr.style.opacity=`.38`},5e3))}function ig(e){let t=document.createElement(`div`);return t.textContent=e,t.innerHTML}var ag=null,og=getComputedStyle(document.documentElement).getPropertyValue(`--bg`).trim()||`#efefed`,sg=new de(og),cg=document.querySelector(`#architecturalGlassButton`),lg=new URLSearchParams(location.search).get(`rendererDebug`)===`1`,ug=document.documentElement.classList.contains(`safari-contrast-fallback`),dg=ug&&navigator.maxTouchPoints===0,fg=`drop-view-path-tracer-kernel`,pg=5e5,mg=75e4,hg=ug?`megakernel`:`wavefront`;if(lg)try{let e=localStorage.getItem(fg);(e===`wavefront`||e===`megakernel`)&&(hg=e)}catch{}var gg=!1,_g=0,$=null,vg=null,yg=null,bg=null,xg=null,Sg=1,Cg=null,wg=!1,Tg=!1,Eg=!1,Dg=0,Og=0,kg=!1,Ag=null,jg=0,Mg=new Map,Ng=()=>[...document.querySelectorAll(`[data-navigation-mode], [data-view]`),Pn,Fn,In,Wn,Sn].filter(Boolean);function Pg(){Dg=0,Og=0,++_g}function Fg(e){return mh(L.model,lg&&gg,e)}function Ig(){Fg(()=>{$.updateTransforms(),$.updateMaterials()})}function Lg(){if(!cg)return;cg.hidden=!lg||!L.pathTracerActive;let e=ph(L.model);cg.disabled=!$||wg||!e,cg.textContent=`ARCH GLASS · ${gg?`ON`:`OFF`}`,cg.classList.toggle(`active`,gg),cg.setAttribute(`aria-pressed`,String(gg)),cg.title=e?`Experimental: bypass clear window glass for direct-light shadow rays; optical light loss is ignored`:`No exporter-selected clear-glass meshes in this model`}function Rg(){Jn.textContent=L.pathTracerActive?Tg?`RESUME`:`PAUSE`:`PATH TRACER`,Jn.classList.toggle(`active`,L.pathTracerActive),Jn.setAttribute(`aria-pressed`,String(L.pathTracerActive)),Lg()}function zg(e){e&&L.navigationMode===`fly`&&document.querySelector(`[data-navigation-mode="orbit"]`)?.click(),L.pathTracerActive=e,L.controls.enabled=!e&&L.navigationMode!==`fly`;for(let t of Ng())e?(Mg.set(t,t.disabled),t.disabled=!0):t.disabled=Mg.get(t)??!1;e||Mg.clear()}async function Bg(e){let t=Ze();if(vg&&ag===t.url)return vg;let{texture:n,sunDirection:r}=await Me(t);return e===jg?(yg=r,vg?.dispose(),vg=n,ag=t.url,n):(n.dispose(),null)}function Vg(){yg&&(R.environmentRotation.setFromQuaternion(new g().setFromUnitVectors(yg,Jh())),wg||$?.updateEnvironment())}function Hg(){let e=Ot();R.environment=e??xg,R.environmentIntensity=e?.2:Sg,e?it(Jh()):Cg?R.environmentRotation.copy(Cg):R.environmentRotation.set(0,0,0),xg=null,Cg=null,bg&&=(R.background=bg,null),Nt.visible=!0,hn.visible=!0,L.ground&&Ag&&(L.ground.material.dispose(),L.ground.material=Ag,Ag=null)}async function Ug(){if(L.pathTracerActive||!L.model||L.sectionEnabled)return;L.currentMode!==`original`&&document.querySelector(`[data-mode="original"]`)?.click(),wg=!0,Tg=!1;let e=++jg;zg(!0),Jn.setAttribute(`aria-busy`,`true`),Rg(),rg(`PATH TRACER · loading HDRI…`),xg=R.environment,Sg=R.environmentIntensity,Cg=R.environmentRotation.clone();try{let t=await Bg(e);if(e!==jg||!L.model)return;R.environment=t,R.environmentIntensity=1,Vg(),Nt.visible=!1,hn.visible=!1,bg=R.background.clone(),R.background=sg,L.ground&&(Ag=L.ground.material,L.ground.material=new b({color:sg,roughness:.94,metalness:0,side:2}));let n=$=new eh(un);hg===`megakernel`&&n.useMegakernel(!0),dg&&(n.frameBudget=hg===`megakernel`?pg:mg),n.setBVHWorker(ah),n.adaptiveFrameBudget=!1,n.maxBounces=6,n.maxTransparentBounces=10,n.filterGlossyFactor=.35,n.multipleImportanceSampling=!0,n.renderDelay=90,n.minSamples=1,n.renderScale=1,await Gg(n,e)}catch(t){Wg(t,e)}}function Wg(e,t){t===jg&&(console.error(`WebGPU path tracer failed`,e),Kg({restoreStatus:!1}),rg(`PATH TRACER COULD NOT PREPARE SCENE: ${e.message}`))}async function Gg(e,t){wg=!0,Eg=!1,Pg(),Jn.setAttribute(`aria-busy`,`true`),Lg(),rg(`PATH TRACER · preparing scene…`),await e.setScene(R,L.camera),t===jg&&(lg&&gg&&Fg(()=>e.updateTransforms()),wg=!1,Jn.removeAttribute(`aria-busy`),Lg(),rg(`PATH TRACER · refining image…`))}Jn?.addEventListener(`click`,()=>{L.pathTracerActive?$&&!wg&&(Tg=!Tg,$.pause=Tg,Rg(),rg(Tg?`PATH TRACER · paused at ${Math.floor(Dg)} samples`:`PATH TRACER · refining image…`)):Ug()});function Kg({restoreStatus:e=!0}={}){(L.pathTracerActive||$)&&(++jg,$?._sceneAbortController.abort(),$?.dispose(),$=null,wg=!1,Tg=!1,Pg(),Jn.removeAttribute(`aria-busy`),Hg(),zg(!1),Rg(),Yg(),e&&rg(`WebGPU preview`))}function qg(){$&&(Eg=!0,Tg=!1,$.pause=!1,Rg())}function Jg(){$&&!wg&&($.updateLights(),Tg=!1,$.pause=!1,Rg())}function Yg(){Jn&&(Jn.disabled=!L.model||L.sectionEnabled||!navigator.gpu,Jn.title=L.sectionEnabled?`Turn off SECTION before using PATH TRACER`:`Progressive WebGPU path tracing`)}async function Xg(){throw Error(`Render Station requires WebGL`)}function Zg(){wg||$?.updateCamera()}function Qg(){return L.pathTracerActive?{preparing:wg,compiling:$?.compiling??!1,paused:Tg,samples:Dg}:null}function $g(){if(!L.pathTracerActive)return!1;if(!$||wg)return!0;if(Eg){let e=jg;return Gg($,e).catch(t=>Wg(t,e)),!0}Tg||$.renderSample();let e=performance.now();if(!kg&&e-Og>1200){Og=e,kg=!0;let t=$,n=_g;t.getSampleCountsAsync().then(e=>{$===t&&n===_g&&(Dg=e.avg)}).catch(e=>console.warn(`Sample count unavailable`,e)).finally(()=>{kg=!1})}return!0}Vn?.addEventListener(`input`,()=>{$&&Vg()}),Hn?.addEventListener(`input`,()=>{$&&Vg()}),Gn?.addEventListener(`input`,()=>{$&&queueMicrotask(()=>{$&&!wg&&(Ig(),Pg())})}),cg?.addEventListener(`click`,()=>{if(!lg||!$||wg||!ph(L.model))return;let e=gg;gg=!e;try{Ig(),Pg(),Tg=!1,$.pause=!1,Rg(),rg(`PATH TRACER · refining image…`)}catch(t){gg=e,Kg({restoreStatus:!1}),rg(`ARCH GLASS COULD NOT UPDATE: ${t.message}`)}});var e_=document.querySelector(`#pathTracerKernelPicker`);if(lg&&e_){let e=[...e_.querySelectorAll(`[data-path-tracer-kernel]`)],t=()=>e.forEach(e=>{let t=e.dataset.pathTracerKernel===hg;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))});e_.hidden=!1,document.querySelector(`#aboutMenu`)?.classList.add(`has-renderer-picker`),t();for(let n of e)n.addEventListener(`click`,()=>{let e=n.dataset.pathTracerKernel;if(e!==hg){hg=e,t();try{localStorage.setItem(fg,hg)}catch{}L.pathTracerActive&&(Kg({restoreStatus:!1}),Ug())}})}Yg(),Rg();function t_(e,t){e&&e.traverse(e=>{e.isMesh&&t(e)})}function n_(){L.edgeGroup&&R.remove(L.edgeGroup),L.edgeGroup=new d,L.model.updateMatrixWorld(!0),t_(L.model,e=>{let t=new y(e.geometry,25),n=new Se(t,yh);n.renderOrder=11e3,n.matrixAutoUpdate=!1,n.matrix.copy(e.matrixWorld);let r=e;for(;r.parent&&r.parent!==L.model;)r=r.parent;n.userData.modelGroup=r,L.edgeGroup.add(n)}),R.add(L.edgeGroup),L.edgeGroup.visible=!1}function r_(){L.edgeGroup?.children.forEach(e=>{e.visible=e.userData.modelGroup?.visible!==!1})}function i_(e){let t=0;for(let n=e.length-1,r=0;r<e.length;n=r++){let i=e[n],a=e[r];t+=i.x*a.y-a.x*i.y}return t*.5}function a_(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.y>e.y!=o.y>e.y&&e.x<(o.x-a.x)*(e.y-a.y)/(o.y-a.y)+a.x&&(n=!n)}return n}function o_(e){return typeof e.clone==`function`?e.clone():{x:e.x,y:e.y}}function s_(e,t){return`${Math.min(e,t)}:${Math.max(e,t)}`}function c_(e,t){return`${e}>${t}`}function l_({points:e,pointComponentIds:t,edges:n,tolerance:r,includeDiagnostics:i=!1}){let a=Array.from({length:e.length},()=>new Set);for(let[e,t]of n.values())a[e].add(t),a[t].add(e);let o=[],s=0,c=0,l=0;if(i){o=a.map(e=>e.size),s=o.filter(e=>e===1).length,c=o.filter(e=>e>2).length;let e=new Set;for(let t=0;t<a.length;t++)if(o[t]!==2)for(let n of a[t]){let r=s_(t,n);if(e.has(r))continue;l++;let i=t,s=n;for(e.add(r);o[s]===2;){let t=[...a[s]].find(e=>e!==i);if(t===void 0)break;let n=s_(s,t);if(e.has(n))break;e.add(n),i=s,s=t}}}let u=a.map((t,n)=>{let r=e[n];return[...t].sort((t,n)=>{let i=e[t],a=e[n];return Math.atan2(i.y-r.y,i.x-r.x)-Math.atan2(a.y-r.y,a.x-r.x)})}),d=new Set,f=[];for(let[i,a]of n.values())for(let[o,s]of[[i,a],[a,i]]){let i=c_(o,s);if(d.has(i))continue;let a=[],c=o,l=s,p=!1,m=n.size*2+10;for(let e=0;e<m;e++){d.add(c_(c,l)),a.push(c);let e=u[l];if(!e||e.length===0)break;let t=e.indexOf(c);if(t<0)break;let n=e[(t-1+e.length)%e.length];if(c=l,l=n,c===o&&l===s){p=!0;break}}if(!p)continue;let h=a.map(t=>o_(e[t]));if(h.length<3)continue;let g=[];for(let e=0;e<h.length;e++){let t=h[(e-1+h.length)%h.length],n=h[e],i=h[(e+1)%h.length],a=n.x-t.x,o=n.y-t.y,s=i.x-n.x,c=a*(i.y-n.y)-o*s;Math.abs(c)>r*r&&g.push(n)}g.length<3||i_(g)>r*r*4&&f.push({points:g,componentId:t[a[0]]})}return{loops:f,neighbours:a,degrees:o,degree1Count:s,branchCount:c,openChainCount:l}}function u_(e){return{x:e.x,y:e.y,z:e.z}}function d_(e,t,n){return{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n}}function f_(e,t){let n=e.x-t.x,r=e.y-t.y,i=e.z-t.z;return n*n+r*r+i*i}function p_(e,t,n,r,i){let a=[],o=[e,t,n];for(let e=0;e<3;e++){let t=o[e],n=o[(e+1)%3],s=r.distanceToPoint(t),c=r.distanceToPoint(n),l=Math.abs(s)<=i,u=Math.abs(c)<=i;if(l&&u)continue;let d=null;l?d=u_(t):u?d=u_(n):s*c<0&&(d=d_(t,n,s/(s-c))),d&&(a.some(e=>f_(e,d)<=i*i)||a.push(d))}if(a.length<2)return null;let s=0,c=1,l=-1;for(let e=0;e<a.length;e++)for(let t=e+1;t<a.length;t++){let n=f_(a[e],a[t]);n>l&&(l=n,s=e,c=t)}return[a[s],a[c]]}function m_({model:e,sectionPlane:t,triangleComponents:n,planeOrigin:r,axisU:i,axisV:a,tolerance:s,collectGraph:c=!0,includeDiagnostics:l=!1}){let u=new Map,d=[],f=[],p=new Map,m=[],h=new Set,g=new Set;function _(e,t,n){return`${n}|${Math.round(e/s)},${Math.round(t/s)}`}function v(e,t){let n=e.clone().sub(r),o=n.dot(i),c=n.dot(a),l=_(o,c,t);if(u.has(l))return u.get(l);let p=d.length;return d.push(new E(Math.round(o/s)*s,Math.round(c/s)*s)),f.push(t),u.set(l,p),p}function y(e,t,n,r){if(m.push(e.x,e.y,e.z,t.x,t.y,t.z),l&&(h.add(n),g.add(r)),!c)return;let i=v(e,r),a=v(t,r);if(i===a)return;let o=Math.min(i,a),s=Math.max(i,a),u=`${o}:${s}`;p.has(u)||p.set(u,[o,s])}let b=new o,x=new o,S=new o,C=new o,w=new o;return t_(e,r=>{if(!Bt(r,e)||!r.geometry?.attributes?.position)return;let i=r.geometry;i.boundingBox||i.computeBoundingBox();let a=r.matrixWorld.clone().invert(),o=t.clone().applyMatrix4(a);if(i.boundingBox&&!o.intersectsBox(i.boundingBox))return;let c=i.attributes.position,l=i.index,u=s/Math.max(r.matrixWorld.getMaxScaleOnAxis(),1e-9),d=Math.floor(l?l.count/3:c.count/3),f=n.get(r);for(let e=0;e<d;e++){let t=l?l.getX(e*3):e*3,n=l?l.getX(e*3+1):e*3+1,i=l?l.getX(e*3+2):e*3+2;b.fromBufferAttribute(c,t),x.fromBufferAttribute(c,n),S.fromBufferAttribute(c,i);let a=p_(b,x,S,o,u);a&&(C.set(a[0].x,a[0].y,a[0].z).applyMatrix4(r.matrixWorld),w.set(a[1].x,a[1].y,a[1].z).applyMatrix4(r.matrixWorld),C.distanceToSquared(w)>s*s&&y(C,w,r,f?.[e]??-1))}}),{points:d,pointComponentIds:f,edges:p,rawSegmentPositions:m,intersectedMeshes:h,intersectedComponents:g}}function h_(e,t){let n=e.map(e=>({loop:e.points,componentId:e.componentId,sample:t(e.points),area:Math.abs(i_(e.points)),depth:0,parent:-1}));for(let e=0;e<n.length;e++){let t=0,r=-1,i=1/0;for(let a=0;a<n.length;a++)e!==a&&n[a].componentId===n[e].componentId&&(n[a].area<=n[e].area||a_(n[e].sample,n[a].loop)&&(t++,n[a].area<i&&(r=a,i=n[a].area)));n[e].depth=t,n[e].parent=r}return n}function g_(t){let n=e.triangulateShape(t,[]);if(n.length){let e=n[0];return new E((t[e[0]].x+t[e[1]].x+t[e[2]].x)/3,(t[e[0]].y+t[e[1]].y+t[e[2]].y)/3)}return t[0].clone()}function __({loops:t,planeOrigin:n,axisU:r,axisV:i}){let a=h_(t,g_),o=[];function s(e){return n.clone().addScaledVector(r,e.x).addScaledVector(i,e.y)}for(let t=0;t<a.length;t++){let n=a[t];if(n.depth%2!=0)continue;let r=n.loop.map(e=>e.clone());e.isClockWise(r)||r.reverse();let i=[];for(let r=0;r<a.length;r++){let o=a[r];if(o.componentId!==n.componentId||o.depth!==n.depth+1||o.parent!==t)continue;let s=o.loop.map(e=>e.clone());e.isClockWise(s)&&s.reverse(),i.push(s)}let c=e.triangulateShape(r,i),l=r.concat(...i);for(let e of c)for(let t of e){let e=s(l[t]);o.push(e.x,e.y,e.z)}}return o}function v_(e){e?.traverse(e=>e.geometry?.dispose())}function y_({fillEnabled:e,fillPositions:t,rawSegmentPositions:n,debugEnabled:r,points:i,degrees:a,planeOrigin:o,axisU:s,axisV:c}){let l=new d;if(e&&t.length){let e=new k;e.setAttribute(`position`,new v(t,3));let n=new D(e,bh);n.renderOrder=10500,n.raycast=()=>{},l.add(n)}if(!e&&n.length){let e=new k;e.setAttribute(`position`,new v(n,3));let t=new Se(e,Sh);t.renderOrder=10505,t.raycast=()=>{},l.add(t)}if(!r)return l;let f=new k;f.setAttribute(`position`,new v(n,3));let p=new Se(f,xh);p.renderOrder=10510,p.raycast=()=>{},l.add(p);let m=[[],[],[]];i.forEach((e,t)=>{let n=a[t]===1?1:a[t]>2?2:0,r=o.clone().addScaledVector(s,e.x).addScaledVector(c,e.y);m[n].push(r.x,r.y,r.z)});let h=[Ch,wh,Th];return m.forEach((e,t)=>{if(!e.length)return;let n=new k;n.setAttribute(`position`,new v(e,3));let r=new u(n,h[t]);r.renderOrder=10520,r.raycast=()=>{},l.add(r)}),l}function b_(){if(L.sectionTriangleComponents=new WeakMap,L.sectionTopologyComponentCount=0,L.sectionTopologyReady=!1,!L.model)return;L.model.updateMatrixWorld(!0);let e=Math.max(L.maxModelSize*1e-5,1e-6),t=[],n=0;t_(L.model,e=>{if(!e.geometry?.attributes?.position)return;let r=e.geometry,i=r.attributes.position,a=r.index?Math.floor(r.index.count/3):Math.floor(i.count/3),o=new Int32Array(a);L.sectionTriangleComponents.set(e,o),t.push({mesh:e,geometry:r,start:n,triangleCount:a,components:o}),n+=a});let r=new Int32Array(n),i=new Uint8Array(n);for(let e=0;e<n;e++)r[e]=e;function a(e){let t=e;for(;r[t]!==t;)t=r[t];for(;r[e]!==e;){let n=r[e];r[e]=t,e=n}return t}function s(e,t){let n=a(e),o=a(t);if(n!==o){if(i[n]<i[o]){let e=n;n=o,o=e}r[o]=n,i[n]===i[o]&&i[n]++}}let c=new Map,l=new Map,u=new Map,d=0,f=new o;function p(t,n,r){f.fromBufferAttribute(t,n).applyMatrix4(r);let i=Math.round(f.x/e)+`,`+Math.round(f.y/e)+`,`+Math.round(f.z/e);if(c.has(i))return c.get(i);let a=d++;return c.set(i,a),a}function m(e,t,n){if(e===t)return;let r=Math.min(e,t),i=Math.max(e,t),a=r+`:`+i;l.has(a)?s(n,l.get(a)):l.set(a,n)}function h(e,t,n){let r=e.uuid+`:`+t;u.has(r)?s(n,u.get(r)):u.set(r,n)}for(let e of t){let t=e.geometry,n=t.attributes.position,r=t.index;for(let t=0;t<e.triangleCount;t++){let i=r?r.getX(t*3):t*3,a=r?r.getX(t*3+1):t*3+1,o=r?r.getX(t*3+2):t*3+2,s=p(n,i,e.mesh.matrixWorld),c=p(n,a,e.mesh.matrixWorld),l=p(n,o,e.mesh.matrixWorld),u=e.start+t;m(s,c,u),m(c,l,u),m(l,s,u),h(e.mesh,s,u),h(e.mesh,c,u),h(e.mesh,l,u)}}let g=new Map;for(let e of t)for(let t=0;t<e.triangleCount;t++){let n=a(e.start+t);g.has(n)||g.set(n,L.sectionTopologyComponentCount++),e.components[t]=g.get(n)}L.sectionTopologyReady=!0}function x_(){L.sectionCapFrame===null&&(L.sectionCapFrame=requestAnimationFrame(()=>{L.sectionCapFrame=null,C_()}))}function S_(){tr.textContent=``,L.sectionCapGroup&&(R.remove(L.sectionCapGroup),v_(L.sectionCapGroup),L.sectionCapGroup=null)}function C_(){if(S_(),!L.sectionEnabled||!L.model||!L.modelBounds)return;L.model.updateMatrixWorld(!0);let e=Math.max(L.maxModelSize*1e-5,1e-6),t=L.sectionPlane.coplanarPoint(new o),n=L.sectionPlane.normal.clone().normalize(),r=Math.abs(n.y)<.9?new o(0,1,0):new o(1,0,0),i=new o().crossVectors(r,n).normalize(),a=new o().crossVectors(n,i).normalize(),s=Qn.checked,c=$n.checked||s;c&&!L.sectionTopologyReady&&b_();let{points:l,pointComponentIds:u,edges:d,rawSegmentPositions:f,intersectedMeshes:p,intersectedComponents:m}=m_({model:L.model,sectionPlane:L.sectionPlane,triangleComponents:L.sectionTriangleComponents,planeOrigin:t,axisU:i,axisV:a,tolerance:e,collectGraph:c,includeDiagnostics:s}),h=[],g=[],_=0,v=0,y=0;c&&({loops:h,degrees:g,degree1Count:_,branchCount:v,openChainCount:y}=l_({points:l,pointComponentIds:u,edges:d,tolerance:e,includeDiagnostics:s}));let b=$n.checked?__({loops:h,planeOrigin:t,axisU:i,axisV:a}):[];L.sectionCapGroup=y_({fillEnabled:$n.checked,fillPositions:b,rawSegmentPositions:f,debugEnabled:s,points:l,degrees:g,planeOrigin:t,axisU:i,axisV:a}),s&&(tr.textContent=[`intersected meshes  ${p.size}`,`surface components  ${L.sectionTopologyComponentCount}`,`cut components      ${m.size}`,`raw segments        ${f.length/6}`,`graph edges         ${d.size}`,`graph nodes         ${l.length}`,`closed loops        ${h.length}`,`cap triangles       ${b.length/9}`,`open chains         ${y}`,`degree-1 nodes      ${_}`,`degree >2 nodes     ${v}`].join(`
`)),R.add(L.sectionCapGroup)}var w_=[];function T_(){r_(),L.sectionEnabled&&x_(),Kh(),qg()}function E_(e,t,n){Yt(e,t),n&&(n.checked=t)}function D_(e){w_.forEach(t=>E_(t,e,t.checkbox)),T_()}function O_(){Tn.replaceChildren(),w_.forEach(e=>{let t=document.createElement(`label`);t.className=`group-filter-item`;let n=document.createElement(`input`);n.type=`checkbox`,n.checked=e.visible,n.setAttribute(`aria-label`,e.displayLabel),n.addEventListener(`change`,()=>{E_(e,n.checked,n),T_()});let r=document.createElement(`span`);r.textContent=e.displayLabel,r.title=e.displayLabel,e.checkbox=n,t.append(n,r),Tn.appendChild(t)})}function k_(e){w_=nn(e),O_(),wn.hidden=w_.length===0}function A_(){w_=[],Tn.replaceChildren(),Cn.hidden=!0,wn.hidden=!0,wn.setAttribute(`aria-expanded`,`false`)}function j_(){w_.forEach(e=>Yt(e,e.visible)),r_(),Kh()}function M_(){return w_.map(e=>({sessionKey:e.sessionKey,visible:e.visible}))}function N_(e){let t=St(w_,e);return w_.forEach(e=>{e.checkbox&&(e.checkbox.checked=e.visible)}),t&&T_(),t}En.addEventListener(`click`,()=>D_(!0)),Dn.addEventListener(`click`,()=>D_(!1));var P_=new nt;P_.clipShadows=!0,R.add(P_),Bn.addEventListener(`click`,()=>{Kg(),L.sectionEnabled=!L.sectionEnabled,Bn.classList.toggle(`active`,L.sectionEnabled),Bn.setAttribute(`aria-pressed`,String(L.sectionEnabled)),L.sectionEnabled?F_():I_(),Yg()}),document.querySelectorAll(`[data-axis]`).forEach(e=>{e.addEventListener(`click`,()=>{L.sectionAxis=e.dataset.axis,e.before(Zn),document.querySelectorAll(`[data-axis]`).forEach(t=>{t.classList.toggle(`active`,t===e),t.setAttribute(`aria-pressed`,String(t===e))}),F_()})}),Xn.addEventListener(`input`,F_),Zn.addEventListener(`click`,()=>{let e=Zn.getAttribute(`aria-pressed`)!==`true`;Zn.setAttribute(`aria-pressed`,String(e)),F_()}),Qn.addEventListener(`change`,()=>{x_()}),$n.addEventListener(`change`,()=>{x_()}),er.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sectionColor;bh.color.set(t),Sh.color.set(t),bh.needsUpdate=!0,Sh.needsUpdate=!0,er.forEach(t=>{t.classList.toggle(`active`,t===e),t.setAttribute(`aria-pressed`,String(t===e))}),x_()})});function F_(){if(!L.modelBounds)return;let e=Number(Xn.value)/1e3,t,n,r=new o;L.sectionAxis===`x`&&(t=L.modelBounds.min.x,n=L.modelBounds.max.x,r.set(-1,0,0)),L.sectionAxis===`y`&&(t=L.modelBounds.min.y,n=L.modelBounds.max.y,r.set(0,-1,0)),L.sectionAxis===`z`&&(t=L.modelBounds.min.z,n=L.modelBounds.max.z,r.set(0,0,-1)),Zn.getAttribute(`aria-pressed`)===`true`&&r.multiplyScalar(-1);let i=Te.lerp(t,n,e),a=new o;L.sectionAxis===`x`&&(a.x=i),L.sectionAxis===`y`&&(a.y=i),L.sectionAxis===`z`&&(a.z=i),L.sectionPlane.setFromNormalAndCoplanarPoint(r,a),I_()}function I_(){if(L.model){P_.enabled=L.sectionEnabled,P_.clippingPlanes=L.sectionEnabled?[L.sectionPlane]:[];for(let e of[L.model,L.edgeGroup])e&&(L.sectionEnabled&&e.parent!==P_?P_.attach(e):!L.sectionEnabled&&e.parent===P_&&R.attach(e));x_()}}var L_=null,R_=document.querySelector(`#blackBackButton`),z_=Ut,B_=12630964,V_=8947848,H_=.005,U_=.02,W_=null,G_=Ie.whiteSurface,K_=Ie.whiteGlassTransparency;function q_(){if(!W_||L.pathTracerActive)return;let e=W_;un.toneMappingExposure=e.exposure,un.domElement.style.filter=e.brightness===1&&e.contrast===1&&e.saturation===1?`none`:`brightness(${e.brightness}) contrast(${e.contrast}) saturate(${e.saturation})`,hn.intensity=e.sunStrength,wt.setStrength(e.shadowStrength),L.ground&&(L.ground.material.opacity=wt.groundOpacity(L.currentMode===`renaissance`?1:Gh)),Qt.set(15724525).multiplyScalar(e.backdrop),Y_();let t=L.currentMode===`white`||L.currentMode===`hidden`;Nt.intensity=L.currentMode===`renaissance`?0:t?e.skyFill:Ut,Nt.groundColor.set(t?B_:V_),t&&Nt.groundColor.multiplyScalar(e.groundBounce),e.whiteSurface!==G_&&(Mh(e.whiteSurface,t?L.model:null),G_=e.whiteSurface),t&&e.whiteGlassTransparency!==K_&&(J_(),K_=e.whiteGlassTransparency),Ph.opacity=1-e.bwGlassTransparency/100}function J_(e=null){let t=[`original`,`white`,`hidden`].includes(L.currentMode);if(!L.model||!t)return;e?.isTrusted&&[`white`,`hidden`].includes(L.currentMode)&&W_&&qe(`whiteGlassTransparency`,Number(Gn.value));let n=1-Number(Gn.value)/100,r=W_&&[`white`,`hidden`].includes(L.currentMode)?1-W_.whiteGlassTransparency/100:n,i=e?.type===`input`?dh(Gn.value,Number(Gn.min),Number(Gn.max)):null;L.originalMaterials.forEach(e=>{let t=Array.isArray(e)?e:[e],a=L.currentMode===`original`?[]:jh(e),o=Array.isArray(a)?a:[a];t.forEach(e=>{Bh(e)&&Wh(e,n,i)}),o.forEach(e=>{Bh(e)&&Wh(e,r,i)})}),W_&&[`white`,`hidden`].includes(L.currentMode)&&(K_=W_.whiteGlassTransparency)}Gn?.addEventListener(`input`,J_);function Y_(){let e=!!L.model&&L.currentMode===`renaissance`&&R_.getAttribute(`aria-pressed`)===`true`;e?R.background.set(0):R.background.copy(Qt),document.documentElement.classList.toggle(`black-back-active`,e)}R_.addEventListener(`click`,()=>{let e=R_.getAttribute(`aria-pressed`)!==`true`;R_.setAttribute(`aria-pressed`,String(e)),R_.classList.toggle(`active`,e),Y_()}),document.querySelectorAll(`[data-mode]`).forEach(e=>{e.addEventListener(`click`,()=>{X_(e.dataset.mode)})});function X_(e){Kg(),L.currentMode=e,R_.hidden=e!==`renaissance`,R_.disabled=!L.model,Y_();let t=e===`wireframe`,n=[`original`,`white`,`hidden`].includes(e);Gn&&(Gn.disabled=!n),t&&L_===null&&(L_=Un.checked,Un.checked=!1,Un.dispatchEvent(new Event(`change`))),!t&&L_!==null&&(Un.checked=L_,Un.dispatchEvent(new Event(`change`)),L_=null),[Vn,Hn,Un].forEach(e=>{e.disabled=t}),Yn?.classList.toggle(`disabled`,t),document.querySelectorAll(`[data-mode]`).forEach(t=>{t.classList.toggle(`active`,t.dataset.mode===e),t.setAttribute(`aria-pressed`,String(t.dataset.mode===e))}),L.model&&(L.edgeGroup.visible=!1,hn.shadow.normalBias=e===`white`||e===`hidden`?H_:U_,Nt.groundColor.set(e===`white`||e===`hidden`?B_:V_),e===`renaissance`?(Nt.intensity=0,L.ground&&(L.ground.material.opacity=1)):(Nt.intensity=e===`white`||e===`hidden`?z_:Ut,L.ground&&(L.ground.material.opacity=Gh)),t_(L.model,t=>{let n=L.originalMaterials.get(t.uuid);switch(e){case`original`:t.material=n,t.castShadow=!Vh(n),t.visible=!0;break;case`white`:t.material=jh(n),t.castShadow=!Vh(n),t.visible=!0;break;case`hidden`:t.material=jh(n),t.castShadow=!Vh(n),t.visible=!0,L.edgeGroup.visible=!0;break;case`wireframe`:t.material=vh,t.castShadow=!0,t.visible=!0;break;case`renaissance`:{let e=L.originalMaterials.get(t.uuid);t.material=Uh(e),t.castShadow=!Vh(e)||Hh(e),t.visible=!0;break}}}),J_(),j_(),I_(),q_())}W_=Ve(e=>{W_=e,q_()});function Z_(e,t){Array.isArray(t)?t.forEach(t=>Z_(e,t)):t&&e.add(t)}function Q_(e){let t=new Set([...e].filter(e=>e?.isTexture)),n=new Set;for(let e of t){let t=e.image;t&&typeof t.close==`function`&&n.add(t)}t.forEach(e=>e.dispose()),n.forEach(e=>e.close())}function $_({textures:e=[],materials:t=[],geometries:n=[]}={}){Q_(e);let r=new Set;t.forEach(e=>Z_(r,e)),r.forEach(e=>e.dispose()),new Set(n).forEach(e=>e?.dispose())}function ev(e,{materials:t=[],geometries:n=[],excludedMaterials:r=[],excludeMaterial:i=()=>!1}={}){let a=new Set,o=new Set,s=new Set,c=new Set(r),l=e=>c.has(e)||i(e);e?.traverse(e=>{e.geometry&&a.add(e.geometry),Z_(o,e.material)}),n.forEach(e=>{e&&a.add(e)}),t.forEach(e=>Z_(o,e));for(let e of o)if(!l(e))for(let t of Object.values(e))t?.isTexture&&s.add(t);Q_(s),o.forEach(e=>{l(e)||e.dispose()}),a.forEach(e=>e.dispose())}function tv(e){ev(e)}export{ir as $,Kh as A,_h as B,eg as C,Xh as D,ng as E,kh as F,Fn as G,ur as H,Ph as I,kn as J,Wn as K,Nh as L,Ah as M,yh as N,Yh as O,Rh as P,wn as Q,bh as R,ig as S,tg as T,lr as U,vh as V,dr as W,jn as X,ar as Y,Cn as Z,Qg as _,Hn as _t,X_ as a,Pn as at,Yg as b,Kn as bt,k_ as c,Zn as ct,N_ as d,Xn as dt,rr as et,S_ as f,Un as ft,Kg as g,Vn as gt,Xg as h,xn as ht,Q_ as i,Nn as it,zh as j,qh as k,A_ as l,Rn as lt,t_ as m,Mn as mt,ev as n,In as nt,I_ as o,or as ot,n_ as p,Sn as pt,An as q,$_ as r,Ln as rt,F_ as s,Bn as st,tv as t,On as tt,M_ as u,zn as ut,$g as v,Gn as vt,rg as w,Jg as x,Zg as y,qn as yt,Sh as z};