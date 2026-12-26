import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,N as f,O as p,Q as m,R as h,S as g,U as _,V as v,W as y,X as b,Y as x,Z as S,_ as C,a as w,b as T,c as ee,d as te,f as ne,g as re,h as ie,i as ae,it as oe,j as se,l as ce,m as le,n as ue,nt as de,o as fe,q as pe,r as me,rt as E,s as D,t as he,tt as O,u as ge,v as k,y as _e,z as ve}from"./shared-rIAXW9EO.js";const A=[{form:`shape-diamond`,label:`Diamond`},{form:`jelly-pill`,label:`Pink Pill`},{form:`jelly-clover`,label:`Orange Clover`},{form:`jelly-donut`,label:`Purple Donut`},{form:`jelly-triangle`,label:`Blue Triangle`},{form:`jelly-cube`,label:`Green Cube`},{form:`jelly-cloud`,label:`Coral Cloud`},{form:`pebble-peach`,label:`Peach Pebble`},{form:`pebble-pearl`,label:`Pearl Pebble`},{form:`pebble-bean`,label:`Mint Bean`},{form:`pebble-heart`,label:`Sunset Heart`},{form:`shape-square-pillow`,label:`Square Pillow`},{form:`shape-bud-pillow`,label:`Bud Pillow`},{form:`shape-chubby-asterisk`,label:`Chubby Asterisk`},{form:`shape-heart-balloon`,label:`Heart Balloon`},{form:`shape-bean-trio`,label:`Bean Trio`},{form:`shape-twig-cross`,label:`Twig Cross`},{form:`shape-daisy`,label:`Daisy`},{form:`shape-wavy-strip`,label:`Wavy Strip`},{form:`shape-chubby-heart`,label:`Chubby Heart`},{form:`shape-hourglass-cup`,label:`Hourglass Cup`},{form:`shape-wiggle-worm`,label:`Wiggle Worm`},{form:`shape-vase`,label:`Vase`},{form:`shape-clover-blob`,label:`Clover Blob`},{form:`shape-fluted-vase`,label:`Fluted Vase`},{form:`shape-plus-cross`,label:`Plus Cross`},{form:`shape-ring-stack`,label:`Ring Stack`},{form:`shape-scalloped-band`,label:`Scalloped Band`},{form:`shape-balloon-star`,label:`Balloon Star`},{form:`shape-balloon-flower`,label:`Balloon Flower`},{form:`shape-spoke-flower`,label:`Spoke Flower`},{form:`shape-cloud-donut`,label:`Cloud Donut`},{form:`shape-twisted-column`,label:`Twisted Column`},{form:`shape-tall-vase`,label:`Tall Vase`},{form:`shape-five-petal-blob`,label:`Five Petal Blob`},{form:`shape-scalloped-crown`,label:`Scalloped Crown`},{form:`shape-dumpling-bun`,label:`Dumpling Bun`},{form:`shape-letter-o-2`,label:`Letter O 2`},{form:`shape-chubby-star`,label:`Chubby Star`},{form:`shape-gem`,label:`Gem`},{form:`char-butterfly`,label:`Butterfly`},{form:`new-pocket-buddy`,label:`Pocket Buddy`},{form:`new-pompom-blob`,label:`Pompom Blob`},{form:`new-lips-dino`,label:`Lips Dino`},{form:`new-rubber-duck`,label:`Rubber Duck`},{form:`char-gnome`,label:`Gnome`},{form:`shape-pillow-letter-a`,label:`Pillow Letter A`},{form:`shape-pillow-letter-x`,label:`Pillow Letter X`},{form:`shape-pillow-letter-m-2`,label:`Pillow Letter M 2`},{form:`b2-vase-a`,label:`Vase A`},{form:`b2-vase-b`,label:`Vase B`},{form:`b2-cup`,label:`Cup`},{form:`b2-teapot-a`,label:`Teapot A`},{form:`b2-teapot-b`,label:`Teapot B`},{form:`b2-bust-david`,label:`David Bust`},{form:`b2-bust-veiled`,label:`Veiled Bust`},{form:`b2-bust-nefertiti`,label:`Nefertiti Bust`}],ye=A.map(e=>e.form),j=/* @__PURE__ */ new Set([`jelly-cube`,`jelly-triangle`,`pebble-heart`,`new-pompom-blob`,`shape-chubby-star`]);for(let e=A.length-1;e>=0;e--)j.has(A[e].form)&&A.splice(e,1);A.slice();let be={sizes:{},deleted:[]};try{let e=await fetch(new URL(`./toy-setup.json`,import.meta.url),{cache:`no-store`});if(e.ok){let t=await e.json();be={sizes:t.sizes||{},deleted:Array.isArray(t.deleted)?t.deleted:[]}}}catch{}const xe=new Set(be.deleted);if(A.some(e=>!xe.has(e.form)))for(let e=A.length-1;e>=0;e--)xe.has(A[e].form)&&A.splice(e,1);const Se=e=>+be.sizes[e]||1;function M(e,t,n,r=null){let i=e.createTexture();e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4);let a=null;return r&&(a=new Float32Array(t*n*4),a.set(r.subarray(0,Math.min(r.length,a.length)))),e.texImage2D(e.TEXTURE_2D,0,e.RGBA32F,t,n,0,e.RGBA,e.FLOAT,a),e.bindTexture(e.TEXTURE_2D,null),i}function Ce(e,t){let n=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,n);let r=t.map((t,n)=>(e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,t,0),e.COLOR_ATTACHMENT0+n));e.drawBuffers(r);let i=e.checkFramebufferStatus(e.FRAMEBUFFER);if(e.bindFramebuffer(e.FRAMEBUFFER,null),i!==e.FRAMEBUFFER_COMPLETE)throw Error(`Float render target not supported (`+i+`)`);return n}function we(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r),i=n.split(`
`).map((e,t)=>t+1+`: `+e).join(`
`);throw console.error(t+`
`+i),Error(`Shader compile failed: `+t)}return r}var Te=class{constructor(e,t,n){this.gl=e;let r=e.createProgram();if(e.attachShader(r,we(e,e.VERTEX_SHADER,t)),e.attachShader(r,we(e,e.FRAGMENT_SHADER,n)),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`Link failed: `+e.getProgramInfoLog(r));this.p=r,this.loc={},this.unit=0}l(e){return e in this.loc||(this.loc[e]=this.gl.getUniformLocation(this.p,e)),this.loc[e]}use(){return this.gl.useProgram(this.p),this.unit=0,this}i(e,t){return this.gl.uniform1i(this.l(e),t),this}f(e,t){return this.gl.uniform1f(this.l(e),t),this}v3(e,t){return this.gl.uniform3f(this.l(e),t[0],t[1],t[2]),this}v4(e,t){return this.gl.uniform4f(this.l(e),t[0],t[1],t[2],t[3]),this}m4(e,t){return this.gl.uniformMatrix4fv(this.l(e),!1,t),this}fv(e,t){return this.gl.uniform1fv(this.l(e),t),this}t(e,t){let n=this.gl,r=this.unit++;return n.activeTexture(n.TEXTURE0+r),n.bindTexture(n.TEXTURE_2D,t),n.uniform1i(this.l(e),r),this}};function Ee(e,t){let n=new m,r=e.properties.get(n);return r.__webglTexture=t,r.__webglInit=!0,n}var De=class{constructor(e,t){if(this.renderer=e,this.gl=e.getContext(),!this.gl.getExtension(`EXT_color_buffer_float`))throw Error(`This device cannot render to float textures.`);this.bodies=[],this.stepsPerSecond=240,this.rotationSteps=4,this.gravity=[0,-9,0],this.box=[3,3,3],this.top=null,this.timeScale=1,this.bounce=.9,this.rest=0,this.wallOff=[0,0,0,0],this.wallTilt=[0,0,0,0],this.eye=[0,0],this.maxSpeed=45,this.push=1,this.maxPush=.3,this.stick=.02,this.gridEvery=2,this.maxPerCell=32,this.gridMargin=.12,this.active=/* @__PURE__ */ new Float32Array(96),this.bodyData=/* @__PURE__ */ new Float32Array(1152),this.bSettle=/* @__PURE__ */ new Float32Array(96),this._st={t:0,prev:/* @__PURE__ */ new Map,slow:/* @__PURE__ */ new Map},this.bSoft=/* @__PURE__ */ new Float32Array(96),this.bDamp=/* @__PURE__ */ new Float32Array(96),this.bWeight=/* @__PURE__ */ new Float32Array(96),this.bGrip=/* @__PURE__ */ new Float32Array(96),this.bBounce=/* @__PURE__ */ new Float32Array(96),this.bScale=(/* @__PURE__ */ new Float32Array(96)).fill(1),this.bTop=/* @__PURE__ */ new Float32Array(96),this.acc=0,this.stepCount=0,this.maxSteps=4,this._lastDt=null,this.simTime=0,this.grabV=-1,this.grabTo=[0,0,0],this.grabR=1,this.grabK=.25,this.grabMax=.5}addBody(e,t){if(this.bodies.length>=96)throw Error(`Too many bodies (max 96)`);let n={id:this.bodies.length,tet:e,active:!1};return this.setFeel(n,t),this.bodies.push(n),n}setFeel(e,t){this.bSoft[e.id]=t.soft,this.bDamp[e.id]=t.damp,this.bWeight[e.id]=t.weight,this.bGrip[e.id]=t.grip,this.bBounce[e.id]=t.rebound||0,this.changed=!0}setScale(e,t){this.bScale[e.id]=t,this._cell(e.id)}_cell(e=-1){let t=0;for(let n=0;n<96;n++)(this.active[n]>.5||n===e)&&(t=Math.max(t,this.bScale[n]));this.gridCell=this.maxR*2*(t||1)+this.gridMargin,this.stepCount=0,this._range()}_range(){if(!this.size)return;let e=0,t=0;for(let n of this.bodies)n.active&&(e=Math.max(e,n.tetStart+n.tetCount),t=Math.max(t,n.vertexStart+n.vertexCount));let n=0;for(;n<this.surfList.length&&this.surfList[n]<e;)n++;let r=256;for(;r<n;)r*=2;this.act={hT:Math.max(1,Math.ceil(e/256)),hV:Math.max(1,Math.ceil(t/256)),surfN:n,N:r,hS:r/256}}bake(e=null){let t=this.gl,n=0,r=0,i=e?[...e.map(e=>this.bodies[e]),...this.bodies.filter((t,n)=>!e.includes(n))]:this.bodies;for(let e of i)e.vertexStart=n,e.tetStart=r,e.vertexCount=e.tet.tetVerts.length/3,e.tetCount=e.tet.tetIds.length/4,n+=e.vertexCount,r+=e.tetCount;this.V=n,this.T=r;let a=new Float32Array(n*4),o=new Float32Array(n*4),s=new Float32Array(r*4),c=new Float32Array(r*4),l=new Float32Array(r*4),u=new Uint32Array(n),d=new Float32Array(n);for(let e of this.bodies){let{tetVerts:t,tetIds:n}=e.tet;for(let n=0;n<e.vertexCount;n++){let r=e.vertexStart+n;a[r*4]=t[n*3],a[r*4+1]=t[n*3+1],a[r*4+2]=t[n*3+2],a[r*4+3]=e.id,d[r]=e.tet.clearance[n]}for(let t=0;t<e.tetCount;t++){let r=e.tetStart+t,i=[];for(let o=0;o<4;o++){let c=e.vertexStart+n[t*4+o];s[r*4+o]=c,u[c]++,i.push(new E(a[c*4],a[c*4+1],a[c*4+2]))}let o=i[1].clone().sub(i[0]),d=i[2].clone().sub(i[0]),f=i[3].clone().sub(i[0]);c[r*4]=Math.abs(o.cross(d).dot(f))/6,c[r*4+1]=e.id,c[r*4+2]=e.tet.radius[t],l[r*4+3]=1}}let f=[],p=0;for(let e=0;e<r;e++)c[e*4+2]>0&&(f.push(e),p=Math.max(p,c[e*4+2]));this.surfN=f.length,this.surfList=f;let m=new Float32Array(f.length*4);f.forEach((e,t)=>{m[t*4]=e}),this.maxR=p,this._cell();let h=new Float32Array(r*4*4),g=new Uint32Array(n),_=new Uint32Array(n),v=0;for(let e=0;e<n;e++)g[e]=v,o[e*4]=v,o[e*4+1]=u[e],o[e*4+2]=d[e],v+=u[e];for(let e=0;e<r;e++)for(let t=0;t<4;t++){let n=s[e*4+t];h[(g[n]+_[n]++)*4]=e*4+t}let y=Math.ceil(r/256),b=Math.ceil(n/256),x=Math.ceil(r*4/256),S=256;for(;S<f.length;)S*=2;this.N=S;let C=S/256;this.size={hT:y,hV:b,hS:C},this.tex={vInit:M(t,256,b,a),vInfl:M(t,256,b,o),infl:M(t,256,x,h),tetVerts:M(t,256,y,s),tetS2:M(t,256,y,c),surf:M(t,256,Math.ceil(f.length/256),m),grid:M(t,512,512),bodies:M(t,96,3)};let w=e=>[e(),e()];this.ref=w(()=>[0,1,2,3].map(()=>M(t,256,y))),this.qc=w(()=>[M(t,256,y,l),M(t,256,y)]),this.vert=w(()=>[M(t,256,b),M(t,256,b),M(t,256,b)]),this.sort=w(()=>[M(t,256,C)]),this.fbo={ref:this.ref.map(e=>Ce(t,e)),qc:this.qc.map(e=>Ce(t,e)),vert:this.vert.map(e=>Ce(t,e)),sort:this.sort.map(e=>Ce(t,e)),grid:Ce(t,[this.tex.grid])},this.cur={ref:0,qc:0,vert:0,sort:0};let T=(e,n=`#version 300 es
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`)=>new Te(t,n,e);this.prog={elemRefs:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uPos, uRef0, uRef1, uRef2, uRef3, uQuat, uCent, uTetVerts, uTetS2;
uniform int uT, uSteps;

vec4 extractRotation(mat3 A) {
    vec4 q = vec4(0.0, 0.0, 0.0, 1.0);
    for (int i = 0; i < uSteps; i++) {
        vec3 X = rotq(vec3(1.0, 0.0, 0.0), q);
        vec3 Y = rotq(vec3(0.0, 1.0, 0.0), q);
        vec3 Z = rotq(vec3(0.0, 0.0, 1.0), q);
        vec3 omega = (cross(X, A[0]) + cross(Y, A[1]) + cross(Z, A[2])) *
            (1.0 / abs(dot(X, A[0]) + dot(Y, A[1]) + dot(Z, A[2]) + 1.0e-9));
        float w = length(omega);
        if (w < 1.0e-9) break;
        q = qmul(vec4(omega / w * sin(w * 0.5), cos(w * 0.5)), q);
    }
    return q;
}

bool solve(int t, out vec3 r[4], out vec4 newQuat, out vec3 cc) {
    r[0] = fetch(uRef0, t).xyz; r[1] = fetch(uRef1, t).xyz; r[2] = fetch(uRef2, t).xyz; r[3] = fetch(uRef3, t).xyz;
    newQuat = fetch(uQuat, t);
    cc = fetch(uCent, t).xyz;
    if (t >= uT || !isActive(fetch(uTetS2, t).y)) return false;
    vec4 prevQuat = newQuat;
    ivec4 vid = ivec4(fetch(uTetVerts, t) + 0.5);
    vec3 p0 = fetch(uPos, vid.x).xyz, p1 = fetch(uPos, vid.y).xyz, p2 = fetch(uPos, vid.z).xyz, p3 = fetch(uPos, vid.w).xyz;
    cc = (p0 + p1 + p2 + p3) * 0.25;
    vec3 rc = (r[0] + r[1] + r[2] + r[3]) * 0.25;
    p0 -= cc; p1 -= cc; p2 -= cc; p3 -= cc;
    for (int k = 0; k < 4; k++) r[k] -= rc;
    mat3 A = mat3(0.0);
    A[0] = r[0].x * p0 + r[1].x * p1 + r[2].x * p2 + r[3].x * p3;
    A[1] = r[0].y * p0 + r[1].y * p1 + r[2].y * p2 + r[3].y * p3;
    A[2] = r[0].z * p0 + r[1].z * p1 + r[2].z * p2 + r[3].z * p3;
    vec4 rotation = extractRotation(A);
    newQuat = normalize(qmul(rotation, prevQuat));
    vec4 rel = normalize(qmul(newQuat, normalize(vec4(-prevQuat.xyz, prevQuat.w))));
    for (int k = 0; k < 4; k++) r[k] = rotq(r[k], rel) + cc;
    return true;
}

layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
void main() {
    vec3 r[4]; vec4 q; vec3 cc;
    solve(idx(), r, q, cc);
    o0 = vec4(r[0], 0.0); o1 = vec4(r[1], 0.0); o2 = vec4(r[2], 0.0); o3 = vec4(r[3], 0.0);
}`),elemQuat:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uPos, uRef0, uRef1, uRef2, uRef3, uQuat, uCent, uTetVerts, uTetS2;
uniform int uT, uSteps;

vec4 extractRotation(mat3 A) {
    vec4 q = vec4(0.0, 0.0, 0.0, 1.0);
    for (int i = 0; i < uSteps; i++) {
        vec3 X = rotq(vec3(1.0, 0.0, 0.0), q);
        vec3 Y = rotq(vec3(0.0, 1.0, 0.0), q);
        vec3 Z = rotq(vec3(0.0, 0.0, 1.0), q);
        vec3 omega = (cross(X, A[0]) + cross(Y, A[1]) + cross(Z, A[2])) *
            (1.0 / abs(dot(X, A[0]) + dot(Y, A[1]) + dot(Z, A[2]) + 1.0e-9));
        float w = length(omega);
        if (w < 1.0e-9) break;
        q = qmul(vec4(omega / w * sin(w * 0.5), cos(w * 0.5)), q);
    }
    return q;
}

bool solve(int t, out vec3 r[4], out vec4 newQuat, out vec3 cc) {
    r[0] = fetch(uRef0, t).xyz; r[1] = fetch(uRef1, t).xyz; r[2] = fetch(uRef2, t).xyz; r[3] = fetch(uRef3, t).xyz;
    newQuat = fetch(uQuat, t);
    cc = fetch(uCent, t).xyz;
    if (t >= uT || !isActive(fetch(uTetS2, t).y)) return false;
    vec4 prevQuat = newQuat;
    ivec4 vid = ivec4(fetch(uTetVerts, t) + 0.5);
    vec3 p0 = fetch(uPos, vid.x).xyz, p1 = fetch(uPos, vid.y).xyz, p2 = fetch(uPos, vid.z).xyz, p3 = fetch(uPos, vid.w).xyz;
    cc = (p0 + p1 + p2 + p3) * 0.25;
    vec3 rc = (r[0] + r[1] + r[2] + r[3]) * 0.25;
    p0 -= cc; p1 -= cc; p2 -= cc; p3 -= cc;
    for (int k = 0; k < 4; k++) r[k] -= rc;
    mat3 A = mat3(0.0);
    A[0] = r[0].x * p0 + r[1].x * p1 + r[2].x * p2 + r[3].x * p3;
    A[1] = r[0].y * p0 + r[1].y * p1 + r[2].y * p2 + r[3].y * p3;
    A[2] = r[0].z * p0 + r[1].z * p1 + r[2].z * p2 + r[3].z * p3;
    vec4 rotation = extractRotation(A);
    newQuat = normalize(qmul(rotation, prevQuat));
    vec4 rel = normalize(qmul(newQuat, normalize(vec4(-prevQuat.xyz, prevQuat.w))));
    for (int k = 0; k < 4; k++) r[k] = rotq(r[k], rel) + cc;
    return true;
}

layout(location = 0) out vec4 oQuat;
layout(location = 1) out vec4 oCent;
void main() {
    vec3 r[4]; vec4 q; vec3 cc;
    solve(idx(), r, q, cc);
    oQuat = q; oCent = vec4(cc, 0.0);
}`),key:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uCent, uTetS2, uSurf;
uniform int uSurfN;
uniform float uCell;
out vec4 o;
void main() {
    int i = idx();
    if (i >= uSurfN) { o = vec4(BIG, -1.0, 0.0, 0.0); return; }
    int t = int(fetch(uSurf, i).x + 0.5);
    if (!isActive(fetch(uTetS2, t).y)) { o = vec4(BIG, float(t), 0.0, 0.0); return; }
    vec3 c = fetch(uCent, t).xyz;
    o = vec4(float(cellHash(ivec3(floor(c / uCell)))), float(t), 0.0, 0.0);
}`),sort:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uS;
uniform int uK, uJ;
out vec4 o;
void main() {
    int i = idx();
    int p = i ^ uJ;
    vec4 a = fetch(uS, i), b = fetch(uS, p);
    bool asc = (i & uK) == 0;
    bool aLess = a.x < b.x || (a.x == b.x && a.y < b.y);
    bool keepMin = (i < p) == asc;
    o = keepMin ? (aLess ? a : b) : (aLess ? b : a);
}`),scatter:T(`#version 300 es
precision highp float;
flat in float vIdx;
out vec4 o;
void main() { o = vec4(vIdx); }`,`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
uniform sampler2D uS;
flat out float vIdx;
void main() {
    int i = gl_VertexID;
    float k = texelFetch(uS, ivec2(i % uW, i / uW), 0).x;
    float kp = i > 0 ? texelFetch(uS, ivec2((i - 1) % uW, (i - 1) / uW), 0).x : -1.0;
    gl_PointSize = 1.0;
    vIdx = float(i);
    if (k > 1.0e6 || k == kp) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    int h = int(k + 0.5);
    vec2 px = vec2(float(h % 512), float(h / 512)) + 0.5;
    gl_Position = vec4(px / 512.0 * 2.0 - 1.0, 0.0, 1.0);
}`),collide:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uRef0, uRef1, uRef2, uRef3, uCent, uTetS2, uS, uGrid;
uniform int uT, uN, uCells, uMaxPerCell;
uniform float uCell, uPush, uMaxPush;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
void main() {
    int t = idx();
    vec4 r0 = fetch(uRef0, t), r1 = fetch(uRef1, t), r2 = fetch(uRef2, t), r3 = fetch(uRef3, t);
    o0 = r0; o1 = r1; o2 = r2; o3 = r3;
    if (t >= uT) return;
    vec4 s2 = fetch(uTetS2, t);   // x volume, y body, z ball radius that reaches the toy's real skin (0 = not a collider)
    if (s2.z <= 0.0 || !isActive(s2.y)) return;
    vec3 c = fetch(uCent, t).xyz;
    ivec3 base = ivec3(floor(c / uCell)) - 1;
    vec3 diff = vec3(0.0);
    float touch = 0.0, depth = 0.0;
    for (int n = 0; n < uCells; n++) {
        int h = cellHash(base + ivec3(n / 9, (n / 3) % 3, n % 3));
        float st = texelFetch(uGrid, gridAt(h), 0).x;
        if (st < 0.0) continue;
        int start = int(st + 0.5);
        int end = min(start + uMaxPerCell, uN);
        for (int k = start; k < end; k++) {
            vec4 e = fetch(uS, k);
            if (int(e.x + 0.5) != h) break;
            int o = int(e.y + 0.5);
            vec4 os2 = fetch(uTetS2, o);
            if (os2.y == s2.y) continue;
            vec3 dv = c - fetch(uCent, o).xyz;
            float minDist = s2.z * sizeOf(s2.y) + os2.z * sizeOf(os2.y);
            float dist = length(dv);
            if (dist >= minDist || dist < 1.0e-9) continue;
            diff += dv / dist * (minDist - dist) * uPush;
            touch = 1.0; depth = max(depth, minDist - dist);
        }
    }
    float dl = length(diff);
    if (dl > uMaxPush) diff *= uMaxPush / dl;
    touch *= 1.0 + depth;   // 0 = free, 1 = touching, above 1 = overlapping by (value - 1)
    o0 = vec4(o0.xyz + diff, touch); o1 = vec4(o1.xyz + diff, touch); o2 = vec4(o2.xyz + diff, touch); o3 = vec4(o3.xyz + diff, touch);
}`),apply:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uPos, uPrev, uVInit, uVInfl, uInfl, uRef0, uRef1, uRef2, uRef3, uTetS2, uQuat;
uniform int uV;
uniform float uDt, uDtPrev, uMaxV, uGrabR, uGrabK, uGrabMax;   // uDtPrev: length of the PREVIOUS step (the speed is distance moved then / that time)
uniform int uGrabV;     // the point held by the finger (-1 = nothing held)
uniform vec3 uGrabTo;
uniform float uStick;   // how much toys touching each other hold on, so piles can stack
uniform vec3 uGravity, uBox;
uniform vec4 uWOff, uWTilt;   // hand-edited walls (left, right, floor, ceiling): moved outward by uWOff at the glass, leaning outward by uWTilt per unit of depth toward the back
uniform float uTop;     // the ceiling at the screen glass (the floor is at -uBox.y)
uniform vec3 uEye;      // the camera: height, distance (distance 0 = straight walls)
uniform float uRest;    // speed (units per second) below which a touching part is held still (0 = off)
uniform float uBounce;  // how much of its speed a part keeps when it hits the screen glass (goes back out)
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oPrev;
layout(location = 2) out vec4 oQ;   // this cage point's rotation: the volume-weighted mean of its tets' rotations
void main() {
    int v = idx();
    oQ = vec4(0.0, 0.0, 0.0, 1.0);
    vec3 pos = fetch(uPos, v).xyz;
    vec3 prev = fetch(uPrev, v).xyz;
    oPos = vec4(pos, 0.0); oPrev = vec4(prev, 0.0);
    if (v >= uV || !isActive(fetch(uVInit, v).w)) return;
    vec3 inf = fetch(uVInfl, v).xyz;   // z: how far this cage point sits outside the toy's real skin
    int start = int(inf.x + 0.5), count = int(inf.y + 0.5);
    vec3 p = vec3(0.0);
    float w = 0.0, touch = 0.0;
    vec4 qs = vec4(0.0), qref = vec4(0.0, 0.0, 0.0, 1.0);
    for (int i = start; i < start + count; i++) {
        int e = int(fetch(uInfl, i).x + 0.5);
        int tt = e >> 2, cn = e & 3;
        vec4 r = cn == 0 ? fetch(uRef0, tt) : cn == 1 ? fetch(uRef1, tt) : cn == 2 ? fetch(uRef2, tt) : fetch(uRef3, tt);
        float vol = fetch(uTetS2, tt).x;
        p += r.xyz * vol;
        vec4 qi = fetch(uQuat, tt);
        if (i == start) qref = qi;
        if (dot(qi, qref) < 0.0) qi = -qi;
        qs += qi * vol;
        touch = max(touch, r.w);
        w += vol;
    }
    p /= w;
    int b = int(fetch(uVInit, v).w + 0.5);
    vec4 kind = texelFetch(uBodies, ivec2(b, 0), 0);
    p = mix(pos, p, kind.x);
    vec3 newPrev = p;
    vec3 vel = ((p - prev) / uDtPrev + uGravity * kind.z * uDt) * pow(kind.y, uDt * 120.0) * pow(1.0 - min(touch, 1.0) * uStick, uDt * 120.0);   // 2026-11-15: speed uses the previous step's length; losses are per time (tuned at 120 steps a second)
    float sp = length(vel);
    if (sp > uMaxV) vel *= uMaxV / sp;
    p += vel * uDt;
    // held toy: the part round the held point follows the finger, the rest hangs from it
    if (uGrabV >= 0 && fetch(uVInit, uGrabV).w == fetch(uVInit, v).w) {
        float g = 1.0 - distance(fetch(uVInit, v).xyz, fetch(uVInit, uGrabV).xyz) / uGrabR;
        if (g > 0.0) {
            vec3 d = uGrabTo - fetch(uPos, uGrabV).xyz;
            float l = length(d);
            if (l > uGrabMax) d *= uGrabMax / l;
            d *= uGrabK * g;
            p += d;
            newPrev += d * 0.9;
        }
    }
    vec3 F = prev - p;
    // a toy still falling in has a higher ceiling; cage points outside the skin may pass the wall by
    // that much, so it is the visible skin that lands on the floor
    // The side walls and the ceiling lean out toward the back, along the lines from the eye through the
    // screen edges: a toy lying at the back still reaches the edge of the screen. The floor stays flat.
    float s = uEye.y > 0.0 ? (uEye.y - p.z) / (uEye.y - uBox.z) : 1.0;
    float entering = texelFetch(uBodies, ivec2(b, 1), 0).y;
    float dz = uBox.z - p.z;
    float top = uEye.x + (uTop - uEye.x) * s + uWOff.w + uWTilt.w * dz;
    float floorY = uEye.x + (-uBox.y - uEye.x) * s - uWOff.z - uWTilt.z * dz;   // the floor leans down toward the back too (same eye ray through the screen's bottom edge), so it is seen edge-on and toys rest on the picture's bottom edge
    vec3 lo = vec3(-uBox.x * s - uWOff.x - uWTilt.x * dz, floorY, -uBox.z) - inf.z * sizeOf(float(b));
    vec3 hi = vec3(uBox.x * s + uWOff.y + uWTilt.y * dz, entering > 0.0 ? max(top, entering) : top, uBox.z) + inf.z * sizeOf(float(b));
    float bounced = 0.0;
    vec3 pre = p, mvIn = p - newPrev;   // where the part wanted to go, and how far it moved this step
    float rebound = texelFetch(uBodies, ivec2(b, 1), 0).z;   // this toy's rebound off the floor and side walls (0 = lands dead)
    vec3 q = clamp(p, lo, hi);
    vec3 hit = step(1.0e-7, abs(q - p));
    if (hit.x + hit.y + hit.z > 0.0) {

        // the rub took 10 % of the speed every step). Only when the phone lies almost flat, and the back wall is what the toys lie on, does it grip as before.
        float flat01 = smoothstep(0.9, 0.99, -uGravity.z / max(length(uGravity), 1.0e-6));
        float side = hit.z > 0.5 && q.z < 0.0 && hit.x < 0.5 ? 0.1 * flat01 : 0.1;
        float mu = (hit.y > 0.5 ? 1.0 : side) * kind.w;   // full grip on the floor and ceiling; a side wall hardly holds, so a toy against it still falls
        p = q + F * (1.0 - hit) * min(1.0, uDt * 100.0) * mu;
        p = clamp(p, lo, hi);
        newPrev = mix(newPrev, p, hit * 0.85);   // a wall takes most of the speed into it: toys land and settle instead of bouncing back
        // Rebound: a real hit (moving into the wall, not just resting on it) goes back out with this share of its speed.
        vec3 fast = hit * vec3(1.0, 1.0, 0.0) * step(0.48 * uDt, abs(mvIn)) * step(0.0, mvIn * (pre - q));
        if (rebound > 0.0 && fast.x + fast.y + fast.z > 0.0) { newPrev = mix(newPrev, p + mvIn * rebound, fast); bounced = 1.0; }
        // The screen glass (front wall): the part pressed on it keeps some of its speed and goes back out, so the
        // toy squishes flat against the glass and springs off it. Only a real hit bounces (a toy resting on it does not).
        float vIn = vel.z * uDt;
        if (hit.z > 0.5 && p.z > 0.0 && vIn > 0.48 * uDt) { newPrev.z = p.z + vIn * uBounce; bounced = 1.0; }
    }
    // Rest: a slow part touching a wall or another toy is held still, so a pile left alone does not creep.
    // (uRest is 0 for a moment after every tilt or shake, so the pile still moves when the phone does.)
    // A toy that has been still as a whole (physics.updateSettle) holds its free parts too, or its surface keeps trembling.
    float settled = texelFetch(uBodies, ivec2(b, 2), 0).x;
    if (uRest > 0.0 && bounced < 0.5 && (settled > 0.5 || touch > 0.0 || any(notEqual(q, clamp(q, lo + 0.02, hi - 0.02))))) {
        vec3 mv = p - pos, inertia = p - newPrev;
        float hold = smoothstep(0.5 * uRest * uDt, uRest * uDt, length(mv));   // below half the rest speed: fully still, no trembling
        hold = mix(hold, 1.0, smoothstep(0.08, 0.2, touch - 1.0));   // never hold still a part that is inside another toy: it must be pushed out
        p = clamp(pos + mv * hold, lo, hi);
        newPrev = p - inertia * hold;
    }
    oPos = vec4(p, 0.0);
    oPrev = vec4(newPrev, 0.0);
    oQ = dot(qs, qs) > 1.0e-12 ? normalize(qs) : vec4(0.0, 0.0, 0.0, 1.0);
}`),resetV:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uPos, uPrev, uVQ, uVInit;
uniform int uStart, uCount;
uniform mat4 uM;
uniform vec3 uVel;
uniform vec4 uQ;
layout(location = 0) out vec4 oPos;
layout(location = 1) out vec4 oPrev;
layout(location = 2) out vec4 oVQ;   // the cage point's rotation (the third buffer of the point framebuffer; the next step rewrites it)
void main() {
    int v = idx();
    oPos = fetch(uPos, v); oPrev = fetch(uPrev, v); oVQ = fetch(uVQ, v);
    if (v < uStart || v >= uStart + uCount) return;
    vec3 p = (uM * vec4(fetch(uVInit, v).xyz, 1.0)).xyz;
    oPos = vec4(p, 0.0); oPrev = vec4(p - uVel, 0.0); oVQ = uQ;
}`),resetT:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uRef0, uRef1, uRef2, uRef3, uVInit, uTetVerts;
uniform int uStart, uCount;
uniform mat4 uM;
layout(location = 0) out vec4 o0;
layout(location = 1) out vec4 o1;
layout(location = 2) out vec4 o2;
layout(location = 3) out vec4 o3;
void main() {
    int t = idx();
    o0 = fetch(uRef0, t); o1 = fetch(uRef1, t); o2 = fetch(uRef2, t); o3 = fetch(uRef3, t);
    if (t < uStart || t >= uStart + uCount) return;
    ivec4 vid = ivec4(fetch(uTetVerts, t) + 0.5);
    o0 = vec4((uM * vec4(fetch(uVInit, vid.x).xyz, 1.0)).xyz, 0.0);
    o1 = vec4((uM * vec4(fetch(uVInit, vid.y).xyz, 1.0)).xyz, 0.0);
    o2 = vec4((uM * vec4(fetch(uVInit, vid.z).xyz, 1.0)).xyz, 0.0);
    o3 = vec4((uM * vec4(fetch(uVInit, vid.w).xyz, 1.0)).xyz, 0.0);
}`),resetQ:T(`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform int uW;
const float BIG = 1.0e7;
ivec2 at(int i) { return ivec2(i % uW, i / uW); }
vec4 fetch(sampler2D s, int i) { return texelFetch(s, at(i), 0); }
int idx() { return int(gl_FragCoord.y) * uW + int(gl_FragCoord.x); }
uniform sampler2D uBodies;   // one column per toy. Row 0: soft, damp, weight, grip. Row 1: active, ceiling, rebound, size.
float sizeOf(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).w; }   // this toy's size (1 = as built)
bool isActive(float body) { return texelFetch(uBodies, ivec2(int(body + 0.5), 1), 0).x > 0.5; }
int cellHash(ivec3 c) {
    return ((c.x & 63) << 12) | ((c.y & 63) << 6) | (c.z & 63);
}
ivec2 gridAt(int h) { return ivec2(h % 512, h / 512); }
vec3 rotq(vec3 p, vec4 q) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
vec4 qmul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }

uniform sampler2D uQuat, uCent;
uniform int uStart, uCount;
uniform vec4 uQ;
layout(location = 0) out vec4 oQuat;
layout(location = 1) out vec4 oCent;
void main() {
    int t = idx();
    oQuat = fetch(uQuat, t); oCent = fetch(uCent, t);
    if (t >= uStart && t < uStart + uCount) oQuat = uQ;
}`)},this.vao=t.createVertexArray(),this.ext={vq:this.vert.map(e=>Ee(this.renderer,e[2])),pos:this.vert.map(e=>Ee(this.renderer,e[0])),quat:this.qc.map(e=>Ee(this.renderer,e[0])),tetVerts:Ee(this.renderer,this.tex.tetVerts)},this.readFbo=t.createFramebuffer(),this.readBuf=new Float32Array(256*b*4),this._range()}_begin(){let e=this.gl;e.bindVertexArray(this.vao),e.disable(e.BLEND),e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.CULL_FACE),e.disable(e.SCISSOR_TEST),e.disable(e.DITHER),e.colorMask(!0,!0,!0,!0),e.depthMask(!1);let t=this.bodyData;for(let e=0;e<96;e++)t[e*4]=this.bSoft[e],t[e*4+1]=this.bDamp[e],t[e*4+2]=this.bWeight[e],t[e*4+3]=this.bGrip[e],t[(96+e)*4]=this.active[e],t[(96+e)*4+1]=this.bTop[e],t[(96+e)*4+2]=this.bBounce[e],t[(96+e)*4+3]=this.bScale[e];e.bindTexture(e.TEXTURE_2D,this.tex.bodies),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_ALIGNMENT,4);for(let e=0;e<96;e++)t[(192+e)*4]=this.bSettle[e];e.texSubImage2D(e.TEXTURE_2D,0,0,0,96,3,e.RGBA,e.FLOAT,t)}_end(){let e=this.gl;e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),this.renderer.resetState()}_draw(e,t,n=256){let r=this.gl;r.bindFramebuffer(r.FRAMEBUFFER,e),r.viewport(0,0,n,t),r.drawArrays(r.TRIANGLES,0,3)}_common(e){return e.use().i(`uW`,256).t(`uBodies`,this.tex.bodies)}place(e,t,n,r=[0,0,0]){let i=new a().compose(new E(...t),new s(...n),new E(1,1,1).multiplyScalar(this.bScale[e.id])),{hT:o,hV:c}=this.size,l=this.cur,u=this.prog,d=this.tex,f=r.map(e=>e*this.lastDt);e.active=!0,this.active[e.id]=1,this._cell(),this.bSettle[e.id]=0,this._st.prev.delete(e.id),this._st.slow.delete(e.id),this._begin();let p=l.vert,m=1-p;this._common(u.resetV).t(`uPos`,this.vert[p][0]).t(`uPrev`,this.vert[p][1]).t(`uVQ`,this.vert[p][2]).t(`uVInit`,d.vInit).i(`uStart`,e.vertexStart).i(`uCount`,e.vertexCount).m4(`uM`,i.elements).v3(`uVel`,f).v4(`uQ`,n),this._draw(this.fbo.vert[m],c),l.vert=m,p=l.ref,m=1-p,this._common(u.resetT).t(`uRef0`,this.ref[p][0]).t(`uRef1`,this.ref[p][1]).t(`uRef2`,this.ref[p][2]).t(`uRef3`,this.ref[p][3]).t(`uVInit`,d.vInit).t(`uTetVerts`,d.tetVerts).i(`uStart`,e.tetStart).i(`uCount`,e.tetCount).m4(`uM`,i.elements),this._draw(this.fbo.ref[m],o),l.ref=m,p=l.qc,m=1-p,this._common(u.resetQ).t(`uQuat`,this.qc[p][0]).t(`uCent`,this.qc[p][1]).i(`uStart`,e.tetStart).i(`uCount`,e.tetCount).v4(`uQ`,n),this._draw(this.fbo.qc[m],o),l.qc=m,this._end()}get lastDt(){return this._lastDt??1/this.stepsPerSecond}set lastDt(e){this._lastDt=e}hide(e){e.active&&(this.changed=!0),e.active=!1,this.active[e.id]=0,this.bSettle[e.id]=0,this._cell()}step(e){let{hT:t,hV:n}=this.act,r=this.cur,i=this.prog,a=this.tex;this.stepsTotal=(this.stepsTotal||0)+1;let o=(e,t)=>e.t(`uRef0`,this.ref[t][0]).t(`uRef1`,this.ref[t][1]).t(`uRef2`,this.ref[t][2]).t(`uRef3`,this.ref[t][3]),s=r.ref,c=r.qc,l=r.vert;for(let[e,n]of[[i.elemRefs,this.fbo.ref[1-s]],[i.elemQuat,this.fbo.qc[1-c]]])o(this._common(e),s).t(`uPos`,this.vert[l][0]).t(`uQuat`,this.qc[c][0]).t(`uCent`,this.qc[c][1]).t(`uTetVerts`,a.tetVerts).t(`uTetS2`,a.tetS2).i(`uT`,this.T).i(`uSteps`,this.rotationSteps),this._draw(n,t);r.ref=1-s,r.qc=1-c,this.stepCount++%this.gridEvery===0&&this._buildGrid();let u=r.ref;o(this._common(i.collide),u).t(`uCent`,this.qc[r.qc][1]).t(`uTetS2`,a.tetS2).t(`uS`,this.sort[r.sort][0]).t(`uGrid`,a.grid).i(`uT`,this.T).i(`uN`,this.act.N).i(`uCells`,27).i(`uMaxPerCell`,this.maxPerCell).f(`uCell`,this.gridCell).f(`uPush`,this.push).f(`uMaxPush`,this.maxPush),this._draw(this.fbo.ref[1-u],t),r.ref=1-u,o(this._common(i.apply),r.ref).t(`uPos`,this.vert[l][0]).t(`uPrev`,this.vert[l][1]).t(`uVInit`,a.vInit).t(`uVInfl`,a.vInfl).t(`uInfl`,a.infl).t(`uTetS2`,a.tetS2).t(`uQuat`,this.qc[r.qc][0]).i(`uV`,this.V).f(`uDt`,e).f(`uDtPrev`,this.lastDt).f(`uMaxV`,this.maxSpeed).f(`uStick`,this.stick).v3(`uGravity`,this.gravity).v3(`uBox`,this.box).f(`uTop`,this.top??this.box[1]).v3(`uEye`,[this.eye[0],this.eye[1],0]).v4(`uWOff`,this.wallOff).v4(`uWTilt`,this.wallTilt).f(`uRest`,this.rest).f(`uBounce`,this.bounce).i(`uGrabV`,this.grabV).v3(`uGrabTo`,this.grabTo).f(`uGrabR`,this.grabR).f(`uGrabK`,this.grabK).f(`uGrabMax`,this.grabMax),this._draw(this.fbo.vert[1-l],n),r.vert=1-l,this.lastDt=e,this.simTime+=e}_buildGrid(){let e=this.gl,{hS:t,N:n,surfN:r}=this.act,i=this.cur,a=this.prog,o=this.tex;this._common(a.key).t(`uCent`,this.qc[i.qc][1]).t(`uTetS2`,o.tetS2).t(`uSurf`,o.surf).i(`uSurfN`,r).f(`uCell`,this.gridCell),this._draw(this.fbo.sort[0],t),i.sort=0,a.sort.use().i(`uW`,256);for(let e=2;e<=n;e*=2)for(let n=e>>1;n>0;n>>=1)a.sort.unit=0,a.sort.t(`uS`,this.sort[i.sort][0]).i(`uK`,e).i(`uJ`,n),this._draw(this.fbo.sort[1-i.sort],t),i.sort=1-i.sort;e.bindFramebuffer(e.FRAMEBUFFER,this.fbo.grid),e.viewport(0,0,512,512),e.clearColor(-1,-1,-1,-1),e.clear(e.COLOR_BUFFER_BIT),a.scatter.use().i(`uW`,256).t(`uS`,this.sort[i.sort][0]),e.drawArrays(e.POINTS,0,n)}update(e){let t=1/this.stepsPerSecond;this.acc+=Math.min(e,.05)*this.timeScale;let n=this.acc/t,r=Math.min(Math.round(n),this.maxSteps),i=n>this.maxSteps?Math.min(2*t,this.acc/r):r>0?this.acc/r:t;r>0&&this._begin();for(let e=0;e<r;e++)this.step(i);return this.acc=r===0?this.acc:(this.maxSteps,0),r>0&&this._end(),r}readCentres(){let e=this.gl,t=this.size.hT;return this._cent=this._cent||new Float32Array(256*t*4),e.bindFramebuffer(e.FRAMEBUFFER,this.readFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.qc[this.cur.qc][1],0),e.readPixels(0,0,256,t,e.RGBA,e.FLOAT,this._cent),e.bindFramebuffer(e.FRAMEBUFFER,null),this.renderer.resetState(),this._cent}readPositions(){let e=this.gl,t=this.size.hV;return this._pos=this._pos||new Float32Array(256*t*4),e.bindFramebuffer(e.FRAMEBUFFER,this.readFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.vert[this.cur.vert][0],0),e.readPixels(0,0,256,t,e.RGBA,e.FLOAT,this._pos),e.bindFramebuffer(e.FRAMEBUFFER,null),this.renderer.resetState(),this._pos}_readAsync(e,t,n){let r=this.gl,i=this._async||={},a=i[e];if(a||=i[e]={buf:r.createBuffer(),size:0,data:null,fence:null,rows:0,steps:0,out:null},a.fence){let e=r.clientWaitSync(a.fence,0,0);if(e===r.TIMEOUT_EXPIRED)return a.out;r.deleteSync(a.fence),a.fence=null,e!==r.WAIT_FAILED&&((!a.data||a.data.length<a.size/4)&&(a.data=new Float32Array(a.size/4)),r.bindBuffer(r.PIXEL_PACK_BUFFER,a.buf),r.getBufferSubData(r.PIXEL_PACK_BUFFER,0,a.data,0,a.rows*256*4),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),a.out={data:a.data,steps:a.steps,simTime:a.simTime,at:a.at,n:a.rows*256})}if(!a.fence){let e=256*n*16;r.bindBuffer(r.PIXEL_PACK_BUFFER,a.buf),a.size<e&&(r.bufferData(r.PIXEL_PACK_BUFFER,e,r.STREAM_READ),a.size=e,a.data=null),r.bindFramebuffer(r.FRAMEBUFFER,this.readFbo),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0),r.readPixels(0,0,256,n,r.RGBA,r.FLOAT,0),r.bindBuffer(r.PIXEL_PACK_BUFFER,null),r.bindFramebuffer(r.FRAMEBUFFER,null),a.fence=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0),a.rows=n,a.steps=this.stepsTotal||0,a.simTime=this.simTime,a.at=performance.now(),this.renderer.resetState()}return a.out}readCentresAsync(){return this._readAsync(`cent`,this.qc[this.cur.qc][1],this.act.hT)}readPositionsAsync(){return this._readAsync(`pos`,this.vert[this.cur.vert][0],this.act.hV)}updateSettle(e,t=.12,n=1){let r=this._st;if(r.t+=e,this.rest<=0){this.bSettle.fill(0),r.slow.clear(),r.prev.clear(),r.t=0,r.steps=-1;return}if(r.t<.25)return;let i=this.readCentresAsync();if(!i||i.steps===r.steps)return;let a=r.steps===void 0||r.steps<0,o=i.simTime-r.simTime||(i.steps-r.steps)/this.stepsPerSecond;r.t=0,r.steps=i.steps,r.simTime=i.simTime,a&&(r.prev.clear(),r.slow.clear());let s=i.data;for(let e of this.bodies){if(!e.active||!e.tetCount||e.tetStart+e.tetCount>i.n){this.bSettle[e.id]=0;continue}let c=0,l=0,u=0,d=e.tetCount,f=e.tetStart*4;for(let e=0;e<d;e++)c+=s[f+e*4],l+=s[f+e*4+1],u+=s[f+e*4+2];let p=[c/d,l/d,u/d],m=r.prev.get(e.id);if(r.prev.set(e.id,p),!m||a)continue;let h=Math.hypot(p[0]-m[0],p[1]-m[1],p[2]-m[2])/Math.max(o,.001)<t?(r.slow.get(e.id)||0)+o:0;r.slow.set(e.id,h),this.bSettle[e.id]=h>=n&&this._supported(e,s,p)?1:0}}_supported(e,t,n,r=.15){let i=this.gravity,a=Math.hypot(i[0],i[1],i[2])||1,o=[i[0]/a,i[1]/a,i[2]/a],s=Math.abs(o[1])<.9?[0,1,0]:[1,0,0],c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],l=Math.hypot(...c);c=c.map(e=>e/l);let u=[o[1]*c[2]-o[2]*c[1],o[2]*c[0]-o[0]*c[2],o[0]*c[1]-o[1]*c[0]],d=e.tetStart*4,f=this.bScale[e.id],p=[],m=-1e9;for(let n=0;n<e.tetCount;n++){let r=e.tet.radius[n]*f;if(!(r>0))continue;let i=t[d+n*4],a=t[d+n*4+1],s=t[d+n*4+2],c=i*o[0]+a*o[1]+s*o[2]+r;p.push([i,a,s,c]),m=Math.max(m,c)}let h=1e9,g=-1e9,_=1e9,v=-1e9;for(let e of p)if(e[3]>m-.15){let t=e[0]*c[0]+e[1]*c[1]+e[2]*c[2],n=e[0]*u[0]+e[1]*u[1]+e[2]*u[2];h=Math.min(h,t),g=Math.max(g,t),_=Math.min(_,n),v=Math.max(v,n)}let y=n[0]*c[0]+n[1]*c[1]+n[2]*c[2],b=n[0]*u[0]+n[1]*u[1]+n[2]*u[2];return y>=h-r&&y<=g+r&&b>=_-r&&b<=v+r}overlap(e=.05){let t=this.readCentres(),n=[];for(let e of this.bodies)if(e.active)for(let r=0;r<e.tetCount;r++){let i=e.tet.radius[r]*this.bScale[e.id];if(i>0){let a=(e.tetStart+r)*4;n.push([t[a],t[a+1],t[a+2],i,e.id])}}let r=/* @__PURE__ */ new Map,i=0,a=0;for(let t=0;t<n.length;t++)for(let o=t+1;o<n.length;o++){let s=n[t],c=n[o];if(s[4]===c[4])continue;let l=s[3]+c[3]-Math.hypot(s[0]-c[0],s[1]-c[1],s[2]-c[2]);if(l<=e)continue;a++,i=Math.max(i,l);let u=s[4]+`,`+c[4];(!r.has(u)||r.get(u)<l)&&r.set(u,l)}return{worst:i,count:a,balls:n.length,pairs:[...r].map(([e,t])=>[...e.split(`,`).map(Number),+t.toFixed(2)]).sort((e,t)=>t[2]-e[2]).slice(0,8)}}readPositions(){let e=this.gl;return e.bindFramebuffer(e.FRAMEBUFFER,this.readFbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,this.vert[this.cur.vert][0],0),e.readPixels(0,0,256,this.size.hV,e.RGBA,e.FLOAT,this.readBuf),e.bindFramebuffer(e.FRAMEBUFFER,null),this.renderer.resetState(),this.readBuf}get posTexture(){return this.ext.pos[this.cur.vert]}get vertQuatTexture(){return this.ext.vq[this.cur.vert]}get quatTexture(){return this.ext.quat[this.cur.qc]}};function Oe(e,t){let n=t.length/3,r=[],i=[1e9,1e9,1e9],a=[-1e9,-1e9,-1e9];for(let t=0;t<e.length;t+=3)for(let n=0;n<3;n++)i[n]=Math.min(i[n],e[t+n]),a[n]=Math.max(a[n],e[t+n]);for(let o=0;o<3;o++){let s=(o+1)%3,c=(o+2)%3,l=Array.from({length:1024},()=>[]),u=e=>Math.min(31,Math.max(0,Math.floor((e-i[s])/(a[s]-i[s])*32))),d=e=>Math.min(31,Math.max(0,Math.floor((e-i[c])/(a[c]-i[c])*32)));for(let r=0;r<n;r++){let n=t[r*3]*3,i=t[r*3+1]*3,a=t[r*3+2]*3,o=u(Math.min(e[n+s],e[i+s],e[a+s])),f=u(Math.max(e[n+s],e[i+s],e[a+s])),p=d(Math.min(e[n+c],e[i+c],e[a+c])),m=d(Math.max(e[n+c],e[i+c],e[a+c]));for(let e=o;e<=f;e++)for(let t=p;t<=m;t++)l[e*32+t].push(r)}r.push({u:s,v:c,cells:l,cu:u,cv:d})}let o=(n,i)=>{let{u:a,v:o,cells:s,cu:c,cv:l}=r[i],u=s[c(n[a])*32+l(n[o])],d=0;for(let r of u){let s=t[r*3]*3,c=t[r*3+1]*3,l=t[r*3+2]*3,u=e[s+a],f=e[s+o],p=e[c+a],m=e[c+o],h=e[l+a],g=e[l+o],_=(m-g)*(u-h)+(h-p)*(f-g);if(Math.abs(_)<1e-12)continue;let v=((m-g)*(n[a]-h)+(h-p)*(n[o]-g))/_,y=((g-f)*(n[a]-h)+(u-h)*(n[o]-g))/_,b=1-v-y;v<0||y<0||b<0||v*e[s+i]+y*e[c+i]+b*e[l+i]>n[i]&&d++}return d&1};return e=>{let t=[e[0]+13e-6,e[1]+17e-6,e[2]+23e-6];return o(t,0)+o(t,1)+o(t,2)>=2}}const ke=[[0,1,3,7],[0,1,5,7],[0,2,3,7],[0,2,6,7],[0,4,5,7],[0,4,6,7]];function N(e,t,n,r=!1){let i=Oe(e,t),a=[1e9,1e9,1e9],o=[-1e9,-1e9,-1e9];for(let t=0;t<e.length;t+=3)for(let n=0;n<3;n++)a[n]=Math.min(a[n],e[t+n]),o[n]=Math.max(o[n],e[t+n]);let s=[0,1,2].map(e=>Math.max(1,Math.ceil((o[e]-a[e])/n))),c=[0,1,2].map(e=>(a[e]+o[e])/2-s[e]*n/2),l=(e,t,n)=>(e*s[1]+t)*s[2]+n,u=new Uint8Array(s[0]*s[1]*s[2]);for(let e=0;e<s[0];e++)for(let t=0;t<s[1];t++)for(let r=0;r<s[2];r++)u[l(e,t,r)]=+!!i([c[0]+(e+.5)*n,c[1]+(t+.5)*n,c[2]+(r+.5)*n]);if(r){let t=(e,t,r)=>{let i=[e,t,r].map((e,t)=>Math.max(0,Math.min(s[t]-1,Math.floor((e-c[t])/n))));u[l(i[0],i[1],i[2])]=1};for(let n=0;n<e.length;n+=3)t(e[n],e[n+1],e[n+2])}let d=/* @__PURE__ */ new Map,f=[],p=(e,t,r)=>{let i=(e*(s[1]+1)+t)*(s[2]+1)+r,a=d.get(i);return a===void 0&&(a=f.length/3,d.set(i,a),f.push(c[0]+e*n,c[1]+t*n,c[2]+r*n)),a},m=[],h=/* @__PURE__ */ new Map;for(let e=0;e<s[0];e++)for(let t=0;t<s[1];t++)for(let n=0;n<s[2];n++){if(!u[l(e,t,n)])continue;let r=[];for(let i=0;i<8;i++)r.push(p(e+(i&1),t+(i>>1&1),n+(i>>2&1)));h.set(l(e,t,n),m.length/4);for(let e of ke)m.push(r[e[0]],r[e[1]],r[e[2]],r[e[3]])}let g=e.length/3,_=new Uint32Array(g),v=new Float32Array(g*3),y=f,b=(e,t,n,r,i)=>{let a=m[e*4]*3,o=m[e*4+1]*3,s=m[e*4+2]*3,c=m[e*4+3]*3,l=[y[o]-y[a],y[o+1]-y[a+1],y[o+2]-y[a+2]],u=[y[s]-y[a],y[s+1]-y[a+1],y[s+2]-y[a+2]],d=[y[c]-y[a],y[c+1]-y[a+1],y[c+2]-y[a+2]],f=[t-y[a],n-y[a+1],r-y[a+2]],p=l[0]*(u[1]*d[2]-u[2]*d[1])-u[0]*(l[1]*d[2]-l[2]*d[1])+d[0]*(l[1]*u[2]-l[2]*u[1]),h=(e,t,n)=>(e[0]*(t[1]*n[2]-t[2]*n[1])-t[0]*(e[1]*n[2]-e[2]*n[1])+n[0]*(e[1]*t[2]-e[2]*t[1]))/p;return i[0]=h(f,u,d),i[1]=h(l,f,d),i[2]=h(l,u,f),Math.min(i[0],i[1],i[2],1-i[0]-i[1]-i[2])},x=[0,0,0];for(let t=0;t<g;t++){let r=e[t*3],i=e[t*3+1],a=e[t*3+2],o=Math.floor((r-c[0])/n),u=Math.floor((i-c[1])/n),d=Math.floor((a-c[2])/n),f=-1e9,p=0,m=[0,0,0];for(let e=1;e<=4&&f<-1e8;e++)for(let t=o-e;t<=o+e;t++)for(let n=u-e;n<=u+e;n++)for(let o=d-e;o<=d+e;o++){if(t<0||n<0||o<0||t>=s[0]||n>=s[1]||o>=s[2])continue;let e=h.get(l(t,n,o));if(e!==void 0)for(let t=e;t<e+6;t++){let e=b(t,r,i,a,x);e>f&&(f=e,p=t,m=x.slice())}}_[t]=p,v.set(m,t*3)}let S=1e9;for(let e=1;e<f.length;e+=3)S=Math.min(S,f[e]);return{tetVerts:f,tetIds:m,attachedTets:_,baryCoords:v,floorOffset:S-a[1],cells:h.size,inside:i}}const Ae=2.2;function je(e,t){let n=/* @__PURE__ */ new Map,r=(e,t,n)=>(e+512)*1048576+(t+512)*1024+(n+512);for(let i=0;i<e.length;i+=3){let a=r(Math.floor(e[i]/t),Math.floor(e[i+1]/t),Math.floor(e[i+2]/t));n.has(a)||n.set(a,[]),n.get(a).push(i)}return(i,a,o)=>{let s=Math.floor(i/t),c=Math.floor(a/t),l=Math.floor(o/t),u=1e9;for(let d=1;d<=4&&u>(d-1)*t*(d-1)*t;d++)for(let t=s-d;t<=s+d;t++)for(let s=c-d;s<=c+d;s++)for(let c=l-d;c<=l+d;c++){let l=n.get(r(t,s,c));if(l)for(let t of l){let n=e[t]-i,r=e[t+1]-a,s=e[t+2]-o,c=n*n+r*r+s*s;c<u&&(u=c)}}return Math.sqrt(u)}}const Me=.22;function Ne(e,t,n){let r=je(t,n),i=e.tetVerts,a=e.tetIds,o=i.length/3,s=a.length/4;e.clearance=new Float32Array(o);for(let t=0;t<o;t++){let a=[i[t*3],i[t*3+1],i[t*3+2]],o=r(a[0],a[1],a[2]);e.clearance[t]=e.inside(a)?-Math.min(o,n*1.5):o}e.radius=new Float32Array(s);for(let t=0;t<s;t+=3){let o=[0,0,0];for(let e=0;e<4;e++)for(let n=0;n<3;n++)o[n]+=i[a[t*4+e]*3+n]/4;if(!e.inside(o))continue;let s=r(o[0],o[1],o[2]);s<n*1.4&&(e.radius[t]=Math.max(.05,Math.min(s,Me)))}let c=[],l=[];for(let t=0;t<s;t++){let n=[0,0,0];for(let e=0;e<4;e++)for(let r=0;r<3;r++)n[r]+=i[a[t*4+e]*3+r]/4;c.push([n[0],n[1],n[2],t]),e.radius[t]&&l.push([n[0],n[1],n[2],e.radius[t]])}let u=(e,t,n)=>{let r=9;for(let i of l){let a=Math.hypot(e-i[0],t-i[1],n-i[2])-i[3];a<r&&(r=a)}return r};for(let r=0;r<t.length;r+=3){let i=t[r],a=t[r+1],o=t[r+2];if(u(i,a,o)<.06)continue;let s=null,d=1e9;for(let t of c){if(e.radius[t[3]])continue;let n=Math.hypot(i-t[0],a-t[1],o-t[2]);n<d&&(d=n,s=t)}if(!s)break;e.radius[s[3]]=Math.max(.05,Math.min(n,d,Me)),l.push([s[0],s[1],s[2],e.radius[s[3]]])}}function Pe(e,t,n){let r=Math.max(.22,Math.min(.34,n*.16)),i=N(e,t,r,!0);return Ne(i,e,r),i}function Fe(e,t,n){let r=[],i=new E,a=new E,o=new E,s=new E;for(let n=0;n<t.length;n+=3){if(i.fromArray(e,t[n]*3),a.fromArray(e,t[n+1]*3),o.fromArray(e,t[n+2]*3),s.subVectors(a,i).cross(o.clone().sub(i)),s.lengthSq()<1e-14)continue;s.normalize();let c=s.dot(i);r.some(e=>e.n.dot(s)>.985&&Math.abs(e.d-c)<.03/1.822)||r.push({n:s.clone(),d:c})}r.length>96&&console.warn(`Diamond has `+r.length+` facet planes; tracing the first 96`);let c=/* @__PURE__ */ new Float32Array(384),l=Math.min(r.length,96);for(let e=0;e<l;e++)c.set([r[e].n.x,r[e].n.y,r[e].n.z,r[e].d*n],e*4);return{data:c,count:l}}let Ie=null;function Le(){if(Ie)return Ie;let e=1024,t=new Uint8Array(e*512*4),r=[[.1,.51,.017,.22,1],[.28,.52,.033,.3,.88],[.55,.47,.015,.24,1],[.73,.49,.047,.33,.74],[.9,.56,.022,.14,.98],[.39,.18,.15,.04,.62]];for(let n=0;n<512;n++){let i=n/512;for(let a=0;a<e;a++){let o=a/e,s=.04+.065*Math.max(0,Math.sin(i*Math.PI));for(let[e,t,n,a,c]of r){let r=Math.min(Math.abs(o-e),1-Math.abs(o-e))/n,l=Math.abs(i-t)/a;s+=Math.exp(-(Math.max(0,r-.8)**4)*4-Math.max(0,l-.78)**4*4)*c}s=Math.min(1,s);let c=4*(n*e+a);t[c]=Math.round(255*s),t[c+1]=Math.round(255*s*.96),t[c+2]=Math.round(255*s*.91),t[c+3]=255}}let i=new n(t,e,512,y,O);return i.mapping=303,i.wrapS=u,i.magFilter=f,i.minFilter=f,i.colorSpace=pe,i.needsUpdate=!0,Ie=i}const Re=e=>`${e}
varying vec3 vLocal;
varying vec3 vWorld;
varying vec4 vQ;
// The cage's rotation at this skin point: the 4 cage points' rotations blended by where the point sits in its tet (turned to the same side first).
vec4 sbQuat() {
    ivec4 v = ivec4(texelFetch(sbTetVertsTex, sbAt(sbTetId()), 0) + 0.5);
    float b0 = 1.0 - sbBary.x - sbBary.y - sbBary.z;
    vec4 q0 = texelFetch(sbVQuatTex, sbAt(v.x), 0), q1 = texelFetch(sbVQuatTex, sbAt(v.y), 0);
    vec4 q2 = texelFetch(sbVQuatTex, sbAt(v.z), 0), q3 = texelFetch(sbVQuatTex, sbAt(v.w), 0);
    if (dot(q1, q0) < 0.0) q1 = -q1;
    if (dot(q2, q0) < 0.0) q2 = -q2;
    if (dot(q3, q0) < 0.0) q3 = -q3;
    return q0 * b0 + q1 * sbBary.x + q2 * sbBary.y + q3 * sbBary.z;
}
void main() {
    vec3 p = sbPosition();
    vLocal = position;          // the stone's own (rest) shape: the facet planes live here
    vWorld = p;
    vQ = sbQuat();
    sbWY = p.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;function ze(e,t,n,r,i={}){return new x({uniforms:{...e,uEnvironment:{value:Le()},uPlanes:{value:n.data},uPlaneCount:{value:n.count},uBack:{value:r*2},uIor:{value:i.ior??2.42},uDispersion:{value:i.dispersion??.65},uExposure:{value:i.brightness??1.66},uContrast:{value:i.contrast??1.11},uHighlight:{value:i.highlight??3.36},uTint:{value:new g(i.tint??0xffffff)},uTintStrength:{value:i.tintStrength??0}},vertexShader:Re(t),fragmentShader:`
precision highp float;
uniform float uIor, uDispersion, uExposure, uContrast, uHighlight, uTintStrength, uBack;
uniform vec3 uTint;
uniform sampler2D uEnvironment;
uniform int uPlaneCount;
uniform vec4 uPlanes[96];
varying vec3 vLocal;
varying vec3 vWorld;
varying vec4 vQ;
vec4 gQ;   // this pixel's turn from the stone's own frame to the world

vec3 turnBy(vec4 q, vec3 p) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }

vec3 sampleEnv(vec3 direction) {
  vec3 d = normalize(turnBy(gQ, direction));
  vec2 uv = vec2(atan(d.z, d.x) / 6.28318530718 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.14159265359 + 0.5);
  return texture2D(uEnvironment, uv).rgb;
}
vec3 grayEnv(vec3 direction) {
  vec3 c = sampleEnv(direction);
  return vec3(dot(c, vec3(0.299, 0.587, 0.114)));
}

// Clip a ray against the stone's facet half-spaces.
bool rayHull(vec3 origin, vec3 ray, out float nearT, out vec3 nearNormal, out float farT, out vec3 farNormal) {
  nearT = -1.0e9; farT = 1.0e9; nearNormal = vec3(0.0); farNormal = vec3(0.0);
  for (int i = 0; i < 96; ++i) {
    if (i >= uPlaneCount) break;
    vec4 p = uPlanes[i];
    float slope = dot(p.xyz, ray);
    float dist = dot(p.xyz, origin) - p.w;
    if (abs(slope) < 0.000001) {
      if (dist > 0.0) return false;
    } else {
      float t = -dist / slope;
      if (slope < 0.0) { if (t > nearT) { nearT = t; nearNormal = p.xyz; } }
      else { if (t < farT) { farT = t; farNormal = p.xyz; } }
    }
  }
  return farT >= nearT && farT > 0.0;
}

float fresnelSchlick(vec3 incident, vec3 normal, float eta) {
  float r = (1.0 - eta) / (1.0 + eta);
  r *= r;
  return clamp(r + (1.0 - r) * pow(1.0 - max(dot(-incident, normal), 0.0), 5.0), 0.0, 0.94);
}

vec3 bounceInDiamond(vec3 origin, vec3 viewRay, float eta) {
  float nearT, farT;
  vec3 nearN, farN;
  if (!rayHull(origin, viewRay, nearT, nearN, farT, farN)) return vec3(0.0);
  vec3 entering = origin + viewRay * nearT;
  vec3 reflection = grayEnv(reflect(viewRay, nearN));
  vec3 ray = refract(viewRay, nearN, 1.0 / eta);
  vec3 position = entering;
  vec3 transmission = vec3(0.0);
  for (int bounce = 0; bounce < 3; ++bounce) {   // 3 inside bounces (was 5; speed, 2026-11-07)
    vec3 rayStart = position + ray * 0.0015 * uBack * 0.25;
    float a, b;
    vec3 na, nb;
    if (!rayHull(rayStart, ray, a, na, b, nb)) break;
    vec3 exitPoint = rayStart + ray * b;
    vec3 leaveRay = refract(ray, -nb, eta);
    if (length(leaveRay) > 0.001) { transmission = grayEnv(leaveRay); break; }
    ray = reflect(ray, nb);
    position = exitPoint;
    if (bounce == 2) transmission = grayEnv(ray);
  }
  return mix(transmission, reflection, fresnelSchlick(viewRay, nearN, eta));
}

void main() {
  gQ = normalize(vQ);
  vec3 ray = turnBy(vec4(-gQ.xyz, gQ.w), normalize(vWorld - cameraPosition));   // the view ray in the stone's own frame
  vec3 origin = vLocal - ray * uBack;                                           // start well in front of the stone, as the original starts at the camera
  float nt, ft; vec3 nn, fn;
  if (!rayHull(origin, ray, nt, nn, ft, fn)) discard;
  float spread = 0.032 * uDispersion;
  vec3 optical = vec3(
    bounceInDiamond(origin, ray, uIor + spread * 0.25).r,
    bounceInDiamond(origin, ray, uIor + spread * 0.75).g,
    bounceInDiamond(origin, ray, uIor + spread).b
  );
  optical = max((optical - 0.5) * uContrast + 0.5, vec3(0.0));
  optical *= uExposure;
  optical *= mix(vec3(1.0), uTint, uTintStrength);
  vec3 facets = optical / (vec3(1.0) + optical);
  float luminance = dot(optical, vec3(0.299, 0.587, 0.114));
  vec3 glint = optical * smoothstep(1.0, 4.0, luminance) * uHighlight;
  gl_FragColor = vec4(facets + glint, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,side:0})}const Be={jelly:{soft:.5,damp:.993,weight:.9,grip:.6},dough:{soft:.6,damp:.994,weight:1.1,grip:1.2},firm:{soft:1,damp:.995,weight:1.3,grip:1},foam:{soft:.9,damp:.985,weight:.7,grip:1.2}},Ve=[[`shape-diamond`,2.7,`Studio Plastic`,`#ffffff`,`#ffffff`,`firm`],[`jelly-pill`,3.3,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-vase`,3.2,`own`,`#ffffff`,`#ffffff`,`firm`],[`jelly-donut`,2.3,`ceramic`,`#d9d6cc`,`#ece9e0`,`firm`],[`jelly-triangle`,3.2,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`jelly-cube`,3,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-fluted-vase`,3.2,`own`,`#ffffff`,`#ffffff`,`firm`],[`pebble-peach`,2.2,`felt`,`#e0137f`,`#c7106e`,`dough`],[`pebble-pearl`,2.6,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`pebble-bean`,2.5,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-tall-vase`,3.2,`own`,`#ffffff`,`#ffffff`,`firm`],[`shape-square-pillow`,2.3,`Studio Plastic`,`#ffffff`,`#ffffff`,`foam`],[`shape-bud-pillow`,2.4,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`shape-chubby-asterisk`,3.1,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-heart-balloon`,1.6,`metal`,`#c98f2c`,`#e0b24a`,`firm`],[`shape-bean-trio`,2.2,`Studio Plastic`,`#ffffff`,`#ffffff`,`foam`],[`shape-twig-cross`,2.1,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`shape-daisy`,2.6,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-wavy-strip`,2.1,`porous`,`#ec8b7c`,`#f09a86`,`foam`],[`shape-chubby-heart`,1.8,`Studio Plastic`,`#ffffff`,`#ffffff`,`foam`],[`shape-hourglass-cup`,1.6,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`shape-wiggle-worm`,2.2,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-clover-blob`,1.2,`ribbed`,`#e8743f`,`#f0955c`,`firm`],[`shape-plus-cross`,1.6,`Studio Plastic`,`#ffffff`,`#ffffff`,`foam`],[`shape-ring-stack`,1.9,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`shape-scalloped-band`,1.5,`Studio Plastic`,`#ffffff`,`#ffffff`,`dough`],[`shape-balloon-star`,1.8,`woven`,`#7d8fa8`,`#93a4ba`,`dough`],[`shape-balloon-flower`,1.4,`Studio Plastic`,`#ffffff`,`#ffffff`,`foam`],[`shape-spoke-flower`,1.7,`Studio Plastic`,`#ffffff`,`#ffffff`,`jelly`],[`shape-cloud-donut`,1.8,`yarn`,`#3a78c9`,`#5a93db`,`dough`],[`shape-twisted-column`,1.3,`Studio Plastic`,`#ffffff`,`#ffffff`,`firm`]];function He(e){if(!e)return Ve;let t=new Map(Ve.map(e=>[e[0],e])),n=Ve.filter(e=>e[2]!==`own`);return e.map((e,r)=>{let i=ye.indexOf(e),a=i>=0?i:r;return t.get(e)||[e,...n[a%n.length].slice(1)]})}const Ue=`
precision highp sampler2D;
uniform sampler2D sbPosTex, sbQuatTex, sbTetVertsTex, sbVQuatTex;
uniform int sbTetStart;
attribute float sbTet;
attribute vec3 sbBary;
varying float sbWY;   // height of the skin point, for the soft darkening near the floor
ivec2 sbAt(int i) { return ivec2(i % 256, i / 256); }
vec3 sbVert(int i) { return texelFetch(sbPosTex, sbAt(i), 0).xyz; }
int sbTetId() { return sbTetStart + int(sbTet + 0.5); }
vec3 sbPosition() {
    ivec4 v = ivec4(texelFetch(sbTetVertsTex, sbAt(sbTetId()), 0) + 0.5);
    vec3 v0 = sbVert(v.x);
    return v0 + (sbVert(v.y) - v0) * sbBary.x + (sbVert(v.z) - v0) * sbBary.y + (sbVert(v.w) - v0) * sbBary.z;
}
vec3 sbTurnBy(vec4 q, vec3 p) { return p + 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p); }
// Smooth normal: the rotation of each of the tet's 4 cage points, blended by where the skin point sits in the tet,
// so neighbouring skin points in different tets agree (one rotation per tet made the surface look rough).
vec3 sbNormal() {
    ivec4 v = ivec4(texelFetch(sbTetVertsTex, sbAt(sbTetId()), 0) + 0.5);
    float b0 = 1.0 - sbBary.x - sbBary.y - sbBary.z;
    vec3 n = sbTurnBy(texelFetch(sbVQuatTex, sbAt(v.x), 0), normal) * b0
           + sbTurnBy(texelFetch(sbVQuatTex, sbAt(v.y), 0), normal) * sbBary.x
           + sbTurnBy(texelFetch(sbVQuatTex, sbAt(v.z), 0), normal) * sbBary.y
           + sbTurnBy(texelFetch(sbVQuatTex, sbAt(v.w), 0), normal) * sbBary.z;
    return normalize(n);
}
`;function We(e,t){let n=e.replace(`#include <common>`,`#include <common>
`+Ue);return t&&(n=n.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = sbNormal();
#ifdef USE_TANGENT
vec3 objectTangent = vec3( tangent.xyz );
#endif`)),n.replace(`#include <begin_vertex>`,`vec3 transformed = sbPosition(); sbWY = transformed.y;`)}function Ge(e,t,n){let r=e.attributes.position,i=new Float32Array(r.count*3),a=new C().setFromBufferAttribute(r),o=a.getSize(new E),s=o.x>=o.y&&o.x>=o.z?0:o.y>=o.z?1:2,c=a.min.getComponent(s),l=o.getComponent(s)||1,u=new g;for(let e=0;e<r.count;e++)u.copy(t).lerp(n,(r.getComponent(e,s)-c)/l),u.toArray(i,e*3);e.setAttribute(`color`,new k(i,3))}const Ke=/* @__PURE__ */ new Set([`shape-diamond`]),qe=/* @__PURE__ */ new Set([`shape-vase`,`shape-fluted-vase`,`shape-tall-vase`,`b2-vase-a`,`b2-vase-b`,`b2-cup`,`b2-teapot-a`,`b2-teapot-b`,`b2-bust-david`,`b2-bust-veiled`,`b2-bust-nefertiti`]),Je=/* @__PURE__ */ new Map;async function P([e,,t,n,r]){let i=Ae;Je.has(e)||Je.set(e,await(await fetch(`./forms/`+e+`.json`)).json());let a=Je.get(e),o=Float32Array.from(a.v,e=>e*i),s=new _e;s.setAttribute(`position`,new k(o,3)),s.setIndex(new k(Uint32Array.from(a.i),1)),a.n?s.setAttribute(`normal`,new k(Float32Array.from(a.n),3)):s.computeVertexNormals(),a.u&&s.setAttribute(`uv`,new k(Float32Array.from(a.u),2)),Ge(s,new g(n),new g(r));let c=Pe(o,a.i,i);return s.setAttribute(`sbTet`,new k(Float32Array.from(c.attachedTets),1)),s.setAttribute(`sbBary`,new k(c.baryCoords,3)),{form:e,size:i,finish:t,color:n,kind:Be.foam,geo:s,tet:c,pic:qe.has(e)?a.t:null,gem:Ke.has(e)?Fe(a.v,a.i,i):null}}const Ye={f:Float32Array,H:Uint16Array,I:Uint32Array};function Xe(e){let t=new DataView(e).getUint32(0,!0);return{head:JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),list:([n,r,i])=>new Ye[n](e,4+t+r,i)}}const Ze=async e=>{let t=await fetch(`./forms-baked/`+e+`.bin`);if(!t.ok)throw Error(`no prepared file `+e);return Xe(await t.arrayBuffer())};async function Qe(){try{let e=await Ze(`cages`);return e.head.size===2.2?e:null}catch{return null}}async function $e(e,t){let n=t&&t.head.forms[e[0]];if(!n)return P(e);let r={};for(let e of[`tetVerts`,`tetIds`,`clearance`,`radius`])r[e]=t.list(n[e]);return{form:e[0],size:Ae,finish:e[2],color:e[3],kind:Be.foam,geo:null,tet:r,pic:null,gem:null}}async function et(e){if(e.geo)return;let t;try{t=await Ze(e.form)}catch{let t=await P([e.form,0,e.finish,e.color,e.color]);e.geo=t.geo,e.pic=t.pic,e.gem=t.gem;return}let n=t.head,r=new _e,i=(e,i,a)=>{n[i]&&r.setAttribute(e,new k(t.list(n[i]),a))};if(i(`position`,`position`,3),i(`normal`,`normal`,3),i(`uv`,`uv`,2),i(`sbTet`,`sbTet`,1),i(`sbBary`,`sbBary`,3),r.setIndex(new k(t.list(n.index),1)),Ke.has(e.form)){let t=await(await fetch(`./forms/`+e.form+`.json`)).json();e.gem=Fe(t.v,t.i,e.size)}e.pic=qe.has(e.form)?n.t:null,e.geo=r}const tt=new d,nt=e=>!!(e.gem||e.pic),rt=(e,t)=>e.gem?ae?w(t,We):ze(t,Ue,e.gem,e.size):e.pic?D(e.pic,t,We):fe(e.finish,e.color,t,We);function it(e,t,n){let r={stInvSize:{value:1/n.size},sbPosTex:{value:null},sbQuatTex:{value:null},sbVQuatTex:{value:null},sbTetVertsTex:{value:e.ext.tetVerts},sbTetStart:{value:t.tetStart}},i=n.geo?rt(n,r):tt,a=new h({depthPacking:_});a.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=We(e.vertexShader,!1)},a.customProgramCacheKey=()=>`shakeskinD`;let o=new c(n.geo||new _e,i);o.customDepthMaterial=a,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1,o.visible=!1;let s=()=>{r.sbPosTex.value=e.posTexture,r.sbQuatTex.value=e.quatTexture,r.sbVQuatTex.value=e.vertQuatTexture};return o.onBeforeRender=s,o.onBeforeShadow=s,o.userData.orig=i,o.userData.uniforms=r,o}const at=ge.map(e=>({file:e[0],label:e[0],group:e[1],swatch:e[3]?`radial-gradient(circle at 35% 30%, #fff8, ${e[3]} 60%)`:`radial-gradient(circle at 35% 30%, #fff, #bcd8ee 60%, #7fa4c4)`})),ot=`shakeScene2`,F=new Map(A.map(e=>[e.form,e])),I=new Map(at.map(e=>[e.file,e])),st=e=>I.has(e)?e:null,ct=e=>{try{localStorage.setItem(ot,JSON.stringify(e))}catch{}},lt=`shakeMax`,ut=()=>Math.max(1,Math.min(40,+localStorage.getItem(lt)||10)),L=`shakeCopies`;function dt(){let e={};try{e=JSON.parse(localStorage.getItem(L)||`{}`)||{}}catch{}return A.map(t=>Math.max(1,Math.min(40,Math.round(+e[t.form])||1)))}function R(e){let t=z(e),n=ut(),r=0;for(let e of t)e.on&&++r>n&&(e.on=!1);return t}function z(e){let t=new URLSearchParams(location.search).get(`scene`);if(t){let e=new Map(t.split(`,`).map(e=>e.split(`~`)).filter(([e])=>F.has(e)).map(([e,t])=>[e,st(t)]));if(e.size)return A.map(t=>({form:t.form,on:e.has(t.form),colour:e.get(t.form)??null}))}let n=null;try{n=JSON.parse(localStorage.getItem(ot)||`null`)}catch{}if(Array.isArray(n)&&n.some(e=>e&&e.form in Object.fromEntries(F))){let e=new Map(n.filter(Boolean).map(e=>[e.form,e]));return A.map(t=>{let n=e.get(t.form);return{form:t.form,on:!!n&&n.on!==!1,colour:n?st(n.colour):null}})}return A.map((t,n)=>({form:t.form,on:n<ut(),colour:st(e[n])}))}function ft({state:e,gear:t,onToggle:n,onPaint:r,onTarget:i,onShow:a}){let o=document.getElementById(`menu`),s=e=>document.getElementById(e),c=`models`,l=null,u=dt(),d=()=>e.filter(e=>e.on),f=()=>e.reduce((e,t,n)=>e+(t.on?u[n]:0),0),p=u.slice(),m=()=>u.some((e,t)=>e!==p[t]),h=()=>{let e={};A.forEach((t,n)=>{u[n]>1&&(e[t.form]=u[n])});try{localStorage.setItem(L,JSON.stringify(e))}catch{}g(),location.reload()},g=()=>ct(e),_=t=>{try{localStorage.setItem(lt,String(t))}catch{}for(let n=e.length-1;n>=0&&f()>t;n--)e[n].on&&w(n,!1);g(),y()},v=e=>e?I.get(e)?.label:`Default finish`;function y(){o.dataset.page=c,l!==null&&!e[l].on&&(l=null);for(let e of s(`tabs`).children)e.setAttribute(`aria-selected`,String(e.dataset.page===c));[...s(`gridModels`).children].forEach((t,n)=>t.firstChild.setAttribute(`aria-pressed`,String(e[n].on))),s(`onCount`).textContent=`${f()} in the box (most ${ut()})`,a&&a(l);let t=d(),n=new Set(t.map(e=>e.colour)).size===1,r=l===null?n?t[0]?.colour:void 0:e[l].colour;for(let e of s(`gridColours`).children)e.setAttribute(`aria-pressed`,String(r!==void 0&&e.dataset.key===(r??``)));s(`targetAll`).setAttribute(`aria-pressed`,String(l===null)),s(`targetName`).textContent=l===null?`All models${r===void 0?``:`: `+v(r)}`:`${F.get(e[l].form).label}: ${v(e[l].colour)}`}let b=(e,t)=>{l=e,y(),!t&&i&&i(e)},x=e=>{if(!e&&m())return h();o.classList.toggle(`open`,e),o.inert=!e,t.setAttribute(`aria-expanded`,String(e)),e&&y()},S=()=>o.classList.contains(`open`);t.onclick=()=>x(!S()),s(`targetAll`).onclick=()=>b(null);for(let e of s(`tabs`).children)e.onclick=()=>{c=e.dataset.page,y()};addEventListener(`keydown`,e=>{e.key===`Escape`&&x(!1)});let C=()=>{let e=s(`onCount`);e.textContent=`Full (${ut()} in the box)`,setTimeout(y,1500)},w=(t,r)=>{e[t].on!==r&&(e[t].on=r,n(t,r))};A.forEach((t,n)=>{let r=document.createElement(`button`);r.type=`button`,r.className=`model`,r.title=t.label,r.setAttribute(`aria-label`,t.label),r.innerHTML=`<img src="./thumbs/${t.form}.jpg" alt="" loading="lazy" width="112" height="112">`,r.onclick=()=>{!e[n].on&&f()+u[n]>ut()?C():(w(n,!e[n].on),g(),y())};let i=document.createElement(`button`);i.type=`button`,i.className=`tgear`,i.setAttribute(`aria-label`,`Edit `+t.label),i.innerHTML=`<svg viewBox="0 0 24 24"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,i.onclick=()=>{if(!e[n].on){if(f()+u[n]>ut()){C();return}w(n,!0),g()}b(n),c=`edit`,y()};let a=document.createElement(`div`);a.className=`tile`,a.append(r,i),s(`gridModels`).append(a)}),s(`back`).onclick=()=>{c=`models`,y()},s(`allOn`).onclick=()=>{e.forEach((e,t)=>w(t,!0)),g(),y()},s(`allOff`).onclick=()=>{e.forEach((e,t)=>w(t,!1)),g(),y()};let T=(t,n,i)=>{let a=document.createElement(`button`);a.type=`button`,a.className=`ball`,a.dataset.key=t,a.innerHTML=n,a.title=i,a.setAttribute(`aria-label`,i),a.onclick=()=>{let n=t||null;l===null?d().forEach(e=>{e.colour=n}):e[l].colour=n,g(),r(),y()},s(`gridColours`).append(a)};T(``,`<span>Default</span>`,`Default finish`);let ee=null;for(let e of at){if(ee!==e.group){ee=e.group;let t=document.createElement(`div`);t.className=`grp`,t.textContent=ee,s(`gridColours`).append(t)}T(e.file,`<i style="background:${e.swatch}"></i><span>${e.label}</span>`,e.label)}return s(`reset`).onclick=()=>{try{for(let e of[ot,`shakeFeel`,`shakeAllFinish`])localStorage.removeItem(e)}catch{}location.href=location.pathname},y(),{setMax:_,target:()=>l,applyTo(t,n){e[t]&&(e[t].colour=st(n)||null,g(),r(),y())},applyAll(e){let t=st(e)||null;l=null,d().forEach(e=>{e.colour=t}),g(),r(),y()},pick(t){S()&&c===`edit`&&e[t]?.on&&b(t)},set(e){b(e,!0)},isOpen:S}}const pt=.22,mt=.6;function ht(e){let t=Math.hypot(e[0],e[1]),n=Math.hypot(e[0],e[1],e[2])||1,r=t/n,i=t>1e-6?n*Math.min(1,Math.max(0,(r-.03)/.22))/t:0;return[e[0]*i,e[1]*i,e[2]]}var gt=class{constructor(){this.gravity=[0,-20,0],this.tilt=[0,-20,0],this.strength=2.5,this.sensor=`waiting`,this.raw=null,this.grav=null,this.low=null,this.hold=null,this.throwing=null,this.following=0,this.readings=0,this.last=0,this.pcShake=0,this.held=!1,this.flip=0,this.jolt=[0,0,0],this.keys={x:0,y:0},this.useSensor=localStorage.getItem(`shakeGyro`)!==`off`,this.onMotion=e=>this.reading(e),window.isSecureContext?`DeviceMotionEvent`in window?addEventListener(`devicemotion`,this.onMotion):this.sensor=`none`:this.sensor=`insecure`,addEventListener(`squishy-native-motion`,e=>this.reading({accelerationIncludingGravity:e.detail}))}async askPermission(){typeof window.DeviceMotionEvent?.requestPermission==`function`&&await DeviceMotionEvent.requestPermission()}reading(e){let t=e.accelerationIncludingGravity;if(!t||t.x===null)return;let n=((screen.orientation?.angle??window.orientation??0)%360+360)%360,r=t.x,i=t.y;n===90?(r=-t.y,i=t.x):n===180?(r=-t.x,i=-t.y):n===270&&(r=t.y,i=-t.x);let a=/iPad|iPhone|iPod/.test(navigator.userAgent)?-1:1;this.raw=[-r*a,-i*a,-t.z*a];let o=e.acceleration;if(o&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&Number.isFinite(o.z)){let e=o.x,t=o.y;n===90?(e=-o.y,t=o.x):n===180?(e=-o.x,t=-o.y):n===270&&(e=o.y,t=-o.x),this.grav=[this.raw[0]+e*a,this.raw[1]+t*a,this.raw[2]+o.z*a]}else this.grav=null;this.readings++,this.sensor=`on`,this.last=performance.now()}startShake(){this.held=!0,this.pcShake=Math.max(this.pcShake,.5)}stopShake(){this.held=!1}readApp(){let e=window.SquishyMotion;if(!e)return;let t=String(e.read()).split(`,`).map(Number);t.length<7||t[0]===this.appCount||(this.appCount=t[0],this.reading({accelerationIncludingGravity:{x:t[1],y:t[2],z:t[3]},acceleration:Number.isFinite(t[4])?{x:t[1]-t[4],y:t[2]-t[5],z:t[3]-t[6]}:null}))}throwNow(e,t,n){let r=this.throwing;if(r&&(r.age+=e,r.age>=pt&&(r=this.throwing=null)),n>6){let e=t.map(e=>e/n),i=r?e[0]*r.dir[0]+e[1]*r.dir[1]+e[2]*r.dir[2]:0;!r||i<-.2&&r.age>.06?r=this.throwing={dir:e,w:n,age:0}:i>0&&n>r.w&&(r.dir=e,r.w=n)}if(!r)return[0,0,0];let i=110*Math.min(1,r.w/18)*(1-r.age/pt);return r.dir.map(e=>e*i)}update(e){this.readApp();let t=20/9.81,n=[0,-20,0];if(this.useSensor&&this.raw&&performance.now()-this.last<500){let r=this.grav||this.raw;this.low||(this.low=r.slice(),this.slow=r.slice());let i=Math.min(1,e/(this.grav?.03:.3)),a=Math.min(1,e/.2);for(let e=0;e<3;e++)this.low[e]+=(r[e]-this.low[e])*i,this.slow[e]+=(this.low[e]-this.slow[e])*a;let o=this.hold?Math.hypot(...this.low.map((e,t)=>e-this.hold[t])):99,s=Math.hypot(...this.low.map((e,t)=>e-this.slow[t]));o>.7||this.following>0&&s>.3?this.following=.25:this.following-=e,this.following>0&&(this.hold=this.low.slice());let c=this.raw.map((e,t)=>e-(this.grav||this.low)[t]),l=Math.hypot(...c),u=l>mt?(l-mt)/l:0,d=ht(this.hold),f=this.throwNow(e,c,l);for(let e=0;e<3;e++)n[e]=(d[e]+c[e]*u*this.strength)*t+f[e]}else this.throwing=null,this.following=0;(this.keys.x||this.keys.y)&&(n[0]=this.keys.x*20*.8,n[1]=(-1+this.keys.y*.8)*20),this.held&&(this.pcShake=.25);let r=this.useSensor&&this.low&&performance.now()-this.last<500;if(this.tilt=r&&this.hold&&!(this.keys.x||this.keys.y)?ht(this.hold).map(e=>e*t):n.slice(),this.pcShake>0){if(this.pcShake-=e,this.flip-=e,this.flip<=0){this.flip=.22;let e=[Math.random()-.5,Math.random()-.5,Math.random()-.5],t=Math.hypot(...e)||1,n=this.jolt[0]>0?-1:1;this.jolt=[Math.abs(e[0]/t)*n*55,e[1]/t*30+(this.jolt[1]>0?-22:22),e[2]/t*30]}for(let e=0;e<3;e++)n[e]+=this.jolt[e]}let i=Math.hypot(...n);this.gravity=i>300?n.map(e=>e*300/i):n}};const _t=e=>document.getElementById(e),vt={exposure:1,env:1,sun:1.6,sunX:-5,sunY:5,sunZ:0,up:7,wall:.22,sunCol:`#fff6ee`,shadow:.8,shadowCol:`#3a3a3d`,soft:5,sat:1,gain:1,bg:null},yt={exposure:1.2,env:1.3,sun:1.4,sunX:-5,sunY:5,sunZ:0,up:7,wall:.18,sunCol:`#fff0e4`,shadow:.6,shadowCol:`#a86a8c`,soft:9,sat:1.3,gain:1.15,bg:`Coral`},bt=[[`exposure`,`Brightness`,.5,2,.05,2],[`env`,`Reflections`,0,2.5,.05,2],[`sun`,`Lamp strength`,0,4,.05,2],[`up`,`Lamp height`,0,20,.5,1],[`sunX`,`Lamp left/right`,-25,25,.5,1],[`sunY`,`Lamp up/down`,-25,25,.5,1],[`sunZ`,`Lamp front/back`,-25,25,.5,1],[`wall`,`Wall shadow`,0,1,.01,2],[`shadow`,`Toy-on-toy shadow`,0,1,.02,2],[`soft`,`Shadow softness`,1,24,1,0],[`sat`,`Toy colour`,.4,1.8,.05,2],[`gain`,`Toy brightness`,.5,1.8,.05,2]],B=[[`sunCol`,`Lamp colour`]];function xt(e){let{renderer:t,scene:n,sun:r,ground:i,lightSide:a}=e,o={...vt};try{Object.assign(o,JSON.parse(localStorage.getItem(`shakeLight8`)||`{}`))}catch{}let s=_t(`pageLight`),c={},l={},u=()=>{t.toneMappingExposure=o.exposure,n.environmentIntensity=o.env,e.envOn=o.env,r.intensity=o.sun,r.color.set(o.sunCol),r.shadow.radius=o.soft,a.set(o.sunX,o.sunY,o.sunZ),e.setUp?.(o.up),e.setWall?.(o.wall),r.shadow.intensity=o.shadow,me.sbSat.value=o.sat,me.sbGain.value=o.gain,o.bg&&e.setBg&&e.setBg(o.bg),localStorage.setItem(`shakeLight8`,JSON.stringify(o))},d=()=>{for(let[e,,,,,t]of bt)l[e].value=o[e],c[e].textContent=(+o[e]).toFixed(t);for(let[e]of B)l[e].value=o[e]};s.classList.add(`scroll`);let f=document.createElement(`div`);f.className=`acts2`;for(let[e,t]of[[`Candy look`,yt],[`Original`,vt]]){let n=document.createElement(`button`);n.type=`button`,n.textContent=e,n.onclick=()=>{o={...t},d(),u()},f.append(n)}s.append(f);for(let[e,t,n,r,i]of bt){let a=document.createElement(`label`);a.className=`set`;let d=document.createElement(`span`);d.textContent=t;let f=document.createElement(`input`);f.type=`range`,f.min=n,f.max=r,f.step=i;let p=document.createElement(`output`);f.oninput=()=>{o[e]=+f.value,p.textContent=(+f.value).toFixed(bt.find(t=>t[0]===e)[5]),u()},l[e]=f,c[e]=p,a.append(d,f,p),s.append(a)}for(let[e,t]of B){let n=document.createElement(`label`);n.className=`set`;let r=document.createElement(`span`);r.textContent=t;let i=document.createElement(`input`);i.type=`color`,i.oninput=()=>{o[e]=i.value,u()},l[e]=i,n.append(r,i),s.append(n)}let p=document.createElement(`div`);return p.className=`set foot`,p.innerHTML=`<span>Reflections show on shiny finishes</span>`,s.append(p),d(),u(),{get envUser(){return o.env},applyEnv:()=>{n.environmentIntensity=o.env},rows:bt,values:()=>({...o}),set:e=>{Object.assign(o,e),d(),u()},reset:()=>{o={...vt},d(),u()}}}const St=[{key:`standard`,label:`Standard`,softness:40,bounce:0,damp:.994,weight:1,grip:1},{key:`original`,label:`Original`,softness:0,bounce:0,damp:.999,weight:1,grip:1},{key:`rubber`,label:`Rubber`,softness:5,bounce:65,damp:.9985,weight:1,grip:1.3},{key:`foam`,label:`Foam`,softness:0,bounce:0,damp:.985,weight:.6,grip:1.2},{key:`gel`,label:`Gel`,softness:80,bounce:14,damp:.997,weight:1,grip:.8}],Ct=new Map(St.map(e=>[e.key,e])),wt=`shakeFeel2`,V=(e=`foam`)=>{let t=Ct.get(e);return{base:e,mat:e,softness:t.softness,bounce:t.bounce,size:100}};function Tt(){let e={};try{e=JSON.parse(localStorage.getItem(wt)||`{}`)||{}}catch{}return A.map(t=>{let n=e[t.form];if(!n||!Ct.has(n.base))return V();n.mat===`foam`&&(+n.softness==28||+n.softness==10)&&(n.softness=0);let r=(e,t)=>Number.isFinite(+e)?Math.max(0,Math.min(100,+e)):t;return{base:n.base,mat:Ct.has(n.mat)?n.mat:null,softness:r(n.softness,40),bounce:r(n.bounce,0),size:Number.isFinite(+n.size)?Math.max(50,Math.min(150,+n.size)):100}})}function Et(e){let t=Ct.get(e.base);return{soft:1-e.softness/100*.75,rebound:e.bounce/100*.7,damp:t.damp,weight:t.weight,grip:t.grip}}function Dt({state:e,feels:t,apply:n,resize:r,onTarget:i}){let a=e=>document.getElementById(e),o=a(`menu`),s=null,c=()=>{let e={};A.forEach((n,r)=>{e[n.form]=t[r]});try{localStorage.setItem(wt,JSON.stringify(e))}catch{}},l=()=>s===null?e.map((e,t)=>t).filter(t=>e[t].on):[s],u=e=>e.every(n=>[`base`,`mat`,`softness`,`bounce`,`size`].every(r=>t[n][r]===t[e[0]][r]));function d(){s!==null&&!e[s].on&&(s=null);let n=l(),r=n.length?t[n[0]]:V(),i=u(n);[...a(`feelMat`).children].forEach((e,t)=>e.setAttribute(`aria-pressed`,String(i&&r.mat===St[t].key))),a(`feelSoft`).value=String(r.softness),a(`feelSoftVal`).textContent=Math.round(r.softness),a(`feelBounce`).value=String(r.bounce),a(`feelBounceVal`).textContent=Math.round(r.bounce),a(`feelSize`).value=String(r.size),a(`feelSizeVal`).textContent=Math.round(r.size)+`%`}let f=e=>{for(let r of l())e(t[r]),n(r);c(),d()};St.forEach(e=>{let t=document.createElement(`button`);t.type=`button`,t.textContent=e.label,t.onclick=()=>f(t=>{let n=t.size;Object.assign(t,V(e.key)),t.size=n}),a(`feelMat`).append(t)}),a(`feelSoft`).oninput=()=>f(e=>{e.softness=+a(`feelSoft`).value,e.mat=null}),a(`feelBounce`).oninput=()=>f(e=>{e.bounce=+a(`feelBounce`).value,e.mat=null}),a(`feelSize`).oninput=()=>f(e=>{e.size=+a(`feelSize`).value}),a(`feelSize`).onchange=()=>l().forEach(r),a(`feelReset`).onclick=()=>{let e=l();f(e=>Object.assign(e,V())),e.forEach(r)};let p=e=>{A.forEach((r,i)=>{e(t[i]),n(i)}),c(),d()},m=()=>{let e=t[0];a(`allSoft`).value=String(e.softness),a(`allSoftVal`).textContent=Math.round(e.softness),a(`allBounce`).value=String(e.bounce),a(`allBounceVal`).textContent=Math.round(e.bounce)};a(`allSoft`).oninput=()=>p(e=>{e.softness=+a(`allSoft`).value,e.mat=null,a(`allSoftVal`).textContent=Math.round(e.softness)}),a(`allBounce`).oninput=()=>p(e=>{e.bounce=+a(`allBounce`).value,e.mat=null,a(`allBounceVal`).textContent=Math.round(e.bounce)}),m();for(let e of a(`tabs`).children)e.addEventListener(`click`,()=>{e.dataset.page===`edit`&&d()});return a(`gear`).addEventListener(`click`,()=>{o.dataset.page===`edit`&&d()}),d(),{set(e){s=e,d()}}}const H=(...e)=>e,Ot={"land-soft":H(`family-rubber-3`,`family-rubber-4`,`rubber-test-9-4`,`owner2-4-4`,`extra-4`,`extra-5`,`extra-6`),"land-hard":H(`owner-5-1`,`owner2-2-1`,`rubber2-1-1`,`rubber2-1-4`,`rubber2-2-3`,`rubber2-3-2`,`family-rubber-1`,`family-rubber-5`,`rubber-test-11-3`,`rubber-test-11-4`),"bump-toy":H(`owner-2-2`,`owner-2-3`,`owner2-7-3`,`bump-toy-1`,`bump-toy-2`,`bump-toy-3`,`clean-bump-2`,`clean-bump-3`),"bump-wall":H(`bump-wall-1`,`bump-wall-2`,`bump-wall-3`,`extra-9`,`extra-10`,`extra-11`,`extra-12`)},kt={"land-soft":H(`owner-3-1`,`owner-3-3`,`foam-test-4`,`foam-test-5`,`foam-test-6`,`foam-test-9`),"land-hard":H(`foam-test-8`,`foam-test-10`,`foam-test-11`,`foam-test-12`,`family-foam-1`,`family-foam-3`,`family-foam-4`,`family-foam-yours`),"bump-toy":H(`owner-4-3`,`owner-4-4`),"bump-wall":H(`owner-4-3`,`owner-4-4`)},At={"glass-bounce":H(`owner2-5-2`,`owner2-5-3`,`owner-6-3`,`glass-bounce-1`,`glass-bounce-2`,`glass-bounce-3`),"glass-slide":H(`owner2-6-1`,`owner2-6-4`,`extra-8`,`extra-16`)};let U={rubber:{...Ot,...At},foam:{...kt,...At}};const jt=()=>window.__vol!==void 0&&isFinite(+window.__vol)?+window.__vol:.54;function Mt(e,t,n,r=e=>n[e].kind===Be.foam){let i=null,a=null,o=null,s=localStorage.getItem(`shakeSound`)!==`0`,c={},l=!1,u=0,d=0,f=0,p=document.getElementById(`sound`);p&&(p.checked=s,p.onchange=()=>{s=p.checked;try{localStorage.setItem(`shakeSound`,s?`1`:`0`)}catch{}a&&(a.gain.value=s?jt():0)});let m=!new URLSearchParams(location.search).has(`newsoundsonly`),h=/* @__PURE__ */ new Set;async function g(){try{let e=await(await fetch(`./sfx-map.json`)).json(),t={rubber:{},foam:{}};for(let[n,r]of Object.entries(e))r.verdict!==`DELETE`&&(m||n.startsWith(`new-`))&&t[r.family]&&[`land-soft`,`land-hard`,`bump-toy`,`bump-wall`,`glass-bounce`,`glass-slide`].includes(r.category)&&(t[r.family][r.category]=t[r.family][r.category]||[]).push(n);U=t}catch{}for(let e of Object.values(U))for(let t of Object.values(e))for(let e of t)h.add(e);await Promise.all([...h].map(async e=>{try{let t=await fetch(`./sfx/${e}.mp3`),n=await i.decodeAudioData(await t.arrayBuffer()),r=n.getChannelData(0),a=0,o=0;for(let e=0;e<r.length;e++)a=Math.max(a,Math.abs(r[e]));for(;o<r.length&&Math.abs(r[o])<a*.15;)o++;n.onset=Math.max(0,o/n.sampleRate-.005),n.boost=.35/(a||1),n.file=e,c[e]=n}catch{}})),l=!0}function _(){if(!i){i=new(window.AudioContext||window.webkitAudioContext)({latencyHint:`interactive`}),a=i.createGain(),a.gain.value=s?jt():0,setInterval(()=>{s&&a&&window.__vol!==void 0&&(a.gain.value=jt())},200);let e=i.createBiquadFilter(),t=i.createBiquadFilter(),n=i.createDynamicsCompressor();e.type=`highpass`,e.frequency.value=70,t.type=`lowpass`,t.frequency.value=550,t.Q.value=.6,n.threshold.value=-20,n.ratio.value=6,n.attack.value=.002,n.release.value=.15,a.connect(e),e.connect(t),t.connect(n),n.connect(i.destination),o=i.createAnalyser(),o.fftSize=2048,n.connect(o),g()}if(i.state!==`running`){i.resume();let e=i.createBuffer(1,1,22050),t=i.createBufferSource();t.buffer=e,t.connect(i.destination),t.start(0)}}for(let e of[`pointerdown`,`pointerup`,`touchstart`,`touchend`,`click`,`keydown`])addEventListener(e,_,{capture:!0,passive:!0});try{_()}catch{}let v=0,y={};function b(e,{f:t=500,q:n=.7,gain:r=1,att:o=.003,dec:s=.08}){t*=.7,s*=1.6,r*=.6,o*=1.5;let c=s*5+.05,l=Math.round(c*100);if(!y[l]){let e=i.createBuffer(1,Math.ceil(i.sampleRate*c),i.sampleRate),t=e.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;y[l]=e}let d=i.createBufferSource();d.buffer=y[l];let f=i.createBiquadFilter();f.type=`lowpass`,f.frequency.value=t,f.Q.value=n;let p=i.createGain();p.gain.setValueAtTime(1e-4,e),p.gain.linearRampToValueAtTime(r,e+o),p.gain.exponentialRampToValueAtTime(1e-4,e+o+s),d.connect(f),f.connect(p),p.connect(a),u++,d.onended=()=>u--,d.start(e),d.stop(e+o+s+.05)}let x=(e,t,n)=>e+(t-e)*n;function S(e,t,n){let r=i.currentTime+.005+v;if(e===`bump`){b(r,{f:x(520,260,n),gain:.8*(.2+t*.8),dec:.07}),b(r,{f:130,q:.5,gain:.8*(.2+t*.8),dec:.1,att:.005});return}let a=x(.07,.14,n);for(let[e,i]of[[0,1],[a,.4]])b(r+e,{f:x(420,190,n),gain:i*(.3+t),dec:x(.07,.15,n)}),b(r+e,{f:x(150,95,n),q:.5,gain:1.4*i*(.3+t),dec:x(.1,.22,n),att:.005})}let C=[],w=0,T=0,ee=-9;setInterval(()=>{let e=window.__shake&&window.__shake.held;e&&e.id!==null&&(ee=performance.now())},30);function te(e,t,o){let l=window.__shake&&window.__shake.held;if(l&&l.id!==null&&(ee=performance.now()),e!==`bump-toy`&&performance.now()-ee<350||!s||!i||i.state!==`running`||u>=10)return;let p=!!(o&&n&&n[o.id]&&r(o.id)),m=U[p?`foam`:`rubber`],h=e=>(e||[]).map(e=>c[e]).filter(Boolean),g=r=>{if(f++,ne){let i=n&&n[o&&o.id],a={t:+d.toFixed(2),toy:i?i.form:`?`,family:p?`foam`:`rubber`,what:e,file:r,hit:+t.toFixed(2)};window.__soundLog.push(a),ae(a)}};if(e===`bump-toy`||!p&&(e===`land-soft`||e===`land-hard`)&&Math.random()<.5){e===`bump-toy`?S(`bump`,t*.4,.95):S(`double`,t,.5),g(`synth-`+(e===`bump-toy`?`bump`:`double`));return}let _={"land-soft":[`land-soft`,`land-hard`],"bump-wall":[`bump-wall`,`bump-toy`,`land-hard`],"land-hard":[`land-hard`]}[e]||[e],y=[];for(let e of _)if(y=h(m[e]),y.length||(y=h(U.rubber[e])),y.length||(y=h(U.foam[e])),y.length)break;if(!y.length){e!==`bump-toy`&&(S(`double`,t,.5),g(`synth-double`));return}let b=i.createBufferSource(),x=i.createGain(),C;do C=y[Math.random()*y.length|0];while(y.length>1&&C===le[e]);le[e]=b.buffer=C,b.playbackRate.value=(1-.1*t)*(.9+Math.random()*.22);let w=(b.buffer.boost||1)*(.25+.5*t)*(.85+Math.random()*.15)*(e===`bump-wall`?.6:1),T=i.currentTime+v;x.gain.setValueAtTime(0,T),x.gain.linearRampToValueAtTime(w,T+.004),x.gain.setValueAtTime(w,T+.3),x.gain.linearRampToValueAtTime(0,T+.7),g(b.buffer.file),b.connect(x),x.connect(a),u++,b.onended=()=>u--,b.start(T,b.buffer.onset||0),b.stop(T+.72)}let ne=new URLSearchParams(location.search).has(`soundlog`);window.__soundLog=[];let re=null,ie=[];function ae(e){re||(re=document.createElement(`pre`),re.style.cssText=`position:fixed;left:6px;right:6px;top:64px;margin:0;padding:6px 8px;background:#14171b;color:#fff;font:12px/1.35 system-ui;border-radius:8px;z-index:50;pointer-events:none;white-space:pre-wrap`,document.body.append(re)),ie.push(`${e.t}s ${e.toy} [${e.family}] ${e.what} ${e.file} hit ${e.hit}`),ie.length>8&&ie.shift(),re.textContent=`sounds played: ${window.__soundLog.length}\n`+ie.join(`
`)}let oe=0,se=-9,ce=-9,le={},ue=()=>{let e=+window.__lat;return Number.isFinite(e)&&window.__lat!==void 0?e:.03};new URLSearchParams(location.search).get(`lat`)!==null&&(window.__lat=+new URLSearchParams(location.search).get(`lat`));let de=+(window.__heldHit??3),fe=.06,pe=.6,me=.7,E=/* @__PURE__ */ new Map;function D(n,r,i){let a=e.gravity,o=Math.hypot(a[0],a[1],a[2])||1,s=[a[0]/o,a[1]/o,a[2]/o],c=e.box,l=e.eye?e.eye[1]:0,u=[];for(let a of t){if(!a.active||!a.tetCount||a.tetStart+a.tetCount>i)continue;let t=a.tetCount,o=a.tetStart*4,s=e.bScale[a.id],c=[],l=0,d=0,f=0;for(let e=0;e<t;e++){let t=a.tet.radius[e]*s;if(!(t>0))continue;let n=r[o+e*4],i=r[o+e*4+1],u=r[o+e*4+2];c.push([n,i,u,t]),l+=n,d+=i,f+=u}if(!c.length)continue;l/=c.length,d/=c.length,f/=c.length;let p=0;for(let e of c)p=Math.max(p,Math.hypot(e[0]-l,e[1]-d,e[2]-f)+e[3]);let m=E.get(a);m||E.set(a,m={c:null,v:[0,0,0],touch:/* @__PURE__ */ new Map,last:/* @__PURE__ */ new Map});let h=m.c?[(l-m.c[0])/n,(d-m.c[1])/n,(f-m.c[2])/n]:[0,0,0],g=m.v;u.push({b:a,S:m,balls:c,cen:[l,d,f],R:p,v:h,vBefore:g})}let f=(e,t,n,r,i)=>{let a=e.S;if(a.touch.set(t,!0),n<(r===`toy`?me:pe)||d-(a.last.get(t)||-9)<.12)return;a.last.set(t,d),C.push({kind:r,key:t,speed:n,dly:v,gap:w,tc:T,cen:e.cen.slice(),at:performance.now()}),C.length>40&&C.shift();let o=Math.min(1,n/14);if(r===`toy`){if(d-se<.05||performance.now()-ee<350&&n<de)return;se=d,te(`bump-toy`,o,e.b)}else te(r===`ground`?o>.5?`land-hard`:`land-soft`:`bump-wall`,o,e.b)},p=[[`floor`,[0,1,0]],[`left`,[1,0,0]],[`right`,[-1,0,0]],[`back`,[0,0,1]]];for(let t of u){let n={floor:1e9,left:1e9,right:1e9,back:1e9};for(let[r,i,a,o]of t.balls){let t=l>0?(l-a)/(l-c[2]):1,s=c[2]-a,u=e.eye?e.eye[0]:0,d=e.wallOff||[0,0,0,0],f=e.wallTilt||[0,0,0,0],p=u+(-c[1]-u)*t-d[2]-f[2]*s,m=-c[0]*t-d[0]-f[0]*s,h=c[0]*t+d[1]+f[1]*s;n.floor=Math.min(n.floor,i-o-p),n.left=Math.min(n.left,r-o-m),n.right=Math.min(n.right,h-(r+o)),n.back=Math.min(n.back,a-o+c[2])}for(let[e,r]of p){let i=t.S.touch.get(e)||!1,o=-(t.vBefore[0]*r[0]+t.vBefore[1]*r[1]+t.vBefore[2]*r[2]),c=Math.max(0,-(a[0]*r[0]+a[1]*r[1]+a[2]*r[2])),l=Math.max(0,n[e]-fe),u=o>.05||c>.5?c>.01?(-Math.max(o,0)+Math.sqrt(Math.max(o,0)**2+2*c*l))/c:l/o:1e9;n[e]<fe||u<.5&&o>=pe?i||(v=n[e]<fe?0:Math.max(0,u-ue()),w=n[e],T=u,f(t,e,o,r[0]*s[0]+r[1]*s[1]+r[2]*s[2]<-.7?`ground`:`wall`),v=0):n[e]>.31&&t.S.touch.set(e,!1)}}let m=e=>Math.max(Math.hypot(...e.v),Math.hypot(...e.vBefore)),h=/* @__PURE__ */ new Set,g=/* @__PURE__ */ new Set,_=/* @__PURE__ */ new Set;for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length;t++){let n=u[e],r=u[t];Math.hypot(n.cen[0]-r.cen[0],n.cen[1]-r.cen[1],n.cen[2]-r.cen[2])>=n.R+r.R||(g.add(e*4096+t),m(n)+m(r)<me*.8||(h.add(e*4096+t),_.add(e),_.add(t)))}let y=0;for(let e of _)for(let t of u[e].balls)t[3]>y&&(y=t[3]);let b=Math.max(2*y,.05),x=/* @__PURE__ */ new Map,S=/* @__PURE__ */ new Set,ne=(e,t,n)=>((e+512)*1024+(t+512))*1024+(n+512);for(let e of _)for(let t of u[e].balls){let n=ne(Math.floor(t[0]/b),Math.floor(t[1]/b),Math.floor(t[2]/b)),r=x.get(n);r||x.set(n,r=[]),r.push(t,e)}for(let e of _){let t=u[e];if([...h].some(t=>(t/4096|0)===e))for(let n of t.balls){let t=Math.floor(n[0]/b),r=Math.floor(n[1]/b),i=Math.floor(n[2]/b);for(let a=t-1;a<=t+1;a++)for(let t=r-1;t<=r+1;t++)for(let r=i-1;r<=i+1;r++){let i=x.get(ne(a,t,r));if(i)for(let t=0;t<i.length;t+=2){let r=i[t+1],a=e*4096+r;if(r<=e||!h.has(a)||S.has(a))continue;let o=i[t],s=n[0]-o[0],c=n[1]-o[1],l=n[2]-o[2],u=n[3]+o[3]-.01;u>0&&s*s+c*c+l*l<u*u&&S.add(a)}}}}for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length;t++){let n=u[e],r=u[t],i=`toy`+n.b.id+`-`+r.b.id,a=e*4096+t;if(g.has(a)&&!h.has(a))continue;let o=S.has(a),s=n.S.touch.get(i)||!1;o&&!s?f(n,i,Math.hypot(n.vBefore[0]-r.vBefore[0],n.vBefore[1]-r.vBefore[1],n.vBefore[2]-r.vBefore[2]),`toy`):o||n.S.touch.set(i,!1)}for(let e of u)e.S.c=e.cen,e.S.v=e.v}window.__audioState=()=>({ctx:i&&i.state,on:s,heard:f,an:o,loaded:Object.keys(c).length});let he=document.getElementById(`soundNote`);return setInterval(()=>{he&&(he.textContent=i?i.state===`running`?l?s?`ready`:`off`:`loading`:`tap again`:`tap the screen`)},500),(()=>{if(new URLSearchParams(location.search).get(`debug`)!==`1`)return;let t=document.createElement(`canvas`),n=document.createElement(`div`),r=!1;try{r=localStorage.getItem(`shakeSoundDebug`)===`0`}catch{}t.style.cssText=`position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99999`,n.style.cssText=`position:fixed;left:6px;top:200px;z-index:100000;font:12px monospace;color:#003c3c;background:#ffffffcc;padding:4px 6px;white-space:pre;border:1px solid #2ee;max-width:96vw`,n.onclick=()=>{r=!r;try{localStorage.setItem(`shakeSoundDebug`,r?`0`:`1`)}catch{}},document.body.append(t,n);let i=(e,t,n,r)=>{let i=e.matrixWorldInverse.elements,a=e.projectionMatrix.elements,o=i[0]*t+i[4]*n+i[8]*r+i[12],s=i[1]*t+i[5]*n+i[9]*r+i[13],c=i[2]*t+i[6]*n+i[10]*r+i[14],l=i[3]*t+i[7]*n+i[11]*r+i[15],u=a[0]*o+a[4]*s+a[8]*c+a[12]*l,d=a[1]*o+a[5]*s+a[9]*c+a[13]*l,f=a[3]*o+a[7]*s+a[11]*c+a[15]*l;return[(u/f*.5+.5)*innerWidth,(1-(d/f*.5+.5))*innerHeight]},a=t=>{let n=e.box,r=e.eye?e.eye[1]:0,i=e.eye?e.eye[0]:0,a=e.wallOff||[0,0,0,0],o=e.wallTilt||[0,0,0,0],s=r>0?(r-t)/(r-n[2]):1,c=n[2]-t;return{floor:i+(-n[1]-i)*s-a[2]-o[2]*c,left:-n[0]*s-a[0]-o[0]*c,right:n[0]*s+a[1]+o[1]*c}},o=(e,t,n,r)=>{let a=i(t,n[0],n[1],n[2]),o=i(t,r[0],r[1],r[2]);e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(o[0],o[1]),e.stroke()},s=()=>{requestAnimationFrame(s);let c=window.__shake,l=c&&c.camera;if(!l)return;(t.width!==innerWidth||t.height!==innerHeight)&&(t.width=innerWidth,t.height=innerHeight);let u=t.getContext(`2d`);if(u.clearRect(0,0,t.width,t.height),r){n.textContent=`sound debug hidden (tap here)`;return}let d=performance.now(),f=e.box;u.lineWidth=2;for(let[e,t]of[[-f[2],`#00e5ff`],[0,`#00b0c0`],[f[2],`#007a88`]]){let n=a(e);u.strokeStyle=t,o(u,l,[n.left,n.floor,e],[n.right,n.floor,e]),o(u,l,[n.left,n.floor,e],[n.left,n.floor+12,e]),o(u,l,[n.right,n.floor,e],[n.right,n.floor+12,e])}u.font=`14px monospace`,u.lineWidth=3;for(let e of C){let t=d-e.at;if(t>1500)continue;let[n,r]=i(l,e.cen[0],e.cen[1],e.cen[2]),a=1-t/1500;u.strokeStyle=e.dly>0?`rgba(255,0,160,`+a+`)`:`rgba(255,140,0,`+a+`)`,u.beginPath(),u.arc(n,r,26,0,6.3),u.stroke(),u.fillStyle=`rgba(120,0,60,`+a+`)`,u.fillText(e.key+` gap `+e.gap.toFixed(2)+` touch in `+(e.tc*1e3).toFixed(0)+`ms, play in `+(e.dly*1e3).toFixed(0)+`ms`,Math.max(4,n-80),r-32)}let p=C.slice(-4).reverse().map(e=>((d-e.at)/1e3).toFixed(1)+`s ago `+e.kind+`/`+e.key+` speed `+e.speed.toFixed(1)+` gap `+e.gap.toFixed(2)+` touch in `+(e.tc<1e8?(e.tc*1e3).toFixed(0)+`ms`:`-`)+` play in `+(e.dly*1e3).toFixed(0)+`ms`);n.textContent=`SOUND DEBUG (tap to hide)  delay `+ue().toFixed(3)+`s  vol `+jt().toFixed(2)+`  box `+f.map(e=>e.toFixed(1))+`  eye `+(e.eye?e.eye.map(e=>e.toFixed(1)):`-`)+`
cyan lines = floor and walls the sound uses (front, middle, back)
pink ring = sound timed ahead, orange ring = sound at touch
`+(p.join(`
`)||`no sound yet`)};requestAnimationFrame(s)})(),{update(n){if(d+=n,!i||i.state!==`running`||!s||e.rest>0&&t.every(t=>!t.active||e.bSettle[t.id]>.5)&&d-ce<.25)return;ce=d;let r=e.readCentresAsync();if(!r)return;let a=(r.steps-oe)/e.stepsPerSecond;a<.01?a<0&&(oe=r.steps):(oe=r.steps,D(a,r.data,r.n))}}}function Nt(e,t,n=()=>``){let r=e.getContext(),i=r.getExtension(`EXT_disjoint_timer_query_webgl2`),a=r.getExtension(`WEBGL_debug_renderer_info`),o=a?r.getParameter(a.UNMASKED_RENDERER_WEBGL):`unknown graphics chip`,s={},c={},l=[],u=null,d=0,f=0,p=0,m=0,h=performance.now(),g=performance.now(),_=e=>{if(!i||u)return!1;let t=r.createQuery();return r.beginQuery(i.TIME_ELAPSED_EXT,t),u=e,l.push([e,t]),!0},v=()=>{u&&=(r.endQuery(i.TIME_ELAPSED_EXT),null)},y=(e,t,n)=>{e[t]=(e[t]||0)+n};function b(e,t,n){let r=e[t];e[t]=function(...e){let t=n(),i=performance.now(),a=_(t),o=r.apply(this,e);return a&&v(),y(s,t,performance.now()-i),o}}b(t,`update`,()=>`physics`),b(e,`render`,()=>e.getRenderTarget()?`mirror cube`:`main picture`);let x=e.shadowMap,S=x.render;x.render=function(...e){let t=u;t&&v();let n=performance.now(),r=_(`shadows`);S.apply(this,e),r&&v(),y(s,`shadows`,performance.now()-n),t&&_(t)};let C=document.createElement(`pre`);C.style.cssText=`position:fixed;left:6px;top:64px;max-width:calc(100vw - 12px);margin:0;padding:6px 8px;background:#14171b;color:#eef2f6;font:11px/1.35 ui-monospace,monospace;border-radius:6px;z-index:60;pointer-events:none;white-space:pre-wrap`,document.body.append(C);function w(){for(let e=l.length-1;e>=0;e--){let[t,n]=l[e];r.getQueryParameter(n,r.QUERY_RESULT_AVAILABLE)&&(r.getParameter(i.GPU_DISJOINT_EXT)||y(c,t,r.getQueryParameter(n,r.QUERY_RESULT)/1e6),r.deleteQuery(n),l.splice(e,1))}}return{begin(){m=performance.now()},end(){let t=performance.now();if(p+=t-m,f+=t-h,h=t,d++,i&&w(),t-g<500||!d)return;let r=d,a=[`physics`,`shadows`,`main picture`,`mirror cube`],l=0,u=a.map(e=>{let t=c[e]===void 0?null:c[e]/r;return t&&(l+=t),`${e.padEnd(13)} ${t===null?`  -  `:t.toFixed(2).padStart(5)} ms chip  ${((s[e]||0)/r).toFixed(2).padStart(5)} ms code`}),_=e.domElement.width,v=e.domElement.height;C.textContent=`${(1e3*r/f).toFixed(0)} fps  frame ${(f/r).toFixed(1)} ms  code ${(p/r).toFixed(1)} ms\nsharpness ${e.getPixelRatio().toFixed(2)}x  picture ${_}x${v}\n`+u.join(`
`)+`
`+(i?`chip total ${l.toFixed(1)} ms`:`no GPU timer on this browser: chip times not shown`)+`
${o}\n${n()}`;for(let e in s)delete s[e];for(let e in c)delete c[e];d=0,f=0,p=0,g=t}}}const W=e=>document.getElementById(e),Pt=e=>{W(`err`).style.display=`block`,W(`err`).textContent=`Error: `+e},G=new URLSearchParams(location.search),Ft=+G.get(`aspect`)||0,It=G.get(`lay`)!==null;let Lt=G.get(`lean`)===null?1:Math.max(0,Math.min(3,+G.get(`lean`)||0)),K=+G.get(`depth`)?Math.max(1,Math.min(14,+G.get(`depth`))):It?16:5;const Rt=1.3;let q={};try{let e=await fetch(`walls.json`,{cache:`no-store`});e.ok&&(q=await e.json())}catch{q={}}if(q.sent&&String(q.sent)!==localStorage.getItem(`shakeSentApplied`))try{q.light&&localStorage.setItem(`shakeLight8`,JSON.stringify(q.light)),q.bg&&localStorage.setItem(`shakeBg`,q.bg),localStorage.setItem(`shakeSentApplied`,String(q.sent))}catch{}if(Ft&&q.sent&&String(q.sent)!==localStorage.getItem(`shakeWallsSeen`))try{localStorage.removeItem(`shakeWalls1`),localStorage.setItem(`shakeWallsSeen`,String(q.sent))}catch{}delete q.light,delete q.bg,delete q.sent;let zt={...q};if(Ft)try{Object.assign(zt,JSON.parse(localStorage.getItem(`shakeWalls1`)||`{}`)||{})}catch{}!+G.get(`depth`)&&zt.depth&&(K=Math.max(1,Math.min(14,zt.depth)));const Bt=A.findIndex(e=>e.form===G.get(`only`));Bt>0&&A.unshift(...A.splice(Bt,1));const J=(G.get(`pick`)||``).split(`,`).filter(e=>A.some(t=>t.form===e));J.length&&A.unshift(...J.map(e=>A.splice(A.findIndex(t=>t.form===e),1)[0]));const Vt=J.length?J.length:Bt>=0?1:G.get(`max`)===`all`?1/0:+G.get(`max`)||1/0,Ht=He(A.map(e=>e.form).slice(0,Vt)),Ut=Ht.length,Y=R(Ht.map(()=>null));Y.forEach((e,t)=>{t>=Ut&&(e.on=!1)}),Bt>=0&&(Y[0].on=!0),J.length&&Y.forEach((e,t)=>{e.on=t<J.length});let Wt=+(G.get(`speed`)||localStorage.getItem(`shakeSpeed`)||1),Gt=[`auto`,`lift`,`squish`].includes(localStorage.getItem(`shakeHand`))?localStorage.getItem(`shakeHand`):`auto`;document.body.dataset.look=1;const Kt=e=>{let t=W(`loadText`);t&&(t.textContent=e)};try{let n=new re({antialias:new URLSearchParams(location.search).get(`aa`)!==`0`,powerPreference:`high-performance`}),a=[[`Live`,`live`],[`Still`,`still`]],u=localStorage.getItem(`shakeRefl`)===`still`?`still`:`live`,f=[[`1x`,1],[`1.5x`,1.5],[`2x`,2],[`Max`,devicePixelRatio]],m=+(localStorage.getItem(`shakeSharp`)||2);n.setPixelRatio(Math.min(m,devicePixelRatio)),n.shadowMap.enabled=!0,n.shadowMap.type={vsm:3,soft:2}[new URLSearchParams(location.search).get(`sm`)]||1,n.toneMapping=7,n.toneMappingExposure=1,n.transmissionResolutionScale=.5,document.body.prepend(n.domElement);let h=new l,_={Studio:{stops:[`#adaeac`,`#b2b3b0`,`#babab7`,`#b0b1ae`],hills:[[.55,.4,.55,`#c4c5c2`],[.5,1,.45,`#c6c6c3`]]},Coral:{stops:[`#ffa596`,`#fbb4b0`,`#ecc3da`,`#d3bfe8`],hills:[[.02,.68,.5,`#ff7fa8`],[1,.72,.46,`#c9c6f0`],[.3,1,.5,`#ffc9dc`]]},Lilac:{stops:[`#ffb1dd`,`#e7a4e2`,`#c79be6`,`#b08ae2`],hills:[[.05,.05,.5,`#ffc2e4`],[1,.95,.5,`#9c7ae0`]]}},y=document.createElement(`canvas`),C=new T(y);C.colorSpace=pe,h.background=C;let w=_[localStorage.getItem(`shakeBg`)]?localStorage.getItem(`shakeBg`):`Studio`,fe=null;function me(e){fe=e;let t=y.width=e?720:1280,n=y.height=e?1280:720,r=y.getContext(`2d`),i=_[w],a=r.createLinearGradient(0,0,t,n);i.stops.forEach((e,t)=>a.addColorStop(t/(i.stops.length-1),e)),r.fillStyle=a,r.fillRect(0,0,t,n);for(let[e,a,o,s]of i.hills){let i=o*Math.max(t,n),c=r.createRadialGradient(e*t,a*n,0,e*t,a*n,i);c.addColorStop(0,s+`cc`),c.addColorStop(1,s+`00`),r.fillStyle=c,r.fillRect(0,0,t,n)}let o=r.getImageData(0,0,t,n),s=o.data;for(let e=0;e<s.length;e+=4){let t=(Math.random()-.5)*3;s[e]+=t,s[e+1]+=t,s[e+2]+=t}r.putImageData(o,0,0),C.dispose(),C.needsUpdate=!0,typeof Oe==`function`&&Oe()}let D=new t(24,1,.5,200);{let e=new l;e.add(new c(new S(40,32,16),new x({side:1,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 p;void main(){float h=normalize(p).y*.5+.5;gl_FragColor=vec4(mix(vec3(.5,.5,.52),vec3(.72,.72,.74),h),1.);}`})));let t=new c(new v(30,30),new d({color:new g(5,5,5),side:2}));t.position.set(0,30,0),t.lookAt(0,0,0),e.add(t);let r=new ie(n);h.environment=r.fromScene(e,.03).texture,r.dispose()}let O=new i(0xffffff,1.5);O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.radius=12,O.shadow.blurSamples=12,O.shadow.bias=-.0015,h.add(O,O.target);let k=.6,A=new ve({color:`#c8c8c5`,roughness:1,metalness:0,envMapIntensity:.5,side:2}),j=new c(new _e,A);j.receiveShadow=!1,h.add(j);let be=-1,xe=-1,M=e=>{let t=+zt[e]||0,n=e[0]===`f`?Rt:0;return e.endsWith(`Off`)?Math.min(n,t):e.endsWith(`Tilt`)?Math.min(((e[0]===`f`?Ce():n)-M(e[0]+`Off`))/Math.max(1,K),t):t};function Ce(){let e=I.eye?I.eye[1]:0,t=K/2;return e>t?Rt*(e+t)/(e-t):Rt}let we=()=>[`lOff`,`rOff`,`fOff`,`cOff`,`lTilt`,`rTilt`,`fTilt`,`cTilt`].map(M).join();function Te(e){let t=Math.min(e,N.d/2),n=I.eye;return(n&&n[1]>0?(ke-n[0])*((n[1]-t)/(n[1]-N.d/2)-1):0)-M(`fOff`)-M(`fTilt`)*(N.d/2-t)}function Ee(){be=N.d,xe=(I.eye?I.eye[1]:0)+we();let e=-be/2,t=[[0,40],[0,be/2],[0,e+k]];for(let n=1;n<=12;n++){let r=n/12*Math.PI/2;t.push([k-k*Math.cos(r),e+k-k*Math.sin(r)])}t.push([60.6,e]);let n=[],r=[],i=[];t.forEach(([e,a],o)=>{let s=o<3?0:o>=t.length-1?Math.PI/2:(o-2)/12*Math.PI/2;for(let t of[-70,70])n.push(t,e+Te(a),a),r.push(0,Math.cos(s),Math.sin(s));if(o){let e=o*2;i.push(e-2,e-1,e,e-1,e+1,e)}});let a=new _e;a.setAttribute(`position`,new p(n,3)),a.setAttribute(`normal`,new p(r,3)),a.setIndex(i),j.geometry.dispose(),j.geometry=a}function Oe(){A.color.set(_[w].stops[2]).multiplyScalar(.96);try{Ne.color.set(_[w].stops[2]).multiplyScalar(.35)}catch{}}let ke=-12,N={w:6,h:24,d:K},Ae=6;function je(){if(!innerWidth||!innerHeight)return;let e=Ft||innerWidth/innerHeight;n.setSize(innerWidth,innerHeight),D.aspect=e;let t=6/Math.tan(24*Math.PI/360),r=e*1e3,i=1e3;D.setViewOffset(r,i,0,-.19166666666666668*i,r,i);let a=-8.6;D.position.set(0,a,K/2+t),D.lookAt(0,a,0),D.updateProjectionMatrix(),ee(K/2+t),I.eye=[a,Lt>0?(K/2+t)/Lt:0],I.wallOff=[M(`lOff`),M(`rOff`),M(`fOff`),M(`cOff`)],I.wallTilt=[M(`lTilt`),M(`rTilt`),M(`fTilt`),M(`cTilt`)],Ae=It?30:Math.min(30,12*e),fe!==e<1&&me(e<1)}let Me=[],Ne=new b({color:2829104,opacity:.22,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Pe=new c(j.geometry,Ne);Pe.receiveShadow=!0,Pe.frustumCulled=!1,h.add(Pe),Oe();let Fe=[-1,1].map(()=>{let e=new c(new _e,Ne);return e.receiveShadow=!0,e.frustumCulled=!1,h.add(e),e}),Ie=``;function Le(e){Pe.geometry!==j.geometry&&(Pe.geometry=j.geometry);let t=N.w/2,n=N.d/2,r=[t.toFixed(3),n,e,we()].join();if(r===Ie)return;Ie=r;let i=e>n?(e+n)/(e-n):1,a=-12-M(`fOff`),o=I.eye?I.eye[0]:0,s=I.top??-12+N.h,c=s+M(`cOff`),l=(e>n?o+(s-o)*i:s)+M(`cOff`)+M(`cTilt`)*N.d;Fe.forEach((e,r)=>{let o=r?1:-1,s=M(r?`rOff`:`lOff`),u=M(r?`rTilt`:`lTilt`),d=o*(t+s),f=o*(t*i+s+u*N.d),m=new _e;m.setAttribute(`position`,new p([d,a,n,d,c,n,f,-12+Te(-n),-n,f,l,-n],3)),m.setIndex([0,2,1,1,2,3]),m.computeVertexNormals(),e.geometry.dispose(),e.geometry=m})}function Re(e,t){N.w+=(Ae-N.w)*t,e.box=[N.w/2,N.h/2,N.d/2],Le(e.eye&&e.eye[1]>0?e.eye[1]:0),Je(),(be!==N.d||xe!==(e.eye?e.eye[1]:0)+we())&&Ee(),j.position.y=-N.h/2,Pe.position.y=j.position.y}let ze=7,Be=new E(-5,5,6),Ve=new E(0,1,0);new E,O.target.position.set(0,-6,0);function He(e){O.position.copy(O.target.position).addScaledVector(Ve,ze).add(Be),We.subVectors(O.position,O.target.position).normalize(),Ge.setFromUnitVectors(Ue,We),h.environmentRotation.setFromQuaternion(Ge)}let Ue=new E(0,1,0),We=new E,Ge=new s,Ke=xt({renderer:n,scene:h,sun:O,ground:j,lightSide:Be,setUp:e=>{ze=e},setWall:e=>{Ne.opacity=e},setBg:e=>{_[e]&&e!==w&&(w=e,localStorage.setItem(`shakeBg`,e),me(fe))}}),qe=0;function Je(){let e=Math.max(N.w/2,6)+5;if(!(Math.abs(e-qe)<.05)){qe=e;for(let t of[O.shadow.camera])Object.assign(t,{left:-e,right:e,top:14,bottom:-14,near:1,far:45}),t.updateProjectionMatrix()}}let P=[],Ye=await Qe();for(let e=0;e<Ut;e++)P.push(await $e(Ht[e],Ye));let Xe=he(),Ze=/* @__PURE__ */ new Map,tt=e=>(Ze.has(e)||Ze.set(e,et(P[e])),Ze.get(e));{let e=P.map((e,t)=>t).filter(e=>Y[e].on||It),t=0;Kt(`models 0 of ${e.length}`),e.forEach(n=>tt(n).then(()=>{t++,W(`loadBar`).style.transform=`scaleX(${t/e.length})`,t<e.length&&Kt(`models ${t} of ${e.length}`)}))}let at=P.map((e,t)=>t),ot=dt();for(let e=0;e<Ut;e++)for(let t=1;t<ot[e];t++)at.push(e),P.push(P[e]);let F=e=>at.map((t,n)=>t===e?n:-1).filter(e=>e>=0);Kt(`starting physics`);let I=new De(n,.3);I.stepsPerSecond=+(G.get(`steps`)||120),I.gridEvery=3,I.maxSpeed=16,I.top=0;let st=Tt(),ct=e=>st[at[e]],lt=e=>Y[at[e]],L=P.map((e,t)=>I.addBody(e.tet,Et(ct(t))));Kt(`building physics (bake)`),I.bake([...L.keys()].filter(e=>lt(e).on)),Kt(`building surfaces`);let R=P.map((e,t)=>{let n=it(I,L[t],e);return h.add(n),n});addEventListener(`resize`,je),je(),N.w=Ae,Re(I,1);let z=[],pt=0;function mt(){I.grabV=-1,L.forEach((e,t)=>{I.hide(e),R[t].visible=!1}),z=L.map((e,t)=>t).filter(e=>lt(e).on&&P[e].geo),pt=0,vt=0,B.clear()}let ht=e=>Se(P[e].form),_t=Math.max(.2,Math.min(3,+zt.toy||.845)),vt=0,yt=/* @__PURE__ */ new Map([[`b2-bust-david`,-Math.PI/2],[`b2-bust-nefertiti`,-Math.PI/2],[`b2-bust-veiled`,-Math.PI/2]]);function bt(e){let t=new s().setFromEuler(new r(1.2+(Math.random()-.5)*1.2,Math.random()*6,(Math.random()-.5)*1.2));yt.has(P[e].form)&&t.setFromEuler(new r((Math.random()-.5)*.3,yt.get(P[e].form)+(Math.random()-.5)*.4,(Math.random()-.5)*.3)),I.setScale(L[e],ct(e).size/100*_t*ht(e));let n=P[e].size*ct(e).size/100*_t*ht(e),i=vt++,a=e=>(i*e+.13)%1,o=(a(.618)-.5)*Math.max(0,N.w-n),c=(a(.382)-.5)*Math.max(0,N.d-n),l=(.6+n*(1.1+i%4*1.1))*1.2;I.place(L[e],[o,l,c],t.toArray(),[0,-1,0]),I.bTop[e]=12*1.3,B.set(e,I.stepsTotal||0),R[e].visible=!0,rn.set(e,ct(e).size)}let B=/* @__PURE__ */ new Map,St=0;function Ct(e){if(!B.size||(St-=e)>0)return;let t=I.readPositionsAsync();if(!t)return;St=.2;let n=t.data;for(let[e,r]of B){let i=L[e];if(t.steps<=r||i.vertexStart+i.vertexCount>t.n)continue;let a=-1/0;for(let e=i.vertexStart;e<i.vertexStart+i.vertexCount;e++)a=Math.max(a,n[e*4+1]);a<.3&&(I.bTop[e]=0,B.delete(e))}}let wt=te?te[0]:null;if(G.get(`max`)!==`all`&&!localStorage.getItem(`shakeAllFinish`)){let e=Vt===1/0,t=Math.max(1,Math.floor(ge.length/(e?ye.length:Ut)));for(let n=0;n<Ut;n++){let r=e?ye.indexOf(Y[n].form):n;Y[n].colour||(Y[n].colour=[`Live · Chrome`,`Live · Glass`,`Glow · Pink`,`Live · Gold`][r-1]||ge[r*t%ge.length][0])}}let V=await Xe,H=/* @__PURE__ */ new Map,Ot=new Set(ge.map(e=>e[0])),kt=e=>(V[Y[e].form]||[]).filter(e=>Ot.has(e)),At=e=>{let t=kt(e),n=H.get(Y[e].form);return t.length?n===void 0?0:(n+1)%t.length:-1},U=L.map(()=>/* @__PURE__ */ new Map),jt=/* @__PURE__ */ new WeakSet;function Bt(e,t){let n=nt(P[e])?`own`:t;return U[e].has(n)||(t&&le(t),U[e].set(n,rt(P[e],R[e].userData.uniforms)),wt&&le(wt)),U[e].get(n)}function J(){R.forEach((e,t)=>{if(!P[t].geo)return;let n=lt(t).colour||wt,r=e.material=e.userData.orig=Bt(t,n),i=new Set(kt(at[t]));for(let[e,n]of U[t])n!==r&&!i.has(e)&&(n.dispose(),U[t].delete(e))})}let qt=new oe(4,4,{type:se});async function Jt(t){let r=new e,i=[];for(let[e,n]of t){let t=Bt(e,n);if(jt.has(t))continue;i.push(t);let a=new c(P[e].geo,t);a.receiveShadow=a.castShadow=!0,r.add(a)}if(!i.length)return;await Promise.all(i.map(e=>e.map?.userData.ready)),await n.compileAsync(r,D,h);let a=n.getRenderTarget();n.setRenderTarget(qt);let o=n.compileAsync(r,D,h);n.setRenderTarget(a),await o,i.forEach(e=>jt.add(e))}function Yt(e){Y.forEach((t,n)=>{let r=kt(n);if(!r.length)return;let i=H.get(t.form)??0;if(e){let e=At(n);if(!P[n].geo||!(nt(P[n])||F(n).every(t=>U[t].has(r[e])&&jt.has(U[t].get(r[e])))))return;i=e}H.set(t.form,i),t.colour=r[i]}),e&&J()}let Xt=!1;async function Zt(){if(!Xt){Xt=!0;try{for(let e=0;e<Ut;e++){let t=At(e);if(t<0||!Y[e].on||!P[e].geo||nt(P[e]))continue;let n=kt(e)[t],r=F(e).filter(e=>!jt.has(U[e].get(n)));r.length&&(await Jt(r.map(e=>[e,n])),await new Promise(e=>setTimeout(e,100)))}}catch(e){console.warn(`next finishes`,e)}Xt=!1}}async function Qt(e){await tt(e);for(let t of F(e))R[t].geometry=P[t].geo;await Jt(F(e).map(e=>[e,lt(e).colour||wt])),J()}Yt(!1),Kt(`loading models`),await Promise.all(Y.map((e,t)=>t).filter(e=>P[e]&&(Y[e].on||It)).map(e=>tt(e))),Kt(`preparing finishes`),R.forEach((e,t)=>{P[t].geo&&(e.geometry=P[t].geo)}),J(),await Jt(R.map((e,t)=>t).filter(e=>P[e].geo).map(e=>[e,lt(e).colour||wt]));try{He(0);let e=R.filter((e,t)=>P[t].geo);e.forEach(e=>{e.visible=!0}),n.render(h,D),e.forEach(e=>{e.visible=!1})}catch{}W(`load`).remove(),mt();let X=new gt,$t=W(`shake`);$t.addEventListener(`pointerdown`,e=>{$t.setPointerCapture(e.pointerId),X.askPermission(),X.startShake()});for(let e of[`pointerup`,`pointercancel`])$t.addEventListener(e,()=>X.stopShake());let en=W(`gyro`),tn=()=>{en.setAttribute(`aria-checked`,String(X.useSensor))};tn(),en.onclick=()=>{X.useSensor=!X.useSensor,localStorage.setItem(`shakeGyro`,X.useSensor?`on`:`off`),X.askPermission(),tn()},W(`redrop`).onclick=()=>{X.askPermission(),Z&&W(`pause`).click(),Yt(!0),mt()},W(`drop`).onclick=()=>{X.askPermission(),Yt(!0),mt()};let nn=ft({onShow:e=>un(e),state:Y,gear:W(`gear`),onPaint:J,onTarget:e=>an.set(e),onToggle(e,t){if(t){let t=()=>{if(Y[e].on)for(let t of F(e))!L[t].active&&!z.includes(t)&&z.push(t)};P[e].geo?(J(),t()):Qt(e).then(t,e=>Pt(e.message))}else for(let t of F(e))I.grabV=-1,I.hide(L[t]),R[t].visible=!1,B.delete(t),z=z.filter(e=>e!==t)}});{let e=document.createElement(`style`);e.textContent=`#gridModels .tile:nth-child(n+${Ut+1}) { display: none }`,document.head.append(e)}let rn=/* @__PURE__ */ new Map,an=Dt({state:Y,feels:st,apply:e=>F(e).forEach(t=>I.setFeel(L[t],Et(st[e]))),onTarget:e=>nn.set(e),resize(e){if(Y[e].on&&P[e].geo)for(let t of F(e))rn.get(t)!==st[e].size&&(I.grabV=-1,I.hide(L[t]),R[t].visible=!1,B.delete(t),z=z.filter(e=>e!==t),z.push(t))}});W(`gear`).addEventListener(`click`,()=>X.askPermission());let on=!1,sn=!1,cn=()=>{on&&(on=!1,W(`matOverlay`).hidden=!0,W(`matFrame`).src=`about:blank`,un(nn.target()),sn&&(sn=!1,Z&&W(`pause`).click()))},ln=(e,t,n)=>{if(e?.preventDefault?.(),on)return;on=!0;let r=nn.target(),i=r!==null&&Y[r]?Y[r].form:``;W(`matFrame`).src=`./materials-view.html?embed=1`+(n?`&f=`+encodeURIComponent(n):r!==null&&Y[r]?.colour?`&f=`+encodeURIComponent(Y[r].colour):te?`&f=`+encodeURIComponent(te[0]):``)+(i?`&model=`+encodeURIComponent(i):``)+(t!==void 0&&i?`&slot=`+t:``),W(`matOverlay`).hidden=!1,Z||(W(`pause`).click(),sn=!0)};W(`tabEditor`).onclick=ln;function un(e){let t=W(`presetRow`);if(!t)return;let n=e!=null&&Y[e];if(t.innerHTML=``,!n){let e=document.createElement(`div`);e.className=`hint`,e.textContent=`Tap a toy gear to set its 5 presets.`,t.append(e);return}let r=Y[e].form,i=V[r]||[];for(let n=0;n<5;n++){let r=i[n]&&Ot.has(i[n])?i[n]:``,a=document.createElement(`button`);a.type=`button`,a.textContent=r||`Empty `+(n+1),a.classList.toggle(`empty`,!r),a.classList.toggle(`now`,!!r&&r===Y[e].colour),a.onclick=()=>ln(null,n,r||Y[e].colour),t.append(a)}if(i.some(e=>e)){let n=document.createElement(`button`);n.type=`button`,n.textContent=`Clear all 5`,n.style.gridColumn=`1 / -1`,n.style.height=`36px`,n.onclick=()=>{V[r]=[],ue(V),un(e)},t.append(n)}}addEventListener(`message`,e=>{if(e.origin===location.origin&&e.data){if(e.data.type===`shake-use`&&typeof e.data.finish==`string`){let t=e.data.form?Y.findIndex(t=>t.form===e.data.form):-1;t>=0?nn.applyTo(t,e.data.finish):nn.applyAll(e.data.finish),cn()}else if(e.data.type===`shake-slot`&&typeof e.data.finish==`string`){let t=e.data.form,n=Math.max(0,Math.min(4,e.data.slot|0)),r=[...V[t]||[]];for(;r.length<5;)r.push(``);r[n]=e.data.finish,V[t]=r,ue(V);let i=Y.findIndex(e=>e.form===t);i>=0&&nn.applyTo(i,e.data.finish),cn()}else e.data.type===`shake-close`&&cn()}});let dn=(e,t,n,r)=>{let i=()=>{[...e.children].forEach((e,r)=>e.setAttribute(`aria-pressed`,String(n(t[r]))))};for(let n of t){let t=document.createElement(`button`);t.type=`button`,t.textContent=n.length>1&&isNaN(n[1])?n[1]:n[0],t.onclick=()=>{r(n),i()},e.append(t)}i()};dn(W(`countSeg`),[[`10`,10],[`15`,15],[`20`,20],[`30`,30]],e=>e[1]===ut(),e=>nn.setMax(e[1]));{let e=W(`lowPower`);e.setAttribute(`aria-checked`,String(ae)),e.onclick=()=>{localStorage.setItem(`shakeLow`,ae?`off`:`on`),location.href=location.pathname+location.search.replace(/[?&]low=[01]/,``).replace(/^&/,`?`)}}dn(W(`reflSeg`),a,e=>e[1]===u,e=>{u=e[1],localStorage.setItem(`shakeRefl`,u)}),dn(W(`sharp`),f,e=>e[1]===m,e=>{m=e[1],localStorage.setItem(`shakeSharp`,String(m)),n.setPixelRatio(Math.min(m,devicePixelRatio)),je()});{let e=W(`efPick`),t=document.createElement(`option`);t.value=``,t.textContent=`Studio Plastic (default)`,e.append(t);let n=null;for(let t of ge){n&&n.label===t[1]||(n=document.createElement(`optgroup`),n.label=t[1],e.append(n));let r=document.createElement(`option`);r.value=r.textContent=t[0],n.append(r)}e.value=te?te[0]:``,e.onchange=()=>{try{let e=JSON.parse(localStorage.getItem(`shakeScene2`)||`null`);e&&localStorage.setItem(`shakeScene2`,JSON.stringify(e.map(e=>({...e,colour:null}))))}catch{}e.value?localStorage.setItem(`shakeAllFinish`,e.value):localStorage.removeItem(`shakeAllFinish`),location.href=location.pathname},W(`efColRow`).hidden=!te,dn(W(`efCol`),[[`finish`,`Finish`],[`toy`,`Toy`]],e=>e[0]===ne,e=>{localStorage.setItem(`shakeEditorColours`,e[0]),location.href=location.pathname})}dn(W(`handSeg`),[[`auto`,`Auto`],[`lift`,`Lift`],[`squish`,`Squish`]],e=>e[0]===Gt,e=>{Gt=e[0],localStorage.setItem(`shakeHand`,Gt)}),dn(W(`bgs`),Object.keys(_).map(e=>[e]),e=>e[0]===w,e=>{w=e[0],localStorage.setItem(`shakeBg`,w),me(fe)});let fn=W(`speed`),pn=()=>{W(`speedVal`).textContent=Wt.toFixed(1)};fn.value=String(Wt),pn(),fn.oninput=()=>{Wt=+fn.value,localStorage.setItem(`shakeSpeed`,String(Wt)),pn()};let Z=!1,mn=It||localStorage.getItem(`shakeTop`)===`on`;W(`pause`).onclick=()=>{Z=!Z,W(`pause`).setAttribute(`aria-pressed`,String(Z)),W(`pause`).querySelector(`svg`).innerHTML=Z?`<path d="M8 5l11 7-11 7z"/>`:`<path d="M9 5v14M15 5v14"/>`,W(`pause`).setAttribute(`aria-label`,Z?`Resume`:`Pause`)},W(`topView`).setAttribute(`aria-pressed`,String(mn)),W(`topView`).onclick=()=>{mn=!mn,localStorage.setItem(`shakeTop`,mn?`on`:`off`),W(`topView`).setAttribute(`aria-pressed`,String(mn))};let hn=new t(24,1,.5,200);hn.up.set(0,0,-1);function gn(){hn.aspect=innerWidth/innerHeight;let e=Math.max(N.d/2*1.15,N.w/2*1.1/hn.aspect);hn.fov=Math.max(20,Math.min(75,2*Math.atan(e/12.8)*180/Math.PI)),hn.position.set(0,.8000000000000007,0),hn.lookAt(0,-12,0),hn.near=.2,hn.updateProjectionMatrix()}W(`exportSet`).onclick=()=>{let e={};for(let t=0;t<localStorage.length;t++){let n=localStorage.key(t);n.startsWith(`shake`)&&(e[n]=localStorage.getItem(n))}let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([JSON.stringify({shakeBox:1,settings:e},null,2)],{type:`application/json`})),t.download=`shake-box-settings.json`,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),2e3)},W(`importSet`).onclick=()=>W(`importFile`).click(),W(`importFile`).onchange=async()=>{let e=W(`importFile`).files[0];if(e){try{let t=JSON.parse(await e.text());if(!t||!t.settings)throw Error(`not a settings file`);for(let[e,n]of Object.entries(t.settings))e.startsWith(`shake`)&&typeof n==`string`&&localStorage.setItem(e,n);location.href=location.pathname}catch(e){W(`motionNote`).textContent=`Could not read that file: `+e.message}W(`importFile`).value=``}};let _n=n.domElement,vn=new o,yn=new de,Q={id:null,z:0,y:0,squish:!1},$=null;function bn(e){yn.set(e.clientX/innerWidth*2-1,-e.clientY/innerHeight*2+1),vn.setFromCamera(yn,mn?hn:D)}let xn=e=>Math.max(.14,(P[e.id].size*I.bScale[e.id]*.3)**2);function Sn(){let e=I.readPositions(),t=vn.ray.origin,n=vn.ray.direction,r=1/0,i=-1,a=null;for(let o of L)if(o.active)for(let s=o.vertexStart;s<o.vertexStart+o.vertexCount;s++){let c=e[s*4]-t.x,l=e[s*4+1]-t.y,u=e[s*4+2]-t.z,d=c*n.x+l*n.y+u*n.z;c*c+l*l+u*u-d*d<xn(o)&&d<r&&(r=d,i=s,a=o)}return i<0?null:{v:i,z:e[i*4+2],y:e[i*4+1],body:a}}let Cn=.9;function wn(){let e=vn.ray.origin,t=vn.ray.direction,n=I.box,r=mn?`y`:`z`,i=(Q[r]-e[r])/t[r],a=[e.x+t.x*i,e.y+t.y*i,e.z+t.z*i],o=Q.squish?Gt===`squish`?Math.max(Cn,Q.s*.4):Cn:0;I.grabTo=[Math.max(-n[0],Math.min(n[0],a[0]))+t.x*o,Math.max(-n[1],Math.min(n[1],a[1]))+t.y*o,a[2]+t.z*o]}_n.addEventListener(`pointerdown`,e=>{if(Q.id!==null)return;bn(e);let t=Sn();t&&($={x:e.clientX,y:e.clientY,t:performance.now(),who:t.body.id,moved:!1},_n.setPointerCapture(e.pointerId),Q.id=e.pointerId,Q.z=t.z,Q.y=t.y,Q.squish=Gt===`squish`,I.grabV=t.v,Q.s=P[t.body.id].size*I.bScale[t.body.id],I.grabR=Math.max(.5,Q.s*(Gt===`lift`?60:.35)),I.grabK=Gt===`lift`?.6:.25,wn())}),_n.addEventListener(`pointermove`,e=>{e.pointerId===Q.id&&($&&!$.moved&&Math.hypot(e.clientX-$.x,e.clientY-$.y)>10&&($.moved=!0,Gt===`auto`&&(Q.squish=!1,I.grabR=Math.max(.5,Q.s*2.6),I.grabK=.6)),bn(e),wn())});let Tn=e=>{e.pointerId===Q.id&&(Q.id=null,I.grabV=-1,Q.squish=!1,e.type===`pointerup`&&$&&performance.now()-$.t<280&&Math.hypot(e.clientX-$.x,e.clientY-$.y)<10&&nn.pick(at[$.who]),$=null)};_n.addEventListener(`pointerup`,Tn),_n.addEventListener(`pointercancel`,Tn);let En={ArrowLeft:[`x`,-1],ArrowRight:[`x`,1],ArrowUp:[`y`,1],ArrowDown:[`y`,-1]};addEventListener(`keydown`,e=>{e.code===`Space`?(e.preventDefault(),e.repeat||X.startShake()):En[e.key]&&(X.keys[En[e.key][0]]=En[e.key][1])}),addEventListener(`keyup`,e=>{e.code===`Space`?X.stopShake():En[e.key]&&(X.keys[En[e.key][0]]=0)});let Dn=0,On=null;function kn(){I.grabV=-1,z=[],B.clear();let e=L.map((e,t)=>P[t].size*ct(t).size/100*_t*ht(t)+.5),t=N.w-1,n=-t/2,r=-N.d/2+1,i=0;L.forEach((a,o)=>{let s=e[o];n+s>t/2&&(n=-t/2,r+=i,i=0),I.setScale(a,ct(o).size/100*_t*ht(o));let c=s-.5;I.place(a,[n+s/2,-12+c*.55,r+s/2],[0,0,0,1],[0,0,0]),I.bTop[o]=0,R[o].visible=!0,rn.set(o,ct(o).size),n+=s,i=Math.max(i,s)}),Dn=performance.now(),On=null}let An=null;function jn(e){if(An||(An=document.createElement(`pre`),An.style.cssText=`position:fixed;left:6px;bottom:6px;max-height:45vh;overflow:auto;margin:0;padding:6px 8px;background:#14171b;color:#eef;font:12px/1.35 monospace;border-radius:6px;z-index:9;pointer-events:none`,document.body.append(An)),On&&e-On.t<1e3)return;let t=I.readPositions().slice(),n=L.map(e=>{let n=[];for(let r=e.vertexStart;r<e.vertexStart+e.vertexCount;r++)n.push(t[r*4],t[r*4+1],t[r*4+2]);return n});if(On){let t=(e-On.t)/1e3,r=[];n.forEach((e,n)=>{let i=0;for(let t=0;t<e.length;t++)i=Math.max(i,Math.abs(e[t]-On.a[n][t]));i/t>.02&&r.push([i/t,n])}),r.sort((e,t)=>t[0]-e[0]),An.textContent=`${((e-Dn)/1e3).toFixed(0)} s since placed, ${L.length} models, moving (units/s):
`+(r.length?r.map(([e,t])=>`${e.toFixed(2)}  ${P[t].form}  (damp ${P[t].kind.damp})`).join(`
`):`none: all still`),window.__lay=r.map(([e,t])=>[P[t].form,+e.toFixed(3)])}On={t:e,a:n}}It&&kn();let Mn=Mt(I,L,P,e=>ct(e).base===`foam`&&!/^Rubber/.test(lt(e).colour||``)),Nn=ce(n,h,()=>[j,...Me]),Pn={waiting:`no motion readings (hold Shake)`,on:`phone motion: on`,none:`no motion sensor (hold Shake)`},Fn=[0,0,0],In=0,Ln=0,Rn=!1,zn=0;addEventListener(`resize`,()=>{In=1.5});let Bn=0,Vn=performance.now(),Hn=60,Un=1/60,Wn=0,Gn=0,Kn=0;function qn(e){let t=Math.max(0,Math.min(.05,(e-Vn)/1e3));Vn=e,Un+=(Math.max(t,.001)-Un)*.05,Hn=1/Un,Z||(pt-=t*Wt),!Z&&z.length&&pt<=0&&(bt(z.shift()),pt=.4),Ct(t),It&&jn(e),Gt===`auto`&&Q.id!==null&&$&&!$.moved&&!Q.squish&&performance.now()-$.t>120&&(Q.squish=!0,wn()),Re(I,Math.min(1,t*4)),X.update(t),I.gravity=X.gravity;let r=X.gravity,i=X.tilt,a=Math.hypot(r[0]-i[0],r[1]-i[1],r[2]-i[2]);(Math.hypot(i[0]-Fn[0],i[1]-Fn[1],i[2]-Fn[2])>.2||a>1.5||X.pcShake>0||X.following>0||Q.id!==null)&&(In=1.5),Fn=i.slice(),In-=t,I.changed&&=(In=Math.max(In,1.5),!1),I.rest=In>0?0:.6*Math.min(1,-In),He(t),I.timeScale=Z?0:Wt,Rn=I.rest>0&&Q.id===null&&!$&&!z.length&&!B.size&&!Z&&L.every(e=>!e.active||I.bSettle[e.id]>.5),Rn||(Wn+=I.update(t),I.updateSettle(t)),Mn.update(t);let o=!Rn||!(zn++&3);if(Rn||(zn=0),n.shadowMap.autoUpdate=Rn?o&&(zn&15)==1:!(Bn&1),Bn++,mn&&innerWidth&&gn(),!on&&o&&(!Rn&&Bn%3==0&&R.some(e=>e.visible&&e.material?.userData?.live)&&(Ln=u===`still`&&I.rest>0&&L.every(e=>!e.active||I.bSettle[e.id]>.5)?Ln+1:0,Ln<=6&&Nn.update()),n.render(h,mn?hn:D)),z.length||B.size||Xt||Bn&63||Zt(),Kn+=t,Kn>=.5){Gn=Wn/Kn,Wn=0,Kn=0;let e=X.sensor===`insecure`?`phone motion is blocked on this link, open <a id="link" href="https://${location.hostname}:${(+location.port||8780)+10}${location.pathname}${location.search}">the https link</a>`:Pn[X.sensor];W(`fps`).textContent=Hn.toFixed(0)+` fps`,nn.isOpen()&&(W(`readout`).textContent=`${Hn.toFixed(0)} fps, ${n.getPixelRatio().toFixed(2)}x, ${Gn.toFixed(0)} steps, ${(I.T/1e3).toFixed(0)}k tets
tilt ${X.useSensor?`on`:`OFF`}, sensor ${X.sensor}, ${X.readings} readings, gravity ${X.gravity.map(e=>e.toFixed(1)).join(` `)}`);let t=X.sensor===`insecure`?e:``;W(`motionNote`).innerHTML!==t&&(W(`motionNote`).innerHTML=t)}}let Jn=G.has(`perf`)?Nt(n,I,()=>`toys on ${L.filter(e=>e.active).length}, physics ${Gn.toFixed(0)} steps/s, rows ${I.act.hT}/${I.size.hT}\nrest hold ${I.rest>0?`ON`:`OFF (tilt, shake or hand)`}${Rn?`, REST MODE (no physics, 1 frame in 4)`:``}, settled ${L.filter(e=>e.active&&I.bSettle[e.id]>.5).length}, tilt sensor ${X.useSensor?`on`:`off`}`):null;function Yn(e){Jn?.begin(),qn(e),Jn?.end(),requestAnimationFrame(Yn)}requestAnimationFrame(Yn);let Xn=[[`depth`,`Box depth`,1,14,.25,2]];for(let[e,t]of[[`l`,`Left wall`],[`r`,`Right wall`],[`f`,`Floor`],[`c`,`Ceiling`]])Xn.push([e+`Off`,t+` in / out`,-4,6,.1,2],[e+`Tilt`,t+` tilt`,-.4,.4,.01,2]);let Zn=0,Qn={rows:[...Xn.slice(0,1),[`toy`,`Toy size`,.3,2.5,.05,2]],values:()=>{let e={width:+Ae.toFixed(1),depth:K,lean:Lt,toy:_t};for(let t of Xn.slice(1))e[t[0]]=M(t[0]);return e},set(e){e.toy!==void 0&&+e.toy!==_t&&(_t=Math.max(.2,Math.min(3,+e.toy)),clearTimeout(Zn),Zn=setTimeout(()=>mt(),350)),Object.assign(zt,e),Ft&&localStorage.setItem(`shakeWalls1`,JSON.stringify(zt)),K=Math.max(1,Math.min(14,zt.depth??K)),N.d=K,je()},reset(){zt={...q},localStorage.removeItem(`shakeWalls1`),K=q.depth||(It?16:5),Lt=1,N.d=K,je()}};window.__setBox=(e,t)=>{K=Math.max(1,Math.min(14,e)),Lt=Math.max(0,Math.min(3,t)),N.d=K,je()},window.__shake={get resting(){return Rn},floorGap:Rt,floorBackCap:Ce,sun:O,light:Ke,lightUp:Ve,box:Qn,ground:j,walls:Me,held:Q,physics:I,motion:X,bodies:L,meshes:R,renderer:n,camera:D,size:N,dropAll:mt,tick:qn,toys:P}}catch(e){console.error(e),Pt(e.message)}